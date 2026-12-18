mod api;
mod host;
mod model;
mod payments;
mod provider;
#[cfg(test)]
mod tests;
use serde_json::{Value, json};
wit_bindgen::generate!({path:"wasm/nostrnames.wit",world:"nostrnames",generate_all});
struct Extension;
type Result<T = Value> = std::result::Result<T, &'static str>;
fn run(input: String, action: &str, f: fn(Value) -> Result) -> String {
    let reply = serde_json::from_str(&input)
        .map_err(|_| "Invalid JSON.")
        .and_then(f);
    let (status, body) = match reply {
        Ok(v) => (
            if matches!(action, "buy" | "buy-user" | "create-domain" | "issue") {
                201
            } else {
                200
            },
            v,
        ),
        Err(detail) => (
            match detail {
                "Record not found." => 404,
                "Access denied." => 403,
                "Identifier unavailable." | "Operation already reserved." => 409,
                _ => 400,
            },
            json!({"detail":detail}),
        ),
    };
    if matches!(action, "record-payment" | "recover" | "provision-all") {
        return body.to_string();
    }
    let mut headers = json!({"Cache-Control":"no-store"});
    if action == "lookup" {
        headers["Access-Control-Allow-Origin"] = json!("*");
        headers["Access-Control-Allow-Methods"] = json!("GET,OPTIONS");
    }
    json!({"status":status,"body":body,"headers":headers}).to_string()
}
impl Guest for Extension {
    fn wallets(input: String) -> String {
        run(input, "wallets", api::wallets)
    }
    fn domains(input: String) -> String {
        run(input, "domains", api::domains)
    }
    fn create_domain(input: String) -> String {
        run(input, "create-domain", api::create_domain)
    }
    fn update_domain(input: String) -> String {
        run(input, "update-domain", api::update_domain)
    }
    fn domain(input: String) -> String {
        run(input, "domain", api::domain)
    }
    fn delete_domain(input: String) -> String {
        run(input, "delete-domain", api::delete_domain)
    }
    fn lookup(input: String) -> String {
        run(input, "lookup", api::lookup)
    }
    fn display(input: String) -> String {
        run(input, "display", api::display)
    }
    fn search(input: String) -> String {
        run(input, "search", api::search)
    }
    fn check(input: String) -> String {
        run(input, "check", payments::check)
    }
    fn addresses(input: String) -> String {
        run(input, "addresses", api::addresses)
    }
    fn paginated(input: String) -> String {
        run(input, "paginated", api::paginated)
    }
    fn issue(input: String) -> String {
        run(input, "issue", api::issue)
    }
    fn edit(input: String) -> String {
        run(input, "edit", api::edit)
    }
    fn delete(input: String) -> String {
        run(input, "delete", api::delete)
    }
    fn activate(input: String) -> String {
        run(input, "activate", api::activate)
    }
    fn check_credit(input: String) -> String {
        run(input, "check-credit", payments::check_credit)
    }
    fn refund(input: String) -> String {
        run(input, "refund", payments::refund)
    }
    fn retry(input: String) -> String {
        run(input, "retry", payments::retry)
    }
    fn display_address(input: String) -> String {
        run(input, "display-address", api::display_address)
    }
    fn rotate(input: String) -> String {
        run(input, "rotate", api::rotate)
    }
    fn session(input: String) -> String {
        run(input, "session", api::session)
    }
    fn my_addresses(input: String) -> String {
        run(input, "my-addresses", api::my_addresses)
    }
    fn buy_user(input: String) -> String {
        run(input, "buy-user", api::buy_user)
    }
    fn buy(input: String) -> String {
        run(input, "buy", api::buy)
    }
    fn edit_user(input: String) -> String {
        run(input, "edit-user", api::edit_user)
    }
    fn delete_user(input: String) -> String {
        run(input, "delete-user", api::delete_user)
    }
    fn code(input: String) -> String {
        run(input, "code", api::code)
    }
    fn lock(input: String) -> String {
        run(input, "lock", api::lock)
    }
    fn unlock(input: String) -> String {
        run(input, "unlock", api::unlock)
    }
    fn transfer(input: String) -> String {
        run(input, "transfer", api::transfer)
    }
    fn lnaddress(input: String) -> String {
        run(input, "lnaddress", api::lnaddress)
    }
    fn settings(input: String) -> String {
        run(input, "settings", provider::settings)
    }
    fn save_settings(input: String) -> String {
        run(input, "save-settings", provider::save_settings)
    }
    fn refresh(input: String) -> String {
        run(input, "refresh", provider::refresh)
    }
    fn import_rows(input: String) -> String {
        run(input, "import-rows", provider::import_rows)
    }
    fn rank(input: String) -> String {
        run(input, "rank", provider::rank)
    }
    fn set_rank(input: String) -> String {
        run(input, "set-rank", provider::set_rank)
    }
    fn provision(input: String) -> String {
        run(input, "provision", provider::provision)
    }
    fn recover(input: String) -> String {
        run(input, "recover", payments::recover)
    }
    fn record_payment(input: String) -> String {
        run(input, "record-payment", payments::record_payment)
    }
    fn provision_all(input: String) -> String {
        run(input, "provision-all", provider::provision_all)
    }
}
export!(Extension);
