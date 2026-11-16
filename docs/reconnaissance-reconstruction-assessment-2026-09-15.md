# Reconnaissance for semantic reconstruction: design assessment

Date: 2026-09-15. Subject: whether the reconnaissance skill and machinery (`src/reconnaissance/`, `.agents/skills/reconnaissance/`, `tools/recon.mjs`, `docs/reconnaissance/example/`) fit a use that begins with messy evidence about an existing web application with a relational database and wants a durable working product model, product documentation and, only later, change-impact reconnaissance. Method: read the design record, the review, the reconciliation, the final review and the Medusa trial; read every file of the skill and the machinery; did not open the target repository, which is not yet attached. Nothing in the repository was changed by this assessment; this document is its only addition.

The bar is the one the request set: a working model credible enough that someone who knows the application corrects specific rules and relationships rather than explaining the system from scratch.

## 1. Verdict

**Extend the existing skill and add one renderer. Do not create a second skill or a pack.**

The machinery is already reconstruction-first. `model.ts` (concepts, propositions, evidence, bearings, conflicts, acceptances, derived standing) depends on nothing in `change.ts`, `propagation.ts` or `work.ts`; the dependency runs the other way. A working model is a durable file that is merged with findings files and survives every change analysis. That is exactly the shape the new use needs, and it exists.

What is change-centred is everything around the machinery: the method's loop, the stopping criteria ("more reading is unlikely to change the work decomposition"), four of the five skill examples, both renderers, and four of the five CLI commands. The skill's own description says it applies to "understand, discuss or document what an existing system means", and the machinery honours that; the method and the outputs do not yet. Semantic reconstruction is first-class in the code and second-class in the skill and the perspectives.

Three things stand between the current slice and a credible first run against the target application, and all three are small table or perspective changes to what exists:

1. **No evidence kind for a stakeholder's word.** The seven evidence kinds are DOCUMENTATION, TEST, OBSERVATION, IMPLEMENTATION, SCHEMA, CONTRACT and NAMING. A stakeholder note filed as DOCUMENTATION licenses "asserts", so it becomes ASSERTED and *accepted for propagation*: "admin must be able to add users of all levels" would enter the model as documented meaning of the current system. That is the exact failure `core.md` principle 2 names (an assertion beyond a source's standing is a claim).
2. **No structural relationship.** The relation table is the propagation vocabulary: ENABLES, TRIGGERS, REQUIRES, GOVERNS, RECORDS_IN, READS, TRANSITIONS_TO, FORBIDS. "Customer has Contacts" and "Account Manager manages Customers", with their cardinalities, cannot be phrased as relationships. They can be written as statements, which evidence can bear on but the walk cannot cross, so the later change ("multi-select account managers") would propagate over nothing.
3. **No perspective over the model alone.** Both renderers take a `ChangeAnalysis`. `validate` prints a standing table. There is nothing that renders concepts, rules, permissions, workflows, discrepancies, unknowns and evidence for a reader who has no change in mind. The design record lists this under "what was left out" and says it waits for a real model to render; this use is that model.

A separate skill is not justified: the semantic questions (what does this mean, what bears on it, how well does it stand, where does evidence disagree) are the same, the machinery is the same, the model file is the same, and the second phase of this use is precisely the existing change loop run over the model the first phase built. A pack is not justified: nothing here is a domain stance; the vocabularies that need one more entry each are the reconnaissance pack's own tables, which the design record says a disagreeing fork changes.

## 2. Capability map

Classification: **supported now**, **supported awkwardly** (representable, but by convention or in a way the outputs do not yet show), **missing**, **deliberately out of scope**.

### Existing-system understanding

