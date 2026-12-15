use crate::{
    Result, host,
    lnbits::extension::{host as wit, nostr},
    model::{self, Address, key, number},
};
use serde_json::{Value, json};
use url::Url;
const RADAR: &str = "https://api.cloudflare.com/client/v4/radar/datasets";
const ADMIN: &str = "configuration";

fn load() -> Result<Value> {
    if host::exists_in("admin", ADMIN, None) {
        host::get("admin", ADMIN)
    } else {
        let keys = nostr::generate_keypair();
        Ok(
            json!({"id":ADMIN,"public_key":keys.public_key,"private_key":keys.private_key,"settings":"{}"}),
        )
    }
}
fn fields(admin: &Value) -> Result<Value> {
    serde_json::from_str(admin["settings"].as_str().ok_or("Settings unavailable.")?)
        .map_err(|_| "Invalid settings.")
}
fn view(s: &Value) -> Value {
    json!({"lnaddress_api_endpoint":s["lnaddress_api_endpoint"].as_str().unwrap_or(""),"approved_domain":s["approved_domain"].as_str().unwrap_or(""),"cloudflare_configured":s["cloudflare_access_token"].as_str().is_some_and(|s|!s.is_empty()),"lnaddress_configured":s["lnaddress_api_admin_key"].as_str().is_some_and(|s|!s.is_empty())})
}
pub fn settings(_: Value) -> Result {
    Ok(view(&fields(&load()?)?))
}
pub fn save_settings(input: Value) -> Result {
    let mut admin = load()?;
    let mut s = fields(&admin)?;
    let old = s["lnaddress_api_endpoint"]
        .as_str()
        .unwrap_or("")
        .to_owned();
    if let Some(raw) = input["lnaddress_api_endpoint"].as_str() {
        let origin = if raw.trim().is_empty() {
            String::new()
        } else {
            origin(raw)?
        };
        if old != origin {
            s["lnaddress_api_admin_key"] = json!("")
        }
        s["lnaddress_api_endpoint"] = json!(origin);
    }
    for k in ["cloudflare_access_token", "lnaddress_api_admin_key"] {
        if let Some(secret) = input[k].as_str().filter(|s| !s.is_empty()) {
            if secret.len() > 512 || !secret.bytes().all(|b| b.is_ascii_graphic()) {
                return Err("Invalid API key.");
            }
            s[k] = json!(secret);
        }
        if input[format!("clear_{k}")] == true {
            s[k] = json!("")
        }
    }
    if let Some(domain) = input["approved_domain"].as_str() {
        if !domain.is_empty()
            && (!domain.starts_with("dom_")
                || !domain
                    .bytes()
                    .all(|b| b.is_ascii_alphanumeric() || b == b'_'))
        {
            return Err("Invalid approved domain ID.");
        }
        s["approved_domain"] = json!(domain);
    }
    if view(&s)["lnaddress_configured"] == true
        && (key(&s, "approved_domain").is_err() || key(&s, "lnaddress_api_endpoint").is_err())
    {
        return Err("Set a trusted domain ID and HTTPS origin first.");
    }
    admin["settings"] = json!(s.to_string());
    host::set("admin", &admin)?;
    Ok(view(&s))
}
pub fn origin(raw: &str) -> Result<String> {
    let url = Url::parse(raw.trim()).map_err(|_| "Invalid HTTPS origin.")?;
    let host = url.domain().ok_or("Invalid HTTPS host.")?;
    if url.scheme() != "https"
        || url.path() != "/"
        || url.query().is_some()
        || url.fragment().is_some()
        || !url.username().is_empty()
        || url.password().is_some()
        || host.ends_with(".local")
        || host.ends_with(".localhost")
        || host.ends_with(".internal")
    {
        return Err("Use a public HTTPS origin with no path or credentials.");
    }
    model::domain(host)?;
    Ok(url.origin().ascii_serialization())
}
pub fn seal(wallet: &str, buyer: &str) -> Result<(String, String)> {
    let Some(public) = host::public("admin", ADMIN)? else {
        return Ok(Default::default());
    };
    let keys = nostr::generate_keypair();
    let encrypted = nostr::nip44_encrypt(&nostr::Encrypt {
        private_key: keys.private_key,
        public_key: key(&public, "public_key")?.into(),
        plaintext: json!({"wallet":wallet,"buyer":buyer}).to_string(),
    });
    Ok((keys.public_key, encrypted.ciphertext))
}
pub fn enqueue(a: &Address, low: u64, high: u64, tx: &str) -> Result<()> {
    if !a.active || a.buyer.is_empty() {
        return Err("Unknown recipient.");
    }
    host::set_in(
        "delivery",
        &json!({"id":a.id,"domain_id":a.domain_id,"handle":a.local_part,"buyer":a.buyer,"low":low,"high":high,"expires_at":a.expires_at,"version":host::id("job"),"channel":a.domain_id}),
        Some(tx),
    )
}
pub fn provision(_: Value) -> Result {
    provision_all(Value::Null)
}
pub fn provision_all(_: Value) -> Result {
    if !host::exists_in("admin", ADMIN, None) {
        return Ok(json!({"processed":0}));
    }
    let mut admin = load()?;
    let mut s = fields(&admin)?;
    if view(&s)["lnaddress_configured"] != true {
        return Ok(json!({"processed":0}));
    }
    let domain = key(&s, "approved_domain")?;
    let offset = s["offset"].as_u64().unwrap_or(0) as u32;
    let jobs = host::public_page("delivery", domain, 8, offset)?;
    s["offset"] = json!(if jobs.len() < 8 { 0 } else { offset + 8 });
    admin["settings"] = json!(s.to_string());
    host::set("admin", &admin)?;
    let mut processed = 0;
    for job in &jobs {
        if job["domain_id"] == s["approved_domain"]
            && job["expires_at"].as_u64().unwrap_or(0) > host::now()
            && send(&admin, &s, job)?
        {
            processed += 1
        }
    }
    Ok(json!({"processed":processed}))
}
fn send(admin: &Value, s: &Value, job: &Value) -> Result<bool> {
    let id = key(job, "id")?;
    let endpoint = origin(key(s, "lnaddress_api_endpoint")?)?;
    let mut record = if host::exists_in("provisioning", id, None) {
        host::get::<Value>("provisioning", id)?
    } else {
        json!({"id":id,"version":"","state":"","link_id":"","endpoint":endpoint})
    };
    if record["state"] == "sending"
        || record["version"] == job["version"]
        || record["endpoint"] != endpoint
    {
        return Ok(false);
    }
    let profile = key(job, "buyer")?;
    let dest = host::public("buyers", profile)?.ok_or("Missing destination.")?;
    if dest["dest_box"] == "" {
        return Ok(false);
    }
    let clear = nostr::nip44_decrypt(&nostr::Decrypt {
        private_key: key(admin, "private_key")?.into(),
        public_key: key(&dest, "dest_key")?.into(),
        ciphertext: key(&dest, "dest_box")?.into(),
    });
    let payload: Value =
        serde_json::from_str(&clear.plaintext).map_err(|_| "Invalid destination.")?;
    let wallet = key(&payload, "wallet")?;
    if payload["buyer"] != profile || dest["wallet_hash"] != model::digest(wallet) {
        return Err("Invalid destination.");
    }
    let handle = key(job, "handle")?;
    let link = record["link_id"].as_str().unwrap_or("");
    let mut url = format!("{endpoint}/lnurlp/api/v1/links");
    let method = if link.is_empty() {
        "POST"
    } else {
        url.push('/');
        url.push_str(link);
        "PUT"
    };
    let body = json!({"description":format!("Lightning Address for NIP05 {handle}"),"wallet":wallet,"min":job["low"],"max":job["high"],"comment_chars":255,"username":handle,"zaps":true});
    record["version"] = job["version"].clone();
    record["state"] = json!("sending");
    host::set("provisioning", &record)?;
    let response = wit::http_request(&wit::HttpRequestOptions {
        url,
        method: method.into(),
        headers: vec![
            ("Content-Type".into(), "application/json".into()),
            (
                "X-API-KEY".into(),
                key(s, "lnaddress_api_admin_key")?.into(),
            ),
        ],
        body: Some(body.to_string()),
    });
    let result: Value =
        serde_json::from_str(&response.body).map_err(|_| "Unconfirmed provider result.")?;
    let key = key(&result, "id")?;
    if !(200..300).contains(&response.status_code)
        || !key
            .bytes()
            .all(|b| b.is_ascii_alphanumeric() || matches!(b, b'_' | b'-'))
        || result["username"] != handle
        || result["wallet"] != wallet
        || method == "PUT" && record["link_id"] != key
    {
        return Err("Unconfirmed provider result.");
    }
    record["state"] = json!("confirmed");
    record["link_id"] = json!(key);
    host::set("provisioning", &record)?;
    Ok(true)
}
pub fn get_rank(name: &str) -> Result<Option<u64>> {
    Ok(host::public("ranks", name)?.and_then(|r| r["rank"].as_u64()))
}
pub fn rank(input: Value) -> Result {
    let name = model::local(key(&input, "q")?)?;
    Ok(get_rank(&name)?.map_or(Value::Null, |rank| json!({"name":name,"rank":rank})))
}
pub fn set_rank(input: Value) -> Result {
    let name = model::local(key(&input, "name")?)?;
    let rank = number(&input, "rank", u64::MAX)?;
    if rank > 1000000 {
        return Err("Invalid ranking.");
    }
    host::set("ranks", &json!({"id":name,"rank":rank}))?;
    Ok(json!({"name":name,"rank":rank}))
}
pub fn import_rows(input: Value) -> Result {
    let bucket = number(&input, "bucket", u64::MAX)?;
    let raw = input["identifiers"]
        .as_str()
        .ok_or("Expected one identifier per line.")?;
    let rows = names(raw, false)?;
    store(&rows, bucket)?;
    Ok(json!({"count":rows.len()}))
}
pub fn names(raw: &str, include_host: bool) -> Result<Vec<String>> {
    let mut unique = std::collections::BTreeSet::new();
    for row in raw.lines().map(str::trim).filter(|s| !s.is_empty()) {
        if let Ok(name) = model::local(row) {
            if include_host {
                unique.insert(name.split('.').next().unwrap_or("").to_owned());
            }
            unique.insert(name);
        } else if !include_host {
            return Err("Invalid identifier.");
        }
    }
    unique.remove("");
    Ok(unique.into_iter().collect())
}
fn store(rows: &[String], bucket: u64) -> Result<()> {
    if rows.len() > 30 || bucket > 1000000 {
        return Err("Use one to thirty identifiers per batch.");
    }
    for row in rows {
        if get_rank(row)?.is_none_or(|old| old > bucket) {
            host::set("ranks", &json!({"id":row,"rank":bucket}))?
        }
    }
    Ok(())
}
pub fn refresh(input: Value) -> Result {
    let top = number(&input, "bucket", u64::MAX)?;
    if top == 0 || top > 1000000 {
        return Err("Invalid ranking.");
    }
    let s = fields(&load()?)?;
    let token = key(&s, "cloudflare_access_token")?;
    let page = number(&input, "page", 0)? as usize;
    let offset = number(&input, "offset", 0)? as usize;
    let meta = radar(token, "?limit=12&datasetType=RANKING_BUCKET", None)?;
    let catalog: Value =
        serde_json::from_str(&meta.body).map_err(|_| "Invalid Cloudflare dataset list.")?;
    let mut datasets = catalog["result"]["datasets"]
        .as_array()
        .ok_or("Missing Cloudflare datasets.")?
        .iter()
        .filter(|d| d["meta"]["top"].as_u64().is_some_and(|n| n > 0 && n <= top))
        .collect::<Vec<_>>();
    datasets.sort_by_key(|d| d["meta"]["top"].as_u64());
    let Some(dataset) = datasets.get(page) else {
        return Ok(json!({"done":true,"count":0}));
    };
    let alias = key(dataset, "alias")?;
    if !alias
        .bytes()
        .all(|b| b.is_ascii_alphanumeric() || matches!(b, b'_' | b'-'))
    {
        return Err("Invalid dataset identifier.");
    }
    let start = number(&input, "start", 0)?;
    if start > 100_000_000 {
        return Err("Invalid dataset offset.");
    }
    let result = radar(token, &format!("/{alias}"), Some(start))?;
    let partial = result.status_code == 206;
    let mut next_bytes = None;
    let mut raw = result.body.as_str();
    if partial {
        let range = result
            .headers
            .iter()
            .find(|(k, _)| k.eq_ignore_ascii_case("content-range"))
            .map(|(_, v)| v)
            .ok_or("Missing range.")?;
        if !range.starts_with(&format!("bytes {start}-")) {
            return Err("Dataset range mismatch.");
        }
        let total = range
            .rsplit('/')
            .next()
            .and_then(|v| v.parse::<u64>().ok())
            .ok_or("Invalid range.")?;
        if start + (raw.len() as u64) < total {
            let n = raw.rfind('\n').ok_or("Missing dataset line.")? + 1;
            raw = &raw[..n];
            next_bytes = Some(start + n as u64);
        }
    } else if start != 0 {
        return Err("Provider ignored range.");
    }
    let names = names(raw, true)?;
    let end = (offset.saturating_add(30)).min(names.len());
    if offset > end {
        return Err("Invalid dataset offset.");
    }
    store(
        &names[offset..end],
        dataset["meta"]["top"].as_u64().ok_or("Bad dataset.")?,
    )?;
    let (page, start, offset) = if end < names.len() {
        (page, start, end)
    } else if let Some(next) = next_bytes {
        (page, next, 0)
    } else {
        (page + 1, 0, 0)
    };
    Ok(
        json!({"done":page>=datasets.len(),"page":page,"start":start,"offset":offset,"count":end.min(30)}),
    )
}
fn radar(token: &str, path: &str, start: Option<u64>) -> Result<wit::HttpResponseData> {
    let mut headers = vec![("Authorization".into(), format!("Bearer {token}"))];
    if let Some(n) = start {
        headers.push(("Range".into(), format!("bytes={n}-{}", n + 8191)))
    }
    let response = wit::http_request(&wit::HttpRequestOptions {
        method: "GET".into(),
        url: format!("{RADAR}{path}"),
        headers,
        body: None,
    });
    if !matches!(response.status_code, 200 | 206) {
        return Err("Cloudflare request failed.");
    }
    Ok(response)
}
