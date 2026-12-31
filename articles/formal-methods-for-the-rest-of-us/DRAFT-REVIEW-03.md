# Third draft review · Formal methods for the rest of us

**2026-12-31 UTC · unpublished · reviewed revision `674c9c9a894bcc99fdba6c2d78cd84cb070e7def`.** [Previous review](DRAFT-REVIEW-02.md) · [Revision notes](DRAFT-03.md) · [Independent reviewer summaries](evidence/draft-review-03/REVIEWERS.md)

## Decision

The main comparison can now be reconstructed. The evidence supports the numbers. Keep the phone call, the recurring eleven and the short loading proof. The most useful remaining edit is to show which mistakes the changing totals represent. The final demo even gives the reader a second example of the information loss explored in §6.

## Check against the second review

| Recommendation | Finding at this revision |
| --- | --- |
| [§8](draft/sections/08-earlier.html) · Reconstruct the comparison | Addressed. Released 11,1,1 is the actual third input. The three targets, eight tasks, counting unit, original removals, two additions and retrospective use of saved reports are explicit. The new panel lists the retained inputs. |
| §8 · Explain reviewer context and the exception | Addressed. The article says the variants were written together, reveals a correct rule in both messages and explains the code-only rejection when the largest order and capacity both equal seven. The influence of that clue remains unknown. |
| [§6](draft/sections/06-summary.html) · Truck labels | Addressed under the reported conditions. The minimum gap at 320 pixels is 5 pixels in both modes with default and increased spacing, previously −7.1 with increased spacing. |
| [§5](draft/sections/05-splitting.html) and §6 · Preserve choices and name the example being discussed | Addressed as requested. Both transitions name the original case. A separate detail is still missing when printing the five-order view, below. |
| [§4](draft/sections/04-proof.html) · Connect sorting to solver arithmetic | Addressed. The link identifies query four and the text explains total minus largest. The proof concerns the arithmetic encoding for positive integers. |
| §5 · Ask one question and identify both ties | Addressed. The follow-ups come after the common yes/no question. With release always granted, permission tracks feasibility under both whole and free-split policies. |
| [§7](draft/sections/07-order.html) · Account for ten bookings | Addressed. Four bad plans with correct decisions and six false commitments match the [trace](evidence/b6/results.txt). |

## Findings for the next edit

### Medium · Explain the two new catches before asking readers to change tests

The reader could identify the five inputs but had to open the records to see why three catches became five. After the table, connect the additions to the opening story. The seventeen pallets catch a shortlist being passed off as a loading decision (A). The held shipment catches a booking that ignores release (B). It also catches a strict pair comparison (D), which the two original exact fills already caught. Each faulty task counts once.

**The same scores can hide different mistakes.** Leave 5+5+6 at ten on hold and try these two choices in [the pilot](draft/build.mjs). Both include the released 5+6+6. Scores are tests alone, tests with design review and tests with code review.

| Remove these two originals | Detected by tests | What the design review adds | Scores |
| --- | --- | --- | --- |
| 11+1+1 and 2+3+5 | A B D H | C, the size cap on split orders | 4 / 5 / 6 |
| 5+5+10 and 2+3+5 | A B C D | H, rejection of an exact fleet fill | 4 / 5 / 6 |

In the second row, 5+5 still fills one truck and catches D, yet 5+5+6 leaves four spaces in the fleet. Both examples that filled the fleet are gone. This explains the fifth losing choice even though the eleven stayed. Both rows also miss the planted seven-space error (G). The saved code review supplies both missing detections in each case.

The current totals and status sentence are correct. A short “which mistake escaped?” explanation beside the score would let readers see why an apparently unchanged result matters. Use plain descriptions in the article. The letters here refer to the [frozen protocol](evidence/b8/design/PROTOCOL.md). [Task-level replay](evidence/draft-review-03/detections.txt) · [Visible selections and status](evidence/draft-review-03/labels.txt)

### Low · Make the four-order argument checkable on paper

Choose Five orders and print. The transition explicitly returns to four orders, but the rejected four-order list is no longer visible. Knowing the largest is eight and the other three total twelve cannot alone establish that the eight must travel alone. Name both lists in the prose, 2,8,5,5 and 4,4,4,8. The smallest possible companion in the latter needs four spaces. Keep the selected five-order figure.

### Low · Give the pilot its own bounds

The [review messages](evidence/b8/design/one.txt) restrict each order size and truck capacity to 1–11. State that range locally in §8 so readers can distinguish it from both the earlier 1–10 test grid and the unrestricted solver argument. No estimate of productivity follows from this pilot.

### Low · Preserve order boundaries in forced colours

Select Five orders at 320 pixels and enable forced colours. For shipment B, truck 1, all three [bar segments](draft/style.css) have the same background, no separating shadow and no right border or outline. The accessibility snapshot reads “Truck 1 1 1 6” followed by “8/10”. The totals survive. Give each segment a visible boundary in forced colours and provide a text equivalent such as “Truck 1 carries 1 + 1 + 6 pallets” without making assistive technology read both versions. [Recorded styles and snapshot](evidence/draft-review-03/labels.txt)

## Checks and boundaries

Three fresh same-family agent sessions worked from separate briefs without inherited conversation. The reader and technical reviewer were asked to examine the draft before consulting the previous review. The interaction reviewer exercised the local preview. The coordinator knew the edits, checked the primary records and ran the probes below. These were article reviews. The B8 reports remained frozen.

Use the [local setup](README.md) and [research prerequisites](EXPERIMENTS.md). From this directory build the preview if absent, then run

    node draft/check.mjs --browser
    node evidence/draft-review-01/browser.mjs
    node evidence/draft-review-02/layout.mjs
    python -B evidence/review-01/replay_all.py
    python -B evidence/draft-review-01/sensitivity.py
    python -B evidence/draft-review-02/inputs.py
    python -B evidence/draft-review-03/detections.py
    node evidence/draft-review-03/labels.mjs

The preview matched its sources. All eleven research transcripts and both earlier Python controls matched. In offline Chrome 159 on Windows, the existing checks covered 29 original states and 20 pilot choices at each of 320, 390 and 1,000 CSS pixels. The previous layout probe now reports positive gaps and the named prose transitions.

The [new Python check](evidence/draft-review-03/detections.py) reuses the frozen B8 scorer to identify task-level differences, including overlaps. Compare its output with the saved transcript. The [browser check](evidence/draft-review-03/labels.mjs) reads that transcript, selects by displayed labels, and checks the retained lists and all six table cells in screen and print modes for each choice at 320 pixels. It also records the §6 print and forced-colour observations. Rendering and accessibility snapshots can vary by version.

The article, historical records and public site remain unchanged. Human reading, screen-reader speech, other engines and physical printing remain open.