| requirement | class | machinery |
| --- | --- | --- |
| concepts and terminology | supported now | `Concept` with nine kinds (`CONCEPT_KINDS`), `description`; STATEMENT propositions about a concept; `understandingOf` grades how well each is understood |
| aliases, potentially confused concepts | supported awkwardly | keep `User` and `Contact` as two concepts (principle 7) and record a STATEMENT about both ("a Contact is a User whose role is contact") with the evidence bearing on it; no alias field, no "same-as" relation, and the doc has nowhere to show a terminology table except as statements. Adequate for the witness |
| relationships and cardinality | **missing** as relationships | no structural relation in `RELATIONS`; a STATEMENT carries the sentence but not the edge, so the Relationships section cannot be derived and the walk cannot cross it (section 3, item 2) |
| states and lifecycles | supported now | STATE concepts, `TRANSITIONS_TO`, `FORBIDS`; the screenshot's "Invitation Confirmed" and "Active" columns are STATEs or statements about a User |
| rules and invariants | supported now | STATEMENT propositions, RULE concepts, `FORBIDS`/`REQUIRES`; standing says whether a rule is DEMONSTRATED, ASSERTED, INFERRED, SUSPECTED, UNSUPPORTED or CONTRADICTED |
| permissions and authority | supported now | AUTHORITY concepts and `Action REQUIRES Authority` (`AddUser REQUIRES AdministratorAuthority`); authorization policies are IMPLEMENTATION evidence, authorization tests TEST evidence. "Administrator MAY_CREATE User" is the same edge read from the other end |
| workflows | supported awkwardly | chains of ACTION concepts joined by `ENABLES`/`TRIGGERS`; no ordered workflow shape, and none is needed until a scenario forces one |
| user-visible capabilities | supported now | ACTION and VIEW concepts; a VIEW `READS` what it shows |
| UI behaviour as evidence, not specification | supported now, guidance missing | OBSERVATION evidence ("behaviour observed in a running system") licenses "demonstrates" for what was seen; UI markup and component code are IMPLEMENTATION. The skill never says this, and never says that a screenshot demonstrates the rendered state and not the rule behind it (section 3, item 4) |
| persistence and schema | supported now | SCHEMA evidence (tables, columns, constraints, migrations) licenses "implements"; `discovering-semantics.md` already warns that a NOT NULL is evidence for a shape, not for a business rule |
| tests as semantic evidence | supported now | TEST evidence; `discovering-semantics.md`, "Tests as evidence"; "which rules are demonstrated by tests" is `standing().supports.demonstrates` |
| external integrations | supported now | EXTERNAL concepts, CONTRACT evidence, `READS`/`TRIGGERS` |
| reasons behind behaviour | supported awkwardly | `note` on a proposition and on a bearing; no "because" relation. "Why is the selector disabled" resolves into two or three competing STATEMENTs (a rule, an authorization consequence, a defect) each with its own evidence and standing, plus an open question for the one that needs a person. That is the right shape; nothing more should be built until a case shows the notes are not enough |

### Mixed stakeholder evidence

| the stakeholder material contains | class | how it is (or is not) represented |
| --- | --- | --- |
| observed current behaviour (the screenshot itself) | supported now | OBSERVATION evidence, method EXTRACTED (the kernel says EXTRACTED covers "text, a document, an image"), anchored `ui/Screenshot/<stable-name>`; standing DEMONSTRATED for the statement of what is visible |
| stakeholder assertion about the current system | **missing** | no evidence kind whose licence is "claims". DOCUMENTATION over-licenses (accepted for propagation); OBSERVATION over-licenses further; NAMING under-describes and is not what happened. Section 3, item 1 |
| stakeholder question ("why is this choice disabled?") | supported awkwardly | not a proposition. The semantic-modeling skill's `templates/open-question.md` records it with what exposed it, what depends on it and who can settle it; the workspace's open-questions file is markdown the machinery does not read. Threads (`THREAD_KINDS`) are machine-raised, analysis-scoped questions, and a human's question should not be forced into that shape |
| requested behaviour ("admin must be able to add users of all levels") | supported now | a `SemanticDeltaInput` in a change analysis: MODIFY `AddUser` with a statement, request verbatim. Durable request backlog is a list of analysis files, each unwalked until wanted |
| proposed UI design ("master-detail would be better") | supported now, guidance missing | not a semantic proposition; at most a delta on a VIEW concept, or a sentence in the request record. The skill must say so, or an agent will write "Customer HAS Users" and cite the proposal as evidence for it |
| inferred rule | supported now | INFERRED standing: implementation, schema or contract evidence only; not accepted for propagation |
| repository-demonstrated rule | supported now | DEMONSTRATED standing from TEST or OBSERVATION |
| contradiction | supported now, with one guard needed | CONTRADICTS bearing plus `Conflict`; refined resolutions only. The guard: a stakeholder's *desire* is not a contradiction of the *current* rule. "Admin should be able to add all levels" versus "the selector is disabled" differ in modality, not in fact. The skill must forbid recording a request as a CONTRADICTS bearing; a contradiction exists only where a stakeholder asserts the *present* and the system shows otherwise |
| unknown | supported now | an UNSUPPORTED proposition ("recorded as important; nothing bears on it") when the question has a candidate answer; an open question when it does not |

