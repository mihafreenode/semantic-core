# Second draft review · Formal methods for the rest of us

**2026-12-31 UTC · unpublished · reviewed revision `830f99c9126b6bbf1ac8bcd746aa495073392af8`.** [First review](DRAFT-REVIEW-01.md) · [Revision notes](DRAFT-02.md) · [Reviewer summaries](evidence/draft-review-02/REVIEWERS.md)

## Decision

Keep the opening puzzle, the eleven-pallet order, the proof that doubles as instructions to the drivers and the closing phone call. The numerical results held up. Make one more focused pass before circulation, especially on how the reader reconstructs the final comparison. This review leaves the draft and earlier evidence unchanged.

## What happened to the first review’s recommendations?

| First review item | Decision at this revision | Basis |
| --- | --- | --- |
| §8 · Five examples and eight tasks | Partial | The six faults, four faulty designs, two code-only errors, hindsight, saved reports and limits on time savings are clear. The held shipment still reads like an original input. The retained three are unspecified. |
| §§3–4 · Testing, proof and solver | Addressed | The finite search, lightest-pair argument and solver query have distinct jobs. The text limits the result to the encoding and explains the byte comparison, including harmless edits. |
| §5 · Complete cases | Addressed | Release is defined first. The panel starts on the released eleven. All three slips include release and the comparison reproduces 14 and 12 distinguishable pairs. |
| Controls · Selection after focus moves | Addressed in Chrome | Pressed choices kept their underline in forced colours after focus moved, including at 320 pixels. |
| §§2–3 · Evidence for original answers and the actual prompt | Addressed | The prompt asks for a loading or an impossibility argument. The linked [B2 request](evidence/b2/frozen/prompt.txt) leaves the algorithm open. |
| §1 · Missing excess pallets | Addressed | Both attempts display all six C pallets, with one or two outside. |
| §3 · Assignment announcements | Addressed in markup | The status contains the count and no table rows. Speech remains untested. |
| §§4–5 · Print and static examples | Addressed for the reported resets | The expanded grid with its guard restored and the held split eleven keep their selections in print. The no-script view starts on the released eleven. |
| §4 · Sweep caption | Addressed | [The sweep](draft/figures.mjs) now computes the best of eight assignments on every triple before counting false acceptances. |
| §§6–7 · Pacing and previous article | Addressed in the preview | The proof for four orders sits in an aside. Five orders lead into cancellation. The local companion opens the story and links back. |
| §7 · Cancellation and units | Addressed | The draft resets to the booking and states the search order. |

## Remaining findings

### High · Make the comparison reproducible from the story

[Section 8](draft/sections/08-earlier.html), opening through the table. The reader flagged a jump from granting release on all five inputs to withholding it on 5,5,6. The latter is a valid illustration but absent from the [original five](two-trucks/examples.py). Use the actual third input, **11,1,1 at ten with release granted**. Whole loading fails, so a whole-order booking fails too. Free splitting succeeds. This shows why expected answers change. Introduce the held shipment explicitly as a replacement before the table.

The eight tasks use those three targets. Each set of five inputs runs against each implementation, with each faulty task counted once. Link the [protocol](evidence/b8/design/PROTOCOL.md) and name the discarded inputs (2,3,4 and 8,8,8 at ten). Both caught nothing in this batch.

**Coordinator check.** I tried all ten ways to retain three of the five originals while fixing the two additions. With released 5,6,6 and held 5,5,6, only five choices reproduce five detections. The other five detect four. With the later held 3,4,7 at seven, six choices detect six and four detect five. Retaining positions 2, 3 and 5 reproduces both reported totals. Dropping position 3 loses the sole test of the erroneous size cap in task C. These are exhaustive counts for these replacements and seeds, with no inference about future test selection. [Code](evidence/draft-review-02/inputs.py) · [Per-input answers and all ten combinations](evidence/draft-review-02/inputs.txt)

### Medium · Explain what reviewers could see

The [pilot limitations](evidence/b8/README.md) say the design and code variants were authored together. Describe where the errors appeared without implying that anyone observed an implementation phase. In [one message](evidence/b8/design/one.txt) task D states the correct whole-order rule alongside A and G. In [the other](evidence/b8/design/two.txt) G supplies it alongside D and A. A reviewer could compare within the batch. We cannot tell whether that helped. Keep the four design detections scoped to these messages.

Explain the seven-space joke. G rejects an otherwise valid loading if capacity and the largest order both equal seven. The replacement puts 3 + 4 on one truck and 7 on the other. The code review advantage here depends on one deliberately planted exception.

### Medium · Keep truck labels and examples legible after changes

**Text spacing.** The interaction reviewer found overlap in both [§6 comparisons](draft/sections/06-summary.html). I reproduced it at 320 CSS pixels with letter spacing 0.12em, word spacing 0.16em and line height 1.5. The minimum gap between the truck label and bar went from +6.9 to −7.1 pixels. The [mobile grid](draft/style.css) reserves 50 pixels for the label. Size that track for its contents while keeping bars aligned. Check all four label bounds against the bars in both modes. A page overflow test alone misses the collision.

**Selected examples and fixed prose.** I selected whole 5,6,6 in §5 and five orders in §6, then emulated print. The correct choices persisted. The next paragraphs still explain splitting the eleven and pairing the eight with the two. The same issue can arise on screen, but the printed reader cannot switch back. Name the original case at the start of each explanation and keep the selected output. [Reproducer](evidence/draft-review-02/layout.mjs) · [Measured gaps and printed text](evidence/draft-review-02/layout.txt)

### Smaller changes for the next edit

- [§4](draft/sections/04-proof.html) could connect Python sorting to [query 4](two-trucks/proof.smt2) in one sentence. Subtract the largest order from the total to obtain the sum of the smallest two.
- [§5](draft/sections/05-splitting.html) asks for yes or no, then asks where the third order goes. Ask the same question on all three slips and use “where?” as a follow-up. Name the two new ties when all are released. Permission then tracks feasibility under both whole and unrestricted split policies. [Control](evidence/draft-review-01/sensitivity.txt)
- [§7](draft/sections/07-order.html) correctly reports four feasible loads with bad plans. Complete the [ten-case sweep](evidence/b6/results.txt) in one sentence. With C from five to ten the unit mistake also changed six refusals into commitments.

## Method and limits

Three fresh same-family agent sessions received separate briefs without inherited conversation. The reader and technical reviewer were asked to examine the draft before checking the earlier findings. The interaction reviewer was asked to test the demos independently. The coordinator knew the first review and the edits, checked the reported examples and ran the two new probes. No new B8 reviewer calls were made.

From this directory with the [local preview setup](README.md) and [research tools](EXPERIMENTS.md), build the ignored preview if absent, then run

    node draft/check.mjs --browser
    node evidence/draft-review-01/browser.mjs
    python -B evidence/review-01/replay_all.py
    python -B evidence/draft-review-01/sensitivity.py
    python -B evidence/draft-review-02/inputs.py
    node evidence/draft-review-02/layout.mjs

The existing preview matched the builder. All eleven replay transcripts and the first review’s [sensitivity output](evidence/draft-review-01/sensitivity.txt) matched. The first browser probe again checked 29 states at each of 320, 390 and 1,000 pixels without measured default overflow in Chrome 159 on Windows. The last two commands print the new observations. The input check reuses B8’s implementations and verifies target labels against the arithmetic rules. The layout probe records measurements that can vary with fonts and browser. Neither probe changes the draft.

This review does not establish how a newcomer reads the article. Human editorial review, screen-reader speech, other engines and physical print remain open. No publication or deployment was attempted.
