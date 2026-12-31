# First draft review · Formal methods for the rest of us

**2026-12-31 UTC · unpublished · reviewed revision 500858f0b2349454f228ecd2ccaef316fc068298.** This reviews the eight [article sections](draft/sections/), their rendered figures and the use of evidence. The [earlier review](REVIEW.md) covered the research before the draft existed. The first draft remains unchanged. Priorities below are editorial recommendations for revision.

## Editorial verdict

Keep the opening puzzle, the eleven-pallet order that keeps coming back and the closing phone call. The reader can discover a bad answer, check a proposed loading and eventually question what a yes permits. The strongest passage is the move from a missing line of code to the same line hiding in an assumption. Preserve the dry humour and the short proof that also tells the drivers what to do.

**Revise before circulating more widely.** The calculations checked out. The largest risks are what readers infer from the final comparison, which release state they think they tested, and whether the figures communicate their selected inputs. The pilot can carry a lesson about choosing examples. It cannot rank reviewers or establish savings.

[Independent reports](evidence/draft-review-01/REVIEWERS.md) · [Browser observations](evidence/draft-review-01/browser.txt) · [Sensitivity results](evidence/draft-review-01/sensitivity.txt)

## First changes to make

### 1 · High · Explain what the five examples measured

[Section 8](draft/sections/08-earlier.html), opening through the comparison table. Both the first reader and the evidence reviewer flagged this. The reader has just spent the article learning a single function. The pilot switches to eight small decisions with six seeded faults. It reuses the five input tuples from section 2, adds release granted, and works out the expected answer afresh for each target. Give the held 5,5,6 example before showing any scores. Its loading exists even when permission to commit is withheld.

State the opportunities for detection beside the table. All four faulty designs were identified. Two more errors appeared only in the implementation expressions. D made an inclusive comparison strict and the original examples caught it. G added the capacity-seven exception and escaped those examples. G accounts for the entire difference between the two assisted totals. The mixed reviewer messages also exposed related tasks to each reviewer. Preserve the disclosure that no time saving was measured.

Move the hindsight warning **before** the revised results. Both revised comparisons reuse the saved reports. No reviewer was rerun. In the main article keep the two original columns and consider one sentence explaining how easily the last apparent advantage moves. Keep the third comparison and exact test IDs in these notes.

| Five inputs selected | Examples alone | Plus saved design findings | Plus saved code findings |
| --- | ---: | ---: | ---: |
| Frozen B8 baseline | 3/6 | 5/6 | 6/6 |
| Research review replacements | 5/6 | 5/6 | 6/6 |
| This review’s alternative replacements | 6/6 | 6/6 | 6/6 |

For the third row, retain the same three examples as the [earlier control](evidence/review-01/controls.py). Keep released (5,6,6) at capacity ten, which catches A. Replace held (5,5,6) at ten with held (3,4,7) at seven. The latter fits exactly as 3 + 4 and 7. It tests withheld release, equality, the special capacity and full fleet utilisation, catching B, D, G and H across their respective targets. Retained (11,1,1) at ten catches C. The [new control](evidence/draft-review-01/sensitivity.py) reproduces the six detections. This deliberately exploits knowledge of the faults. It does not show how often anyone could find those tests in advance or how much the search cost.

### 2 · High · Connect testing, argument and solver

[Section 3](draft/sections/03-loading.html), last two paragraphs, into [section 4](draft/sections/04-proof.html). The title promises a usable introduction to formal methods. Give readers a reason for three different steps. The finite comparison finds counterexamples among 10,000 tuples. The lightest-pair argument covers every positive integer size and capacity under the stated assumptions. The solver searches for a contradiction between two precise encodings. Introduce the word “solver” through that job. Keep the reminder that Z3 has neither read Python nor spoken to the dispatcher.

At the end of section 4 specify what the [B4 control](evidence/b4/sensitivity.py) actually compared. The archived and changed SMT source bytes differ. That check would notice harmless edits too. The identical transcript is a good reason to inspect the question itself.

### 3 · High · Give readers the complete three cases

[Section 5](draft/sections/05-splitting.html), “Try the eleven again” and the closing paragraph. The opening policy panel shows 5,6,6 with release granted. The text immediately asks about 1,1,11. Start the figure on the eleven with splitting allowed and release granted. Explicitly identify the three [B7 scenarios](evidence/b7/spec/cases.csv) in the text.

| Orders at capacity ten | Release | Distinction to inspect |
| --- | --- | --- |
| 5,6,6 | Granted | Shortlist passes, whole loading fails |
| 1,1,11 | Granted | Unrestricted splitting works, the order-size cap fails |
| 5,5,6 | Withheld | Whole loading works, commitment fails |