The machinery already refuses the worst error: an agent's inference cannot be evidence (`EVIDENCE_METHODS` excludes INFERRED and DERIVED). It does not yet refuse the second worst, a stakeholder's word standing as documentation of the system.

### Documentation reconstruction

| section of the wanted document | class | derivable from |
| --- | --- | --- |
| Purpose | supported awkwardly | `description` of the root ENTITY; there is no area or page notion in the model, so "Customers" as a page is a renderer parameter (root concepts), not a model fact |
| Concepts and terminology | supported now | concepts within the neighbourhood, with descriptions, kinds, `understandingOf` |
| Relationships (with cardinality) | **missing** | needs the structural relation and a cardinality annotation |
| Rules | supported now | STATEMENTs about the concepts, each with `standingLine` (the brief already renders this shape in `conceptSection`) |
| Permissions | supported now | `REQUIRES` edges whose `to` is an AUTHORITY, grouped by authority |
| User-visible workflows | supported awkwardly | ACTION chains over `ENABLES`/`TRIGGERS`; rendered as lists, not as ordered flows |
| Current UI behaviour | supported now | statements whose support includes OBSERVATION evidence, and VIEW concepts with what they `READ` |
| Known discrepancies and requested changes | supported now | open conflicts and CONTRADICTED propositions from the model; requests from the change-analysis files passed to the renderer |
| Unknowns | supported awkwardly | UNSUPPORTED propositions and `UNSTATED_MEANING`-shaped gaps (concepts with no statement) from the model; human questions from the open-questions file, appended by the agent, not the renderer |
| Evidence | supported now | `evidenceIndex` already exists in `brief.ts` |
| the renderer itself | **missing** | `renderInvestigationBrief` and `renderEstimatorBrief` both require a `ChangeAnalysis` |

Wiki conversion is outside the model. The renderer emits Markdown, deterministic and byte-identical like the briefs; turning it into the wiki's format is a publication step, not a perspective.

### Persistent model versus one-off analysis

| | class | machinery |
| --- | --- | --- |
| durable product knowledge apart from a change | supported now | `working-model.json` plus merged `investigation-findings.json` files; `change-analysis.json` per change; the skill's fourth overriding rule; `mergeModelInputs` checks findings by the same factory |
| repeated investigations improving the model | supported now | findings files merge; standing rises on its own when a bearing arrives; `staleness()` names what a new revision touched |
| a durable place for human questions | supported awkwardly | the open-questions markdown; not machine-read. Acceptable until a case needs the renderer to see them |
| the user's own durable examples | one is missing | `Administrator MAY_CREATE User` is `AddUser REQUIRES AdministratorAuthority`; `Customer HAS Contact` and `AccountManager MANAGES Customer` need the structural relation |

### Images and screenshots as evidence

Nothing in the machinery needs to change, and nothing about vision should be built. The record shape already fits:

