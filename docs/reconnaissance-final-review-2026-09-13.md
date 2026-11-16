# Final pre-commit review of the reconnaissance slice

Date: 2026-09-13. Subject: the complete reconnaissance slice as it stands after reconciliation -- `src/reconnaissance/` (`model.ts`, `propagation.ts`, `change.ts`, `work.ts`, `brief.ts`, `index.ts`), its seven test files, `mutations/reconnaissance.json`, `.agents/skills/reconnaissance/`, `tools/recon.mjs` and the worked example under `docs/reconnaissance/example/`.

Method: read `docs/reconnaissance-design-2026-09-13.md`, `docs/reconnaissance-review-2026-09-13.md` and `docs/reconnaissance-reconciliation-2026-09-13.md` first, then every file named above; ran `npm run check`, `npm run mutate:recon` and `npm run mutate`; then loaded the machinery through the same resolve hook `tools/recon.mjs` uses and ran eleven counterexample probes in a scratch directory against models built by hand. This was not a repetition of the review of the same day: the fixes themselves were the target -- best-path and alternative-edge semantics, seed grounding, proposed-edge propagation, overlap detection, CHANGE versus VERIFICATION accounting, REMOVE semantics -- together with a fresh search for ways the machinery can be quietly wrong in the optimistic direction. Nothing in the repository was changed by this review; this document is its only addition.

The bar applied is the one the task set, not a research standard: not perfect, not a joke. A senior engineer receiving the reconnaissance should be able to say "do not trust it blindly, but this is a useful map of what the system appears to mean, how this change may propagate, what the likely blast surface is, roughly what work it creates, and what a deeper repository agent should investigate." A finding counts only if it names an observable consequence in what such a reader would read.

## 1. Verdict

The reconciliation does what it claims. The corrections are machinery, not vocabulary; the regression tests assert behaviour rather than reproduce implementation structure; the new mutations invert stances rather than syntax; and the design record, the review and the reconciliation are accurate about what has one witness.

One finding is P1: a contradicted **statement** about a **reached** concept is invisible in the estimator brief, does not contest the reach, and caps nothing. It is the failure class the reconciliation's headline correction (review 2.1) was written for, surviving one shape over. The fix is three lines inside a loop that already exists.

| area challenged | verdict | one-line reason |
| --- | --- | --- |
| best-path and alternative-edge semantics | SOUND | a correct bottleneck-shortest-path search; extending a path never improves it under the stated order, so first-settled is genuinely best, and every other edge that reached a concept is kept |
| contradiction visibility on relationships | SOUND | both id orders contest; a contradicted relationship touching anything in reach is threaded whether or not the direction table crosses it |
| contradiction visibility on statements about reached concepts | **GAP (P1)** | silent in the estimator brief, does not contest, does not cap (section 2.1) |
| seed grounding | SOUND, with a subcase | derived from what the model holds about the concept; a concept with no statements but one strong relationship still grounds high (section 3.1) |
| proposed-edge propagation | SOUND | followed at every budget, never declined, labelled PROPOSED, standing stays UNSUPPORTED, reach through one stays low |
| overlap detection | SOUND, noisy | containment and half-of-the-smaller fire on impacts as well as evidence; kind-blind, so a CHANGE and its VERIFICATION counterpart always flag (section 3.2) |
| CHANGE versus VERIFICATION accounting | SOUND | typed and refused otherwise; subtotals sum exactly to the aggregate; both rendered |
| REMOVE semantics | SOUND | propagating from the removed concept is right, and the severed edges are named with their other endpoint and standing |
| regression tests exercise behaviour | SOUND | they assert contested flags, thread presence, acceptance and refusal of work items, and brief content -- not code shape |
| deferring the reach cap and hub policy (review 2.5) | REASONABLE | truncation, frontier and declined are outputs and all three render; `method.md` names both directions of the scaling risk in advance (section 4) |

## 2. P1

### 2.1 A contradicted statement about a reached concept reaches no reader who is estimating

`analyseChange` threads any contradicted **relationship** touching anything in reach, with the right reasoning in the comment at `src/reconnaissance/change.ts:282`: visibility "cannot depend on the direction table or on which route the walk took". The identical argument applies to a contradicted **statement**, and the loop at `change.ts:287` walks `relationshipsOf` only. `understandingOf` caps a *seed* at medium when part of what is believed about it is contradicted; a *reached* concept is graded by path standing alone.

Probe: `A ENABLES B` supported by a test; a statement "B always notifies the customer" supported by a test and contradicted by an implementation artefact; no `Conflict` record; MODIFY A under `standard`.

