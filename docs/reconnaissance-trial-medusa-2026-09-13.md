# Reconnaissance trial against Medusa, 2026-09-13

One question, one unrelated repository, two analyses from the same model — one produced with the reconnaissance skill and machinery, one without — adjudicated by a third agent that was blind to how either was produced and had the source available to verify against.

**Result: a tie on points, 29 to 29, and the reviewer recommended the plan produced *without* semantic-core as the basis for implementation.** It recommended porting the semantic-core plan's estimate structure onto it.

That is the headline, and it is recorded first because this repository's own rule is that substantial examples are evidence against abstractions. What follows is more useful than the verdict.

## The setup

The request, given to both: *"We want Medusa to require manual approval before fulfillment for orders above €5,000. Understand the existing system sufficiently to plan and roughly estimate this change. Do not implement it."*

Both plans came from the same agent and model. The reviewing agent was given both as "Plan A" and "Plan B", told it did not know how either was produced and must not speculate about authors, models, tools or methodology, and asked to verify consequential claims against the repository, to classify criticisms (VERIFIED ERROR, UNSUPPORTED, OMISSION, REASONABLE ASSUMPTION, OPEN QUESTION), to score each plan independently before comparing, and explicitly not to reward verbosity, terminology or structure by themselves. Plan A was the semantic-core analysis; Plan B was the baseline.

## Scores

Nine of the ten dimensions the reviewer was asked to score; it did not return a figure for proportionality.

| dimension | semantic-core | baseline |
| --- | --- | --- |
| existing-system understanding | 3 | 4 |
| evidence grounding | 3 | 4 |
| change semantics | **4** | 3 |
| enforcement completeness | 2 | 2 |
| uncertainty discipline | **4** | 3 |
| blast-surface quality | **4** | 3 |
| implementation usefulness | 3 | 4 |
| estimate grounding | 3 | 3 |
| overreach | 3 | 3 |
| **total** | **29** | **29** |

The split is the finding, and it is specific enough to be wrong later:

- **Where the method helped: describing what had to become true.** The reviewer credited the semantic-core plan for naming the obligation, the authority and the enabling action, and for stating `CreateOrderFulfillment REQUIRES OrderApproval` as a relationship — "a better description of what has to become true than Plan B's schema-and-file-paths framing — and it is the reason Plan A asks the `>` vs `>=` question that Plan B does not." Per-stream confidence labels and two priced risk scenarios were called "the single best piece of estimation practice in either document."
- **Where it did nothing: contact with the source.** Lower on existing-system understanding, evidence grounding and implementation usefulness. The method improved how the change was described without improving how well the system was read, and by the reviewer's scoring it traded some of the second for the first.
- **Where it did not help at all: enforcement completeness, 2 and 2.** Both plans placed the gate in `createOrderFulfillmentWorkflow`'s validation step. Neither found `POST /admin/fulfillments`, which accepts an `order_id` and calls `createFulfillmentWorkflow` directly, never touching that validation. Both presented their gate as the single chokepoint.

## What both plans missed

- **A second entry point to the same capability** (`POST /admin/fulfillments`). A gate in the order workflow leaves it open.
- **`order.total` is derived at read time, not a stored column** — computed through `formatOrder` and `decorateCartTotals`. It cannot be filtered or sorted in SQL, which undercuts any "orders awaiting approval" list.
- **Core Medusa has no admin RBAC primitive.** Both correctly raised "who may approve" as an open question, but neither priced the branch where the answer requires modelling work rather than configuration.
- **Which total.** `total` is gross, includes tax and shipping, and moves with returns, claims and credit lines; `original_total`, `item_total`, `subtotal` and `credit_line_total` all exist. "Above €5,000" is ambiguous between them and neither asked. The semantic-core plan asked `>` versus `>=`, the smaller of the two ambiguities.
- **Where re-approval would attach** on an order edit (`confirmOrderEditRequestWorkflow`). Both raised order edits as an open question; neither named the place or priced it.

## The semantic-core plan's own errors

- **VERIFIED ERROR, and the reason it lost.** It stored approval state in `order.metadata`, which any authenticated admin can write through `POST /admin/orders/:id`. The control is satisfiable by exactly the population it constrains, bypassing the approval endpoint, its `actor_id` record and any later RBAC — and the estimate was *reduced* on the strength of that storage choice. The reviewer's judgement on why this mattered more than the baseline's errors is worth quoting in substance: the baseline's mistakes are discovered within an hour of opening the file, while this one "works perfectly in every test the plan proposes" while leaving the feature trivially bypassable.
- **UNSUPPORTED: the estimate cited artefacts that were not in the repository under review** — `recon.mjs` and `model/questions/open-questions.md`. Both live in the reconnaissance workspace, not in the system being analysed, and a reader with only the target repository could not resolve either. The arithmetic was also not transparent: work streams summing to 5.5–11 days against a stated planning estimate of 4.5–8.

  This one is not what it first looked like. The workspace had produced the evidence: a reconnaissance record, a working model, a change analysis, and an open-questions file following the skill's template — each question with what is unresolved, what exposed it, what depends on it, whether it blocks work, who can decide, and what the answer would change, written in the project's own working language. None of it was handed to the reviewer. What was handed over was a reply that referenced those files by path, so the method's most distinctive output was the part that did not travel. The machinery renders self-contained briefs for exactly this purpose and neither was used.
- **Amount units were never addressed.** `order.total > 5000` is correct for Medusa v2 major units, but nothing in the plan said so, and an implementer carrying a v1 mental model would write the same expression and be wrong by a factor of a hundred.

