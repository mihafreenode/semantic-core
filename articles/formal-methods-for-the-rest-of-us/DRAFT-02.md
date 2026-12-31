# Second draft · Formal methods for the rest of us

**2026-12-31 UTC · unpublished · human review pending**

The [first-draft review](DRAFT-REVIEW-01.md) assessed revision `500858f`. Its findings and observations remain as recorded at `1f59767`. This revision changes the [article](draft/sections/), local demos and checks. It adds no new research results.

## What changed for readers

- **Which answer can I trust?** Sections 2–4 ask for evidence that the original got the example right. The suggested exhaustive search and the [actual open-ended request](evidence/b2/frozen/prompt.txt) are separate. The bounded comparison finds a counterexample, the lightest pair gives a general argument, and Z3 checks the encoded disagreement. The [file comparison](evidence/b4/README.md) would also detect cosmetic edits.
- **What can I promise?** Section 5 starts with the split eleven and defines release first. Three complete [requests](evidence/b7/spec/cases.csv) separate 14 of 15 pairs of readings. Releasing all three separates 12. The interactive panel shows the original screen, feasibility under the selected loading policy and permission to commit. The discussion covers the separate size cap.
- **What information did we lose?** Section 6 moves the four-order proof into an aside and runs directly from five orders into cancellation. A local copy of the previous article links back to this discussion. Section 7 explains why the first feasible plan matters when replaying the unit error.
- **What did review add?** Section 8 distinguishes reusing inputs from reusing expected answers and explains the two faults introduced only in code. The capacity-seven exception accounts for the difference between assisted totals. The [alternative held shipment](evidence/draft-review-01/sensitivity.txt) brings examples alone to six detections. Both replacements used hindsight and saved reports. No reviewer was rerun and no time saving was measured.

## Replay from this directory

Use the [local setup](README.md) and [experiment prerequisites](EXPERIMENTS.md). The verification run used Windows, Node 24, Playwright and local Chrome 159, Python 3.12 and Z3 4.13.4.

    node draft/build.mjs
    node draft/check.mjs --browser
    node evidence/draft-review-01/browser.mjs
    python -B evidence/review-01/replay_all.py
    python -B evidence/draft-review-01/sensitivity.py

All eleven archived transcripts matched. The final command matched [the saved control](evidence/draft-review-01/sensitivity.txt). The builder and checks verified the local links, arithmetic, comparison cells and generated preview. The generator now evaluates all eight assignments for each triple before counting false acceptances.

The unchanged browser probe exercised 29 selectable states at each of 320, 390 and 1,000 CSS pixels with no measured horizontal overflow. The following observations supersede the corresponding first-draft findings for this preview only.

| Check | Observed |
| --- | --- |
| Attempted loading | Both destinations account for all six C pallets. One or two are shown outside the truck. |
| Assignment changes | The persistent status contains the count. Zero table rows sit in the atomic region. |
| Forced colours | Pressed choices remained underlined across all groups after focus moved. Space activated split loading. |
| Print | The seven selected outputs matched the screen text. The held split eleven retained No / Yes / No. The grid retained 1–11 and the restored check. |
| JavaScript disabled | Seven initial views, no controls, split eleven released with No / Yes / Yes. The previous article link opens the local article. |

The browser checks sample transitions in one engine. A Chrome PDF sample and narrow screenshots were temporary local checks. Human reading, screen-reader speech, other engines and physical print remain open. No public index or deployment changed.
