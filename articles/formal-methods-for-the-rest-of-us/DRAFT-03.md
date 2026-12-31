# Third draft · Formal methods for the rest of us

**2026-12-31 UTC · unpublished · human review pending**

The [second review](DRAFT-REVIEW-02.md) examined `830f99c`. Its findings and new controls remain at `820ac66`. This revision uses the existing experiment records. No new pilot reviews were commissioned.

## What changed

- [Section 4](draft/sections/04-proof.html) points to query four and connects sorting in Python with subtracting the largest order in the solver file.
- [Section 5](draft/sections/05-splitting.html) gives all three slips the same yes/no question. Follow-ups expose different meanings. Granting release everywhere hides the distinction between loading and booking twice, once for each loading policy.
- [Sections 5](draft/sections/05-splitting.html) and [6](draft/sections/06-summary.html) identify the example the prose returns to after the reader changes a figure. The truck rows now share grid tracks within each shipment. Their labels size the first column.
- [Section 7](draft/sections/07-order.html) completes the ten cases. Four feasible shipments got unsafe plans. The other six should have been refused.
- [Section 8](draft/sections/08-earlier.html) uses the third original input to show how the expected answer depends on the target. It names both discarded examples, distinguishes a faulty task from a failed test and explains the planted exception. Rule and code variants were written together. Both reviewers could see a correct rule elsewhere in their batch. Whether this helped is unknown.

## Try changing the comparison

The eighth figure uses the [ten retained triples](evidence/draft-review-02/inputs.txt) and [saved review findings](evidence/b8/observations/scores.txt). The builder takes the union of detected task IDs separately for each review row. The original column stays fixed. Removing 2+3+4 and 8+8+8 keeps original inputs 2, 3 and 5. The released addition always stays at 5+6+6 with ten spaces per truck.

| Held addition | Five examples alone with those three originals | Across all ten choices of originals |
| --- | --- | --- |
| 5+5+6 at ten | 5 of 6 | Five choices catch four and five catch five |
| 3+4+7 at seven | 6 of 6 | Four choices catch five and six catch six |

These are retrospective choices using known mistakes. The comparison cannot answer how often the examples would be found prospectively or how much time the work saved.

## Reproduce from this directory

Use the [local setup](README.md) and [research prerequisites](EXPERIMENTS.md).

    node draft/build.mjs
    node draft/check.mjs --browser
    node evidence/draft-review-01/browser.mjs
    node evidence/draft-review-02/layout.mjs
    python -B evidence/review-01/replay_all.py
    python -B evidence/draft-review-01/sensitivity.py
    python -B evidence/draft-review-02/inputs.py

All eleven replay transcripts and both Python review controls matched. In offline Chrome 159 on Windows, the first browser probe covered the original 29 states at 320, 390 and 1,000 CSS pixels. The [draft checks](draft/check.mjs) recomputed expectations from per-input detections for the 20 new combinations at each width. They also checked default and increased text spacing in both truck comparisons, selected print values, the initial no-script view, forced-colour button marks and a keyboard activation.

At 320 pixels the smallest label gap was 5 pixels in both spacing modes. The [earlier observation](evidence/draft-review-02/layout.txt) recorded −7.1 with increased spacing. The old probe now prints the named return to the split eleven and four-order examples. Historical observations remain unchanged.

Screenshots and an A4 PDF were temporary local checks. Actual screen-reader speech, other engines, physical printing and human editorial review remain open. Both HTML previews stay local.
