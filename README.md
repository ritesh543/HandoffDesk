# HandoffDesk

HandoffDesk checks the delivered text against a two-item acceptance brief. GenLayer validators independently mark each item as Met or Missing. The contract returns Ready when both are Met and issues a receipt tied to the exact brief, author, contributor and submitted text.

## Open the packaged app

```sh
python3 -m http.server 8080 --directory dist
```

Open [localhost:8080](http://localhost:8080). Switch between **Incomplete handoff** and **Complete handoff** in the workshop poster example. The first supplies print dimensions, with export formats missing. The complete handoff supplies both. Use **Verify on Studionet** to check the receipt, brief and text fingerprints against finalized chain state. **Export receipt** saves the brief and receipt together.

## Try your own handoff

1. Connect a funded Studionet wallet and create a brief with a title and two distinct criteria. Use concrete pieces of information that a reader could find in the submitted text.
2. Share the generated brief ID. A contributor can open it with **Open an on-chain record** and paste the delivered text in **Submit handoff text**.
3. Open the receipt by ID to see the verdict and per-criterion results. A corrected submission creates a new receipt. Repeating the identical submission from the same wallet returns the original ID.

The contract evaluates text present in the submission. Requirements about external files or physical completion call for evidence beyond this app. Use public examples and non-sensitive criteria, because briefs and handoff text are stored publicly. The Ready verdict describes checklist coverage.

## Develop and verify

Use Node 22.12 or later. For the Python tests, use Python 3.12.

```sh
npm ci
npm test
npm run dev
npm run build
npm run verify:live

python3.12 -m venv .venv
. .venv/bin/activate
pip install -r requirements.txt
python -m pytest tests -q
genvm-lint check contracts/handoff_desk.py
```

For deployment, receipts and replay, see [Studionet](docs/STUDIONET.md). For contribution copy, see [PORTAL.md](docs/PORTAL.md). The static build uses relative asset paths so it can run under a GitHub Pages repository path.

The project code uses the MIT license. Inter and Space Grotesk use SIL OFL 1.1. Their font license files are in [public/licenses](public/licenses).
