use crate::{
    Result, api, host,
    lnbits::extension::{host as wit, utils_lightning as lightning},
    model::{Address, Domain, digest, key, main_units},
    provider,
};
use serde_json::{Value, json};

pub fn invoice(a: &mut Address, d: &Domain) -> Result<String> {
    let memo = format!(
        "NIP-05 {}@{} for {} years",
        a.local_part, d.domain, a.detail.years
    );
    let (hash, request, msat) = if a.provider.is_empty() {
        // Convert from the authoritative domain quote once. Bind the exact sat
        // amount to the source before issuing the Lightning invoice.
        host::invoice(&a.id, a.detail.sats, "sat", &memo)?
    } else {
        let inv = wit::create_fiat_invoice_public(&wit::FiatInvoiceRequest {
            source_id: a.id.clone(),
            currency: d.currency.clone(),
            amount: main_units(a.detail.amount),
            memo,
        });
        if inv.fiat_provider != a.provider || inv.amount_msat <= 0 || inv.amount_msat % 1000 != 0 {
            return Err("Invalid checkout.");
        }
        (
            inv.payment_hash,
            inv.payment_request,
            inv.amount_msat as u64,
        )
    };
    bind(a, &hash, msat)?;
    Ok(request)
}
fn bind(a: &mut Address, hash: &str, msat: u64) -> Result<()> {
    if a.state != "issuing"
        || !a.payment_hash.is_empty()
        || msat == 0
        || (!a.provider.is_empty() && msat > i64::MAX as u64)
        || a.provider.is_empty() && msat != a.detail.msat
    {
        return Err("Invalid invoice binding.");
    }
    a.payment_hash = hash.to_owned();
    a.detail.msat = msat;
    a.detail.sats = msat / 1000;
    a.state = "pending".into();
    host::transaction(|tx| {
        if host::exists_in("receipts", hash, Some(tx)) {
            return Err("Operation already reserved.");
        }
        host::set_in("receipts", &json!({"id":hash,"address_id":a.id}), Some(tx))?;
        api::persist(a, Some(tx))
    })
}
pub fn activate(a: &mut Address, paid: bool) -> Result<()> {
    if a.active || a.detail.paid || a.state != if paid { "pending" } else { "draft" } {
        return Err("Operation already reserved.");
    }
    a.locked()?;
    let now = host::now();
    host::transaction(|tx| {
        let d: Domain = host::get_in("domains", &a.domain_id, Some(tx))?;
        if a.wallet != d.wallet {
            return Err("Access denied.");
        }
        let previous: Address = if a.detail.sats == 0 && !paid {
            a.clone()
        } else {
            host::get_in("addresses", &a.id, Some(tx))?
        };
        if a.state != previous.state || previous.payment_hash != a.payment_hash {
            return Err("Operation already reserved.");
        }
        a.detail.paid = paid;
        if api::active(&d.id, &a.local_part, Some(tx))?.is_some() {
            if !paid {
                return Err("Identifier unavailable.");
            }
            a.state = "refund".into();
            a.reimburse_amount = a.detail.sats;
            return api::persist(a, Some(tx));
        }
        a.active = true;
        a.state = "active".into();
        a.detail.claim_time = now;
        a.expires_at = now + a.detail.years * 365 * 86400;
        let c = api::claim(&d.id, &a.local_part);
        host::set_in("claims", &json!({"id":c,"address_id":a.id}), Some(tx))?;
        api::persist(a, Some(tx))?;
        if !a.buyer.is_empty() {
            provider::enqueue(a, 1, 10000000, tx)?;
        }
        if paid && a.detail.bonus > 0 && !a.detail.recipient.is_empty() {
            let amount = a.detail.bonus.min(a.detail.sats);
            host::set_in(
                "bonuses",
                &json!({"id":a.id,"wallet":a.wallet,"address_id":a.id,"target":a.detail.recipient,"amount":amount,"hash":"","state":"ready"}),
                Some(tx),
            )?;
        }
        Ok(())
    })
}
fn settle(a: &mut Address) -> Result<()> {
    if a.state != "pending" {
        return Ok(());
    }
    let result = host::status(&a.payment_hash, &a.id);
    if !a.matches_payment(&a.payment_hash, result.amount_msat) {
        return Err("Payment mismatch.");
    }
    if result.failed && !result.pending && !result.paid {
        a.state = "failed".into();
        return api::persist(a, None);
    }
    if result.paid && !result.pending && !result.failed {
        activate(a, true)?;
    }
    Ok(())
}

