# GenLayer Portal submission

**Contribution type**  
Builder → Projects → Project

**Project name**  
HandoffDesk

**Suggested primary tag and topics**  
Other → Acceptance Review, Work Handoffs

**Logo**  
HandoffDesk checklist mark in the app. Standalone PNG pending.

**One-liner**  
HandoffDesk checks a delivered handoff against two acceptance criteria and records a verifiable GenLayer receipt.

**Description**  
An author captures a two-item brief on-chain. A contributor submits the actual handoff text. Independent GenLayer validators determine whether the text substantively covers each criterion. The contract issues a receipt with both item decisions, the overall verdict, and fingerprints of the brief and submission. Readers can verify the receipt against finalized chain state.

**How-to**

1. Open **Incomplete handoff**. The poster dimensions are present and the export formats are missing.
2. Open **Complete handoff**. The handoff names both PDF and PNG and includes the dimensions.
3. Use **Verify on Studionet** or **Export receipt**.
4. Connect a funded Studionet wallet to create a new brief and submit handoff text.

**Expected verification outcome**  
The first receipt is **Revision required** with one criterion missing. The corrected handoff is **Ready** with both criteria met. Each receipt matches its finalized brief and submission.

**Contract link**  
[Studionet Explorer](https://explorer-studio.genlayer.com/address/0xCb33f7A41D00e130220EA143F2aDb2e13FDb14e4) · [GenLayer Studio](https://studio.genlayer.com/contracts?import-contract=0xCb33f7A41D00e130220EA143F2aDb2e13FDb14e4)

**Website and GitHub**  
Add the actual public demo and repository URLs after publishing. The ZIP includes the source and static build.

**Supporting evidence**  
Source and proof are in `contracts/handoff_desk.py` and `verification/studionet.json`.

- [Contract deployment](https://explorer-studio.genlayer.com/tx/0xbd9098d6d82f0d3c683a80033ab6b0f20cd4355de7b6e5f4e127380925176261)
- [Brief creation](https://explorer-studio.genlayer.com/tx/0xd0eab80de5e318a6dbe896b3eadad8531c38b883f64e90d0549f6f1e45b8982a)
- [Incomplete handoff receipt](https://explorer-studio.genlayer.com/tx/0x2989f7d6e5899c064a900b57bfab252b31ae2140114094c378c0d7b27192bc0b)
- [Complete handoff receipt](https://explorer-studio.genlayer.com/tx/0x2212da342eb56aacf25d1fe3433c7931673e0d24cd6d62f8c825aa80f79fd69d)

**Demo video**  
Optional.
