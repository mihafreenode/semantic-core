# The reconnaissance method

Everything in this file is a worked consequence of `core.md` for one situation: the system already exists, and the evidence is its own documentation, code, tests and schemas.

## The loop

Two halves. The first is complete on its own and is what a reconstruction for documentation runs; the second runs over the model the first built, as often as there are requests.

```
documentation + source + tests + schemas + screenshots + stakeholder notes
  -> evidence          (what was read, run or seen, anchored and dated; a person's word as TESTIMONY)
  -> propositions      (what you think it means: statements and relationships, with cardinality)
  -> working model     (standing derived from evidence; contradictions kept)
  -> product page      (mechanical: an area's concepts, relationships, rules, permissions by layer,
                        workflows, screens, discrepancies, unknowns, evidence)
  -> sketch            (mechanical: one low-fidelity screen per VIEW in the area, what it shows,
                        offers and requires, with standing; every absence in words)
  -> settlement        (people with standing accept rules; divergent layers become requests)
  -> product page again (the same renderers; settled rules marked, divergences tracked)

proposed change
  -> semantic delta    (what meaning changes; a hypothesis, not a file list)
  -> propagation       (mechanical: what the recorded relationships say it may reach)
  -> threads           (mechanical: weak edges, frontier, contradictions, unrecorded actions)
  -> investigation brief -> repository agent -> findings -> model extended -> propagate again
  -> blast surface     (what is reached, with the weakest edge on each path)
  -> work items        (coherent responsibilities, each tracing to reached meaning)
  -> estimate          (ranges; arithmetic beside judgement; assumptions; scenarios)
  -> estimator brief   (the chain from every number back to the request)
```

The model guides the repository work; the repository work improves the model. Run the loop as many times as the budget allows, not until the repository is exhausted.

## Epistemics you must keep

**Evidence is what was read, run or seen.** A documentation section, a test, a symbol, a table or column, a migration, an API operation, an observed behaviour (a log, a trace, a screenshot of a running screen), a person's word, or (weakest) a name. "Run" means run by somebody else, or by you on a copy with a disposable database on the person directing the work's say-so; the system under observation itself is read-only, and a test suite executed against its database is a write (`SKILL.md`, the third overriding rule). A test you did not run is TEST evidence for what its code asserts, which is most of what a test can tell you anyway. Anchor it as `system/type/id` where the system is the artefact's origin as a *role*, the type is the artefact kind (`Symbol`, `Test`, `Section`, `Table`, `Column`, `Migration`, `Operation`, `File`, `Screenshot`, `Note`) and the id is a stable name, never a line number. Record the revision you read it at. Line ranges and quotes go in `excerpt`; they are presentation.

The system segment is also how enforcement layers stay legible. In an application whose UI, server and database can each say who may do what, anchor each layer under its own role (`ui/Component/...`, `app/Symbol/...`, `db/Table/...`, `db/Grant/...`, `tests/Test/...`, `docs/Section/...`, `stakeholder/Note/...`), so the product page can show, per permission, which layer supports it, which contradicts it, and which is silent. A layer that is silent about a permission is the case no contradiction check can catch; the matrix exists to show it.

**What you infer is a proposition, and a proposition cannot be its own evidence.** The machinery refuses an evidence record whose provenance method is INFERRED or DERIVED. Your reading of a handler is a bearing from the handler's evidence record to your proposition, with a note saying why. Your reasoning is never citable (the kernel's `isCitableAsEvidence` says the same of AI_INTERPRETATION).

**Sources do not have identical authority, and they are not ranked.** Documentation *asserts* intended meaning; a test or an observation *demonstrates* behaviour; a symbol, schema or contract shows what is *built*; a person's word *claims*; a name *suggests*. Standing is derived from which kinds bear on a proposition:

| standing | means | accepted for propagation |
| --- | --- | --- |
| DEMONSTRATED | a test or observed behaviour supports it | yes |
| ASSERTED | documentation supports it, nothing executable does | yes |
| INFERRED | only implementation, schema or contract artefacts support it, or a search by text or by references over a delimited set | no, unless a person accepts it |
| CLAIMED | only a person's word supports it (TESTIMONY); nothing in the system bears it out yet | no, unless a person with standing accepts it |
| SUSPECTED | only a name suggests it, a search by name found nothing, or a declaration nothing reaches carries it | no |
| UNSUPPORTED | recorded as important; nothing bears on it | no |
| CONTRADICTED | citable evidence contradicts it, whatever else supports it | no, until refined or settled |