pub fn record_payment(evt: Value) -> Result {
    let source = key(&evt["extra"], "source_id")?;
    let hash = key(&evt, "paymentHash")?;
    if source.starts_with("buyer_") {
        let buyer: Value = host::get("buyers", source)?;
        let receipt = host::status(hash, source);
        if receipt.paid
            && !receipt.failed
            && !receipt.pending
            && receipt.amount_msat > 0
            && evt["amount"] == receipt.amount_msat
            && evt["extension"] == "nostrnames"
            && evt["pending"] == false
            && evt["status"] == "success"
            && evt["walletId"] == buyer["wallet"]
        {
            host::set("credits", &json!({"id":hash,"paid":true}))?;
        }
        return Ok(json!({"ok":true}));
    }
    let mut a: Address = host::get("addresses", source)?;
    if a.state == "issuing" {
        let status = host::status(hash, &a.id);
        if status.paid
            && !status.failed
            && !status.pending
            && status.amount_msat > 0
            && evt["amount"] == status.amount_msat
            && evt["walletId"] == a.wallet
            && evt["extension"] == "nostrnames"
            && evt["status"] == "success"
            && evt["pending"] == false
        {
            bind(&mut a, hash, status.amount_msat as u64)?
        }
    }
    a.verify_event(&evt)?;
    settle(&mut a)?;
    Ok(json!({"ok":true}))
}
pub fn check(input: Value) -> Result {
    let hash = key(&input, "payment_hash")?;
    let row: Value = host::get("receipts", hash)?;
    let mut a: Address = host::get("addresses", key(&row, "address_id")?)?;
    if a.domain_id != key(&input, "domain_id")? || a.payment_hash != hash {
        return Err("Record not found.");
    }
    settle(&mut a)?;
    Ok(
        json!({"paid":a.detail.paid,"active":a.live(host::now()),"refund_owed":a.reimburse_amount>0,"state":a.state}),
    )
}
// The buyer owns the incoming invoice. A caller cannot supply a payment
// outcome: core verifies its extension, buyer owner and source before reading it.
pub fn check_credit(input: Value) -> Result {
    let source = key(&input, "buyer_id")?;
    let hash = key(&input, "payment_hash")?;
    if hash.len() != 64 || !hash.bytes().all(|b| b.is_ascii_hexdigit()) {
        return Err("Invalid invoice hash.");
    }
    let status = host::status(hash, source);
    let paid = final_credit(&status)?;
    if !paid && host::exists_in("credits", hash, None) {
        let saved: Value = host::get("credits", hash)?;
        if saved["paid"] == true {
            return Ok(json!({"ok":true}));
        }
    }
    host::set("credits", &json!({"id":hash,"paid":paid}))?;
    Ok(json!({"ok":true}))
}

fn final_credit(status: &wit::InvoiceStatusResponse) -> Result<bool> {
    if status.pending || status.paid == status.failed || status.amount_msat <= 0 {
        return Err("Refund status is uncertain. Check the buyer wallet before retrying.");
    }
    Ok(status.paid)
}

pub fn refund(input: Value) -> Result {
    let mut a = api::address(&input)?;
    if a.reimburse_amount == 0 || a.state != "refund" || !a.detail.paid || a.buyer.is_empty() {
        return Err("No verified wallet refund available.");
    }
    let previous = a.detail.refund_hash.clone();
    if !previous.is_empty() {
        if refunded(&mut a)? {
            return Ok(json!({"paid":true}));
        }
        let invoice = lightning::decode_invoice(&lightning::Bolt11Request {
            bolt11: a.detail.refund_bolt11.clone(),
        });
        if invoice.payment_hash.as_deref() != Some(&previous)
            || invoice.amount_msat != a.reimburse_amount.checked_mul(1000)
        {
            return Err("Refund invoice mismatch.");
        }
        if invoice.expires_at.ok_or("Missing invoice expiry.")? > host::now() {
            return Ok(refund_view(&a));
        }
        // Expiry alone cannot prove non-payment. Ask the buyer's partition
        // for an authoritative terminal result before replacing this invoice.
        if !failed_credit(host::public("credits", &previous)?.as_ref()) {
            return Ok(json!({"check_credit":a.buyer,"payment_hash":previous}));
        }
    }
    let (hash, bolt, _) =
        host::invoice(&a.buyer, a.reimburse_amount, "sat", "NIP-05 reimbursement")?;
    // Only expose the new invoice if this obligation is still current.
    host::transaction(|tx| {
        let mut current: Address = host::get_in("addresses", &a.id, Some(tx))?;
        if current.state != "refund"
            || current.detail.refund_hash != previous
            || current.buyer != a.buyer
            || current.reimburse_amount != a.reimburse_amount
            || !current.detail.paid
            || (!previous.is_empty()
                && !failed_credit(host::public_in("credits", &previous, Some(tx))?.as_ref()))
        {
            return Err("Refund changed. Reopen the reimbursement.");
        }
        current.detail.refund_hash = hash;
        current.detail.refund_bolt11 = bolt;
        api::persist(&current, Some(tx))?;
        Ok(refund_view(&current))
    })
}

fn failed_credit(credit: Option<&Value>) -> bool {
    credit.is_some_and(|row| row["paid"] == false)
}

