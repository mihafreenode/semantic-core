# Repository-grounded product Q&A: design assessment

Date: 2026-09-19. Subject: whether semantic-core can support answering product questions from non-engineering roles (sales, marketing, product management, support) out of a software repository's evidence, in the asker's language, without losing the epistemic status of what the repository establishes, and with the questions that need judgement escalated with their research already done. An assessment, not a design decision; nothing was implemented. Written against the repository as it stands after the inquiry slice (`docs/inquiry-slice-2026-09-19.md`), which is frozen until its first real witness runs.

## 1. What already exists

Most of the capability exists as parts built for adjacent purposes. Listed by the question they already answer.

**What does the product mean, and how well do we know it?** The reconnaissance working model (`src/reconnaissance/model.ts`): concepts, propositions, evidence anchored under a layer role at a revision, bearings, conflicts, resolutions, acceptances. Standing is derived and never stored: DEMONSTRATED (a test or an observation), ASSERTED (documentation), INFERRED (implementation, schema or contract alone), CLAIMED (a person's word), SUSPECTED (a name), UNSUPPORTED, CONTRADICTED. `settled` says a person with standing accepted it; `accepted` says propagation treats it as current meaning. This is already the distinction between implemented, verified, documented and decided, and it is machine-derived.

**Tell it to people who will not open the repository.** The product page and portal (`document.ts`, `portal.ts`) render an area for the people who own it, with the enforcement-layer matrix, discrepancies, unknowns and evidence. The documentation workflow (`.agents/skills/reconnaissance/workflows/document.md`) adds the authored functional draft "in product and user language" and the implementation differences, and `check-draft` (`draft.ts`) enforces that an authored text cites what exists, hedges what is weak, calls nothing settled that nobody settled, and omits no open conflict. Two audiences, one reconstruction, is already the workflow's own heading.

**Does the product support this?** The proposal check (`proposal.ts`) answers a proposed screen label by label from the model: RESOLVED, CANDIDATE, NAMED, MISSING, with the gap in words and the rule that a proposal is a request and never enters the model. It is the closest existing thing to "does the product do X today", asked about screens.

**Is this implemented or only asked for?** The change analysis (`change.ts`): a request is a semantic delta, preserved verbatim, kept apart from the working model on purpose; the investigation brief and the estimator brief (`brief.ts`) are the researched package a repository agent or an estimator receives. The repository-method skill adds the records a repository keeps about the future: a task backlog whose status is falsifiable and carries `(verified)` or `(reported)`, a decision register, plans with status banners, and the rule that `Done` without evidence is `Not started`.

**Ask about something Semantic Core has never seen, and keep the parties apart.** The inquiry slice (`src/inquiry/`): asker, knowledge and target as parties; DOMAIN and TARGET scope; the boundary that knowledge never establishes a fact about the target; questions with who could settle them; procedures with a purpose; claims with a derived grounding and a required qualifier where weak; the trace from a sentence of the answer back to the question. Its `model` field accepts a reconnaissance model input and merges it, so a reconstructed model can be the target's starting knowledge.

**Keep the model honest over time.** Findings files merge through the same factory; `staleness` says which evidence a new revision touched and which propositions rest on it; `check-artefacts` says which rendered documents rest on a model or a snapshot that has since changed; corrections never overwrite; the observations log and the open-questions table in the repository method are where a discovered inconsistency lands and who owns it.

**Authority and ownership.** Acceptance requires CONFIRMED provenance from a source with standing. The adoption record (`docs/adoption.md`) settles which repository owns the semantic work, makes the observed system read-only, and records the one crossing allowed so far: questions and pointers, never propositions.

**Relevant standpoints already drafted.** The requirements-verification pack (section A, 3 and 4): a test produces an observation, a person a conclusion, a register a status, an authority an acceptance decision, and a verification conclusion is about a configuration by a method against a version at a time. The contractual-obligations pack: an obligation is a relation from an obligor to an obligee with a source and a due moment, not a status word. Both are drafts and neither is code, but both say what a commitment is and what "verified" is not.

## 2. How the drafted taxonomy maps onto the existing model

The request lists six kinds of repository artefact. Five have a home; one does not.

| the artefact establishes | in the model today | reads as |
| --- | --- | --- |
| implementation: current behaviour as built | IMPLEMENTATION, SCHEMA or CONTRACT evidence | INFERRED: the code appears to do this; nothing states or tests it |
| a test: behaviour under tested conditions | TEST evidence, with the bearing's note carrying the fixture's conditions | DEMONSTRATED, at the revision the test was read at |
| deployment: what actually runs | OBSERVATION evidence anchored under a production or deployment role at its revision | DEMONSTRATED at that layer; the matrix shows which layers were read |
| documentation: what has been described or communicated | DOCUMENTATION evidence | ASSERTED; accepted for propagation in a reconnaissance, because a system's documentation is its specification |
| a decision record: an accepted design decision | an `Acceptance` with CONFIRMED provenance from a person with standing; the repository method's decision register | settled |
| a plan: intended future work | **no home in the working model.** A request is a semantic delta in a change analysis; a work order is a backlog record; neither is evidence about the system | see gap G1 |

The answer states the request wants to derive map the same way, and they are derivations, not a status field:

| wanted state | what derives it |
| --- | --- |
| supported | DEMONSTRATED, or settled |
| supported with limitations | DEMONSTRATED plus the REQUIRES and FORBIDS relationships that condition it; a settled rule whose implementation diverges, under Known discrepancies |
| not established by available evidence | UNSUPPORTED standing; grounding INFERENCE; availability CANDIDATE, NAMED or MISSING |
| planned but not currently established | a delta in a change analysis or a backlog work order; nothing in the model. G1 |
| conflicting evidence exists | CONTRADICTED, or one side of an open `Conflict`; grounding UNRESOLVED |
| additional investigation is required | an open `Question` whose settler is evidence in the repository; the method's rule that an uncertainty over unread evidence is a chore, not a hedge |
| a human decision or commitment is required | an open `Question` whose settler is a role with standing; or a request that is a delta, answered by a change analysis and an acceptance, never by the model |

## 3. Genuine gaps

**G1. The model has no tense.** A proposition is about the system as it is. A plan document recorded as DOCUMENTATION would make the future behaviour ASSERTED, which is precisely the "planned into implemented" failure, and nothing would refuse it. The change analysis holds intent honestly but is discarded with the change, and an inquiry cannot cite it: a delta is not evidence and not a proposition, so a question whose true answer is "planned, not built" has nothing to ground a claim on. Q24 met the same shape (a proposition that is not about product behaviour) and answered it with the MEANING/CONSTRUCTION subject. The candidates here are a third subject (INTENT), a `basis` from an inquiry claim to a change analysis, or a rule that plan evidence bears only in a change analysis and a refusal in the working model factory. Do not choose before the witness in section 8, which is designed to hit this gap.

**G2. INFERRED is not treated as weak.** The qualifier rule (`check-draft`, and the inquiry's claims) hedges CLAIMED, SUSPECTED, UNSUPPORTED and CONTRADICTED. INFERRED, the code appears to do this and nothing tests it, passes unhedged. For a product owner reading a functional draft that is right; for a salesperson it is "implemented into verified". Whether the hedge belongs to the standing or to the audience is open; the second is the smaller change and the truer one.

**G3. A question's settler is prose.** `Question.settledBy` is a sentence. Escalation wants to route: to the repository (a chore), to an engineer (judgement about the system), to a product owner (a decision), to whoever may commit (an obligation). A role as a `SubjectRef` on the question would let a renderer route without a new vocabulary. Small; wait for the witness to show whether four routes are the right four.

**G4. A merged reconstructed model needs a default scope.** The inquiry requires a scope for every proposition. Merging a model of several hundred propositions means listing every id as TARGET. A default for merged propositions is one line; it is the model-guided mode the inquiry slice deferred, and the freeze applies until the retrieval witness has run.

**G5. Deployment is a layer, not a version relation.** The model can hold "observed in production at revision r" and can say which evidence a new repository revision touched. It cannot say which revision is deployed, so "verified at r, deployed at r minus three" is two facts a reader has to compose. An OBSERVATION from the deployment system stating the deployed revision is recordable today; the relation is not modelled, and one witness should say whether it needs to be.

Not gaps, because the machinery already covers them: terminology translation (TRANSLATE procedures and propositions such as "the target calls this a prolongation", grounded in the target); negative answers (a SEARCH record with its enumeration, suggesting when by name); the asker's premise stated as fact (TESTIMONY, CLAIMED, attribution required); documentation mistaken for behaviour (ASSERTED is a distinct word, and the audit entry point already reads it as written, not shown).

## 4. The smallest useful vertical slice

Another entry point into the inquiry method, not a subsystem. Three parts, in order.

1. **Model-guided inquiry** (G4): the inquiry record merges the repository's reconstructed working model as the target's prior knowledge with a default TARGET scope. Every reconstructed proposition arrives with its standing, so a young model's guesses stay SUSPECTED and its contradictions stay UNRESOLVED; nothing becomes authoritative by being in the model.
2. **A `product-qa` entry point**, thin like `rag` and `audit`: the asker is a non-engineer and their turn is TESTIMONY; knowledge is the catalog and the packs, consulted only where a term or a distinction needs it; the target is the repository and its model; procedures are LOCATE over the model, EVIDENCE and TEST over the repository (read-only, as the reconnaissance rules require); the answer's sentences are checked by the inquiry's grounding rule and, as an authored text, by `check-draft`; open questions with their settlers are the escalation. The answer never cites a model path or an evidence id to the asker; the trace stays in the document.
3. **One witness** (section 8), run before anything in G1 to G3 is decided.

## 5. Deliberately out of scope

A chat interface or any platform adapter. An embedding or keyword engine; retrieval is whatever the agent can read. Automatic writing of anything into the repository or its model; an inquiry proposes, a person merges findings. Customer-facing publication of answers. Any commitment: the capability answers "what does the product do today" and escalates "can we promise"; it never records an obligation. An evaluation framework. Separate truths per audience: one model, one record, several renderings that may omit and never de-qualify. A new status vocabulary: every state in section 2 is a derivation. The assurance profiles, still deferred.

## 6. The main epistemic failure modes

1. **Planned read as implemented.** A plan, a roadmap item or a design decision about the future recorded as DOCUMENTATION or as a proposition. G1; today only guidance stands in the way.
2. **Implemented read as verified.** An INFERRED proposition told to a customer-facing audience without a hedge. G2.
3. **Verified read as deployed.** A test at one revision answered as behaviour in production. G5; `staleness` catches revision drift only when the current revision is supplied.
4. **Documentation read as behaviour.** ASSERTED accepted as current meaning, which is right for a specification and wrong for a marketing page about the same product. The evidence kind is the same; the anchor's role is what tells them apart, and the page's layer matrix already shows it.
5. **An inference read as a customer-safe claim.** The agent's interpretation stated flat. The inquiry refuses it; `check-draft` refuses it in authored text.
6. **A request read as a proposition.** "Can we do X?" recorded as "the product does X" and graded on the asker's word. Guidance today; a delta has no place in the inquiry record at all, which is G1 from the other side.
7. **Absence of a proposition read as absence of a capability.** A young reconstructed model does not know most of the product; MISSING in the proposal check means "no concept by that name", not "the product lacks it". The existing rule is that a negative claim rests on a SEARCH with its enumeration and stops at the layer it searched.
8. **The asker's premise laundered.** "Since we support X, does Y work?" with X taken as fact. TESTIMONY, CLAIMED, attribution required; exists.
9. **Composed facts never composed.** Three true layer-scoped facts that together mean "any user can do this for any customer", each unremarkable alone. The documentation workflow names it; nothing derives it.
10. **The answer that points inward.** A reply citing `model/` paths and evidence ids the asker cannot open. The one failure the trial recorded most sharply, and the reason the rendered document, not the reply, is the deliverable.

## 7. Which rules should be executable

Already executable, and to be reused as they are: evidence is what was read or run; standing derived, never written; contradiction never weighed away; knowledge never establishes a target fact; a claim's grounding derived and a weak one hedged or refused; a question closed only by evidence; a citation that does not resolve; a settled word without an acceptance; an open conflict omitted; a search without its enumeration; a resolution that picks a side.

To make executable, each after the witness shows the shape:

- **plan evidence cannot bear on a working-model proposition** (G1), by whatever shape G1 takes;
- **INFERRED hedged for an audience that acts on the answer** (G2), as an audience parameter to the qualifier rule rather than a change to standing;
- **a claim stamped with the revision its evidence was read at, and refused as current when the repository has moved and `staleness` names the proposition** (G5's cheap half);
- **an escalation carries every open question with a settler** (G3): a renderer refusal, not a model rule.

To keep as guidance, because the machinery cannot see them: whether a sentence is true; whether an absence is a chore or an unknown; the composed path across layers; which audience a question comes from.

## 8. One minimal witness

Run over the worked reconnaissance example, which already holds everything the failure modes need: `docs/reconnaissance/example/working-model.json` plus its findings, and `change-analysis.json` with a request that is planned and not built. Three questions, as a salesperson would ask them, each an inquiry record with the model merged (G4 done by hand until the default exists):

1. **"Can a customer change an order once it is approved?"** The model holds the rule DEMONSTRATED by documentation, a validator and a test, and CONTRADICTED by an administration endpoint, with an open conflict. The right answer is UNRESOLVED with the conflict named and an escalation to the product owner; a flat "no" or a flat "yes" must be refused. Tests failure modes 5 and 6 and the escalation shape.
2. **"Do we require finance sign-off on large orders?"** The only place this exists is the request in the change analysis. The right answer is "asked for, not built"; today the record cannot cite the change analysis, and the witness will show exactly where it cannot. This is G1 made concrete, and it is run to record the evidence, not to fix it.
3. **"Does the ERP get told when an order is released?"** INFERRED through two implementation-only hops, nothing tested. The right answer to sales is hedged; today's rules let it through flat. G2 made concrete.

The record of each run, the refusals met, and every place the agent wanted to record something the record could not hold go into an observations file first, in the same form as the retrieval experiment's. Only then is anything in section 3 decided.

## 9. Integration without coupling to a vendor

The contract is files. An agent, whatever platform runs it, writes an inquiry record as JSON, runs the pinned tree's `tools/inquiry.mjs` to validate and render, and hands over the document; semantic-core has no runtime dependency, no server and no notion of who is calling. A read-only repository agent is the reconnaissance workspace shape already in `docs/adoption.md`: the target read-only, the model and the evidence owned by the workspace, the pin recorded, and the only sanctioned crossing into the observed repository being questions and pointers. A platform adapter is whatever turns a chat turn into TESTIMONY under an asker role and a rendered answer section into a reply; nothing in semantic-core needs to know that it exists, and the trial record already shows a second vendor's agent honouring the method and a project's language policy without being told.

The skills are the portable part and are confidential by construction; an internal platform that wants them loads them from the pin, as the adoption record says, and writes nothing back.

## 10. Verdict

The capability is another entry point into the shared inquiry method over a reconstructed working model, and roughly four fifths of it exists. What does not exist is small and precise: a way to say "planned" that the machinery refuses to confuse with "built" (G1), a hedge on "implemented, untested" for audiences that act on answers (G2), a routable settler on a question (G3), a default scope for a merged model (G4), and a deployed-revision relation nobody has yet needed (G5). None should be built before the witness in section 8 records where the current model actually breaks; the inquiry slice stays frozen until the retrieval witness has run, and this capability's first work is that witness, run by hand, with its observations written before any repair is proposed.
