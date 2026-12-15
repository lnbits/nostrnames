use crate::{Result, host};
use serde::{Deserialize, Serialize};
use serde_json::{Value, json};
use sha2::{Digest, Sha256};
use url::Url;

const LIMIT: u64 = 100_000_000_000;
pub fn digest(text: &str) -> String {
    format!("{:x}", Sha256::digest(text.as_bytes()))
}

pub fn key<'a>(input: &'a Value, k: &str) -> Result<&'a str> {
    input[k]
        .as_str()
        .map(str::trim)
        .filter(|s| !s.is_empty() && s.len() <= 512)
        .ok_or("Missing or invalid parameter.")
}
pub fn number(input: &Value, k: &str, default: u64) -> Result<u64> {
    let Some(raw) = input.get(k) else {
        return Ok(default);
    };
    raw.as_u64()
        .or_else(|| raw.as_str()?.parse().ok())
        .ok_or("Invalid integer.")
}
pub fn local(raw: &str) -> Result<String> {
    let name = raw
        .trim()
        .split('@')
        .next()
        .unwrap_or("")
        .to_ascii_lowercase();
    if name.is_empty()
        || name.len() > 128
        || matches!(name.as_str(), "_" | ".")
        || !name
            .bytes()
            .all(|b| b.is_ascii_alphanumeric() || matches!(b, b'.' | b'_'))
    {
        return Err("Use letters, digits, periods or underscores.");
    }
    Ok(name)
}
pub fn free(name: &str) -> bool {
    name.rsplit_once('.').is_some_and(|(base, tail)| {
        !base.is_empty() && tail.len() == 6 && tail.bytes().all(|b| b.is_ascii_digit())
    })
}
pub fn domain(raw: &str) -> Result<String> {
    let name = raw.trim().to_ascii_lowercase();
    if !name.contains('.')
        || name.len() > 253
        || name.parse::<std::net::IpAddr>().is_ok()
        || !name.split('.').all(|label| {
            !label.is_empty()
                && label.len() <= 63
                && !label.starts_with('-')
                && !label.ends_with('-')
                && label
                    .bytes()
                    .all(|b| b.is_ascii_alphanumeric() || b == b'-')
        })
    {
        return Err("Invalid domain.");
    }
    Ok(name)
}
pub fn pubkey(raw: &str) -> Result<String> {
    let pk = raw.trim().to_ascii_lowercase();
    if pk.len() == 64 && pk.bytes().all(|b| b.is_ascii_hexdigit()) {
        return Ok(pk);
    }
    let (hrp, bytes) = bech32::decode(raw.trim()).map_err(|_| "Invalid public key.")?;
    if !hrp.to_string().eq_ignore_ascii_case("npub")
        || bytes.len() != 32
        || bech32::encode::<bech32::Bech32>(hrp, &bytes)
            .map_err(|_| "Invalid public key.")?
            .to_ascii_lowercase()
            != pk
    {
        return Err("Invalid public key.");
    }
    Ok(bytes.iter().map(|b| format!("{b:02x}")).collect())
}
pub fn relays(input: &Value) -> Result<Vec<String>> {
    if input["relays"].is_null() {
        return Ok(vec![]);
    }
    let values = input["relays"]
        .as_array()
        .filter(|v| v.len() <= 20)
        .ok_or("Too many relays.")?;
    let mut result = vec![];
    for item in values {
        let relay = item
            .as_str()
            .map(str::trim)
            .filter(|s| s.len() <= 512 && !s.contains(char::is_control))
            .ok_or("Invalid relay.")?;
        let url = Url::parse(relay).map_err(|_| "Invalid relay.")?;
        if !matches!(url.scheme(), "ws" | "wss")
            || url.host_str().is_none()
            || !url.username().is_empty()
            || url.password().is_some()
            || url.fragment().is_some()
        {
            return Err("Use a WebSocket URL without credentials.");
        }
        if !result.iter().any(|r| r == relay) {
            result.push(relay.into())
        }
    }
    Ok(result)
}
pub fn date(ts: u64) -> String {
    chrono::DateTime::from_timestamp(ts as i64, 0)
        .map(|d| d.to_rfc3339_opts(chrono::SecondsFormat::Secs, true))
        .unwrap_or_default()
}
pub fn decimal(v: &Value) -> Result<u64> {
    let raw = if let Some(s) = v.as_str() {
        s.to_owned()
    } else {
        v.to_string()
    };
    let (whole, frac) = raw.split_once('.').unwrap_or((&raw, ""));
    if frac.len() > 2
        || !frac.bytes().all(|b| b.is_ascii_digit())
        || !whole.bytes().all(|b| b.is_ascii_digit())
    {
        return Err("Enter a nonnegative amount with at most two decimal places.");
    }
    let base = whole
        .parse::<u64>()
        .ok()
        .filter(|n| *n <= LIMIT)
        .ok_or("Invalid amount.")?;
    Ok(base * 100
        + match frac.len() {
            0 => 0,
            1 => u64::from(frac.as_bytes()[0] - b'0') * 10,
            _ => frac.parse().map_err(|_| "Invalid amount.")?,
        })
}
pub fn main_units(minor: u64) -> f64 {
    minor as f64 / 100.0
}

