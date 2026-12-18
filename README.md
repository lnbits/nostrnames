# Nostr Names

A Rust WASM migration of **[LNbits Nostr NIP-5](https://github.com/lnbits/nostrnip5/tree/3fed76aeec0afbe373da9479a13d927fc5dc09b0)** by leesalminen, dni, Vlad Stan and LNbits. Sell NIP-05 identities on a domain you control. Buyers can pay with Lightning, set a public key and relays, rotate keys or transfer an identity. Merchants can issue identities manually, configure promotions and offer optional Lightning addresses.

**Requires LNbits 1.8.0-rc1 or later.** Verified against [LNbits core b8e160f74de0118bc2e0e25f7b905000c059d0a8](https://github.com/lnbits/lnbits/commit/b8e160f74de0118bc2e0e25f7b905000c059d0a8). This extension uses core support for transactional name registration and invoice status checks. This is a fresh installation with separate storage. It does not import the Python database.

![Merchant dashboard with synthetic identities in light mode](docs/dashboard.png)

![Public name search in mobile dark mode](docs/signup.png)

## Set up a domain

1. Download `nostrnames-0.1.1.zip` and `SHA256SUMS` from the release. Run `shasum -a 256 -c SHA256SUMS` in the same folder. Install the verified runtime ZIP through the WASM extension manager on your development instance. GitHub's automatic source archives are for developers.
2. Approve the required permissions, activate the extension and enable it for your account. Open `/ext/nostrnames`, choose **Add domain**, select your receiving wallet and set a yearly price in whole sats or fiat. Check the spelling and wallet before saving. Both stay bound to the domain.
3. Copy the domain ID and configure the web server on that domain. For nginx, replace the example LNbits hostname and `DOMAIN_ID` in this location block. Preserve the query string and serve the JSON directly. Avoid stale caching when keys change.

```nginx
location = /.well-known/nostr.json {
    proxy_set_header Host lnbits.example.org;
    proxy_ssl_server_name on;
    proxy_pass https://lnbits.example.org/api/v1/ext/nostrnames/domain/DOMAIN_ID/nostr.json;
}
```

4. Use **Issue identity manually** to add a test public key and relay list. Activate the draft and check `https://your.domain/.well-known/nostr.json?name=alice`. A live identity returns the normalized name, public key and relays. Unavailable names return empty maps.
5. Share `/ext/nostrnames/signup/DOMAIN_ID` for guest checkout. Guests must save the recovery secret and rotation link. The extension stores only a digest of the secret. Share `/ext/nostrnames/account/DOMAIN_ID` for a signed-in buyer with a receiving wallet. Account checkout supports verified refund invoices, referral rewards and optional Lightning addresses.

## Prices, referrals and refunds

Edit a domain to set the maximum term, name length and popularity tiers, and promotions. The highest applicable yearly price wins. The server multiplies it by the term and applies the promotion using hundredths of the pricing unit and ties-to-even rounding. The combined discount and referral percentage may total at most 100. Amounts in sats are truncated to whole sats. Core converts fiat prices for Lightning at invoice time. An optional fiat checkout provider must already be enabled in core and selected for the domain. A suffix such as `.123456` qualifies for a free name. Rank zero reserves a name.

Before enabling referral bonuses, open **Advanced → Approve referral payouts** on the domain. The UI requests a separate grant on its wallet with a 1,000 sat maximum **per payment** and `external_allowed`. The host's own-wallet setting excludes other LNbits users. The extension creates each invoice for the selected referrer's verified wallet. It rejects the seller wallet and self-referrals by the same buyer. Check your grant and the largest possible award before offering a promotion.

Only a verified payment can activate a pending claim. If two invoices for the same name settle, one claim succeeds and the other records **Refund owed**. Open the chip and pay the buyer's reimbursement invoice from the seller wallet. Reopening it reuses a live invoice. After expiry the dashboard requests a buyer-scoped status check. Only a confirmed failure permits replacement. Pending or unavailable outcomes require review. A guest has no verified wallet for reimbursement. Agree on a manual refund or replacement identity with that buyer. Resolve outstanding payments and remove identities before deleting a domain.

The user schedule checks pending payments and refund credits each minute. A paid referral creates one durable operation. The schedule records its payment hash before sending, then reconciles an interrupted payment using its internal checking ID. The merchant can inspect `reward_state` via the recovery route below. If a grant was denied or an outcome remains in `review`, check the wallet history and receiver before taking any manual action. Uncertain payments are never automatically resent.

## Admin setup and permission scope

Visit `/ext/nostrnames/admin` as an LNbits administrator. Settings expose configuration flags and keep provider credentials write-only. Leave secret fields blank to retain them. Protect the instance database and its backups.

- For popularity tiers, configure a read-only Cloudflare Radar token or use **Bulk add identifiers** and paste one identifier per line. The UI validates the whole list before sending batches, skips blank lines and removes duplicates. Repeat an interrupted import to fill missing rows. A lower bucket number takes priority. Large Radar downloads require byte-range support if a single response would exceed the host limit.
- To provision Lightning addresses, approve only the trusted provider's public HTTPS origin under **Manage → Extension Permissions → Connect to external websites**. Enter that origin with no path, an LNURLp admin API key and one approved domain ID. Use a provider that recognizes the buyers' LNbits wallet IDs. Changing the origin clears the saved key. Buyers who signed in before setup should refresh their account checkout session.
- The extension encrypts the buyer wallet ID for the admin job with NIP-44. The job checks the active delivery, destination and approved domain before calling `/lnurlp/api/v1/links` with `X-API-KEY`. It verifies the link ID, username and wallet on updates and removal. Transfers replace queued work, deletion cancels unissued work and key rotation cannot change the payment destination.
- A lost provider response leaves the operation reserved and can temporarily prevent reassignment. Check the provider before retrying. To confirm a matching existing link, send `POST /provision` with `reconcile_id` set to the address ID and `link_id` set to the provider record ID. A mismatch or unconfirmed removal requires operator review. Reconcile outstanding links before changing the approved domain or endpoint.

| Permission | Purpose |
| --- | --- |
| `ext.storage.read`, `ext.storage.write`, `ext.storage.transaction` | Store private settings, claims, payment receipts and transfers atomically. |
| `ext.storage.read_public` | Read limited projections for cross-account name lists, rankings, proof digests, encrypted destinations and credit or delivery status. |
| `wallet.list` | Restrict domains and buyer profiles to the caller's receiving wallets. |
| `wallet.create_invoice_public`, `wallet.create_fiat_invoice_public` | Invoice a stored sale or buyer wallet with an owner-selected provider. |
| `wallet.invoice_status`, `utils.basic` | Check settlement, invoice hash and amount, and convert prices. |
| `wallet.pay_invoice_background`, `wallet.payments.refresh` | Pay and reconcile approved referral rewards. |
| `http.request` | Read Radar data from `https://api.cloudflare.com` and connect to a separately approved LNURLp origin. |
| `scheduler.user`, `scheduler.extension` | Run owner reconciliation and privileged provider work separately each minute. |

## API and client migration

Paths are relative to `/api/v1/ext/nostrnames`. Use LNbits account authentication on user and admin endpoints. The public domain routes execute in the seller's storage context. See [config.json](config.json) for all paths and [dev/test.mjs](dev/test.mjs) for example requests.

| Caller | Operations |
| --- | --- |
| Merchant | `GET /wallets`, `GET /domains`, `POST /domain`, `PUT /domain`, `GET` or `DELETE /domain/{id}`. |
| Merchant | Search `GET /addresses/paginated`. Issue a draft with `POST /domain/{id}/address`. Append `/{address_id}` for edits and deletion, then `/activate` (PUT), `/reimburse` (GET) or `/recover` (POST) for individual actions. |
| Public | `GET /domain/{id}/display`, `/search?q=alice&years=1`, `/payments/{payment_hash}` and `/nostr.json?name=alice` under the same domain prefix. |
| Guest | `POST /public/domain/{id}/address` with `local_part`, hex or npub `pubkey`, `years`, `create_invoice: true` and optional `relays`, `promo_code`, `referer` or `fiat_provider`. Use `PUT /domain/{id}/address/{address_id}/rotate` with `secret` and `pubkey`. |
| Buyer | Authenticated `POST /user/session` with an optional owned `wallet` issues an opaque buyer ID and a 15-minute proof. Issuing another invalidates the first proof. `GET /user/addresses` lists the account's identities. |
| Admin | `GET`, `POST` or `PUT /settings`, `GET /ranking/search?q=alice`, `PUT /ranking`, `PATCH` or `PUT /domain/ranking/{bucket}` and `POST /provision`. |

For an account purchase send `buyer` and `proof` in the JSON body of `POST /user/domain/{id}/address`. On that path plus `/{address_id}`, send the same proof with edits (PUT), deletion (POST to `/delete`) or an LNURLp request (POST or PUT to `/lnaddress`, with optional `min` and `max` in sats). The WASM host ignores DELETE bodies. No proof belongs in a URL.

For transfers set a domain transfer secret under **Advanced**. The account owner requests a single-use code by sending the proof in `POST /domain/{id}/address/{address_id}/transfer`. Use `PUT /domain/{id}/address/lock` with the resulting `transfer_code`. Submit the returned `lock_code` to `/unlock` to cancel or to `/transfer` with the recipient's opaque buyer ID in `new_owner_id`. Use PUT for both. The transfer code request changed from GET to POST to keep credentials in the body. Rotating the domain secret invalidates unused codes. Finish outstanding locks first.

The admin ranking PATCH now takes JSON such as `{"identifiers":"alice\nbob"}` in batches of up to 30 unique names. The pinned host rejects plain text before dispatch. The shipped adapter handles multiline paste and Radar refresh cursors. The guest recovery download changed from TXT to **CSV** through the approved parent bridge. Keep the CSV private. For Lightning payments the wallet shortcut copies the URI because the parent permits HTTP and HTTPS navigation. Public keys, QR codes and rotation links remain available inside the sandbox. Dialogs cover the extension frame below the LNbits header.

## Reproduce the checks

Use Rust 1.96.1, Node 24, Python 3.12 and uv. Use a disposable checkout of the required LNbits dev commit without production configuration. Set the following paths to local Git checkouts of the pinned projects. The [CI workflow](.github/workflows/ci.yml) shows each exact revision.

```sh
export LNBITS_CORE_PATH=/absolute/path/to/lnbits
export LNBITS_REGISTRY_PATH=/absolute/path/to/lnbits-extensions-wasm
export NOSTRNIP5_SOURCE=/absolute/path/to/nostrnip5
export LNURLP_SOURCE=/absolute/path/to/lnurlp
export RUSTUP_TOOLCHAIN=1.96.1
rustup toolchain install 1.96.1 --profile minimal --component rustfmt,clippy --target wasm32-wasip2
(cd "$LNBITS_CORE_PATH" && uv sync --locked && npm ci && npx playwright install chromium)
npm ci --ignore-scripts
make check
make package PYTHON="$LNBITS_CORE_PATH/.venv/bin/python"
make test-integration PYTHON="$LNBITS_CORE_PATH/.venv/bin/python"
```

- `make check` checks formatting, native and WASM Clippy with warnings denied, and locked Rust tests for prices, rounding, key formats, ownership, replay and invalid inputs.
- `make package` builds the precompiled Vue UI and component. It validates the runtime ZIP with [registry tooling](https://github.com/lnbits/lnbits-extensions-wasm/tree/f8fc89e69dd1ee6c6a90f42f33405ddf7cf25687) and writes `dist/SHA256SUMS`.
- `make test-integration` includes the Playwright suite. It installs the ZIP through LNbits on disposable SQLite and FakeWallet. It checks grants, reactivation, two accounts, payments, duplicate events, interrupted rewards, refunds, transfers and the reverse proxy. The tests use loopback ports 18151 (override with `NOSTRNAMES_TEST_PORT`) and 18191.
- The synthetic provider transport checks requests against [LNURLp](https://github.com/lnbits/lnurlp/tree/25b9ee9455bc635ba642bd40f6e9a4b01c9c3217) installed locally. Tests include queued transfers, deletion, address updates and a simulated timeout. Cloudflare and fiat conversion use fixtures. Live providers, fiat processor settlement and external DNS were not exercised.
- Compare the original and WASM screenshots under `dist/` for the dashboard, new domain form, domain editor, signup and rotation on desktop and mobile in light and dark modes. Browser tests also check bulk import, a readable invoice QR, payment confirmation, the recovery download, console errors and CSP.

## Release

Review visual comparisons and the successful main workflow. Tag the exact verified commit `v0.1.1`. The tag workflow verifies the runtime ZIP and passes that same ZIP and checksum file to the release job. Download the public assets anonymously and recheck the digest before distribution. Registration requires a compatible numbered LNbits release.

The original MIT license, contributor credits, templates and artwork are preserved. Bridge and WIT adaptations are credited in [THIRD_PARTY_LICENSE](THIRD_PARTY_LICENSE).
