use crate::{
    model::{self, *},
    provider,
};
use serde_json::json;
fn domain_fixture() -> Domain {
    let config=Policy::parse(&json!({"max_years":5,"transfer_secret":"private-owner-value","char_count_cost":[{"bracket":3,"amount":40},{"bracket":4,"amount":30}],"rank_cost":[{"bracket":1000,"amount":70}],"promotions":[{"code":"SAVE","buyer_discount_percent":25,"referer_bonus_percent":10,"selected_referer":"friend"}]}),None).unwrap();
    Domain {
        id: "domain".into(),
        domain: "example.test".into(),
        wallet: "wallet".into(),
        currency: "sats".into(),
        cost: 1000,
        config,
        time: 1000,
        provider: String::new(),
    }
}
fn addr() -> Address {
    Address {
        id: "id".into(),
        domain_id: "domain".into(),
        wallet: "wallet".into(),
        active: true,
        expires_at: 100,
        payment_hash: "payment".into(),
        detail: Detail {
            msat: 10000,
            ..Default::default()
        },
        ..Default::default()
    }
}
#[test]
fn syntax_and_local_parts() {
    assert_eq!(local(" Alice@host ").unwrap(), "alice");
    for invalid in [".", "_", "x x", "", "name#", "https://host"] {
        assert!(local(invalid).is_err())
    }
    assert!(free("abc.123456"));
    assert!(!free("abc.12345"));
    for host in [
        "localhost",
        "127.0.0.1",
        "https://service.test",
        "service..test",
    ] {
        assert!(model::domain(host).is_err())
    }
}
#[test]
fn pubkeys_and_relays() {
    let npub =
        bech32::encode::<bech32::Bech32>(bech32::Hrp::parse("npub").unwrap(), &[1; 32]).unwrap();
    assert_eq!(pubkey(&npub).unwrap(), "01".repeat(32));
    assert!(pubkey(&npub[2..]).is_err());
    assert!(pubkey("abc").is_err());
    assert!(pubkey(&"g".repeat(64)).is_err());
    assert!(relays(&json!({"relays":["https://host"]})).is_err());
    assert!(relays(&json!({"relays":["wss://user@host"]})).is_err());
    assert_eq!(
        relays(&json!({"relays":["ws://host","ws://host"]}))
            .unwrap()
            .len(),
        1
    )
}
#[test]
fn highest_premium_before_years_and_promotions() {
    let d = domain_fixture();
    let q = d
        .quote(
            "abc",
            Some(500),
            &json!({"years":2,"promo_code":"SAVE@attacker","amount":0}),
        )
        .unwrap();
    assert_eq!(q.amount, 10500);
    assert_eq!(q.bonus, 1400);
    assert_eq!(q.referer, "friend");
    assert!(!q.flexible);
    assert_eq!(d.quote("ab", None, &json!({})).unwrap().amount, 4000);
    assert_eq!(d.quote("abcd", None, &json!({})).unwrap().amount, 3000);
    assert_eq!(d.quote("abc.123456", None, &json!({})).unwrap().amount, 0);
    assert!(d.quote("abc", Some(0), &json!({})).is_err());
    for y in [0, 6] {
        assert!(d.quote("abc", None, &json!({"years":y})).is_err())
    }
}
#[test]
fn fixed_point_and_rounding_boundaries() {
    assert_eq!(decimal(&json!("0.01")).unwrap(), 1);
    assert_eq!(decimal(&json!("15.9")).unwrap(), 1590);
    for bad in [json!(-1), json!(1.001), json!("1e100"), json!(null)] {
        assert!(decimal(&bad).is_err())
    }
    let d = domain_fixture();
    assert_eq!(d.sats(199).unwrap(), 1);
    assert!(d.sats(99).is_err());
    assert_eq!(d.sats(0).unwrap(), 0);
}
#[test]
fn configuration_rejects_bad_totals_and_duplicate_codes() {
    let p = json!({"code":"x","buyer_discount_percent":70,"referer_bonus_percent":30});
    assert!(Policy::parse(&json!({"promotions":[p,p]}), None).is_err());
    assert!(Policy::parse(&json!({"promotions":[{"code":"x","buyer_discount_percent":70,"referer_bonus_percent":30.01}]}),None).is_err());
    assert!(Policy::parse(&json!({"max_years":101}), None).is_err());
}
#[test]
fn policy_roundtrip_and_private_fields() {
    let d = domain_fixture();
    let encoded = serde_json::to_string(&d).unwrap();
    let loaded: Domain = serde_json::from_str(&encoded).unwrap();
    assert_eq!(loaded.config.max_years, 5);
    assert!(!loaded.view().to_string().contains("private-owner-value"));
    assert!(loaded.public().get("wallet").is_none());
    assert!(!loaded.public().to_string().contains("SAVE"));
}
#[test]
fn transfer_codes_bound_to_state_domain_and_action() {
    let d = domain_fixture();
    let mut a = addr();
    let token = a.transfer_key(&d, "code", "transfer").unwrap();
    assert_ne!(token, a.transfer_key(&d, "code", "lock").unwrap());
    assert_ne!(token, a.transfer_key(&d, "other", "transfer").unwrap());
    a.detail.lock = "locked".into();
    assert!(a.locked().is_err());
    a.domain_id = "other".into();
    assert!(a.transfer_key(&d, "code", "transfer").is_err());
    assert!(a.live(99));
    assert!(!a.live(100))
}
#[test]
fn payment_must_match_source_direction_hash_wallet_and_units() {
    let a = addr();
    let event = json!({"extension":"nostrnames","walletId":"wallet","pending":false,"status":"success","paymentHash":"payment","amount":10000,"extra":{"source_id":"id"}});
    assert!(a.verify_event(&event).is_ok());
    for (k, v) in [
        ("extension", json!("other")),
        ("amount", json!(-10000)),
        ("amount", json!(10)),
        ("walletId", json!("elsewhere")),
        ("pending", json!(true)),
        ("status", json!("failed")),
        ("paymentHash", json!("other")),
        ("extra", json!({"source_id":"elsewhere"})),
    ] {
        let mut bad = event.clone();
        bad[k] = v;
        assert!(a.verify_event(&bad).is_err())
    }
}
#[test]
fn safe_origins_and_cloudflare_names() {
    for bad in [
        "http://domain.test",
        "https://127.0.0.1",
        "https://name:pw@domain.test",
        "https://domain.test/path",
        "https://domain.test?token",
    ] {
        assert!(provider::origin(bad).is_err())
    }
    assert_eq!(
        provider::origin("https://example.test/").unwrap(),
        "https://example.test"
    );
    assert_eq!(
        provider::names("Hello.test\nhello.TEST\n", true).unwrap(),
        ["hello", "hello.test"]
    );
    assert!(provider::names("x\n<xx>\n", false).is_err())
}