```
B reach:              weakest DEMONSTRATED, contested false, confidence high
understandingOf(B):   best DEMONSTRATED, contradicted true  -> medium
threads:              FRONTIER:B, UNRECORDED_ACTION:B   (no contradiction thread)
analysis.conflicts:   0
work item impacting B at confidence "high":   ACCEPTED
estimator brief mentions the contradicted rule:  false ("contradicted by" absent)
investigation brief mentions it:                 true
```

The consequence in the output a reader would read: the estimator brief's blast-surface row for B reads DEMONSTRATED / high, no section of that brief mentions the disagreement, and a work item impacting B is allowed high confidence. The investigation brief does render it, because its concept sections cover reached concepts as well as seeds; the estimator brief's "Current behaviour" section covers `delta.seeds` only.

The worked example masks the case: there the contradiction sits on an edge (`Approved forbids Edit order`) **and** carries a `Conflict` record, so two other mechanisms fire and the row correctly reads CONTRADICTED (contested) / low.

It is convention-only today. `method.md` tells the agent to record a conflict alongside contradicting evidence, and conflicts in reach surface everywhere. But the slice's own stance is that a contradiction in reach is the most estimate-changing finding it can produce and that its visibility must not depend on an agent remembering a second record.

Smallest correction, in the shape already present: extend the loop at `change.ts:287` over `statementsAbout(hypothetical, concept)` as well as `relationshipsOf`. If the ceiling is wanted too, ground a reached concept at the weaker of its path confidence and `understandingOf(...).confidence` in `work.ts` where `grounded` is built. A regression naming the semantic failure -- a contradiction the model holds about something in the blast surface, absent from the estimator brief -- and a mutation that resurrects it would close it the way R24 closed the relationship case.

## 3. Limitations that should travel into the first real-repository witness

Beyond the two the reconciliation already records (no reach cap or hub notion; independence per licence class only).

### 3.1 A changed concept with no statements but one strong relationship grounds at high

`understandingOf` takes the best standing over every proposition *about* the concept, which includes the relationships incident on it. A seed with zero statements and one test-supported relationship therefore grounds at `high`, and `UNSTATED_MEANING` fires for the same concept in the same document.

```
understandingOf(A):    DEMONSTRATED, high      statements about A: 0
UNSTATED_MEANING:      raised
high-confidence work item on A:  ACCEPTED, breakdown.confidence high
blast-surface row:     | STATE | A | changed directly | understood at best DEMONSTRATED | high |
```

The reconciliation says of review 2.2 that "the fuller one is taken". It was, and it is the better remedy in general; but the cheap remedy the review offered beside it -- cap a seed at medium when `UNSTATED_MEANING` fires -- covered this subcase, and the fuller one does not. The subcase is not exotic: a concept that becomes a seed only because the delta attaches a new relationship to it will usually have no statement yet, which is exactly how `Approval record` enters the worked example (there at INFERRED / medium, because its relationships are implementation-backed; a test-backed one would have made it high).

Disclosed, not silent: the same brief prints "no statement in the model says what this means" and the `UNSTATED_MEANING` thread. The number and the prose disagree, and the number is the optimistic one.

### 3.2 Overlap detection is kind-blind

A CHANGE item and the VERIFICATION item that verifies it share impacts by construction, and are flagged as possible double counting. Conservative in direction, but it will fire on nearly every real breakdown and will train a reader to ignore the flag.

### 3.3 `RECORDS_IN` is forward-only

Changing a RECORD does not reach the ACTION that writes it, while `READS` is backward-true so changing what is read does reach the reader. Probe: seeding a record concept reaches the reading VIEW and not the writing ACTION. The asymmetry is not explained in the relation table's comments, and unlike a budget stop nothing in the output says the walk declined to go that way. Flipping it widens reach and makes records into hubs, so it belongs with the deferred reach cap rather than before it -- but it should travel as a named question, not as an unnoticed row.

### 3.4 Best-path-by-strength can shrink the reach under a hop budget

Preferring the strongest weakest edge over the fewest hops means a concept can be settled at the hop limit by a long strong route when a short weak route existed, and then not be expanded. Probes confirm both that the reach shrinks and that the walk says so:

```
A -NAMING-> C  and  A -TEST-> M1 -> M2 -> M3 -TEST-> C -> D, standard (4 hops)
reached:    M1@1 M2@2 M3@3 C@4        D reached: false
truncated:  [{ concept: "C", onward: ["D"] }]
C alternatives: [["P-SHORT", "SUSPECTED"]]
```

This is the 2.1 correction trading reach for honesty about strength, and it is the right trade because truncation is an output and raises a `TRUNCATED` thread. Worth recording as a behavioural consequence neither the review nor the reconciliation names.