- evidence kind OBSERVATION, provenance method EXTRACTED, source the stakeholder or the document that carried the image (`stakeholder/Document/notes-2026-09`), `capturedAt` when the agent read it, anchor a stable name for the image (`ui/Screenshot/users-add-new-record`), revision the application version if known and absent otherwise (allowed; staleness then cannot track it, which is honest), `excerpt` what is literally visible ("Add new record dialog; Role field shows 'contact' and is greyed; Partner is a dropdown");
- the annotation on the same image is a second evidence record with a different anchor (`stakeholder/Annotation/users-add-new-record`), of the new stakeholder kind; the anchor-uniqueness rule (one artefact per revision) is satisfied because the anchors differ;
- the agent's reading of what the image *means* (that administrators cannot add other roles) is a proposition, and the screenshot bears on the statement of what was shown, not on the rule inferred from it. The rule gets its standing from UI markup (IMPLEMENTATION), an authorization policy (IMPLEMENTATION) or a test (TEST).

What is missing is one paragraph of guidance saying exactly that, and one caution: a screenshot demonstrates a rendered state on one environment at one moment. It is DEMONSTRATED in standing, and the excerpt must say which environment and when, or a test-environment quirk will read as production behaviour.

### Deliberately out of scope

Computer vision; a wiki exporter; an ordered workflow model; a "because" relation; a reach cap (deferred by the reconciliation to the first real repository, which this is); a persisted question record in the model.

## 3. Minimal gap

Four changes, in order of how much the first witness depends on each. Each follows the pattern the reconciliation established: the smallest change to a table or module that exists, a regression test naming the semantic failure, a mutation that resurrects it.

**1. An evidence kind for a stakeholder's word.** Add one entry to `EVIDENCE_KINDS` (working name `TESTIMONY`: a person's statement, in a note, an email, a meeting, an annotation) with licence `claims` in `LICENSES`; add a `CLAIMED` standing between INFERRED and SUSPECTED in `STANDINGS` and `UNDERSTANDING_RANK`; `standing()` returns CLAIMED when only testimony supports; it is not in `ACCEPTED_STANDINGS`; `claims` does not count toward corroboration (a stakeholder repeating documentation is not a second kind of evidence). A person with standing who *confirms* a proposition is still an `Acceptance` with method CONFIRMED; testimony is what somebody said, acceptance is somebody with authority affirming what the model proposes, and the two must stay apart or the stakeholder's note becomes the product owner's sign-off. Mutation: `TESTIMONY: "asserts"`. Test: a proposition supported by testimony alone is CLAIMED, not accepted, confidence low; testimony plus a test is DEMONSTRATED with corroboration 1.