#[derive(Default, Serialize, Deserialize, Clone)]
pub struct Rule {
    bracket: u64,
    amount: u64,
}
#[derive(Default, Serialize, Deserialize, Clone)]
pub struct Promo {
    code: String,
    discount: u64,
    bonus: u64,
    selected: String,
}
#[derive(Serialize, Deserialize, Clone)]
pub struct Policy {
    pub max_years: u64,
    pub transfer_digest: String,
    length: Vec<Rule>,
    rank: Vec<Rule>,
    promotions: Vec<Promo>,
}
impl Policy {
    pub fn parse(raw: &Value, previous: Option<&Self>) -> Result<Self> {
        let max_years = number(raw, "max_years", 1)?;
        if !(1..=100).contains(&max_years) {
            return Err("Choose between 1 and 100 years.");
        }
        let mut promotions = Vec::<Promo>::new();
        for p in array(&raw["promotions"])? {
            let code = key(p, "code")?.to_owned();
            let discount = decimal(&p["buyer_discount_percent"])?;
            let bonus = decimal(&p["referer_bonus_percent"])?;
            if code.len() > 64
                || code.contains('@')
                || code.contains(char::is_control)
                || promotions.iter().any(|c| c.code == code)
                || discount + bonus > 10000
            {
                return Err("Use unique codes and percentages totaling at most 100.");
            }
            let selected = match p["selected_referer"].as_str().unwrap_or("").trim() {
                "" => String::new(),
                value => local(value)?,
            };
            promotions.push(Promo {
                code,
                discount,
                bonus,
                selected,
            })
        }
        let transfer_digest = if raw["disable_transfers"] == true {
            String::new()
        } else if let Some(s) = raw["transfer_secret"]
            .as_str()
            .filter(|s| !s.trim().is_empty())
        {
            if s.len() > 256 {
                return Err("Transfer secret too long.");
            }
            digest(s)
        } else {
            previous
                .map(|p| p.transfer_digest.clone())
                .unwrap_or_default()
        };
        Ok(Self {
            max_years,
            transfer_digest,
            length: rules(&raw["char_count_cost"])?,
            rank: rules(&raw["rank_cost"])?,
            promotions,
        })
    }
    pub fn view(&self) -> Value {
        let rows = |rules: &[Rule]| {
            rules
                .iter()
                .map(|r| json!({"bracket":r.bracket,"amount":main_units(r.amount)}))
                .collect::<Vec<_>>()
        };
        json!({"max_years":self.max_years,"transfer_secret":"","transfers_enabled":!self.transfer_digest.is_empty(),"char_count_cost":rows(&self.length),"rank_cost":rows(&self.rank),"promotions":self.promotions.iter().map(|p|json!({"code":p.code,"buyer_discount_percent":main_units(p.discount),"referer_bonus_percent":main_units(p.bonus),"selected_referer":p.selected})).collect::<Vec<_>>()})
    }
}
fn array(v: &Value) -> Result<&[Value]> {
    if v.is_null() {
        return Ok(&[]);
    }
    v.as_array()
        .filter(|a| a.len() <= 100)
        .map(|a| a.as_slice())
        .ok_or("Invalid list or too many rules.")
}
fn rules(v: &Value) -> Result<Vec<Rule>> {
    array(v)?
        .iter()
        .map(|it| {
            Ok(Rule {
                bracket: number(it, "bracket", 0)?,
                amount: decimal(&it["amount"])?,
            })
        })
        .collect()
}
fn portion(minor: u64, bps: u64) -> u64 {
    let product = u128::from(minor) * u128::from(bps);
    let whole = product / 10000;
    let tail = product % 10000;
    (whole + u128::from(tail > 5000 || tail == 5000 && whole % 2 == 1)) as u64
}
#[derive(Serialize, Deserialize, Clone)]
pub struct Domain {
    pub id: String,
    pub wallet: String,
    pub currency: String,
    pub cost: u64,
    pub domain: String,
    pub time: u64,
    pub provider: String,
    #[serde(with = "payload")]
    pub config: Policy,
}
#[derive(Default, Serialize, Deserialize, Clone)]
pub struct Quote {
    pub amount: u64,
    pub years: u64,
    pub bonus: u64,
    pub reason: String,
    pub referer: String,
    pub discount: u64,
    pub flexible: bool,
}
impl Domain {
    pub fn quote(&self, name: &str, rank: Option<u64>, input: &Value) -> Result<Quote> {
        let years = number(input, "years", 1)?;
        if years == 0 || years > self.config.max_years {
            return Err("Unsupported number of years.");
        }
        if rank == Some(0) {
            return Err("Identifier unavailable.");
        }
        let mut price = self.cost;
        let mut reason = String::new();
        for r in &self.config.length {
            if name.len() as u64 <= r.bracket && r.amount > price {
                price = r.amount;
                reason = format!("{} characters", name.len())
            }
        }
        for r in &self.config.rank {
            if rank.is_some_and(|n| n <= r.bracket) && r.amount > price {
                price = r.amount;
                reason = format!("Top {} identifier", r.bracket)
            }
        }
        let total = price.checked_mul(years).ok_or("Price overflow.")?;
        let mut quote = Quote {
            amount: total,
            years,
            reason,
            ..Default::default()
        };
        let code = input["promo_code"].as_str().unwrap_or("").trim();
        let (code, referer) = code
            .split_once('@')
            .unwrap_or((code, input["referer"].as_str().unwrap_or("")));
        if let Some(p) = self.config.promotions.iter().find(|p| p.code == code) {
            quote.discount = p.discount;
            quote.amount -= portion(total, p.discount);
            quote.bonus = portion(total, p.bonus).min(quote.amount);
            quote.flexible = p.bonus > 0 && p.selected.is_empty();
            if p.bonus > 0 {
                if !p.selected.is_empty() {
                    quote.referer = p.selected.clone()
                } else if !referer.is_empty() {
                    quote.referer = local(referer)?
                }
            }
        }
        if free(name) {
            quote.amount = 0;
            quote.bonus = 0;
            quote.reason = "Free suffix".into();
        }
        Ok(quote)
    }
    pub fn public(&self) -> Value {
        json!({"id":self.id,"domain":self.domain,"currency":self.currency,"cost":main_units(self.cost),"max_years":self.config.max_years,"fiat_provider":self.provider})
    }
    pub fn view(&self) -> Value {
        let mut result = self.public();
        result["time"] = json!(date(self.time));
        result["wallet"] = json!(self.wallet);
        result["cost_extra"] = self.config.view();
        result
    }
    pub fn sats(&self, minor: u64) -> Result<u64> {
        if minor == 0 {
            return Ok(0);
        }
        let sats = if self.currency == "sats" {
            minor / 100
        } else {
            use crate::lnbits::extension::utils_currencies as c;
            c::fiat_to_sats(&c::Conversion {
                currency: self.currency.clone(),
                amount: main_units(minor),
            })
            .amount_sat
        };
        if sats == 0 || sats > LIMIT {
            return Err("Amount must convert to at least one sat and stay within the maximum.");
        }
        Ok(sats)
    }
}