fn refund_view(a: &Address) -> Value {
    json!({"address_id":a.id,"payment_hash":a.detail.refund_hash,"payment_request":a.detail.refund_bolt11})
}

fn refunded(a: &mut Address) -> Result<bool> {
    if !a.detail.refund_hash.is_empty()
        && host::public("credits", &a.detail.refund_hash)?.is_some_and(|r| r["paid"] == true)
    {
        a.state = "refunded".into();
        a.reimburse_amount = 0;
        api::persist(a, None)?;
        return Ok(true);
    }
    Ok(false)
}
pub fn retry(input: Value) -> Result {
    let mut a = api::address(&input)?;
    settle(&mut a)?;
    if a.state == "refund" {
        refunded(&mut a)?;
    }
    let mut result = a.visible();
    if host::exists_in("bonuses", &a.id, None) {
        result["reward_state"] = host::get::<Value>("bonuses", &a.id)?["state"].clone();
    }
    Ok(result)
}
pub fn recover(_: Value) -> Result {
    // All reads are private to the scheduled user. External effects run
    // after activation commits and consume one durable operation per sale.
    // Advance the queue even when a host status call fails. Old unpaid
    // invoices and unresolved guest refunds must not starve newer orders.
    for state in ["pending", "refund"] {
        for mut a in host::page::<Address>(
            "addresses",
            json!({"state":state}),
            "checked_at",
            3,
            0,
            None,
        )? {
            a.checked_at = host::now();
            api::persist(&a, None)?;
            if state == "pending" {
                settle(&mut a)?;
            } else {
                refunded(&mut a)?;
            }
        }
    }
    for mut job in host::page::<Value>("bonuses", json!({"state":"ready"}), "id", 3, 0, None)? {
        reward(&mut job)?;
    }
    for mut job in host::page::<Value>("bonuses", json!({"state":"sending"}), "id", 1, 0, None)? {
        reconcile(&mut job)?;
    }
    Ok(json!({"ok":true}))
}
fn reward(job: &mut Value) -> Result<()> {
    let target = key(job, "target")?.to_owned();
    let wallet = key(job, "wallet")?.to_owned();
    let amount = job["amount"]
        .as_u64()
        .filter(|n| *n > 0)
        .ok_or("Invalid reward.")?;
    let recipient = host::public("buyers", &target)?.ok_or("Unknown recipient.")?;
    if recipient["wallet_hash"] == digest(&wallet) {
        return Err("Invalid referrer wallet.");
    }
    let (hash, bolt, _) = host::invoice(&target, amount, "sat", "NIP-05 referral reward")?;
    if host::public("buyers", &target)?.as_ref() != Some(&recipient) {
        return Err("Recipient changed.");
    }
    job["hash"] = json!(hash);
    job["state"] = json!("sending");
    host::set("bonuses", job)?;
    let result = wit::pay_invoice(&wit::PayRequest {
        wallet_id: wallet,
        payment_request: bolt,
        max_sat: Some(amount),
        description: "NIP-05 referral reward".into(),
        extra: vec![],
    });
    if result.ok
        && result.payment_hash.as_deref() == Some(&hash)
        && result.amount_msat == amount * 1000
        && result.status.as_deref() == Some("success")
        && result.success
        && !result.pending
    {
        job["state"] = json!("paid");
        host::set("bonuses", job)?;
    }
    Ok(())
}
fn reconcile(job: &mut Value) -> Result<()> {
    let expected = key(job, "hash")?.to_owned();
    let checking = format!("internal_{expected}");
    // Even a lookup can fail without a payment record. Keep it reserved
    // for manual review instead of ever automatically resending.
    job["state"] = json!("review");
    host::set("bonuses", job)?;
    let p = wit::refresh_payment(&wit::RefreshPaymentRequest {
        wallet_id: key(job, "wallet")?.into(),
        checking_id: checking.clone(),
    });
    if p.checking_id == checking
        && p.payment_hash == expected
        && job["amount"].as_u64().and_then(|a| a.checked_mul(1000)) == Some(p.amount_msat)
        && p.success
        && p.status == "success"
        && !p.pending
    {
        job["state"] = json!("paid");
        host::set("bonuses", job)?;
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn renewal_requires_terminal_failure() {
        let mut status = wit::InvoiceStatusResponse {
            paid: false,
            pending: true,
            failed: false,
            amount_msat: 1000,
        };
        assert!(final_credit(&status).is_err());
        status.pending = false;
        assert!(final_credit(&status).is_err());
        status.failed = true;
        assert_eq!(final_credit(&status), Ok(false));
        status.paid = true;
        assert!(final_credit(&status).is_err());
        status.failed = false;
        assert_eq!(final_credit(&status), Ok(true));
        assert!(!failed_credit(None));
        assert!(!failed_credit(Some(&json!({}))));
        assert!(!failed_credit(Some(&json!({"paid":true}))));
        assert!(failed_credit(Some(&json!({"paid":false}))));
    }
}