Confidence in a proposition comes from the *diversity* of support: documentation plus enforcement plus a test is high; one kind is medium at best; a name corroborates nothing, and neither does a person's word (a stakeholder repeating the manual is not a second kind of evidence). Do not write these words yourself; record bearings and let `standing()` derive them. Diversity is counted per kind, and the machinery cannot see through it: a test generated from the documentation it tests reads as two independent kinds, and two implementation layers that agree read as one. When you know a test and a document share one origin, say so in the bearing's note; the count will still be two, and the reader will know why not to trust it.

**A licence is the artefact's; what the artefact bears on is yours.** The table above says what a *kind* of evidence licenses, and the machinery applies it to whatever proposition you draw the bearing on: a test drawn on a proposition demonstrates it, whether or not the test read that far. So draw each bearing on the proposition that says what the artefact read, ran or showed, and let anything broader be a second proposition. A test report demonstrates that the test ran and what it recorded, and says nothing about the capability the test was run for; a clean run of a check that reports only failures demonstrates a clean run, and the property it checks for stays UNSUPPORTED until something reads it, because a check whose pass is weaker than its fail (its own documentation usually says so: "no violation detected", "further testing needed") refutes on a fail and establishes nothing on a pass. No evidence kind is graded by pass against fail: the machinery grades a SEARCH by how it enumerated (by name it suggests; by text or by references over a delimited set it is a reading of what is built), and grades every other kind by what the artefact is, so the discipline is the bearing's target, and nothing refuses a bearing drawn too far. `tests/reconnaissance/boundaries.test.ts` and `tests/packs/boundaries.test.ts` hold that limitation as executable scenarios; the limitation was found as G1 of `docs/accessibility-conformance-effectiveness-2026-09-27.md`, and the sentence above is the whole of it.

**State an observation at the scope observed.** A session, a sample, a panel or an extract demonstrates what happened to the items it covered: "participants p1 to p8 completed the task", "three of the twelve rows carry the field", "the register as extracted on 12 January". The proposition about the population, the whole register or the period is a separate proposition, and the step from the one to the other is an inference nobody's artefact licenses: it stays UNSUPPORTED, or CLAIMED on the word of whoever drew it, until a procedure that licenses it (an enumeration with its completeness, a sampling rule with its name) is recorded as what it is. Writing the sample's evidence onto the quantified proposition is the overstatement the machinery cannot see (a quantified statement passes under its own id), so the scope is carried by the sentence: name the members, the dates or the count in the proposition itself. Where the propositions are one per member, the normative population reading counts what was examined and reads the rest as not examined; that is the construction to prefer when the members can be enumerated.

**A declaration is not enforcement until something reaches it.** A routine that declares which roles may run it, a constraint, a grant, a policy class: each says what a layer *would* enforce, and nothing about whether anything running gets there. Record what reaches the artefact on its evidence record (`reached`: the callers or entry points found, and how they were enumerated), and the machinery refuses a built artefact bearing on a REQUIRES or FORBIDS relationship without it. A search that found no caller is recorded too, as callers none: the artefact then *declares* rather than supports or contradicts, the matrix shows it as such, the page lists it as a difference, and a conflict resting on it alone is refused, because nothing running disagrees. One reconstruction recorded an orphan routine's role list as the model's sharpest disagreement and queued it for a product owner, and the same day recorded a routine whose name read as a superseded copy as unused, when it ran on every sign-in. The layer discipline was followed both times; the caller search was the missing step, in both directions.

**Scope and enumeration are different questions.** A finding of absence scoped to the layer that looked is still wrong when the search enumerated the wrong set. "No procedure updates it" is correctly scoped to the data layer and false when the only writer is an upsert named for creation. Record a search as SEARCH evidence with its `enumeration`: the set and how it was delimited. By name over a naming convention the system does not consistently follow *suggests*, and the draft check will ask for the hedge; by text or by references over a bounded set is a reading of what is built and bears as one. Writing the delimitation down is what exposes that the search was by name. And a negative claim carries no consequence clause: "nothing clears the timestamp" is a claim about the layer, "so it cannot be undone" is a claim about the world, and the second was false because three other facts composed to go around the first.

**An uncertainty is not a chore.** Uncertainty is preserved when it needs a decision, an observation, or access nobody has. Evidence sitting in the target waiting to be read is a chore, and a hedge written over a chore is deferral wearing rigour's clothes: it passes every check, reads well, and hides a scope change inside an artefact people cost work from. Before writing "has not been established", ask whether establishing it is bounded and in the target; if it is, read it. The most common chore is the target's tests, which are the one kind of evidence that demonstrates rather than implies and the one most often left unread; `workflows/document.md` makes their inventory a step, and the page says how many of an area's propositions a test bears on.