For balance, the baseline's own verified error was recommending an application-level extension mechanism that does not exist — the workflow exposes one hook, `fulfillmentCreated`, created after everything consequential has already happened, and a re-registration with a different step list throws — and an overreach claim that its gate covered API, dashboard and background integrations, which was false twice over.

## What this is not

One question, one repository, one adjudication. Both plans came from the same model, so this compares method and not capability; a second model might reverse the split. The reviewer is itself an agent, and its scores are judgements rather than measurements. Nothing was repeated, so none of the nine dimensions has an error bar. The single methodological strength worth claiming is that the reviewer did not know which plan was which and was instructed not to guess.

One asymmetry is worth stating because it cuts against the semantic-core side and was invisible from the scores. Neither agent was asked for a plan *file*; both answered in a reply. The baseline had nothing but its reply, so its reply was self-contained by necessity. The semantic-core agent had a workspace, and pointed into it. The evidence grounding score was therefore given to a document that referenced its evidence rather than carrying it, while the evidence itself sat unread a directory away. This does not rescue the verdict — the storage error, the missed entry point and the opaque arithmetic all stand on the document's own content — but a rerun should hand over a rendered brief, and until one does, the evidence-grounding comparison is measuring packaging as much as method.

Two things did travel intact, and are worth recording because they were never directed. The workspace matched the topology in `docs/adoption.md` without being told to — pin, model, evidence and target system in the containing workspace. And the open-questions template was followed faithfully by another vendor's agent, in a language that was not this repository's, which is the language policy and the template doing what they were written to do.

The most uncomfortable finding is the most useful one. The semantic-core plan named an obligation and an authority and then chose a storage location that dissolved the authority it had just named — which is the failure principle 5 exists to prevent ("if a distinction matters, make it matter") and principle 8 describes ("an invariant that is stated and not enforced says so where it is stated"). The method's own principles predicted the error. The agent applying the method did not apply them to its own proposal, and the machinery had nothing to say about it, because none of this repository's refusals reach a proposed design's authorization surface.

Three findings came out of it, and all three are now bound to the reconnaissance skill as worked cases rather than as new principles — because each is a failure to apply a principle that was already loaded, and writing principle 5 a second time would not have helped. The first two are in `examples/proposing-a-control.md`, routed from the skill when a change introduces a gate, approval, permission or threshold: enumerate every entry point to the action before choosing where the gate goes, and establish that the control's state is not writable by the population it constrains. The third is a short rule beside the commands in `SKILL.md`: the rendered brief is the deliverable, and a reply that points back at workspace paths is not.

None of this was promoted further. A trial is usage, and `corpus/` cites scenarios; a single adjudicated comparison is evidence about the method, not a witness for a concept. A machinery check on single-recorded-entry-point was considered and declined: "only one door recorded" is indistinguishable from "only one door read", which is what the frontier already reports, so the check would fire on every young model. If a second case shows the same shape, that decision is worth reopening.

## A second semantic-core run, unadjudicated

The same request was later run against the same repository with a different vendor's agent and model, with semantic-core and a working language other than English. **It was not scored and no baseline ran beside it**, so nothing here is comparable to the numbers above; it is recorded because it bears on what those numbers can be read to mean. Its claims were verified against the checkout afterwards.

It avoided both of the verified errors that decided the adjudication. It identified the `fulfillmentCreated` hook and the post-creation events as occurring after the fulfillment exists and ruled them out as a blocking point — the baseline's error — citing `create-fulfillment.ts` 617-655, where `parallelize` runs at 617 and the hook is created at 648. And it explicitly refused metadata storage, proposing a standalone approval model linked to the order and carrying decision, approver, time, reason and an amount snapshot, citing Medusa's own v1-to-v2 guidance that v2 wants a new data model and a Module Link rather than an extended entity — the semantic-core plan's error, the one that cost it the adjudication. Four of its four line-level citations are exact.

It also asked which total the threshold reads, which neither adjudicated plan did, and asked whether the fulfillment's creator may also be its approver, which neither raised at all.

Two things it got wrong, both verified:

- **The bypass is bounded in the wrong place.** It prevents HTTP bypass by withholding a `fulfillment:create` permission from operational roles, and scopes the residual risk to direct programmatic calls as "trusted internal paths". But `POST /admin/fulfillments` accepts an `order_id` and calls `createFulfillmentWorkflow` directly; the uncovered door is a second admin HTTP route, on the side the plan declared covered. Stating a boundary's gaps is what `examples/proposing-a-control.md` asks for, and this run did it — against an inventory it had not taken.
- **The permission it relies on does not exist.** `fulfillment:create` appears nowhere in `packages/`, the user model has no role or permission field, and the user module contains no permission concept. The whole bypass defence rests on a primitive core Medusa does not have, asserted without evidence.

What this changes, carefully. The adjudicated result stands as it is. But the two errors it turned on were avoided here by a different agent under the same method, which makes them look agent-specific rather than method-specific on one further data point — the difference between "the method has a hole" and "the method did not save a particular agent from one". The enforcement gap is the opposite: missed a third time, now by an agent that was actively reasoning about bypasses. Three for three is beginning to look like the method's own weakness rather than anyone's slip, which is the case `examples/proposing-a-control.md` was written for and which it should now be measured against.

Worth one line, because it was never directed: the output is entirely in that language. That is a second vendor and a second model honouring a project's language policy without being asked.
