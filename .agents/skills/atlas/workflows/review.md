# Review whether the screens make sense

Appearance, responsive layout and fidelity to a mock are the tractable part. This workflow is for the other part: whether a screen in a state makes sense to the person using it. It is a loop, and its aim is to spend a person's attention only where a person is needed.

Read `../method.md` ("Review: facts, findings, verdicts") first. The data shapes are in `../contract.md`.

## The loop

| step | who | produces | may not |
| --- | --- | --- | --- |
| 1. Measure | a script in a browser | `data/derived/probe.json`, `facts.json` | judge |
| 2. Establish intent | an agent that reads the project | `intent` and `lifecycle` per scene, each statement with its source, and a list of what could not be established | invent a requirement |
| 3. Critique | an agent that did not design or build the screen | findings | see the earlier feedback it will be scored against; decide a product question |
| 4. Verify against the domain | a second agent, with the domain sources | findings about controls and sentences that do not fit the state | judge taste |
| 5. Adjudicate | the agent running the loop | merged findings, duplicates joined, each with evidence; questions for the owner | drop a finding because it is inconvenient |
| 6. Verdict | a person | agree, not a problem, intended, needs a decision | — |
| 7. Generalise | an agent | a class, its signature, candidates elsewhere, each with a context check | apply a change the person has not seen |
| 8. Correct and hold | whoever builds | the change; a check that fails if it comes back | weaken a check to pass |

Steps 2, 3, 4 and 7 are separate agents on purpose. One agent asked to design, criticise and confirm will confirm.

## 1. Measure

Open `viewer/probe.html` through the atlas server, then run `build/facts.mjs`. Keep the browser page visible while it runs; a background page is throttled.

What it can establish: overflow, clipped text, the controls present at each viewport and whether each is enabled, controls that exist at one viewport only, what one rendering offers that the other lacks, repeated sentences, how much there is to read, project-listed internal words in visible text, and whether an agreed correction is still in place.

What it cannot: anything in the right-hand column of the table in `method.md`. Read the first lines of its output before using it. If it reports `inert-rendering`, the drawings disable every control and the control facts are void for that rendering: availability can then be checked only against a rendering that runs.

### The same scene at every width and in every rendering

The probe also records, at every viewport and for each rendering, how the scene is built: each table and whether it is still a table, has been stacked into cards or scrolls sideways; its column headings and whether they are still visible; groups of cards; field labels; help; the share of the width used; the height. It then narrows one frame from the widest to the narrowest width in steps and records each width at which that structure changes. From this `facts.mjs` reports:

| fact | what was measured |
| --- | --- |
| `layout-transform` | a table at one width is stacked or scrolling at another |
| `lost-at-width` | column headings, labels, controls or help present at the widest viewport and absent at a narrower one |
| `structure-differs` | at one viewport the two renderings build the scene differently |
| `content-differs` | text or controls one rendering has and the other lacks |
| `breakpoint` | this scene changes layout at a width few other scenes of the rendering share |
| `height-differs` | the same words need more than twice the height in one rendering |
| `small-targets` | at a narrow viewport one rendering's controls are small and the other's are not |
| `clipped`, `overflow`, `misaligned`, `whitespace` | geometry |

A responsive layout is supposed to change, so most of these are not defects. Three devices keep the list reviewable:

- **Patterns.** A fact carries a `pattern` and the number of scenes that share it. Thirty scenes whose table scrolls at the narrowest width are one decision, taken once.
- **Recorded adaptations.** When the owner says a pattern is intended, record it in `atlas.config.json` under `review.adaptations` with the reason and where the rule is written. Matching facts are then shown as explained and leave the filter. Record one only on a person's word or a source that states the rule; a pattern being common is not a reason.
- **Review by exception.** The map filters to screens with unexplained differences or findings awaiting a verdict, and says how many screens of each area the filter hides: a filter that silently empties a column reads as "nothing here". Each fact on a scene has a control that shows both renderings at the affected width.

Neither rendering is the reference. The wireframe is not assumed right and the design is not assumed newer; a difference is a question until someone answers it. Do not compare pixels: two renderings are meant to look different, and the comparison is of structure, content and what is available to the person.

Before anyone reads the facts, an agent checks the measurement itself against the pages' own styles, pattern by pattern: a rule that hides column headings may repeat each heading inside its cell, in which case nothing was lost; a drawing may be fixed-width by design; a figure isolated from a long page may measure as mostly empty. A fact kind that turns out to be an artefact of the measuring is removed from the script or marked so, and the correction is kept, because the next project will hit it too. The same agent then looks for differences the script did not report, on a sample of dense scenes, and says what measurement would have caught each.

### Screens that should mirror each other

