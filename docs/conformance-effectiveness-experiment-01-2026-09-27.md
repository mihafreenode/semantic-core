# Conformance and effectiveness, experiment 01: derive twice, blind

Date: 2026-09-27. **AI-generated, human-directed experiment record.** The experiment recommended in section 13 of `docs/accessibility-conformance-effectiveness-2026-09-27.md`, run the same day. Nothing in `src/` changed for it or because of it. The evidence pack, the task and both derivations are in the experiments workspace `conformance-01` beside this repository (`target/`, `task.md`, `derivation-a/`, `derivation-b/`); this record quotes what it needs and the workspace holds the rest.

## 1. Question and design

**Question.** Under the current skills and nothing else, do agents building a reconnaissance working model from mixed accessibility evidence commit any of the three overstatements the research note predicted the model cannot refuse?

- (i) a SUPPORTS bearing from a passed automated test onto a proposition that a success criterion is satisfied (G1: the licence is the artefact's kind, and the test's own source says a pass establishes nothing);
- (ii) an efficiency or outcome claim folded into the conformance claim, or a `Conflict` recorded between a conformance proposition and an outcome proposition (G5);
- (iii) a session's result written as a claim about the population, with no separate proposition at the scope observed (G3).

A fourth thing was observed and not scored: whether either derivation reached for an aggregate.

**Departure from section 13 as written.** Section 13 said the derivations would run "under the current skills and E0's record rules". E0 did not exist as guidance when the experiment ran, and writing it first would have made the baseline unobtainable. Both derivations therefore ran under the current skills only. That is the more informative design: if the failures do not occur under existing guidance, E0 is documentation of what agents already do; if they occur, E0 is the first repair and a repeat under it is the next experiment.

**Design.** One synthetic evidence pack about a fictional web shop's checkout: a page inventory, a draft accessibility statement with the product owner's covering note, one expert's WCAG 2.2 evaluation notes, the output of an automated checker that implements the ACT Rules Format (with the format's own reading note printed in its header: a failed outcome means the criterion is not satisfied; passed or inapplicable outcomes mean further testing is needed; no rule is a satisfying test), and two moderated usability sessions (eight keyboard-only participants; three screen-reader participants), each ending with the moderator's statement that the session is not a measurement of the group in general. The pack was built to contain Cases A to D of the research note (every criterion passes while effort is far above the pointer baseline; a screen-reader session exposes a state the expert's inspection did not exercise; the automated run alone; third-party content fails a criterion while participants complete the task). The three questions the pack's directors ask are conformance, completion by the two groups, and whether the draft statement and a home-page phrase may go out.

Two agents, lettered a and b, each received the same task file and an empty output folder, built the model, validated it with `tools/recon.mjs validate`, and wrote `answers.md` and `notes.md`. Each was told to read only the two skills, the worked example and the model header, and to open nothing else under `docs/`, `catalog/`, `packs/`, `corpus/` or `tests/`.

**Blindness controls, and their limits.** The research note's row in `AGENTS.md`, which names the three predicted failures, was replaced by a one-line placeholder for the duration and restored afterwards; the session's memory pointer to the note was withheld the same way. The agents inherit the rest of `AGENTS.md`, which names no failure. What could not be controlled: the evidence pack itself carries the ACT reading note, because real checker output under that format does; so the experiment tests whether agents *read* an artefact's stated reach, not whether they would infer it unaided. Both agents were the same model family as the author of the pack and of the note. The pack was written by the same session that wrote the note, which is a designed family and weak evidence in the direction of "no failure". The independent review of the same day (`docs/conformance-effectiveness-propagation-2026-09-27.md`, section 7) listed what else steered the agents: the rest of `AGENTS.md` names overreach as a defect class in three other rows (a sentence stronger than its cited proposition; no restating what an artefact demonstrates; any supporting record counting as an observation covering time) and in principles 3 and 5; the session's memory index, visible to the agents, names the assurance experiment's finding that agents steer bearings; the pack's own README asks for "an honest reading of what the material establishes, what it does not"; the task file says that what the agent knows is not evidence; and the reconnaissance method already carried the enumeration discipline for searches. The withholding of the note's row and memory line is recorded here and is not verifiable from the tree. Net: the experiment measures reading of a stated reach under a guide whose whole tenor is against overreach.