#[test]
fn promotion_rounds_half_cent_to_even() {
    let mut d = domain_fixture();
    d.config=Policy::parse(&json!({"promotions":[{"code":"HALF","buyer_discount_percent":50,"referer_bonus_percent":0}]}), None).unwrap();
    let offer = json!({"promo_code":"HALF"});
    for (cost, net) in [(101, 51), (103, 51), (105, 53), (107, 53)] {
        d.cost = cost;
        assert_eq!(d.quote("name", None, &offer).unwrap().amount, net)
    }
}

#[test]
fn stale_and_unpaid_activation_guards_precede_storage() {
    let mut a = addr();
    a.state = "draft".into();
    assert!(crate::payments::activate(&mut a, false).is_err());
    a.active = false;
    assert!(crate::payments::activate(&mut a, true).is_err());
    a.state = "pending".into();
    assert!(crate::payments::activate(&mut a, false).is_err());
    a.detail.paid = true;
    assert!(crate::payments::activate(&mut a, true).is_err());
}

#[test]
fn oversized_and_invalid_rankings_never_start_writing() {
    let rows = (0..31)
        .map(|i| format!("name{i}"))
        .collect::<Vec<_>>()
        .join("\r\n");
    for data in [
        json!({"bucket":1,"identifiers":rows}),
        json!({"bucket":1000001,"identifiers":"bob"}),
        json!({"bucket":4,"identifiers":"alice\nbob@example.org"}),
    ] {
        assert!(provider::import_rows(data).is_err());
    }
    assert_eq!(
        provider::names("  alice\r\nBob\n ALICE \n", false).unwrap(),
        ["alice", "bob"]
    );
}