**2. A structural relation with cardinality.** Add `HAS` to `RELATIONS` (phrase "has", `forward: true, backward: true`; a change to either side may reach the other) and an optional `cardinality` on RELATIONSHIP propositions (a string such as `1..*` on the `to` side, rendered, never propagated). "Account Manager manages Customer" is deliberately not given its own relation: whether "manages" is a `HAS` over an assignment (a Customer has one or more Account managers), a `GOVERNS` (an authority over the customer's records) or an ENTITY of its own (the assignment) is what the schema and the authorization code will say, and choosing now would be a stance with no evidence. Bidirectional `HAS` makes entities into hubs; that is the reach-cap question the reconciliation deferred to exactly this repository, and it should be recorded as such, not solved in advance.

**3. A documentation renderer.** `renderProductDocumentation(model, { title, roots, requests? })` beside the two briefs (or in a `document.ts`), and `node tools/recon.mjs document <doc.json> <model.json> [findings ...]`. Roots are concept ids; the page covers every proposition about a root and every concept one relationship away, so the model needs no area notion. Sections as in the map above, each with the disclaimer that this is reconstructed understanding with its evidence beside it and that the executable system wins. Every rule carries its standing line; every relationship its standing and cardinality; permissions are grouped by authority and, for each, a matrix of enforcement layers (the anchor system of each bearing artefact: `ui`, `app`, `db`, `tests`, `docs`, `stakeholder`) with its stance, so a layer that is silent or disagrees is visible on the row; settled propositions are marked with who settled them and when; discrepancies list settled rules with diverging evidence, open conflicts, CONTRADICTED propositions and the requests passed in; unknowns list UNSUPPORTED propositions and concepts with no statement; the evidence index closes the page. Deterministic, byte-identical, tested the way `example.test.ts` tests the briefs. This is the deliverable of the first run; without it the run ends the way the Medusa trial ended, with a reply pointing at workspace files.

**4. Skill changes, no new skill.**

- `SKILL.md`: a routing row "reconstructing a product area for documentation from code, tests, schema, screenshots and stakeholder notes" pointing at a new example; add `document` to the commands; state that the *documentation page* is the deliverable of a reconstruction the way the brief is of an analysis.
- `method.md`: show the loop with reconstruction as its first, complete half and change analysis as the second; add stopping criteria for reconstruction (every concept in the area has at least one statement with standing; every relationship in the area has standing and, where the schema says, cardinality; every permission-bearing action has its `REQUIRES`; contradictions are recorded as conflicts; unknowns are UNSUPPORTED propositions or open questions with who can settle them; the page would let someone who knows the system correct specific lines).
- a new `examples/reading-stakeholder-material.md` (or a section of `discovering-semantics.md`): the triage table (observation, claim about the present, question, request, design proposal, each with where it goes); screenshots as OBSERVATION with the annotation as TESTIMONY under its own anchor; the modality rule (a request is a delta, never a CONTRADICTS bearing); keep confusable concepts apart and record the question; record the stakeholder's own terms verbatim in the excerpt and the canonical term in the concept, per the language policy.

**5. A `settled` fact in the standing profile** (added after the note on permission-layer misalignment; see section 7). `standing()` gains a derived boolean `settled`: an Acceptance exists for the proposition, whatever the contradictions. `accepted` is unchanged and still requires no contradiction, so propagation over the current system stays honest. The renderer shows a settled proposition with contradicting evidence as "settled by X on D; implementation diverges: E-..." under Discrepancies, not as a dispute under Rules. Test: a rule accepted by a person and contradicted by a UI artefact is `settled: true, accepted: false, summary: CONTRADICTED`. Mutation: `settled` computed as `accepted`.

Not before the witness: aliases as a field, a "because" relation, human questions in the model file, an area field on concepts, a reach cap, an ordered workflow shape, a wiki exporter, a `layer` field on evidence (the anchor's system segment carries it until a case shows it cannot). Each waits for the run to show it is needed.

## 4. Proposed workflow for the first real run

Workspace topology per `docs/adoption.md`, "Which repository owns the semantic work": a reconnaissance workspace containing the pin, `model/`, `evidence/`, the open-questions file and the target application as an untouched directory. The target is strictly read-only: nothing is written into its tree, nothing is executed against its database or any service it owns, and its tests are read as text, not run. Put a mechanical guard in place before the first read (a read-only checkout or filesystem permission on the directory; a read-only database login if a connection is ever needed), because guidance alone does not enforce this.

```
0  language policy          working language as the team decides;
                            canonical model language one of them (the UI is English,
                            the notes are in another: decide once); evidence verbatim

1  evidence inventory       screenshot(s)      -> OBSERVATION, EXTRACTED, ui/Screenshot/...
   (stakeholder material    annotations/notes  -> TESTIMONY, stakeholder/Note/... (claims)
    triaged sentence by     questions          -> open-questions file, with who can settle
    sentence)               requests           -> change-analysis files, request verbatim, unwalked
                            UI proposals       -> the request record, not the model

2  question-driven reading  start from the area the material names (Users, Business
   of the repository        Customers, Account managers, Contacts, roles) and one ring:
                            entities and DbContext/migrations -> SCHEMA
                            authorization policies, role checks -> IMPLEMENTATION
                            UI components and their disabled/visible conditions -> IMPLEMENTATION
                            unit and integration tests -> TEST (classify by semantic value first)
                            existing docs -> DOCUMENTATION
                            record what was not read

3  propositions             concepts (User, Contact, AccountManager, Administrator,
                            Customer, roles as AUTHORITY, the Add-user dialog as VIEW);
                            HAS relationships with cardinality from the schema;
                            REQUIRES edges from authorization; statements for rules;
                            competing statements for "why is the selector disabled"
                            (rule / authorization consequence / UI condition / defect),
                            each with its own evidence, none chosen

4  validate                 node tools/recon.mjs validate model.json
                            read the standings: CLAIMED propositions are the stakeholder's
                            word waiting for repository evidence; UNSUPPORTED are unknowns;
                            CONTRADICTED are where stakeholder present-tense claims or
                            documentation disagree with tests or code

5  document                 node tools/recon.mjs document customers.json model.json
                            -> Markdown page: concepts, relationships, rules, permissions,
                               workflows, current UI behaviour, discrepancies and requests,
                               unknowns, evidence
                            append the open questions for this area; hand the page to the
                            person who knows the system; their corrections arrive as
                            TESTIMONY (what they said) or Acceptance (CONFIRMED, where they
                            have standing), never as edits to bearings

6  publish the draft        the page to the wiki, marked as reconstructed understanding
                            with its evidence; the Permissions matrix and Discrepancies
                            section are the agenda for the settlement workshop, grouped
                            by who can decide each (authority-and-question-routing.md)

7  settle                   each decision arrives as an Acceptance on the rule (CONFIRMED,
                            the decider as source, date and reasoning in the note) plus a
                            change-analysis file for every layer that must move to match;
                            nothing is deleted: the diverging evidence stays and now reads
                            as a discrepancy against a settled rule

8  publish the authority    regenerate the same page: settled rules marked, divergences
                            listed with the change that tracks each, unsettled rules still
                            carrying their reconstructed standing; regenerate on every
                            model change, never edit the page

later, per request          semantic delta from the change-analysis file written in step 1
                            -> analyseChange over the same model (HAS edges now carry the
                               cardinality change) -> investigation brief -> findings merged
                               into the same model -> estimator brief
                            the durable model grows; the analysis is superseded with the request
```

The two phases share everything except the renderer they end in and the file they write to.

## 5. Skill decision

This belongs in the reconnaissance skill. The evidence:

- The skill's description and "When this applies" already claim documentation of an existing system as the first of three purposes; the machinery it fronts is built model-first and the change modules import the model, never the reverse.
- The semantic questions are identical in both phases: what does this mean, what bears on it, how well does it stand, where does evidence disagree, what is unknown and who can settle it. The corpus precedents the machinery rests on (`claim-vs-record-of-assertion`, `evidence-is-a-relation`, `corrections-never-overwrite`) are precedents about evidence and propositions, not about change.
- The second phase of this very use is the existing change loop over the model the first phase built. Two skills would put the durable model under one and its only consumer under the other.
- The `semantic-modeling` skill already routes "the system already exists" to reconnaissance, and reconnaissance loads `core.md`; the stakeholder-evidence rules needed here (`conflicting-evidence.md`, `deciding-when-to-ask.md`, `authority-and-question-routing.md`, `templates/open-question.md`) are already in that skill and only need to be pointed at.
- What differs is audience and output, which is a perspective. `core.md` principle 1 and `choosing-a-perspective.md` say a new audience gets a new perspective over the same model, not a new model or method.

A separate skill would be warranted if the workflow had to reach a different kind of source (production databases, user interviews conducted by the agent, telemetry) with machinery the model does not have. Screenshots and notes are not that; they are two more evidence kinds, one of which already exists.

## 6. First-witness readiness

**Make the bounded change first, then point it at the target repository.** The four items in section 3 are one focused change, roughly a day, and each is forced by the witness's own inputs and outputs rather than by anticipation:

- the inputs include stakeholder notes, and the model has no honest place for them (item 1);
- the relationships the request names cannot be recorded as relationships (item 2);
- the requested output is a document over the model alone, and no such renderer exists (item 3), which is also the Medusa lesson about deliverables that do not travel;
- the skill's routing, stopping rules and stakeholder guidance would otherwise be supplied ad hoc by the agent on the first run, and the run would then be evidence about that agent's improvisation rather than about the method (item 4).

Running first and patching after would produce a model whose stakeholder claims are filed as documentation or dropped, whose central relationships are prose, and whose deliverable is a reply. Correcting those afterwards means re-recording evidence, which is the one kind of rework the design is built to avoid.

What the witness should then decide, and should not be decided now: whether bidirectional `HAS` needs a reach cap; whether "manages" is a `HAS`, a `GOVERNS` or an entity; whether human questions need to be machine-readable for the unknowns section; whether an alias field earns its place; whether `CLAIMED` needs to distinguish a claim about the present from a claim about the domain's vocabulary; whether two implementation layers agreeing should count as corroboration (today both license `implements` and count once). Each is a table row or a field away, and each is cheaper to add with a real case behind it.

## 7. Permission layers that disagree, and settling them

Added after the note that the UI's permission model and the database's permission model may be misaligned, that the modelling should expose this, and that a settled version should later be posted as authoritative.

**What the layers are.** For this application at least three enforcement points can say who may do what: UI markup and `AuthorizeView` conditions (what the UI offers), server-side authorization (policies, attributes, service-layer checks), and the database (a role or permission schema, or SQL Server roles and grants). Tests demonstrate some of it; documentation asserts some of it; stakeholders claim some of it. Every one of these is evidence, anchored with the layer as the anchor's system segment. None of them is the rule.

**How a misalignment becomes visible mechanically.** State each permission once, as a rule: `AddUser REQUIRES AdministratorAuthority`, or the statement "an administrator may add a user of any role". Let every layer bear on that one proposition, SUPPORTS or CONTRADICTS, with the bearing's note saying what the artefact does. When the UI condition restricts the role selector to contact and the server policy permits any role, the rule is CONTRADICTED with `ui/...` on one side and `app/...` on the other; when the database permission table grants something no code reads, the rule that row supports is INFERRED with a silent `ui` and `app` column; when everything agrees, the row is full. The reconciliation's P1 correction already surfaces a contradicted statement without a Conflict record, so this needs no second record to be safe. The renderer's per-layer matrix (item 3) is what makes silence visible, and silence is the case a contradiction check cannot catch.

**The modelling error to forbid.** One descriptive statement per layer ("the UI restricts Add User to contact"; "the policy allows any role") is tempting because each is true. Both would stand INFERRED, nothing would disagree, and the misalignment would exist only in the reader's head. Descriptive per-layer statements belong in the Current UI behaviour section for what the screen shows; permissions are stated as rules and the layers bear on the rule. The skill example must say this in so many words.

**What settlement is, and what it is not.** A settled permission is a decision by a person with standing over the rule (the product owner, or whoever the project names) that the rule is X. It is recorded as an `Acceptance` with method CONFIRMED, the decider as source, and the decision's date and reasoning in the note. It is not a `Resolution`: the two sides here are not two rules, they are one rule and the layers that enforce or fail to enforce it, so there is nothing to refine and the resolution refusal never enters. It is also not an edit: the diverging evidence stays, now reading as a defect or a debt against a settled rule, and the layer that must move gets a change-analysis file so the second phase can size it. Where the workshop instead finds two genuinely different rules both enforced somewhere and nobody has decided which is intended, that is a `Conflict`, and a `Resolution` naming the intended rule as a refinement is the right record.

**Why `accepted` alone cannot carry this.** `standing()` defines `accepted` as no contradiction and (DEMONSTRATED, ASSERTED or an Acceptance). A settled rule whose UI still diverges therefore reads CONTRADICTED and not accepted until the fix ships. That is correct for propagation over the current system, which is what `accepted` is for, and wrong for the authoritative page, which must say the rule is settled and the UI is behind. The two facts are different facts and must not share a word; hence item 5 in section 3: `settled` is derived beside `accepted`, and the renderer reads both.

**Two postings, one renderer.** The reconstructed page goes to the wiki first, every rule with its standing and the matrix showing which layers say what; its Discrepancies section, grouped by who can decide, is the settlement agenda. Decisions arrive as acceptances and deltas; the same page is regenerated and posted as the authoritative version, with settled rules marked, divergences tracked to their change, and whatever remains unsettled still carrying its reconstructed standing rather than a borrowed authority. Nothing on either page is edited by hand, so the second posting cannot drift from the model that justifies it.

## 8. Implementation record

The five items of section 3 were implemented the same day, in order, each by the smallest change to machinery or guidance that already existed, with a regression test naming the semantic failure and, where machinery changed, a mutation that resurrects it. Nothing in `src/kernel` or `src/library` changed; the source corpora were not touched; the two committed briefs are byte-identical to before.

| item | what changed | test | mutation |
| --- | --- | --- | --- |
| 1. testimony | `EVIDENCE_KINDS` gains TESTIMONY with licence `claims`; `STANDINGS` gains CLAIMED between INFERRED and SUSPECTED; `standing()` returns CLAIMED for a proposition only a person's word supports, never accepted, never corroborating; `understandingOf` and the walk's strength table rank it; the thread wording says "on a person's word alone" | `tests/reconnaissance/reconstruction-2026-09-15.test.ts`, "1." | R27 (testimony asserts), R28 (testimony corroborates); R5 repointed |
| 2. structure | `RELATIONS` gains HAS, forward and backward; relationship propositions and delta relationships carry an optional `cardinality`, refused unless it reads like `1`, `0..1`, `1..*`, `0..*`; rendered, never propagated | "2." | R29 (HAS one way only), R30 (prose cardinality accepted) |
| 3. page | `src/reconnaissance/document.ts`: `documentationScope` and `renderProductDocumentation` over the model alone, roots as the parameter, with Purpose, Concepts, Relationships, Rules, Permissions grouped by authority plus the enforcement-by-layer matrix from anchor systems, Workflows, Current UI behaviour, Known discrepancies and requested changes, Unknowns, Evidence; `node tools/recon.mjs document`, with `--request`; the worked example gains `documentation.json` and a generated `product-documentation.md` that `npm run recon` checks for staleness | "3."; `example.test.ts` | none: a perspective, deterministic and asserted byte-identical |
| 4. skill | `SKILL.md` description, applicability, routing row, `document` command, "the rendered document is the deliverable"; `method.md` loop in two halves, TESTIMONY and CLAIMED in the standings table, layer anchoring, settled versus accepted, stopping rules for a reconstruction; new `examples/reading-stakeholder-material.md`; `discovering-semantics.md` gains structure and cardinality and the layer convention; `AGENTS.md` routes documenting an existing system here | none: guidance | none |
| 5. settled | `Standing.settled`, derived from the presence of an `Acceptance` and independent of contradiction; `accepted` unchanged; both renderers read it (", settled" on the standing line; "settled by X on D; implementation diverges" and the discrepancy entry on the page) | "5." | R31 (settled computed as accepted) |

Validation: `npm run check` passes (19 files, 225 tests; corpus, catalog and the example briefs and page current); `npm run mutate:recon` 31 mutations, 0 survived, 0 no-ops; `npm run mutate` 16 kernel and library mutations, 0 survived, 0 no-ops.

What was deliberately not built, per section 3, still stands: no alias field, no "because" relation, no human questions in the model file, no area field on concepts, no reach cap, no ordered workflow shape, no the wiki exporter, no `layer` field on evidence. The next step is the one section 6 named: point the skill at the target repository, with the workspace topology of `docs/adoption.md` and the stakeholder material triaged as `examples/reading-stakeholder-material.md` says.