#[derive(Default, Serialize, Deserialize, Clone)]
pub struct Detail {
    pub years: u64,
    pub currency: String,
    pub relays: Vec<String>,
    pub amount: u64,
    pub sats: u64,
    pub msat: u64,
    pub owner_secret: String,
    pub lock: String,
    pub transfer: String,
    pub paid: bool,
    pub claim_time: u64,
    pub bonus: u64,
    pub recipient: String,
    pub refund_hash: String,
    pub refund_bolt11: String,
    pub reason: String,
    pub allowed: bool,
    pub discount: u64,
    pub referer: String,
}
#[derive(Default, Serialize, Deserialize, Clone)]
pub struct Address {
    pub id: String,
    pub domain_id: String,
    pub wallet: String,
    pub local_part: String,
    pub buyer: String,
    pub pubkey: String,
    pub active: bool,
    pub expires_at: u64,
    pub time: u64,
    pub checked_at: u64,
    pub reimburse_amount: u64,
    pub state: String,
    pub provider: String,
    pub payment_hash: String,
    pub view: String,
    #[serde(with = "payload")]
    pub detail: Detail,
}
impl Address {
    pub fn live(&self, now: u64) -> bool {
        self.active && self.expires_at > now
    }
    pub fn visible(&self) -> Value {
        let d = &self.detail;
        json!({"id":self.id,"local_part":self.local_part,"domain_id":self.domain_id,"time":date(self.time),"pubkey":self.pubkey,"active":self.live(host::now()),"is_free":free(&self.local_part),"is_locked":!d.lock.is_empty(),"expires_at":if self.expires_at>0{Some(date(self.expires_at))}else{None},"reimburse_amount":self.reimburse_amount,"state":self.state,"promo_code_status":{"buyer_discount":main_units(d.discount),"allow_referer":d.allowed,"referer":d.referer},"extra":{"relays":d.relays,"price":main_units(d.amount),"price_in_sats":d.sats,"currency":d.currency,"years":d.years}})
    }
    pub fn matches_payment(&self, hash: &str, msat: i64) -> bool {
        !hash.is_empty()
            && self.payment_hash == hash
            && msat > 0
            && self.detail.msat == msat as u64
            && self.detail.msat.is_multiple_of(1000)
    }
    pub fn verify_event(&self, event: &Value) -> Result<()> {
        if event["extension"] != "nostrnames"
            || event["status"] != "success"
            || event["pending"] != false
            || event["extra"]["source_id"] != self.id
            || event["walletId"] != self.wallet
            || !self.matches_payment(
                event["paymentHash"].as_str().unwrap_or(""),
                event["amount"].as_i64().unwrap_or(0),
            )
        {
            return Err("Payment event mismatch.");
        }
        Ok(())
    }
    pub fn locked(&self) -> Result<()> {
        if !self.detail.lock.is_empty() {
            return Err("Address locked.");
        }
        Ok(())
    }
    pub fn transfer_key(&self, domain: &Domain, code: &str, action: &str) -> Result<String> {
        if self.domain_id != domain.id
            || domain.config.transfer_digest.is_empty()
            || !self.active
            || self.reimburse_amount != 0
        {
            return Err("Transfer unavailable.");
        }
        Ok(digest(&format!(
            "{}:{}:{}:{}:{}",
            domain.id, self.id, domain.config.transfer_digest, action, code
        )))
    }
}
mod payload {
    use serde::{Deserialize, Deserializer, Serialize, Serializer, de::DeserializeOwned};
    pub fn serialize<T: Serialize, S: Serializer>(value: &T, s: S) -> Result<S::Ok, S::Error> {
        s.serialize_str(&serde_json::to_string(value).map_err(serde::ser::Error::custom)?)
    }
    pub fn deserialize<'de, T: DeserializeOwned, D: Deserializer<'de>>(
        d: D,
    ) -> Result<T, D::Error> {
        let raw = String::deserialize(d)?;
        serde_json::from_str(&raw).map_err(serde::de::Error::custom)
    }
}
