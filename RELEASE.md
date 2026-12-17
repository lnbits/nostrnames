# Nostr Names 0.1.1

A Rust WASM migration of [LNbits Nostr NIP-5](https://github.com/lnbits/nostrnip5/tree/3fed76aeec0afbe373da9479a13d927fc5dc09b0) by leesalminen, dni, Vlad Stan and LNbits. Sell NIP-05 identities with Lightning, manage keys and relay lists, import pricing tiers, reward referrals and optionally provision Lightning addresses with LNURLp.

This patch raises the minimum LNbits version to **1.8.0-rc1** for transactional name registration and invoice status checks. Tested against core [b8e160f74](https://github.com/lnbits/lnbits/commit/b8e160f74de0118bc2e0e25f7b905000c059d0a8). Fresh installs only.

Verify `nostrnames-0.1.1.zip` against `SHA256SUMS`. See the [README](https://github.com/lnbits/nostrnames/blob/v0.1.1/README.md) for reverse proxy setup, optional per-wallet grants and LNURLp permissions. API clients must use the new route prefix, JSON ranking batches and buyer proofs in POST bodies. Guest recovery downloads use CSV.

Tests use FakeWallet, a local LNURLp instance, synthetic Cloudflare responses and a fixed exchange rate. External services and live fiat settlement were not tested.
