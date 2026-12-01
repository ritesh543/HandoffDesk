# GenLayer Studionet

Contract `0xCb33f7A41D00e130220EA143F2aDb2e13FDb14e4` on chain ID `61999`.
Deployed through GenLayer Studio's hosted RPC with a disposable, faucet-funded test account. The deployed source matches the SHA-256 fingerprint in the bundled report. [Open in Studio](https://studio.genlayer.com/contracts?import-contract=0xCb33f7A41D00e130220EA143F2aDb2e13FDb14e4) · [View in Explorer](https://explorer-studio.genlayer.com/address/0xCb33f7A41D00e130220EA143F2aDb2e13FDb14e4)

## Finalized demonstration

- [Contract deployment](https://explorer-studio.genlayer.com/tx/0xbd9098d6d82f0d3c683a80033ab6b0f20cd4355de7b6e5f4e127380925176261)
- [Brief creation](https://explorer-studio.genlayer.com/tx/0xd0eab80de5e318a6dbe896b3eadad8531c38b883f64e90d0549f6f1e45b8982a)
- [Incomplete handoff receipt](https://explorer-studio.genlayer.com/tx/0x2989f7d6e5899c064a900b57bfab252b31ae2140114094c378c0d7b27192bc0b)
- [Complete handoff receipt](https://explorer-studio.genlayer.com/tx/0x2212da342eb56aacf25d1fe3433c7931673e0d24cd6d62f8c825aa80f79fd69d)

[Complete receipt and record data](../verification/studionet.json)

## Replay the deployment

Use Node 22.12 or later and run `npm ci`. The first command deploys a fresh copy and runs the bundled cases. The second reads the checked-in deployment and compares contract code, records, fingerprints and receipts.

```sh
node scripts/studionet-demo.mjs local-deployment
npm run verify:live
```

The demo script creates a disposable wallet and saves transaction progress in its output directory. Keep `wallet.private.json` local. Re-run with the same output directory to resume, or add `--deploy-only` after the directory argument for deployment alone. In an environment that requires an HTTPS proxy, Node 24 can use `node --use-env-proxy` for both scripts.

To deploy using the Studio editor, upload `contracts/handoff_desk.py`, open it and select Deploy. The constructor takes no arguments. Append `?contract=0x...` to your app URL to work with a different Studionet deployment. [Studio deployment guide](https://docs.genlayer.com/developers/intelligent-contracts/tools/genlayer-studio/deploying-contract)
