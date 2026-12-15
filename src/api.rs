use crate::{
    Result, host,
    lnbits::extension::{host as wit, utils_currencies as currencies},
    model::{
        self, Address, Detail, Domain, Policy, decimal, digest, key, local, main_units, number,
    },
    payments, provider,
};
use serde_json::{Value, json};

pub fn wallets(_: Value) -> Result {
    Ok(
        json!({"wallets":host::wallets(),"currencies":currencies::list_currencies().currencies,"providers":wit::list_fiat_providers().providers}),
    )
}
pub fn domains(input: Value) -> Result {
    let filters = if let Some(wallet) = input["wallet"].as_str() {
        json!({"wallet":wallet})
    } else {
        json!({})
    };
    let rows = host::page::<Domain>("domains", filters, "time", 1000, 0, None)?;
    Ok(json!(rows.iter().map(Domain::view).collect::<Vec<_>>()))
}
pub fn domain(input: Value) -> Result {
    Ok(load(&input)?.view())
}
pub fn display(input: Value) -> Result {
    Ok(load(&input)?.public())
}
pub fn create_domain(input: Value) -> Result {
    save(input, None)
}
pub fn update_domain(input: Value) -> Result {
    let old: Domain = host::get("domains", key(&input, "id")?)?;
    save(input, Some(old))
}
fn save(input: Value, old: Option<Domain>) -> Result {
    let wallet = if let Some(old) = &old {
        old.wallet.clone()
    } else {
        key(&input, "wallet")?.to_owned()
    };
    if !host::wallets().iter().any(|w| w["value"] == wallet) {
        return Err("Access denied.");
    }
    let name = if let Some(old) = &old {
        old.domain.clone()
    } else {
        model::domain(key(&input, "domain")?)?
    };
    if old.is_none()
        && !host::page::<Value>("domains", json!({"domain":name}), "id", 1, 0, None)?.is_empty()
    {
        return Err("Domain already exists.");
    }
    let unit = key(&input, "currency")?;
    let currency = if matches!(unit, "sat" | "sats") {
        "sats".to_owned()
    } else {
        let code = unit.to_ascii_uppercase();
        if !currencies::list_currencies().currencies.contains(&code) {
            return Err("Unsupported currency.");
        }
        code
    };
    let provider = input["fiat_provider"]
        .as_str()
        .unwrap_or("")
        .trim()
        .to_owned();
    if !provider.is_empty()
        && (currency == "sats" || !wit::list_fiat_providers().providers.contains(&provider))
    {
        return Err("Unavailable fiat provider.");
    }
    let cost = decimal(&input["cost"])?;
    if currency == "sats" && !cost.is_multiple_of(100) {
        return Err("Use whole satoshis.");
    }
    let row = Domain {
        id: old
            .as_ref()
            .map(|d| d.id.clone())
            .unwrap_or_else(|| host::id("dom")),
        wallet,
        currency,
        domain: name,
        cost,
        time: old.as_ref().map(|d| d.time).unwrap_or_else(host::now),
        config: Policy::parse(&input["cost_extra"], old.as_ref().map(|d| &d.config))?,
        provider,
    };
    if let Some(old) = &old
        && old.config.transfer_digest != row.config.transfer_digest
        && !host::page::<Value>(
            "addresses",
            json!({"domain_id":row.id,"locked":true}),
            "id",
            1,
            0,
            None,
        )?
        .is_empty()
    {
        return Err("Finish locked transfers before changing the transfer secret.");
    }
    host::ensure_job()?;
    host::set("domains", &row)?;
    Ok(row.view())
}
pub fn delete_domain(input: Value) -> Result {
    let domain = load(&input)?;
    host::transaction(|tx| {
        if !host::page::<Value>(
            "addresses",
            json!({"domain_id":domain.id}),
            "id",
            1,
            0,
            Some(tx),
        )?
        .is_empty()
        {
            return Err("Remove identities before deleting this domain.");
        }
        host::remove("domains", &domain.id, tx)?;
        Ok(json!({"success":true,"message":"Deleted"}))
    })
}
fn load(input: &Value) -> Result<Domain> {
    host::get("domains", key(input, "domain_id")?)
}
pub fn address(input: &Value) -> Result<Address> {
    let item: Address = host::get("addresses", key(input, "address_id")?)?;
    if item.domain_id != key(input, "domain_id")? {
        return Err("Record not found.");
    }
    Ok(item)
}
pub fn persist(item: &Address, tx: Option<&str>) -> Result<()> {
    let mut row = serde_json::to_value(item).map_err(|_| "Invalid address.")?;
    let mut public = item.visible();
    // Keep the cross-account view free of payment and recovery information.
    public["extra"] = json!({"relays":item.detail.relays,"years":item.detail.years});
    public
        .as_object_mut()
        .ok_or("Invalid address.")?
        .retain(|k, _| !matches!(k.as_str(), "reimburse_amount" | "promo_code_status"));
    row["view"] = json!(public.to_string());
    row["locked"] = json!(!item.detail.lock.is_empty());
    host::set_in("addresses", &row, tx)
}
pub fn addresses(input: Value) -> Result {
    Ok(paginated(input)?["data"].take())
}
pub fn paginated(input: Value) -> Result {
    let mut filters = json!({});
    for (field, query) in [
        ("domain_id", "domainId"),
        ("local_part", "localPart"),
        ("pubkey", "pubkey"),
    ] {
        if let Some(raw) = input[query].as_str().filter(|s| !s.is_empty()) {
            filters[field] = json!(raw);
        }
    }
    if let Some(active) = input["active"].as_str() {
        filters["active"] = json!(active.parse::<bool>().map_err(|_| "Invalid filter.")?)
    }
    if input.get("reimburseAmount").is_some() {
        filters["reimburse_amount"] = json!(number(&input, "reimburseAmount", 0)?)
    }
    let sort = match input["sortby"].as_str().unwrap_or("time") {
        "handle" | "local_part" => "local_part",
        "status" | "active" => "active",
        "refund" | "reimburse_amount" => "reimburse_amount",
        "pubkey" => "pubkey",
        _ => "time",
    };
    let limit = number(&input, "limit", 1000)?;
    let result = wit::storage_get_paginated(&wit::StoragePaginatedRequest {
        table: "addresses".into(),
        filters_json: filters.to_string(),
        search: input["search"]
            .as_str()
            .unwrap_or("")
            .chars()
            .take(256)
            .collect(),
        search_fields: vec!["local_part".into(), "pubkey".into()],
        sort_by: sort.into(),
        descending: input["direction"] != "asc",
        limit: if limit == 0 {
            1000
        } else {
            limit.min(1000) as u32
        },
        offset: number(&input, "offset", 0)?
            .try_into()
            .map_err(|_| "Invalid offset.")?,
        tx_id: None,
    });
    let rows: Vec<Address> =
        serde_json::from_str(&result.rows_json).map_err(|_| "Invalid addresses.")?;
    Ok(json!({"data":rows.iter().map(Address::visible).collect::<Vec<_>>(),"total":result.total}))
}
pub fn claim(domain: &str, name: &str) -> String {
    format!("{domain}:{name}")
}
pub fn active(domain: &str, name: &str, tx: Option<&str>) -> Result<Option<Address>> {
    let id = claim(domain, name);
    if !host::exists_in("claims", &id, tx) {
        return Ok(None);
    }
    let row: Value = host::get_in("claims", &id, tx)?;
    let a: Address = host::get_in("addresses", key(&row, "address_id")?, tx)?;
    if a.domain_id != domain || a.local_part != name {
        return Err("Invalid claim.");
    }
    Ok(a.live(host::now()).then_some(a))
}
pub fn lookup(input: Value) -> Result {
    let id = key(&input, "domain_id")?;
    if let Ok(name) = key(&input, "name").and_then(local)
        && let Some(a) = active(id, &name, None)?
    {
        return Ok(
            json!({"names":{(a.local_part):a.pubkey},"relays":{(a.pubkey):a.detail.relays}}),
        );
    }
    Ok(json!({"names":{},"relays":{}}))
}
pub fn search(input: Value) -> Result {
    let d = load(&input)?;
    let Ok(raw) = key(&input, "q") else {
        return Ok(json!({"identifier":"","available":false}));
    };
    let name = local(raw)?;
    let rank = provider::get_rank(&name)?;
    if rank == Some(0) || active(&d.id, &name, None)?.is_some() {
        return Ok(json!({"identifier":name,"available":false}));
    }
    let q = d.quote(&name, rank, &input)?;
    let suffix = (0..4).find_map(|_| {
        let bytes = host::id("free")
            .bytes()
            .fold(0u32, |acc, b| acc.wrapping_mul(257).wrapping_add(b.into()));
        let end = format!("{:06}", bytes % 1000000);
        active(&d.id, &format!("{name}.{end}"), None)
            .ok()?
            .is_none()
            .then_some(end)
    });
    Ok(
        json!({"identifier":name,"free_identifier_number":suffix,"available":true,"price":main_units(q.amount),"price_in_sats":d.sats(q.amount)?,"currency":d.currency,"price_reason":q.reason}),
    )
}
pub fn session(input: Value) -> Result {
    let mut rows = host::page::<Value>("buyers", json!({}), "id", 1, 0, None)?;
    let existing = rows.pop().unwrap_or_default();
    let wallet = input["wallet"].as_str().or(existing["wallet"].as_str());
    let selected = host::wallets()
        .into_iter()
        .find(|w| wallet.is_none_or(|id| w["value"] == id))
        .ok_or("Access denied.")?;
    let wallet = key(&selected, "value")?;
    let id = existing["id"]
        .as_str()
        .map(str::to_owned)
        .unwrap_or_else(|| host::id("buyer"));
    // Refresh the account proof in the user's own partition. Only its digest
    // crosses into domain storage, never the wallet or a core account token.
    let proof = format!("{}{}", host::id("proof"), host::id("part"));
    let (dest_key, dest_box) = provider::seal(wallet, &id)?;
    let until = host::now() + 900;
    host::set(
        "buyers",
        &json!({"id":id,"wallet":wallet,"wallet_hash":digest(wallet),"proof_hash":digest(&proof),"valid_until":until,"dest_key":dest_key,"dest_box":dest_box}),
    )?;
    Ok(json!({"buyer":id,"proof":proof,"valid_until":until,"wallet":wallet}))
}
fn profile(input: &Value) -> Result<String> {
    let id = key(input, "buyer")?;
    let row = host::public("buyers", id)?.ok_or("Access denied.")?;
    if row["valid_until"].as_u64().unwrap_or(0) <= host::now()
        || row["proof_hash"] != digest(key(input, "proof")?)
    {
        return Err("Access denied.");
    }
    Ok(id.to_owned())
}
pub fn my_addresses(input: Value) -> Result {
    let Some(me) = host::page::<Value>("buyers", json!({}), "id", 1, 0, None)?.pop() else {
        return Ok(json!([]));
    };
    let mut rows = vec![];
    for item in host::public_page("addresses", key(&me, "id")?, 1000, 0)? {
        let mut result: Value =
            serde_json::from_str(key_unbounded(&item, "view")?).map_err(|_| "Invalid identity.")?;
        result["active"] =
            json!(item["active"] == true && item["expires_at"].as_u64().unwrap_or(0) > host::now());
        if input["active"]
            .as_str()
            .is_some_and(|s| s.parse::<bool>().ok() != result["active"].as_bool())
            || input["localPart"]
                .as_str()
                .is_some_and(|s| result["local_part"] != s)
        {
            continue;
        }
        rows.push(result)
    }
    Ok(json!(rows))
}
fn key_unbounded<'a>(input: &'a Value, k: &str) -> Result<&'a str> {
    input[k].as_str().ok_or("Invalid data.")
}
pub fn issue(input: Value) -> Result {
    let d = load(&input)?;
    let buyer =
        if let Some(existing) = host::page::<Value>("buyers", json!({}), "id", 1, 0, None)?.pop() {
            key(&existing, "id")?.to_owned()
        } else {
            key(&session(json!({"wallet":d.wallet}))?, "buyer")?.into()
        };
    order(input, buyer, true)
}
pub fn buy_user(input: Value) -> Result {
    let id = profile(&input)?;
    order(input, id, false)
}
pub fn buy(input: Value) -> Result {
    if input.get("buyer").is_some() {
        return buy_user(input);
    }
    order(input, String::new(), false)
}
fn order(input: Value, buyer: String, manual: bool) -> Result {
    let d = load(&input)?;
    let name = local(key(&input, "local_part")?)?;
    if active(&d.id, &name, None)?.is_some() {
        return Err("Identifier unavailable.");
    }
    let pk = model::pubkey(key(&input, "pubkey")?)?;
    let q = d.quote(&name, provider::get_rank(&name)?, &input)?;
    let sats = d.sats(q.amount)?;
    let secret = if buyer.is_empty() {
        format!(
            "nostr_nip_5_rotation_secret_{}{}",
            host::id("key"),
            host::id("key")
        )
    } else {
        String::new()
    };
    let free = model::free(&name);
    if free && !buyer.is_empty() {
        let rows = host::page::<Address>(
            "addresses",
            json!({"domain_id":d.id,"buyer":buyer,"active":true}),
            "id",
            1000,
            0,
            None,
        )?;
        if rows
            .iter()
            .any(|a| a.live(host::now()) && model::free(&a.local_part))
        {
            return Err("A free identity already exists.");
        }
    }
    let mut recipient = String::new();
    let mut bonus = 0;
    if q.bonus > 0 && !q.referer.is_empty() {
        let referral = active(&d.id, &q.referer, None)?.ok_or("Invalid referrer.")?;
        if referral.buyer.is_empty()
            || referral.buyer == buyer
            || host::public("buyers", &referral.buyer)?
                .is_none_or(|r| r["wallet_hash"] == digest(&d.wallet))
        {
            return Err("Referrer wallet unavailable.");
        }
        recipient = referral.buyer;
        bonus = if q.bonus < 100 && d.currency == "sats" {
            0
        } else {
            d.sats(q.bonus)?.min(sats)
        };
    }
    let provider = input["fiat_provider"].as_str().unwrap_or("").to_owned();
    if !provider.is_empty() && provider != d.provider {
        return Err("Invalid fiat provider.");
    }
    let invoicing = !manual && sats > 0 && input["create_invoice"] == true;
    let mut a = Address {
        id: host::id("addr"),
        domain_id: d.id.clone(),
        local_part: name,
        buyer,
        pubkey: pk,
        time: host::now(),
        wallet: d.wallet.clone(),
        provider,
        state: if invoicing { "issuing" } else { "draft" }.into(),
        detail: Detail {
            owner_secret: if secret.is_empty() {
                String::new()
            } else {
                digest(&secret)
            },
            years: q.years,
            relays: model::relays(&input)?,
            currency: d.currency.clone(),
            amount: q.amount,
            sats,
            msat: sats * 1000,
            recipient,
            bonus,
            reason: q.reason,
            discount: q.discount,
            allowed: q.flexible,
            referer: q.referer,
            ..Default::default()
        },
        ..Default::default()
    };
    let mut request = None;
    if !manual && sats == 0 {
        payments::activate(&mut a, false)?
    } else {
        persist(&a, None)?;
        if invoicing {
            request = Some(payments::invoice(&mut a, &d)?)
        }
    }
    let mut result = a.visible();
    result["payment_hash"] = json!(if a.payment_hash.is_empty() {
        None
    } else {
        Some(a.payment_hash)
    });
    result["payment_request"] = json!(request);
    if !secret.is_empty() {
        result["rotation_secret"] = json!(secret);
    }
    Ok(result)
}
pub fn activate(input: Value) -> Result {
    let mut a = address(&input)?;
    if a.state != "draft" {
        return Err("Only drafts can be activated manually.");
    }
    payments::activate(&mut a, false)?;
    Ok(a.visible())
}
pub fn display_address(input: Value) -> Result {
    let a = address(&input)?;
    if !a.live(host::now()) {
        return Err("Record not found.");
    }
    Ok(json!({"local_part":a.local_part,"pubkey":a.pubkey}))
}
pub fn rotate(input: Value) -> Result {
    let mut a = address(&input)?;
    a.locked()?;
    if !a.live(host::now())
        || a.detail.owner_secret.is_empty()
        || digest(key(&input, "secret")?) != a.detail.owner_secret
    {
        return Err("Access denied.");
    }
    a.pubkey = model::pubkey(key(&input, "pubkey")?)?;
    persist(&a, None)?;
    Ok(json!(true))
}
fn owned(input: &Value) -> Result<Address> {
    let a = address(input)?;
    if a.buyer != profile(input)? {
        return Err("Access denied.");
    }
    a.locked()?;
    Ok(a)
}
pub fn edit_user(input: Value) -> Result {
    owned(&input)?;
    edit(input)
}
pub fn edit(input: Value) -> Result {
    let mut a = address(&input)?;
    a.locked()?;
    if input.get("pubkey").is_some() {
        a.pubkey = model::pubkey(key(&input, "pubkey")?)?
    }
    if input.get("relays").is_some() {
        a.detail.relays = model::relays(&input)?
    }
    persist(&a, None)?;
    Ok(a.visible())
}
pub fn delete_user(input: Value) -> Result {
    owned(&input)?;
    delete(input)
}
pub fn delete(input: Value) -> Result {
    let a = address(&input)?;
    a.locked()?;
    if matches!(a.state.as_str(), "pending" | "issuing" | "refund") || a.reimburse_amount != 0 {
        return Err("Resolve the pending payment first.");
    }
    host::transaction(|tx| {
        let c = claim(&a.domain_id, &a.local_part);
        if host::exists_in("claims", &c, Some(tx))
            && host::get_in::<Value>("claims", &c, Some(tx))?["address_id"] == a.id
        {
            host::remove("claims", &c, tx)?;
        }
        if host::exists_in("delivery", &a.id, Some(tx)) {
            provider::retire(&a, tx)?
        }
        host::remove("addresses", &a.id, tx)?;
        Ok(json!({"success":true}))
    })
}
pub fn code(input: Value) -> Result {
    let mut a = owned(&input)?;
    let d = load(&input)?;
    if !a.live(host::now()) {
        return Err("Identifier unavailable.");
    }
    let code = format!("{}.{}{}", a.id, host::id("move"), host::id("token"));
    a.detail.transfer = a.transfer_key(&d, &code, "transfer")?;
    persist(&a, None)?;
    Ok(json!({"transfer_code":code}))
}
pub fn lock(input: Value) -> Result {
    move_identity(input, "lock")
}
pub fn unlock(input: Value) -> Result {
    move_identity(input, "unlock")
}
pub fn transfer(input: Value) -> Result {
    move_identity(input, "transfer")
}
fn move_identity(input: Value, action: &str) -> Result {
    let d = load(&input)?;
    let locking = action == "lock";
    let secret = key(
        &input,
        if locking {
            "transfer_code"
        } else {
            "lock_code"
        },
    )?;
    let (id, _) = secret.split_once('.').ok_or("Access denied.")?;
    let mut a: Address = host::get("addresses", id)?;
    if !a.live(host::now()) && action != "unlock" {
        return Err("Identifier unavailable.");
    }
    if locking {
        a.locked()?;
        if a.detail.transfer != a.transfer_key(&d, secret, "transfer")? {
            return Err("Access denied.");
        }
        let code = format!("{}.{}{}", a.id, host::id("lock"), host::id("token"));
        a.detail.lock = a.transfer_key(&d, &code, "lock")?;
        a.detail.transfer.clear();
        persist(&a, None)?;
        return Ok(json!({"lock_code":code}));
    }
    if a.detail.lock != a.transfer_key(&d, secret, "lock")? {
        return Err("Access denied.");
    }
    if action == "transfer" {
        let new_id = key(&input, "new_owner_id")?;
        if host::public("buyers", new_id)?.is_none() {
            return Err("Unknown recipient.");
        }
        a.buyer = new_id.into();
        a.detail.owner_secret.clear();
    }
    a.detail.lock.clear();
    host::transaction(|tx| {
        persist(&a, Some(tx))?;
        if action == "transfer" {
            provider::enqueue(&a, 1, 10000000, tx)?
        }
        Ok(json!({"success":true}))
    })
}
pub fn lnaddress(input: Value) -> Result {
    let a = owned(&input)?;
    if !a.live(host::now()) {
        return Err("Identifier unavailable.");
    }
    let min = number(&input, "min", 1)?;
    let max = number(&input, "max", 10000000)?;
    if min == 0 || min > max || max > 10000000 {
        return Err("Invalid limits.");
    }
    let dest = host::public("buyers", &a.buyer)?.ok_or("Access denied.")?;
    if input["wallet"]
        .as_str()
        .is_some_and(|v| dest["wallet_hash"] != digest(v))
        || dest["dest_box"] == ""
    {
        return Err("Refresh your wallet session after provisioning is enabled.");
    }
    host::transaction(|tx| provider::enqueue(&a, min, max, tx))?;
    Ok(json!({"success":true,"message":"Lightning address update queued."}))
}