**Settled is not the same as accepted.** `accepted` says whether propagation treats a proposition as current meaning of the system, and a contradiction removes it. `settled` says whether somebody has recorded an `Acceptance` for it, and a contradiction does not remove that: a product owner's decision that administrators may add users of any role stands while the UI still restricts the selector. An acceptance records who accepted, not whether they had standing to settle; the model does not check that (Q58, open), and every acceptance is read, in canonical order. The page shows a settled proposition as a rule with its implementation diverging, under Known discrepancies, only when two things hold: the proposition names a concept of kind RULE or OBLIGATION, and at least one contradicting artefact shows what runs or was built (a test, an observation, a built artefact, or a search by text or by references). So when you record a decision about a rule, name the rule's concept in the proposition's `about`. Any other settled, contradicted proposition reads as a settled proposition that is contradicted, and nothing more: one account of a past act accepted over a machine log, or a classification a second person disputes, is neither a rule nor an implementation's departure. The layer that must move gets a change analysis. Never record a settlement by editing a bearing or deleting the diverging evidence; the divergence is the point.

**A concept licenses what the model understands about it.** `understandingOf` takes the best standing among everything recorded about a concept as the ceiling and caps it at medium when part of it is contradicted. A changed concept licenses exactly that; a reached concept the weaker of that and the path that reached it. A work item that changes a concept the model knows by name only may claim low and no more, however clear the request; one that touches a reached concept about which the model holds a contradicted rule may claim medium and no more, whether or not anybody recorded a conflict. Reconstruct or refine first.

**Contradictions are data.** When documentation and tests say X and an endpoint appears to do not-X, record the endpoint as evidence bearing CONTRADICTS on X, record not-X as its own proposition with the endpoint supporting it, and record a conflict between the two with a one-sentence reason. Do not pick the more official-looking source. A conflict is closed only by a resolution naming a *refined* proposition ("immutable except under OverrideApprovedOrder authority"); the machinery refuses a resolution that simply picks a side, and the conflict stays in the record. A rule against a practice is not a contradiction, because "rule R requires X" and "the practice did Y" can both hold, so do not record a conflict between them. Use one of two constructions. The explicit prescriptive form records the rule as a proposition about a RULE or OBLIGATION concept and the practice as a separate fact. It is the honest form before anybody has settled the rule, and the page does not list it as a difference. The descriptive shorthand records one proposition about the behaviour that also names the rule's concept. The decider's acceptance and the contradicting artefact then make it a settled rule the implementation diverges from. Neither construction records a permission to depart; that is not modelled.

**Candidate is not accepted.** A relationship supported by one handler is INFERRED: the code appears to do this, nothing states or tests it. It propagates under a standard or deep budget and arrives with medium confidence at most; it is a thread for the next investigator. It becomes accepted when a test or documentation bears on it, or when a person records an acceptance (provenance method CONFIRMED). Do not manufacture acceptance by writing documentation yourself.

**Absence is a question.** An action in reach with nothing recording it, a reached concept with nothing downstream, a changed concept nobody has stated the meaning of: the machinery phrases each as a thread. Do not classify an absence as a gap, a defect or a design decision; say what should exist if the model is right and let the investigator look.

## What machinery does, and what you do

| deterministic, done for you | interpretive, yours |
| --- | --- |
| reference and identifier validation; duplicate artefacts; one artefact bearing twice on one sentence; a cardinality that is prose | reading prose and code and proposing what they mean |
| standing, corroboration, acceptance, settledness, open conflicts | deciding whether an implementation detail is domain-significant |
| the product page: scope from roots, understanding per concept, permissions grouped by authority, the enforcement-layer matrix, discrepancies, unknowns, the evidence index | choosing the roots; reading a screenshot; deciding whether a stakeholder sentence is an observation, a claim, a question, a request or a design proposal |
| the sketch: one screen per VIEW in scope, fields from reads, buttons from the actions it shows, conditions and consequences from their relationships, observed statements apart, gaps in words | reading a component into what the screen shows, offers and guards; deciding whether an absence is an unread screen or a system action |
| the proposal check: each label a proposed screen claims answered from the model (resolved, candidate, named, missing), an offered action's authority or its absence, assumed structure or its absence, presentation claims set apart | writing the proposal's labels from a stakeholder's sentence; deciding whether a gap is unread or absent |
| the draft check: every citation resolves, weak standings are qualified on their line, nothing is called settled without an acceptance, open conflicts and diverging rules in the area are carried, consequences cite or hedge | the functional story itself: what to synthesise, what to hedge, which consequence follows and from which propositions |
| propagation over recorded relationships, bounded by a budget, with the weakest edge carried and truncation reported | proposing relationships from what you read; choosing the budget |
| threads: weak edges, proposed edges, frontier, contradictions, unrecorded actions, unstated meaning | answering them |
| grounding of work items; confidence never above the weakest path; dependency cycles; overlap flags | decomposing the blast surface into coherent responsibilities; judging complexity and risk |
| serial aggregate; scenario arithmetic; what an assumption's failure reopens; schedule order | the estimates themselves, the planning adjustment and why, which assumptions deserve a scenario |
| reachability: a built artefact bearing on an enforcement says what reaches it or is refused; an unreached declaration bears as a declaration, never as support or contradiction; a conflict resting on one is refused; a SEARCH carries its enumeration, and by name it only suggests | the caller search itself; deciding what set to enumerate and how |
| staleness: which evidence a new revision touched and which propositions rest on it | deciding whether the proposition still holds |
| provenance: every rendered document names the model digest and the snapshot it came from, and `check-artefacts` reports which committed documents rest on a model or snapshot that has since changed | regenerating them, and rewriting the authored draft when the model changed |
| both briefs, byte-identical across runs | the semantic delta, the acceptance implications, the regression surface, the risks |

