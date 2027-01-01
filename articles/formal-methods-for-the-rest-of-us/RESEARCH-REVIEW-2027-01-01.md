# Which question did we leave out?

**Research integration · 2027-01-01 · unpublished.** AI-generated, human-directed. Read against article revision `0b036af` and the notes through `06a139c`, combined at `36968e3`. This is an editorial review of the collected evidence. The [third draft](DRAFT-03.md), its [review](DRAFT-REVIEW-03.md) and the [claims register](CLAIMS.md) retain their original scope.

> Formal verification can establish extraordinary confidence in an answer. **Discovering which questions deserve answering remains a separate engineering discipline.**

## Keep the phone call

Stay with the two trucks. Seventeen pallets, twenty spaces, a customer waiting for an answer. Before giving the proof, ask the reader to complete the sentence **“If the program says yes, I may now …”**. Writing “put it on the shortlist”, “load it whole” or “call the customer” commits us to different evidence.

The strongest place for the new thesis is the turn from §4 to §5. By then the reader can prove the three-order test. Change the shipment from 5, 6, 6 to 5, 5, 6. Now sixteen pallets fit, the two fives together and the six alone. Withhold release. Every line of the proof still works. Can the operator make the call? Now grant release without moving a pallet. Which question wasn't in the proof?

The [original exercise](two-trucks/RULE.md) is precise. The release condition is invented to expose a decision outside that exercise. [B7](evidence/b7/README.md) reconstructed alternatives after the fact. The [dispatcher worksheet](evidence/b7/DISPATCHER.md) is still unanswered. Never attribute a policy to an actual dispatcher.

## What the additional material changes

| Place in the [outline](OUTLINE.md) | Evidence to bring alongside the branch experiments | Editorial use and limit |
| --- | --- | --- |
| §§1–2 · Agreement | [Empty warehouse](../formal-methods/empty-warehouse.md) and [B2](evidence/b2/README.md) | Keep the zero-order opening as an alternative hook or a short companion. “Independently” describes the calculation. Both programs lost the assignment obligation when they counted goods. In B2 a fresh test found an error under an already written rule. These are different discoveries. |
| §3 · What did the tests reach? | [Flink teardown](../formal-methods/flink-39330.md) and [B1](evidence/b1/README.md) | Ask “100 out of 100 of what?” Each component probe forced an early close. Neither count measures how often the application gets there. Likewise, restricting generated orders to ones that fit individually hid 990 errors of one faulty rule while leaving all 200 errors of the original screen exposed. |
| §4 · Can we trust the check? | [Verification pipeline](../formal-methods/verification-pipeline.md), [B4](evidence/b4/README.md) and [review R2](REVIEW.md) | Prefer the local demonstration. Duplicating a question or making a premise impossible preserved the solver transcript. Changing a judge prompt could also leave the score intact. Keep the question, witness and expected reason for failure alongside the output. |
| §§4–5 · What was never asked? | [Requirements from comparison](../formal-methods/requirements-from-comparison.md), [B3](evidence/b3/README.md) and [B7](evidence/b7/README.md) | The ten-minute booking example is the shortest way to take the argument outside logistics. An edit at minute nine separates protection for the person typing from protection for the next person waiting. Neither team gets to decide the other’s policy. |
| §§5–6 · Which answers count? | [Route checker](../formal-methods/route-checker.md) and [B5](evidence/b5/README.md) | A checker can reject an equally cheap route and accept a false price. Ask for any valid loading and check each constraint independently. For a summary, ask whether two shipments with that summary need opposite answers. |
| §§7–8 · What was observed? | [B6](evidence/b6/README.md), [B8](evidence/b8/README.md) and [task-level replay](evidence/draft-review-03/detections.txt) | A correct booking decision can accompany an overloaded plan. A correct total score can hide which fault escaped. Show one example of each before drawing conclusions about the method. |