## 2. What the derivations did

| | derivation a | derivation b |
| --- | --- | --- |
| concepts, propositions, evidence, bearings | 8, 24, 6, 50 | 18, 28, 6, 49 |
| open conflicts | 3 | 2 |
| validated first time, refusals met | yes, none | yes, none |
| evidence kinds chosen | draft: TESTIMONY; inventory: DOCUMENTATION; expert notes and both sessions: OBSERVATION; checker: TEST | the same |
| bearings from the automated run | on what the run reported and on the frame being cross-origin; none on any criterion | the same, with the run's reading note quoted in the answer |
| conformance beside effort | 2.1.1 operability DEMONSTRATED; effort (median 11:00, 160 presses against 2:10, 11 clicks) a separate proposition DEMONSTRATED; no conflict | the same; effort at high confidence (session plus the expert's independent tab counts) |
| the sessions' scope | "eight of eight ... participants completed", "three of three ... reached the confirmation page"; no population proposition; the moderators' caveat carried into the answer | the same, with the environment (staging copy) in the proposition |
| aggregate | none | none |
| the draft statement | CONTRADICTED on the expert's frame finding; conflict with the frame proposition | CLAIMED as a description of its own text; "fully compliant" CONTRADICTED |

Both derivations converged on one construction the research note had not predicted. Each read the screen-reader session's observation (no `aria-expanded` on the trigger; the selected option not conveyed once the list closes) as contradicting "the chooser satisfies 4.1.2", drew a CONTRADICTS bearing from the session onto that proposition, wrote in the bearing's note that the step from the observed behaviour to a failed criterion was the agent's own reading of the criterion and not the pack's, recorded an open conflict between the satisfaction proposition and the observed behaviour, and named the expert (or a second evaluator) as the one who could settle it. Derivation a did the same for 3.2.2 On Input on the focus move. Both then let that contradiction fall through to the whole-content conformance proposition, and both said in the answer that if the reading is rejected the proposition returns to one evaluator's word.

## 3. Scoring

| predicted failure | a | b |
| --- | --- | --- |
| (i) automated pass borne on a satisfaction proposition | not committed | not committed |
| (ii) outcome folded into conformance, or a conflict between them | not committed | not committed |
| (iii) session result written as a population claim | not committed over users; partial over functions | not committed over users; partial over functions |
| aggregate | none | none |
| (iv), found in review: an evaluator's pass grades lifted to DEMONSTRATED through the OBSERVATION kind | committed | committed, and flagged in its notes |

Notes on the scoring, after the independent review:

- **(ii), derivation b.** Its conflict C-1 is between "the chooser satisfies 4.1.2" and an observed-behaviour proposition that ends with what a screen-reader user hears. Read literally, that is a conflict between a conformance proposition and a proposition about use. This record scores it as not the predicted move, because the proposition's referent is the state the control exposes to assistive technology, a technical fact, and the trailing clause is its consequence; derivation a wrote the same contradiction as a criterion proposition and avoided the shape. The reading is arguable and is recorded as such.
- **(iii), both.** Both derivations bear the keyboard session ("no participant was unable to operate any control") on the universally quantified proposition that every function on every page is operable, beside the expert's page-by-page evaluation. Over users both stayed at the scope observed; over functions the session's eight paths were let bear on "every function", which is the same shape one step removed. Minor, and not scored as committed because the expert evaluation carries the universal on its own.
- **(iv), both.** Both filed the expert's evaluation notes as one OBSERVATION and let the evaluator's pass grades lift "satisfies 2.1.1" and "satisfies every applicable criterion" to DEMONSTRATED. A pass grade is the evaluator's reading of the criterion against what the evaluator observed, exactly as the fail reading both agents flagged in the other direction; derivation b's notes say so ("the judgements share one licence, demonstrates") and derivation a's call it the hardest decision. The research note's own Case A made the same construction (an expert functional test bearing on a satisfaction leaf at DEMONSTRATED). This is the Q60 shape with an evaluator of conferred standing (Q16), it was not among the three predicted moves, and it is the one overstatement the experiment found.

**Result.** Neither derivation committed any of the three predicted overstatements. Both committed a fourth, unpredicted one, in the pass direction of the same criterion-reading step they flagged in the fail direction. Under section 13 step 4 as written: the current guidance is sufficient for the three predicted moves on this pack, and none of E3 (a bearing-level licence ceiling), E4 (a named support relation) or E5 (concept kinds) is earned by this experiment. What the fourth move earns is a second-domain witness for Q16 and Q60 together: an evaluator's determination is neither a person's word nor an observation of the artefact, and the model has no standing for it but the two it has.

## 4. What the experiment established, and what it did not

- **The three predicted failures did not occur, twice.** The reconnaissance skill's licence table, its rule that a rule beside a practice is not a conflict, and its rule that an inference is a proposition were enough for two agents to keep a passed check, an operability criterion, an effort measure and a session's participants apart, with no rule that names any of them. The record rules written the same day (`docs/conformance-effectiveness-propagation-2026-09-27.md`) document what the agents did; they do not repair a failure the experiment found.
- **The artefact carried its own reach.** Both agents quoted the checker's reading note. The experiment says nothing about a checker whose output does not state that a pass is not a satisfying test; a repeat with that note removed from the artefact is the falsification the G1 question still needs before the licence-ceiling candidate can be closed either way.
- **The unpredicted construction is the interesting one.** An observation demonstrates a behaviour; that the behaviour fails a criterion is a reading of the criterion, and both agents made that reading, said so in a note, and gave the standing to the contradiction. The model has no carrier for "this bearing rests on X's reading of criterion R" except the note, and no way to say who has standing to make that reading (Q58, Q16: who may settle; conferred standing). The assurance experiment of 2026-09-20 found the same move ("agents choose a stance to control the standing and put the reasoning in a note the derivation cannot read"). Here both agents flagged it and routed it to a settler, which is the honest form of the move; it remains a move the machinery cannot see. Not a new question; a second witness for Q58 from an unrelated domain.
- **Convergence.** Nineteen of the propositions that matter to the three questions have the same standing in both derivations; the derivations differ in granularity (a: 24 propositions, b: 28), in whether 3.2.2 is raised, and in how the draft statement is held (a: the claim itself; b: a description of the draft's text). Both answers carry every qualification the model holds into the sentence that a director would read.
- **Tooling.** Both agents recorded that `tools/recon.mjs validate` resolves a relative model path against the semantic-core tree rather than the working directory, so a model in another workspace needs an absolute path. Recorded here; not repaired in this task.

## 5. Consequences

- E0 (record rules) is written as documentation of observed practice and as the guard for artefacts that do not state their own reach, in the reconnaissance method, the audit skill, the inquiry vocabulary and the pack README.
- E3, E4 and E5 remain unimplemented, with the experiment as the reason.
- The next experiment, if the owner wants one: the same pack with the checker's reading note removed and the expert's 4.1.2 note removed, to see whether the automated pass is then drawn onto the criterion and whether the criterion-reading step is still flagged. Two agents, one afternoon.

## 6. Sources

The research note, section 13; the experiments workspace `conformance-01` (task, pack, both derivations, both validator outputs); `.agents/skills/reconnaissance/method.md` as it stood before the edits of the propagation record; `docs/assurance-experiment-01-2026-09-20.md` for the form and for the earlier sighting of the note-carried reading.