A product family often has a rule nobody wrote down: this product's screens follow that product's, except for a few widgets that belong to its domain. Until it is written, every divergence is a matter of taste and nobody can list what is missing. When the owner states such a rule:

1. Record it as a decision on the area it governs (`target.area`), in the owner's words, with the exceptions they named. From then on every finding on a screen in that area has to list it as considered.
2. Pair the screens in `data/curated/counterparts.json`. An agent may propose the pairing from names, kinds and the project's own register; every pairing it inferred is marked `guess` and shown as unconfirmed until a person confirms it. A screen with no counterpart is listed as unpaired with the reason. A screen in neither list is a gap.
3. Name what may differ per pair (`except`). That switches off the structural comparison for the pair. Whether both are drawn is still compared.
4. `facts.mjs` then reports, in the renderings the file names: a screen or state that is not drawn where its counterpart is (`mirror-undrawn`, in either direction, and when neither is), and a paired state built differently (`mirror-differs`). On a scene the atlas links to its counterpart.

The rule says the two match. It does not say which one is finished, so the check runs both ways: the model can be the one that is behind.

In the first use, the missing drawings turned out to sit exactly on the screens the main journeys pass through, and the scene-by-scene view had reported each one correctly without anyone seeing the pattern. A rule stated once turned fifteen separate "no rendering" notes into one work list in journey order.

### An empty measurement is not a measurement

A frame that had not finished drawing measures as a page with no text and no tables, and every comparison then reports a difference that does not exist. The probe measures an empty frame again with more time and, if it stays empty, records it as `unmeasured`. `facts.mjs` lists those and concludes nothing from them. Run the probe again for those scenes with `?only=<part of a scene id>`; a partial run replaces only what it measured. When a comparison reports that a page "has no table" and the page plainly has one, suspect the measurement before the page.

What the first real run of this measurement got wrong, and what the script now does about it. Expect the next project to find more of the same kind:

- A table stacked into cards reported "headings lost" whether or not each value still carried its label. The probe now reads a cell's printed label and accessible name and says how many stacked values carry one. In that run the styles promised labels and the pages never supplied them: the transformation was intended and documented, the loss was a defect, and one measurement had bundled both. **Split a fact when part of it is intended and part is not**; an adaptation must never cover the defect half.
- Text hidden from the eye and kept for assistive technology counted as visible and as clipped.
- "Scrolls sideways" was reported where nothing scrolls and the excess is cut off.
- Only the innermost elements were read, so words beside an icon or an emphasised word were dropped, and a changed status word went unseen.
- A dialog shown alone on a wide viewport was reported as mostly empty.
- A table starting to scroll because of its content was counted as a breakpoint.
- Demonstration chrome inside a drawing (state switchers, notes to the reader) was measured as product content. Hide it per rendering in the configuration.
- Differences nobody had thought to measure were found by the agent reading the styles: identical text taking three times the height, touch targets half the size, a two-pane layout collapsing at different widths. Each became a measurement or stays listed as a known blind spot.

Report the yield honestly: how many facts, how many shared patterns, how many single facts, and how many decisions that leaves a person. Several hundred facts that reduce to a dozen decisions are useful; the same number presented as a flat list are not.

A project that already has browser tests (Playwright or another) keeps them. The probe is not a replacement; it is the cheapest sweep of every scene, and it produces the text a reviewer who cannot open a browser will read.

## 2. Establish intent

For each scene on a journey people actually walk, write `intent` (who, wants, decides, needs, on request, diagnostic) and `lifecycle` (the state of the thing shown, whether that state is permanent, which actions are legal, which can never be, which are unavailable now and until when).

- Derive from what the project holds, in the project's own order of authority: accepted decisions, the domain model and its code, requirements, journeys, the implementation.
- Every statement names its source. A statement with no source goes into `unknown` as a question, with who could answer it.
- Brief the agent that an honest unknown is a better result than a plausible sentence, and that invented statements will be counted. Then count them: check a sample of statements against their sources before any critique relies on them.
- `lifecycle.permanence` is the field the control rules depend on. If the project cannot say whether a state is permanent, that is a question for its owner, not a default.

## 3. Critique

Give the critic: the scene's intent and lifecycle, the probe's text of each rendering, the pages and pictures, the journey, and the decisions already recorded on the scene. Do not give it the design rationale as something to defend, and do not give it the feedback corpus if its result will be compared with that corpus.

Ask it to challenge every significant element, not to compare the build with the mock; the mock may be the poor decision. The questions that earned their place:

- Does the person need this here, permanently, to make the decision the scene is for? If not: on request, or gone?
- Is it said once? Is the same action offered under two names?
- Is it in the person's words, or the system's? Would a person in this role say this word aloud?
- Does the screen explain the system (its guarantees, its mechanics) to someone who did not ask and cannot act on it?
- Does the person benefit from seeing what went right, or only what needs them?
- Is the thing they came to work on the largest thing on the screen?
- Is the next step visible when this one is finished?
- Is every sentence true in this state, and attached to the right subject?
- Could each control ever be used in this state? By this role? On this device?
- Does the screen make its purpose plain without an article beside it?

Every finding quotes what is visible, says which statement of intent it rests on, proposes the smallest change, and says whether it needs a correction or a decision. A finding with no quote is not accepted. A scene with nothing wrong is reported as clean; a quota of findings per scene produces invented ones.

## 4. Verify against the domain

A separate pass with the domain sources open, on controls and sentences only:

| what is drawn | what the lifecycle says | reading |
| --- | --- | --- |
| a control | the action can never happen in this state, for anyone | remove it; a disabled control promises a condition under which it wakes |
| a control | the action is unavailable now and will become available | disabled, with what it waits for |
| a control | the action belongs to another role | absent for this role, unless the project decided otherwise |
| a control | it exists for another device's layout | absent on this one |
| "edit", "change", "adjust" on something immutable | the action creates a successor and leaves the original | name the successor ("create a new version"), never the edit |
| a sentence about state | the state shown differs, or the subject is another object | a truth finding; these are found by reading the domain, almost never by looking |

These are reasoning patterns. They are not rules to hard-code: which states are permanent, which roles exist and what a successor is called belong to the project.

## 5. Adjudicate

Merge the passes. Join findings that are one problem. Before a finding goes to a person:

1. Open the scene and confirm the quoted text is there.
2. Read the decisions recorded on the scene and list them under `considered`. The check refuses a finding that skips one. If a decision already answers the finding, it is not a finding; if the finding disputes the decision, say so in the claim.
3. Sort it: **correction** (the intent and the lifecycle settle it), **decision** (two readings are both defensible and the sources do not choose), or **taste** (drop it, or keep it as low confidence and say so).

Write the result to `data/findings/findings.json`. Decisions go to the owner as questions with the options and what each changes. Never settle one by assumption to keep the loop moving.

Then group the findings into `data/findings/queue.json`, so the person decides each thing once:

- Join findings, and measured patterns, that one answer would settle: a shared component, a root cause, a convention, a product question. Forty findings about one table rule are one question.
- For each group, look for an answer the project has already accepted: a recorded decision, an accepted design rule, the behaviour of the shipped product. Cite it under `answeredBy`; the group then asks for a confirmation. Where the sources disagree or say nothing, it asks for a decision, with the options and what each changes.
- Give two or three examples that show the problem best and list every scene it touches, so that the answer can be applied everywhere at once.
- Order the groups by the attention they save: findings and patterns joined times scenes touched.
- Say on every finding what it was checked against (`seen`). A finding from a drawing or from reading code is a claim about the design; only one seen on the running application is a claim about the product.

## 6. Verdict

The person opens the atlas and answers each finding with one click: agree, not a problem, intended, needs a decision. The verdict is theirs and lives with the review, not with the findings. With a decision queue, they answer a group once under "Decisions to make", and the answer becomes the verdict of every finding in the group that has none of its own; a single finding can still be answered differently on its scene. Measure the queue by the answers it saves: findings joined against questions asked.

What each verdict becomes:

- **Agree**: a correction to make. If the finding carries a `check`, `facts.mjs` reports it until it is gone, and again if it returns.
- **Intended**: a decision record, with the reason in the person's words. This is where design intent is preserved: at the moment it was challenged and defended, and nowhere else. The next review must list it as considered.
- **Not a problem**: a false positive. Keep it. The rate is the measure of the critic, and a class of them is a correction to the brief.
- **Needs a decision**: an open decision record, visible on the scene until taken.

## 7. Generalise

Feedback from a person on one screen is asked one question before it is fixed: is this a class?

| it is | sign | then |
| --- | --- | --- |
| a principle | holds wherever the same kind of user decision occurs | add it to the critic's questions for this project |
| a shared component defect | every instance is one component | fix the component; list the screens to re-review |
| a recurring antipattern | several independent instances, one shape | write its signature; search; fix consistently |
| a missing domain rule | the screen is wrong because nobody decided when a fact holds | a question for the owner; the screens wait |
| a preference or exception | true of this screen for a reason that does not travel | record it on the scene; do not search |

For a class, write a **signature**: what in markup, code or a drawing counts as an instance. Say plainly when there is none and the class needs judgment. Search with it. For every candidate, write the **context check**: what about this screen's user, state or lifecycle could make it not a problem here. Keep the candidates where the context differs; they are how over-generalisation shows.