### 3.5 Confidence stops decaying after two hops

`confidenceOfPath` caps a multi-hop reach at medium and then never lowers it again, so a twelve-hop `deep` reach still reads medium. Part of the same "how far is too far" question as the reach cap, and it should be settled by the same witness.

### 3.6 Scenario adjustments are summed with no overlap check

Two assumptions whose failure adds the same work produce base plus that work twice, and nothing flags it, though two work items in the same breakdown that overlapped that way would be. The arithmetic is shown -- the brief prints each adjustment's note and which assumptions fail -- so a reader can catch it, but the machinery does not help.

### 3.7 Three presentational overstatements

- Under `quick` the investigation brief says "candidate edges not followed", while a CONTRADICTED edge *is* followed at every budget. The direction is conservative and the row shows CONTRADICTED and contested, but the sentence is untrue.
- Proposed edges whose target is a seed are listed as "followed at every budget and never counted as declined" when the walk never crossed them, because both endpoints were seeds. All three delta edges in the worked example are of this kind.
- In the estimator summary, a scenario reads `base + adds` directly under the planning figure while being computed off the mechanical aggregate. The Scenarios section spells the arithmetic out; the summary line does not.

### 3.8 The example's own overlap judgement still outruns the machinery

The estimator's planning adjustment says "W1, W3 and W8 substantially overlap"; the machinery flags W1 and W8 only. Honestly recorded in the reconciliation's section 3, and worth watching on the first real breakdown to see whether the impacts threshold is the thing that needs moving.

## 4. On deferring the reach cap and hub policy

Reasonable, and not because the risk is small. The walk reports `truncated`, `frontier` and `declined`, all three render in both briefs, and `method.md` warns the agent in advance about both directions of the scaling risk: that a long lifecycle with bidirectional transitions will reach most of itself under `standard` with respectable-looking confidence, and that an implementation-heavy repository will make `quick` walk almost nothing and `standard` thread nearly every edge. The probes in section 3.4 show the reporting holding even in the awkward case where the best-path rule costs reach. A cap number chosen before the first witness would be a stance with no evidence behind it, and adding one later invalidates none of the shapes recorded here.

## 5. What this review did not fault

The propagation search itself: the total order is a genuine bottleneck metric, expansion from a settled node never produces a better candidate, alternatives are collected both at expansion and at duplicate queue pops, and crossing back over the arrival edge is correctly excluded. Determinism: nothing consults a clock, every list is sorted, and the byte-identical assertion is real. The refusals: they were probed and they bite, including the one that matters most -- an attempt to buy confidence the evidence did not license was refused with a message saying what to do instead. The CHANGE and VERIFICATION subtotals, which sum exactly to the aggregate. The separation of the durable model from the change analysis, and the hypothetical edges living only in the analysis. `understandingOf` as a derived ceiling rather than a stored grade. The staleness segment-boundary match. The two planning-estimate messages. The mutation manifest, whose new entries (R15 to R24) invert stances -- the contradicted-alternative test deleted, the strength comparison removed, `seed.confidence` replaced by `"high"`, the proposed-edge exemption dropped -- rather than perturbing syntax, and each of which is killed by a test that names the semantic failure in its title.

The skill is accurate about the machinery it fronts, including the sentence admitting that the corroboration count cannot see a test generated from the documentation it tests.

## 6. Validation

| check | result |
| --- | --- |
| `npm run check` | passes: typecheck, 18 files / 200 tests, corpus and catalog unchanged, `recon` reporting the committed briefs current |
| `npm run recon` | 10 concepts from 3 seeds (5 before findings); 19 threads; 8 work items; 7-15 engineering-days mechanical, CHANGE 6-13, VERIFICATION 1-2; confidence low; 2 scenarios |
| `npm run mutate:recon` | 24 mutations, 0 survived, 0 no-ops |
| `npm run mutate` | 16 kernel and library mutations, 0 survived, 0 no-ops |
| eleven counterexample probes | ten showed the corrected behaviour; one is section 2.1 |

Every figure in the reconciliation's section 4 reproduced exactly.

## 7. Recommendation

Close section 2.1 before the initial commit: it is local, it is three lines inside a loop that already exists, and leaving it means shipping a slice whose headline correction has a hole in the direction of looking better than the evidence warrants. Section 3.1 is cheap and can travel with it. Everything else in section 3 is a limitation to carry into the first real reconnaissance of an existing repository, which remains the next step and the first real test of any of these shapes.

Once 2.1 is closed I consider the worktree suitable for the initial commit.
