# Nostr Names 0.1.0

A Rust WASM migration of [LNbits Nostr NIP-5](https://github.com/lnbits/nostrnip5/tree/3fed76aeec0afbe373da9479a13d927fc5dc09b0) by leesalminen, dni, Vlad Stan and LNbits. Sell NIP-05 identities with Lightning, manage keys and relay lists, import pricing tiers, reward referrals and optionally provision Lightning addresses with LNURLp.

**Requires [LNbits dev e3a66e8035a8708cae1614312dadfe57cd26d21e](https://github.com/lnbits/lnbits/commit/e3a66e8035a8708cae1614312dadfe57cd26d21e).** The released 1.7.1 lacks storage transactions and invoice status. Fresh installs only.

Verify `nostrnames-0.1.0.zip` against `SHA256SUMS`. See the [README](https://github.com/lnbits/nostrnames/blob/v0.1.0/README.md) for reverse proxy setup, optional per-wallet grants and LNURLp permissions. API clients must use the new route prefix, JSON ranking batches and buyer proofs in POST bodies. Guest recovery downloads use CSV.

Tests use FakeWallet, a local LNURLp instance, synthetic Cloudflare responses and a fixed exchange rate. External services and live fiat settlement were not tested.