The three **requests**, including release, distinguish 14 of 15 pairs among the six proposed readings. With release granted on all three, only 12 pairs differ. Both feasibility predicates then coincide with their corresponding commitment predicates. Shortlisting and capped split feasibility agree either way. The [control output](evidence/draft-review-01/sensitivity.txt) confirms this. Define “release” as permission supplied by a person in this hypothetical booking process before the control appears. Make clear the figure shows three answers for selected settings. It does not display all six readings side by side.

### 4 · High · Make selections visible after focus moves

[Button styles](../design-for-incrementality/src/style.css) and [draft overrides](draft/style.css). In forced colours the seven policy buttons shared one measured visual style after focus left the group. The DOM retained the correct pressed state. A sighted reader can lose which answers belong to which inputs. Add a persistent non-colour selected mark locally in the draft. Check all groups after moving focus away, including at 320 pixels. Keep the existing keyboard buttons and pressed semantics.

## Further revision notes

| Priority and location | Finding and recommended check |
| --- | --- |
| Medium · [§2](draft/sections/02-mistakes.html) and §3 prompts | “The original got right” assumes a way to know. Ask for a loading or an impossibility argument for the example. Place the [rule](two-trucks/RULE.md) beside the fresh-session prompt and distinguish the suggested enumeration request from the actual [B2 prompt](evidence/b2/frozen/prompt.txt), which left the algorithm open. |
| Medium · [§1 loading figure](draft/figures.mjs) | Selecting Truck 2 places four visible C squares beside six B squares. Two more C pallets are counted in “2 over”. The arithmetic is right. Show the excess separately or label the bars as an attempted loading so a partial C cannot look legal. Check both destinations. |
| Medium · §3 assignment table | Updating a single choice replaces eight rows inside an atomic live region. A screen reader may announce the whole table. Make the short count the live message and leave the table available for deliberate navigation. Verify speech with assistive technology before making an accessibility claim. |
| Medium · §§4–5 print and no-script views | Chrome print emulation changed a selected split eleven with release withheld from No/Yes/No to the initial Yes/Yes/Yes. The labels also reset. The grid similarly reverted to 1–10 and the removed check. Preserve selections or explicitly identify the fixed print example. Ensure the static version demonstrates the point without instructions requiring a click. Test values alongside visibility. |
| Low · §4 generator caption | The page says it compares each answer with eight assignments. In the figure’s sweep, short-circuit evaluation searches only for predicted positives. Describe counting false acceptances or evaluate both directions. Keep the verified 135 result. |
| Medium · [§6](draft/sections/06-summary.html) into [§7](draft/sections/07-order.html) | Keep the fifth-order reversal next to the move to sending every quantity. Test whether a short optional “Why four works” aside helps pacing. The proof is correct. The link to the previous article opens its build README. Resolve the reader-facing destination before release. |
| Low · §7 booking trace | Keep both the cancellation and the unit error. Clearly reset to the original booking between them. The overload finding depends on the first loading selected. Retain the existing qualification. |

## Checks and boundaries

Three fresh same-family Codex sessions had no inherited conversation. The first reader read the sections in sequence, the technical reviewer challenged claims and the interaction reviewer used local Chrome and source inspection. The coordinator knew the earlier work, reconciled findings and reproduced the additional controls. These are agent reviews. Human editorial review, a newcomer reading session and screen-reader testing are still open.

At the reviewed revision the [draft checks](draft/check.mjs) passed and [all eleven evidence transcripts](evidence/review-01/replay_all.py) matched. The coordinator’s additional [offline browser probe](evidence/draft-review-01/browser.mjs) exercised 29 selectable states across seven figures at each of 320, 390 and 1,000 CSS pixels. It checked selected text and pressed states, with no measured horizontal overflow in visible figure elements. This covers 87 state-width observations, not all transition paths, graphic details, keyboard behaviour or assistive output. The closing comparison table is separate. Chrome print emulation checks CSS, without a physical pagination review. No other engine was tested.

### Repeat from the article directory

Use the [local setup](README.md) and [research tools](EXPERIMENTS.md). The reference run used Windows, Node 24.19.0, Playwright 1.62.1, Chrome 159.0.8154.113, CPython 3.12.14 and Z3 4.13.4. Set CHROMIUM to the local executable if needed. Build the disposable preview when absent.

    node draft/build.mjs
    node draft/check.mjs --browser
    python -B evidence/review-01/replay_all.py
    python -B evidence/draft-review-01/sensitivity.py
    node evidence/draft-review-01/browser.mjs

The last two commands print the new review observations. Compare with the saved text files. The browser probe records style and fallback findings without treating current defects as required future behaviour. Revisit the observations after edits. Browser versions can change the measured rendering. These probes are specific to the first draft.