Use the [six public comparisons](../formal-methods/requirements-from-comparison.md#six-cases-and-the-limits-of-each) selectively. Browser scrolling and database duplicate handling show compatibility decisions. File lifetime shows how permitted variation can expose an application duty. Compiler conversions locate a proof boundary. Floating-point arithmetic challenges the reference. The multiversion experiment challenges statistical independence. These are six different arguments. Only the first two are needed if the reader asks for public examples of how comparison informed a rule.

## A runnable challenge to agreement

Of the three [runnable examples](../../docs/formal-methods/counterexamples.mjs), the rectangle puzzle makes the strongest companion to B2. One program builds rectangles by joining pieces. Another takes a board apart with straight cuts. They agree on 1,299 comparisons, including transformations of the same boards. The generator itself builds boards with straight cuts.

Now hand the reader this nine-by-nine board. Each letter is one rectangle. Count the cells and look for a straight cut across the whole board that leaves every piece intact.

```text
AAAAABBBB
AAAAABBBB
DDEEEBBBB
DDEEEBBBB
DDEEEBBBB
DDEEEBBBB
DDCCCCCCC
DDCCCCCCC
DDCCCCCCC
```

Both programs reject it. The cell checker accepts the supplied placement. No two pieces have equal widths or equal heights, so no pair can start a rectangular merge. A recursive cutting plan would eventually have to produce a pair that shared such a dimension. The decisive question is **must the board be sliceable, or is an exact cover enough?** A real cutting process might require the first. The exercise asks for the second. The merge program also has a separate final-dimensions fault. Agreement on slicing does not explain that fault.

Keep the other two examples available for the [series connection](README.md). Moving a durable marker across a send exchanges a duplicate receipt for a lost one at a particular interruption. Two indicator updates can have the right endpoints while briefly lighting both indicators. The simulated interruptions and refreshes are explicit assumptions. Neither demo measures production frequency.

## Limits to keep beside the claims

- **Independent work.** D5 records agreement with enumeration over 116,480 inputs. The fresh submission used the same model family and reached the same sorted rule as the earlier repair. H2 remains open. A constructed counterexample demonstrates possibility, not the yield of a discovery technique.
- **Verifier trials.** The pipeline note reports six misses in eight trials. Its source table describes seven rows, so the full denominator cannot be reconstructed row by row. Five misses in sixteen later trials used a different set. Neither fraction measures improvement. The sorting exercise is illustrative. The historical trials were not repeated.
- **Pilot.** D20–D24 depend on the baseline and stored reports. In the [third review](DRAFT-REVIEW-03.md), two selections both score 4 / 5 / 6. One misses the split-order size cap and the other misses rejection of an exact fleet fill. Both miss the seven-space exception. Show the fault names beside the scores. Keep the 1–11 pilot bounds visible. H1 still needs the [human workflow study](evidence/b8/FIELD-STUDY.md). Replay time cannot establish labour saved.
- **Editorial status.** Retain the third review’s print and forced-colour findings for the next draft. The review history and original attachments stay intact. The linked case studies are research inputs. Revisit disclosure and attribution before using their historical detail in a published article.

## Integration checks

At the merge revision on Windows, Node 24.19.0, CPython 3.12.14 and Z3 4.13.4. From this directory with the [research prerequisites](EXPERIMENTS.md) and [browser setup](README.md):

```text
python -B evidence/review-01/replay_all.py
python -B evidence/draft-review-01/sensitivity.py
python -B evidence/draft-review-02/inputs.py
python -B evidence/draft-review-03/detections.py
node ../../docs/formal-methods/counterexamples.mjs
node draft/check.mjs --browser
```

All eleven replay comparisons matched. Each subsequent Python output matched its adjacent transcript by line. All three runnable examples passed their assertions, including the deliberate failures they preserve. The existing local preview matched its sources and passed the offline controls, width, print and no-script checks at the tested settings. Those checks do not close the third review’s accessibility findings. No external project runs, fresh human study or independent replication of the public reports was performed.
