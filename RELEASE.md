# Nostr Names v0.1.2 development prerelease

Referral setup now waits for the wallet grant before navigation. An expired reimbursement invoice can be replaced only after the buyer wallet confirms failure. Pending and ambiguous results stay blocked.

No additional permissions. Review referral grants and LNURLp access. Testing used synthetic DNS responses and a fixed exchange rate. Live fiat settlement was not tested.

Requires LNbits **1.8.0-rc1** with the development host APIs. Tested on [LNbits dev 1e19454393](https://github.com/lnbits/lnbits/commit/1e19454393f2f3b8479ec2decd1e1ff636c20ea8) with FakeWallet. Earlier builds with the same version may lack required APIs.

Verify `nostrnames-0.1.2.zip` against `SHA256SUMS`. Data from the original Python extension [LNbits Nostr NIP-5](https://github.com/lnbits/nostrnip5/tree/3fed76aeec0afbe373da9479a13d927fc5dc09b0) is not imported.