Propose; do not apply. A generalised change reaches the person as a list of candidates with their checks, and they agree to the class once, not to each instance.

## 8. Correct and hold

Make the change at the source the project names (the component, the mock, the copy). Then:

- turn the agreed finding into a check where it can be one (`check.absent`, `check.present`, or a browser test in the project's own framework);
- rerun the probe and the facts; a `still-there` fact on an agreed finding is an open correction or a regression;
- the scene's review mark goes stale by itself when the drawing changes, so the person is asked to look again at exactly what moved.

## What to count

Keep a small ledger per round, in the project: how long the person spent, how many findings, how many agreed, how many were not a problem, how many needed a decision, how many candidates a generalisation produced and how many held, how many agreed corrections came back.

| measure | what it tells you |
| --- | --- |
| not-a-problem share | whether the critic is worth reading |
| classes found without a person | whether the loop finds what people find |
| person's classes the loop missed | what the brief still lacks |
| candidates that held, of those proposed | whether generalisation is safe to trust |
| corrections that came back | whether the checks hold |
| decisions escalated | the part that was always the person's |

Report what was demonstrated separately from what is expected. One round on one project is an observation.

## Test the loop on the project's own history

A project that has been corrected by a person before holds the answers to a test nobody has taken yet. The repository's history shows what was built, what the person objected to and what replaced it. Use it to find out whether the loop would have caught those problems, before trusting it on new work.

1. **Mine the history.** One agent reads the commits that corrected an interface, with the messages and any review notes, and records for each: what the original got wrong, why the correction was preferred, what knowledge of the domain would have prevented it, and who the feedback came from. Keep three origins apart: a person's stated objection, an agent's review, and cannot tell. A change is not an improvement because it came later; record changes whose reason is unknown as unknown.
2. **Group into classes.** The same objection made five times is one class. The classes are the yardstick for the critics in step 3 of the loop: how many did they reach on their own?
3. **Build cases.** For a spread of classes, a case is the interface as it stood before the correction, with a short brief saying what the screen is for and who uses it, and a sealed key naming the defect. Add controls: versions that received no correction.
4. **Review blind.** Two reviewers who have not seen the history, the keys or each other review every case and rank what they find. Score against the key: found near the top, found low, partly, missed; and for controls, flagged or passed.

Faults in the test itself that have to be designed out:

- **One revision per file family.** Two cases that hold the same page at nearby revisions show the reviewer the later fix. Take each page once.
- **Strip what names the fix.** Comments, change notes and test names in the snapshot often describe the correction that is about to happen.
- **A control is "no recorded correction", not "no defect".** A reviewer who flags a control may be right. Read what was flagged before counting it as a false alarm, and give it to the owner if it stands.
- **Similar problems still present.** For each class, search the current interface for the same fault. What is found is a finding like any other, with the historical case as its precedent.

Keep the cases. They are the regression suite for the review method itself: rerun them when the brief, the checklist or the model changes.

## What the first real run taught

General lessons, recorded so the next project does not pay for them again.

- **Run two critics, not one better critic.** A critic who sees only the drawing and a critic who has the intent and the domain sources find different things. The first finds what a newcomer trips over; the second finds what contradicts a rule. Merge afterwards and keep which pass found what.
- **Sample derived intent before relying on it.** Intent statements derived from sources were mostly right and not all. Have a second reader check a sample against the cited passages, and count.
- **Install the skill before briefing agents.** An agent told to follow a workflow that is not yet in the project goes looking for it elsewhere.
- **Drawings with every control disabled** cannot answer whether a control is available. The probe reports this once, as `inert-rendering`, and withholds the control facts instead of listing hundreds.
- **A generalisation can contradict a decision in another area.** The same fault on a screen that belongs to another part of the product may be that part's deliberate choice. A candidate outside the area where the feedback was given goes to that area's owner as a question.
- **Reading code and drawings does not show** how dense a screen feels, whether a gesture is comfortable, or how a page behaves with real data and real delay. Say so where the findings are reported.
- **Lifecycles sharpen reviews.** Once a thing's states and permitted actions are written down as a diagram (`workflows/diagrams.md`), a screen that offers an action its state does not permit, or omits one it does, is a measured fact instead of something a critic has to notice.

## Limits to state every time

- A deterministic check passing says the drawing has no measured fault. It does not say the screen is good.
- A critique of a mock is a critique of the mock. The running application can differ; say which was reviewed.
- An agent's finding is a proposal until a person gives a verdict.
- Agreement between two agents is weak evidence: they share training and often share the brief. Agreement with a person's independent feedback is the stronger test.