If you find yourself computing what machinery computes, stop and record the inputs instead. If you find machinery deciding what only reading can decide, it is a bug; say so.

## Reading a walk

Each reached concept carries its best path (strongest weakest edge, then fewest hops) and every other edge by which the walk also reached it. Read the alternatives: a concept reached by a demonstrated edge *and* a contradicted one is contested and low, and the brief says so. The relationships the change itself proposes are followed at every budget and listed apart from declined candidates; a hop over one reads PROPOSED, and anything reached only through one stays low, because the request asserts the edge and nothing in the system yet does.

## Budget

Three presets trade cost for confidence. `quick` follows accepted edges two hops and declines candidates: enough to say "roughly what does this touch" in minutes. `standard` follows candidates four hops: enough to decompose work. `deep` follows twelve: for a fixed-price quotation, when the frontier and the truncation list must be empty or explained. Whatever the budget, the walk reports what it declined and what it stopped in front of, and the brief carries both. An analysis that hides its frontier reads as "no impact", which is the one thing it must never read as.

The budget bounds hops and nothing else. On a real repository expect two effects the worked example is too small to show: a long lifecycle with bidirectional transitions will reach most of itself under `standard` with respectable-looking confidence, because lifecycle edges are the ones repositories test; and, since most real evidence is IMPLEMENTATION and therefore INFERRED, `quick` will walk little and `standard` will thread nearly every edge. Neither is a reason to trust `quick` more or to prune by hand. Report what you excluded and why, and record the size of the reach in the analysis; the first real repository is what decides whether the budgets need a reach cap.

## Stopping a reconstruction

A reconstruction for documentation has no blast surface to bound it; the area named by the page's roots bounds it instead. Stop reading when all of these hold for that area:

- every concept on the page has at least one statement with a standing, or is deliberately left as "known by name and relationships only" and that shows under Unknowns;
- every structural relationship the schema shows between the page's concepts is recorded as `HAS` with the cardinality the schema states;
- every action on the page that any layer guards has its `REQUIRES` to an authority, and the enforcement-layer matrix has no row that reads as silence you have not accounted for (either the layer was read and is silent, and the bearing notes say so, or it was not read and the page's Unknowns say so);
- every disagreement between layers, between documentation and code, or between a stakeholder's present-tense claim and the system is a CONTRADICTS bearing, not a pair of true descriptive sentences;
- every stakeholder request is a change-analysis file, every stakeholder question is in the open-questions record with who can settle it, and no proposal about how a screen might look has become a proposition;
- every screen in the area reads something and its actions are guarded or recorded as unguarded, or the sketch's gap for it is accounted for: the component was not read and Unknowns say so, or the thing is not user-facing and a statement says so;
- someone who knows the application could correct specific lines of the page rather than explain the area from scratch.

## Stopping a change analysis

Stop expanding when all of these hold:

- the major propagation paths are traced, and the weak edges on them are either investigated or listed as threads;
- the affected implementation responsibilities are named, not the affected files;
- the important downstream consumers (event handlers, jobs, queries, exports, notifications) are examined or listed on the frontier;
- the remaining unknowns are written as assumptions with who could settle each, or as threads;
- more reading is unlikely to change the work decomposition;
- each work item is bounded enough to carry a range.

Do not spend an hour proving what five minutes suffices to identify as a thread for the deep agent.

## What reconnaissance is not

Not a specification: the working model is evidence-backed understanding, and it says so, and so does every page rendered from it until a person with standing settles a rule, at which point that rule alone is marked settled. Not a compliance opinion: an obligation chain (external obligation, semantic requirement, implementation mechanism, evidence) can be recorded as propositions and bearings, and the most it may conclude is "supported by observed evidence" or "no evidence found". Not a quotation: contingency, communication, deployment, support, contractual risk and margin belong to the person quoting, outside the model. Not a plan: work items and dependencies are a proposal for an estimator to change.
