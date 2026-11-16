# Document an existing application

Load when the request is documentation explaining how an existing application, product area, feature or workflow works. Typical wordings:

- "document this application";
- "create wiki documentation for this area" (naming whatever wiki the team uses);
- "explain the business rules";
- "document what users can do";
- "reverse engineer this feature";
- "produce a functional description from the existing code";
- "document these screens and the rules behind them".

The objective is product and functional documentation, not source-code documentation. The reader should be able to understand the software without reading the repository. This workflow orders the step examples of this skill for that purpose; each step's detail stays in the example it names.

## The core rule

Do not write documentation from source files as you encounter them. Follow

```
evidence -> working semantic model -> documentation perspective -> delivery
```

Source, tests, database structures, UI source, screenshots, browser observations, existing documentation, issue-tracker items and stakeholder notes are evidence used to reconstruct meaning (`method.md`, "Evidence is what was read, run or seen"). The documentation is a projection of that reconstructed meaning: the evidence pages are rendered by machinery from the model, and the functional draft is written by you from the model and from nothing else. You never write the evidence pages; you write the model, you correct the model when a page is wrong, and you rewrite the draft from the corrected model.

The output of this workflow is three projections of one reconstruction, described below: the evidence-oriented pages and portal (why do we believe this?), a functional draft in product language (how does this product most likely work?), and a list of current implementation differences (where does today's implementation differ from that understanding?). The first is generated; the other two are authored from the model and say so.

Do not let source structure become documentation structure. Avoid a document organised as

```
Controllers -> Services -> Repositories -> Components
```

and prefer the order the renderers already produce:

```
Purpose -> Concepts -> Relationships -> Rules -> Permissions -> Workflows -> Screens -> Discrepancies -> Unknowns -> Evidence
```

## Scope first

Establish the product or domain area being documented before opening anything. Do not reconstruct the whole application because the repository is available. Identify the concepts, screens, workflows and neighbouring responsibilities needed to explain the requested area; these become the page's root concepts, and the renderers take everything within one relationship of them. Expand when evidence shows another concept materially affects how the area works. Stop when further archaeology is unlikely to improve the reader's understanding (`method.md`, "Stopping a reconstruction").

When the reading is too large for one reader, divide it by area before by layer and follow `examples/dividing-a-reconstruction.md`; the merge is where the factory's refusals fire, so it is part of the plan.

Prefer one coherent document per meaningful area rather than one per class, component, screen or table. An area may hold several closely related concepts and screens: customers, their contacts and their account managers form one area if the application treats their relationships and workflows together. Let the reconstructed semantics decide the boundary, never the repository's folders.

## Reconstruct before writing

Build or extend the working model first (`examples/discovering-semantics.md`). Investigate, as applicable: concepts and terminology; aliases and confusable terms; relationships and cardinalities; states and lifecycle; rules and invariants; permissions and authority; actions and their consequences; validation; workflows; exceptional paths; disabled and read-only behaviour; persisted meaning; integrations and externally visible effects; screens and what they expose; important absences and unknowns.

Two cautions from the step examples, repeated because documentation work meets them constantly: not every class is a product concept, and not every UI condition is a business rule.

**Screens are evidence** (`examples/reading-screens.md`). A screen can suggest concepts, fields, relationships, available actions, navigation, selection behaviour, validation, permissions, read-only conditions, disabled states, confirmation requirements and empty, error or loading states. Translate each into candidate propositions and questions. `button disabled when X` may suggest `X FORBIDS Action` or `Action REQUIRES not-X`; record the candidate with the component as its INFERRED evidence and promote neither reading until repository evidence bears on it. A screenshot shows what was visible in one state on one system at one moment; it does not by itself say why.

**Stakeholder material mixes kinds** (`examples/reading-stakeholder-material.md`). Keep apart: observed current behaviour, claimed current behaviour, requested behaviour, proposed user experience, a question, an inferred rule, a demonstrated rule, a contradiction, an unknown. "Administrators should be able to create every user level" is evidence of desired behaviour and not evidence that the application permits it; it is a change analysis. "This would be better as master-detail" is a design proposal, and it does not become a relationship because the sentence names two concepts.

**Tests are semantic evidence** (`examples/discovering-semantics.md`, "Tests as evidence"). Look for tests demonstrating what users may and may not do, valid and invalid transitions, permissions, validation, consequences, integration effects and exceptional behaviour. `CannotAssignInactiveAccountManager` is semantic evidence; `HandlerCallsRepositoryOnce` is plumbing. A test demonstrates implemented behaviour; it is not by itself the business specification.

**Inventory the tests before drafting.** This is a step, not advice, because it competes with breadth and loses when left to be noticed: one reconstruction handed over five drafts over a model with two demonstrated propositions in several hundred while three test projects sat unread. Before the story is written, list the target's test projects and the test methods about meaning; record, for the area, which rules a test demonstrates, as TEST evidence bearing on them; and record which settled or load-bearing rules no test exercises, as a gap the differences will name. The second half is the valuable one: a fixture that always establishes a principal means no test covers the missing-principal case, and that bears on a fail-closed rule nobody had checked. The page prints how many of the area's propositions a test bears on, and a gap when none does; a draft written over that gap says so.

**Declarations are reached or they are not** (`examples/discovering-semantics.md`, "Recording"). Every routine, policy, constraint or grant that says who may do something gets a caller search before it enters the model as enforcement, and the search's result goes on the evidence record. The factory refuses the bearing without it. Six of twelve method findings in one adversarial review would have been caught by this one search at evidence-capture time; it cost about a minute per enforcement claim.

## Rules in product language

A rule states what is true, when it applies and what follows. Write the proposition so that a reader outside the repository understands it:

> A customer must have at least one active account manager before it can be activated.

not

> `CustomerService.ActivateAsync()` calls `ValidateAccountManagers()`.

The implementation appears as the evidence bearing on the proposition, with its excerpt, and the page renders it beneath the rule and in the evidence index; it never replaces the sentence. Give propositions stable, area-prefixed identifiers (`CUST-R04`, or the `P-...` convention of the worked example); the page renders the id beside the rule so a reviewer can cite it, and the identifier is what a correction names.

## Reasons only when evidenced

People will ask why the software does something. Distinguish the mechanism from the business reason:

- mechanism: "the selector is disabled when the current user lacks permission X", a statement the component demonstrates or implements;
- business reason: "only administrators may assign account managers because assignments determine customer-data access", a different statement that needs its own evidence: documentation, a design record, a person's word recorded as TESTIMONY.

If only the mechanism is known, record the mechanism and leave the rationale as an open question with who can settle it. Never manufacture a rationale from a plausible implementation.

## What the documentation contains

The page perspective renders these sections; each is populated from the model, and each renders its absence in words rather than disappearing, because "nothing recorded" and "no rule exists" are different facts and a reader needs to see which one they are looking at.

| section | what the reader learns | what fills it |
| --- | --- | --- |
| Purpose | what the area is for and who interacts with it | the root concepts' descriptions |
| Concepts and terminology | important terms in product language, how well each is understood | concepts in scope, `understandingOf` |
| Relationships | how concepts relate, with cardinality where the schema states it | `HAS` and the other relations; never invent a cardinality where the evidence shows only association |
| Rules | important business and functional rules, one by one, each with its standing | STATEMENT propositions |
| Permissions | who may view, create, edit, assign, approve, delete, act exceptionally; UI hiding apart from server authorisation | `Action REQUIRES Authority` with each layer bearing on it; the enforcement-layer matrix |
| User-visible workflows | important flows in product terms, with alternate and blocked paths where material | ACTION concepts and what enables, requires, triggers, forbids and records them |
| Current UI behaviour | what screens show and what was observed | VIEW concepts and their reads; OBSERVATION evidence |
| Known discrepancies and requested changes | disagreements between documentation, tests, implementation and stakeholders, and what people asked for | conflicts, contradicted propositions, settled rules whose implementation diverges, change analyses |
| Unknowns | what the evidence cannot answer | UNSUPPORTED and CLAIMED propositions, concepts with no statement; questions people raised live in the open-questions record |
| Evidence | why we believe it | the evidence index |

Exceptions and special cases have no section of their own: behaviour that would surprise a reader is a rule (a `FORBIDS`, a statement about a guard, an alternate path) and is rendered under Rules or Workflows, and where it contradicts what documentation or people say, under Discrepancies. If the first witness shows that surprising behaviour needs its own heading, that is a finding for the perspective, not something to hand-write around it.

The screen sketch (`wireframe`) explains each screen by purpose, information shown, actions offered, permissions, conditions and consequences, with its gaps. The portal (`portal`) publishes the page and the sketch together, with one evidence index, and is the richest handover of an area.

## Draft the functional story

The evidence pages are honest and hard to read: every sentence carries its standing, every absence is a gap, and a reader who wants to know how the product works has to assemble the story from propositions. People who need to understand or maintain the product should not have to. After the model is reconstructed and validated, write a **functional draft** from it.

Tell the most likely coherent product story the evidence supports, in product and user language: what the area is for, who uses it, what users can do, the important rules, the lifecycle and its state changes, permissions, validation, exceptions, integrations and consequences. The reader must not have to reconstruct this from evidence identifiers; the draft names no evidence ids and cites a rule identifier only where a reviewer will need to point at the rule.

Rules for the story:

- **Prefer settled meaning.** Where a person with standing has recorded an `Acceptance`, the story says what they decided.
- **Synthesise compatible observations.** Where several observations support one coherent explanation, write the explanation once rather than listing the observations independently. A test, a validator and a manual paragraph that agree are one sentence in the story.
- **Do not manufacture certainty.** Where uncertainty would materially change what a reader believes about the product, say so in a clause or a sentence, no more. Do not promote UNSUPPORTED, SUSPECTED or CLAIMED propositions into the story as fact; where one is the only thing known about a concept, the story says the behaviour is not established.
- **A settled proposition contradicted by implementation** goes into the story as its settled meaning, and the observed difference goes into the differences below. The story describes the product as decided; the delta describes where the code has not caught up.
- **A contradiction without settled meaning** stays unresolved. The story states that the evidence disagrees and what each side says, briefly, and does not pick the more plausible side. Resolving it is a person's decision, recorded as an `Acceptance` or a `Resolution`, never a writer's.
- **Mechanism apart from reason**, as above: the story may explain how the software behaves; it explains why only where the rationale has its own evidence.

Organise the draft by the same order as the generated page, keeping only the sections with content: purpose, concepts, relationships, rules, permissions, workflows, screens, exceptions and special cases, then the differences and the unknowns. Mark it at the top as an authored functional draft written from the working model, name the model files and the revision or date they describe, and say that it is reconstructed understanding rather than a specification. Regenerate it, by rewriting from the model, whenever the model changes; it is a projection, and a stale projection is worse than none.

## What needs fixing

After the story, derive a **Current implementation differences** section from the model: every settled rule with diverging evidence, every open conflict and every CONTRADICTED proposition in the area, and any accepted meaning the implementation evidence does not bear out. For each material difference, state:

| field | what it says |
| --- | --- |
| Expected behaviour | the settled or most strongly supported product meaning, in product language |
| Observed behaviour | what the implementation currently appears to do, from the evidence that contradicts |
| Why it matters | the user, business, operational, security, compliance or maintenance consequence, only where the evidence supports one; otherwise say the consequence is not established |
| Likely correction | the behavioural correction, in product terms: what the software would do afterwards; never an invented code change |
| Confidence or open question | the standing that justifies calling this a difference, and the question with who can settle it where the evidence does not |

**A consequence is a claim about the system.** "Why it matters" is the one field in this method that a writer can fill with an inference nothing checks, and the first real run produced a consequence that two propositions already in the model refuted. So: a consequence either cites the proposition it rests on, or says that it is not established. If you want to keep a consequence you inferred, record it as a proposition about the concepts it concerns, then read the area's other propositions for anything that bears against it and record the artefacts behind them as CONTRADICTS bearings; a consequence with no evidence stands UNSUPPORTED and the row says so. Never write a consequence from what a mechanism looks like it would do; write it from what the model says it does.

**A dead declaration is a difference, not a disagreement.** Where the page lists a proposition as "Declared, nothing reaches it", the differences say so: expected, the layer's declaration; observed, nothing running reaches it; correction, remove it or wire it, for the owner to decide. It is never written as a conflict between layers, and the check asks for it under the differences like any other divergence.

**A negative claim stops at the layer.** "No routine updates this record" is what a search licenses, to the strength of its enumeration, and the sentence names the enumeration ("no routine under the data layer, searched by text"). It carries no consequence clause: not "so it cannot be modified", not "which means it is irreversible". The consequence of an absence is a claim about the world, reached by assuming the absence of the obvious mechanism is the absence of any, and the one time it was written that way three other true facts composed to go around it. Where the absence matters to a reader, state it, state its enumeration, and leave the world to the evidence.

**A hedge is not a chore.** "Has not been established" is honest when establishing it needs a decision, an observation, or access nobody has. It is deferral when the evidence sits in the target waiting to be read: which routines a job reaches is one pass over the job; which paths run without a principal is one search. Before writing the hedge in a difference whose correction turns on the answer, ask whether the inventory is bounded and in the target, and if it is, do it. A hedge over a chore passes every check and hides a scope change inside an artefact somebody will cost work from; in one review the correction "refuse a role-checked operation with no principal" would have broken two production paths the hedge covered.

**A consequence that rests on the platform names the version.** Where a difference's "why it matters" follows from a language or runtime behaviour rather than from the system's own code (a generator's collision behaviour, a framework's default), cite the CONSTRUCTION proposition that records the platform version, and check the hazard against it. Remembered folklore about a construct is a comfortable inference and often true of a generation the target no longer runs; the model usually already holds the version, because a reconstruction of an existing system records what it is built on. No check can tell a platform-derived consequence from a code-derived one, so this is yours to do.

**Compose the path for a write.** Three true, layer-scoped facts (an endpoint admits a role; the handler takes the subject from the request; the routine checks nothing) can sit under three headings and never meet, while the composed sentence, *this role can write this thing for any subject*, is the one the reader needs. For every action that writes, state end to end who can reach it and for which subjects, from the recorded relationships, and where every layer read places no constraint, say that plainly: the enforcement matrix shows layers disagreeing and renders unanimous permissiveness as an unremarkable row.

**A human decision point is a control until shown otherwise.** The rule that faithful code implementing an unattractive settled rule is not a defect has a twin: a manual step (an operator choosing a scope, a person approving, a batch someone starts) is a control in most domains that carry obligations, not a leak. Recording its absence of automation as a difference needs evidence that something is lost without it; the burden is on the difference, not on the step.

Keep differences apart from enhancements. Code that faithfully implements an undesirable but settled rule is not a defect because you would have designed it differently; a wish for different behaviour is a change analysis (`examples/reading-stakeholder-material.md`, "A request is not a contradiction"). Keep the ordering honest: a settled-but-diverging rule is an established difference; an open conflict is a disagreement nobody has decided, and the row says so.

Do not turn this section into estimates or a plan. Where estimation or implementation planning is wanted, each expected-versus-observed row becomes the request of a change analysis (`examples/deriving-a-semantic-delta.md`), and the normal second half of the method traces what it reaches and what it costs; the differences section itself claims nothing about effort.

## Two audiences, one reconstruction

| projection | answers | produced by |
| --- | --- | --- |
| the evidence pages and the portal | why do we believe this? | machinery, from the model |
| the functional draft | how does this product most likely work? | you, from the model, marked as authored |
| the implementation differences | where does today's implementation differ from that understanding? | you, from the model's settled, contradicted and conflicting propositions |

All three are projections of the same working model. Never keep a second, hand-maintained functional model because prose is easier to write from one; when the draft and the pages disagree, one of them is stale, and the model decides which. A correction that arrives against the draft is recorded in the model like any other (below), and the draft is rewritten.

A rendered projection says what it was rendered from. Every page, sketch, portal and proposal check ends with a line naming the digest of the model it read and the hash of the pinned tree that rendered it (or that the tree was unpinned). When you commit rendered documents or publish a folder, run

```text
node tools/recon.mjs check-artefacts <model.json> [findings ...] --in <folder-or-file> [--in ...]
```

before handing over and after every change to the model or the snapshot: it reads the line back from each file and reports which rest on a model or a snapshot that has since changed. Regenerate those; never edit them. An authored draft carries no such line and is listed as unstamped; `check-draft` is its check. Mark the draft at the top with the model digest the pages carry, so a reader can tell the two projections were written from the same model.

## Cite so the draft can be checked

The generated projections are checked by machinery on the way out; the authored ones were not, and a draft could cite a rule that does not exist, state a claimed proposition as fact, call a rule settled that nobody settled, resolve a recorded conflict by leaving it out, or omit a settled rule's diverging implementation from the differences. A small convention makes the identifiers and standings checkable, and `check-draft` checks them:

- cite a proposition, a conflict or a concept as `[[ID]]`; never cite an evidence id in the draft, the evidence pages carry those;
- put the differences under a heading that contains `Current implementation differences`; a prefix such as a part number is fine;
- write each consequence as a unit beginning `Why it matters:`, or as a cell in a table whose header names a `Why it matters` column, or as a two-column row whose first cell is `Why it matters`;
- the unit a qualifier must share with its claim is the **paragraph, the list item with its continuation lines, or the table row**, never the physical line; wrap prose as you would for review, and keep a claim and its qualifier in one paragraph;
- where a unit states something the model holds as CLAIMED, SUSPECTED or UNSUPPORTED, or as CONTRADICTED and unsettled, qualify it in the same unit; the check matches qualifiers by stem (`not established`, `unconfirmed`, `claim`, `suspect`, `unsupported`, `nothing bears`, `person's word`, `name alone`, `not settled`, `undecided`, `unresolved`, `dispute`, `contradict`, `disagree`, `diverge`), so a natural phrasing passes;
- a **settled** proposition is told as decided whatever its standing, and the check never asks for a hedge on it; its standing stays visible on the page, where standings belong;
- call a proposition settled only when the model holds an acceptance for it;
- a proposition whose `subject` is CONSTRUCTION (how the system is built) is never a product difference: cite it where it belongs in the story, qualified if contradicted, and the check will not ask for it under the differences;
- end the draft with its review line, `Unreviewed against source.` or the line the review record yields; the check requires one ("Review the drafts against the source", below);
- read the draft against itself before handing it over: `--concordance` prints every proposition cited in more than one passage with the sentences that cite it, side by side. The check cannot tell that two passages contradict each other; it can put the passages next to each other, which is the re-reading nobody does over a long draft. Three of fourteen findings in one adversarial review were two passages of one document, or of two sibling documents, telling incompatible stories about one identifier, and every sentence had passed.

```bash
node tools/recon.mjs check-draft <draft.md> <page.json> <model.json> [findings ...] [--review <review.md>] [--concordance]
```

It reports every citation that does not resolve, every unsettled weak proposition stated without a qualifier, every false "settled", every open conflict in the area the draft never cites, a missing differences section once (naming the near-miss heading if there is one), every settled-but-diverging or contradicted MEANING proposition missing from the differences, and every consequence that neither cites nor hedges. It also prints, per rule, how many subjects the model holds in the area for that rule and how many candidates the rule examined: a rule that examined nothing reports zero findings exactly like a rule that passed, and the two counts together say what the silence means. Zero examined of zero subjects is an area with nothing for the rule to check (no open conflict left, every weak proposition settled) and needs no attention. Zero examined of many is a draft that never mentioned those things, and the command says so for each such rule. When the consequence rule examined nothing on a draft that has differences, your consequences are written in a form the rule cannot see; fix the form, do not trust the zero. Run the check before handing the draft over, and again after every rewrite. What it cannot see, say plainly to yourself: it checks identifiers and standings, not whether a sentence is true, and a qualifier in the wrong place passes it. A clean check means the draft is consistent with the model as far as the rules that fired; the reader's corrections decide whether the model is right.

**A withdrawn difference keeps its reasoning.** When an entry in the differences turns out not to be a difference, do not delete it. Keep it under the same heading, begin it `Withdrawn:`, state what was expected and observed with their citations, and say in one sentence why it is not a difference (the settled rule says exactly this; the observation was of a test environment; the manual step is a control). The check sees the citations and is satisfied; the reader sees that the question was asked and how it was answered, which is the method's discipline for every other kind of correction.

**A summary is held to the same standard.** The rules above bind the document and would otherwise stop at its edge. When you summarise a draft in a reply, a message or a hand-over note, every qualification the draft carries survives into the summary; a hedge dropped in the summary is a claim the model does not support, made in the place the recipient will act on. If the summary has no room for the hedge, it has no room for the claim.

## Depth

Progressive disclosure. The main narrative answers "how does this part of the software work?"; the evidence beneath it answers "why do we believe that?". Do not force every evidence reference into a rule's sentence; the renderers put the standing beneath the rule and the artefacts in the index. The portal may expose more evidence than a wiki page meant for ordinary readers; that is a delivery choice, made when publishing, not a reason to record less.

## Publication

Content and delivery format are separate (`src/presentation`). The same document is delivered as Markdown or as one self-contained HTML page today, and may later be delivered to a wiki, as selected content for an issue tracker, or as a printable file. Choose the format for the audience at the command line; never change what the model says to suit a format. Layout, navigation, a wiki's page structures, an issue comment's compactness and pagination are the deliverer's concerns.

```bash
node tools/recon.mjs validate  <model.json> [findings ...]
node tools/recon.mjs document  <page.json> <model.json> [findings ...] [--request <analysis.json> ...] [--as markdown|html]
node tools/recon.mjs wireframe <page.json> <model.json> [findings ...]
node tools/recon.mjs portal    <page.json> <model.json> [findings ...] [--request <analysis.json> ...]
node tools/recon.mjs propose   <proposal.json> <model.json> [findings ...]          # a stakeholder's proposed screen, answered from the model
```

The portal is a publication of the two perspectives, not a third perspective and not a new authority; it cannot say anything they do not, and a test holds it to that.

## Review the drafts against the source

This is a stage, not advice. The drafts are the last artefact in the pipeline and the one people read, and every check above reads them against the model; the first adversarial pass over a good reconstruction found ten material errors, eight of them upstream of anything a model check can see. Its conclusion is the rule: the pass is not optional, and the checks worth adding are the ones that make the next pass find fewer, not the ones that would have made the last one look better.

Before the drafts are relied on, somebody who did not write them reads them against the first source: the target's code, schema, configuration and interface. Model agreement is not accepted as proof; a claim carrying an identifier, an acceptance or a settled standing is traced back before it is believed. The reviewer changes nothing during the review: no source, no model, no evidence, no draft.

**Independence is the rule that makes it worth doing.** The reader did not write the drafts and does not start from the reconstruction's reasoning. For an agent that means a fresh session holding the drafts and the read-only target and nothing else, told to treat every sentence as a claim to falsify; a different model or a person is better still. A review by the author, or by an agent given the model's notes, reads the drafts against the model again and finds what the check already found.

**Trace in full, then sample.** A pass does not trace every sentence of a long draft. Four classes are traced in full, because they are what estimates and readers rely on and where the first pass found its failures: every entry in the differences, every settled rule, every enforcement claim (who may do what), and every proposition the page marks as diverging or contradicted. The rest is sampled, and the record says what was sampled. The check enforces the first half: given the record, a must-trace proposition left untraced is a finding.

**Every draft says which it is.** A draft carries one line, at the end, that the check requires: `Unreviewed against source.` until a pass has been made, and afterwards the line the check prints from the record, `Reviewed against source at revision X: N claims traced, M held, K corrected.` A reader, and a wiki, then knows what they are holding; a line that no longer matches its record is a finding.

**The record is Markdown the check can read.** Cite each traced proposition as `[[ID]]` in the passage that traces it, with `held` where the claim survived and `corrected` (or `withdrawn`) where it did not; a passage that names an identifier with neither word counts as traced without a verdict. Say once where the target was read: `read at revision X`. Then:

```bash
node tools/recon.mjs check-draft <draft.md> <page.json> <model.json> [findings ...] --review <review.md>
```

reports which cited propositions the record traced and with what verdict, which it left untraced, which of those it may not leave, and the line the draft should carry.

Each finding is written so that the correction can be placed without the reviewer in the room:

| part | what it holds |
| --- | --- |
| Draft claim | the sentence as the draft has it, with its citations |
| Independent implementation reading | what the source says, read fresh, with the artefacts named |
| Trace | the path from the claim to the code and back: the callers, the branch taken, the rows filtered, in order |
| Where the derivation failed | the pipeline stage at which the error entered: evidence capture, proposition, settlement, functional synthesis, implementation delta |
| Required correction | to the model first (a proposition, a bearing, a reachability record), then to the draft, and what to withdraw |
| Confidence | which steps were read and which were reasoned about; "high on the mechanism, medium on the frequency" is a legitimate line |

A finding is held to the rules it enforces. A negative claim in a finding ("nothing calls this") rests on a search that was run at the named revision and whose output was read, and the record shows the query and the hit count; the first review printed a search that returned a hit as the licence for a finding of absence, told the reader to delete a live conflict, and was corrected by the next snapshot's reachability rule. A review that overturns one of its own findings records the correction as dated work beside the review, never by editing the finding.

**Re-trace the findings before applying them.** A finding is a claim like the sentence it corrects, and the second pass over one careful review overturned three of fourteen: one withdrawn, an absence asserted from a search whose own printed output contradicted it; one wrong, a census that counted one folder of two and one check form of two; one imprecise, right about its enumeration and wrong in its wording. Roughly one finding in five did not survive being traced once more before it was acted on. So the pass has a last step, before the model is corrected: every finding that would change the model is traced again from its own evidence line, by the reviewer or by whoever applies it, and the ones that do not survive are recorded as dated corrections beside the review. A finding applied unretraced is a review error written into the model with the review's authority behind it.

Two sections close the review and matter as much as the findings: a table of the claims that were traced and held, so the corrections are not read as a verdict on the whole; and an inventory of what was not read, with what each unread thing would settle. Then a severity table, and the instruction for acting on it in order: correct the model, rewrite the affected drafts from the corrected model, re-run the checks, republish. A draft corrected before the model is a draft the next regeneration discards.

The review is dated, superseded work about one exercise, kept apart from the model and never merged into it; the corrections it licenses are made where the material lives. What it says about the method travels upstream as neutral scenarios, each written so it can travel: the shape of the failure, why the existing machinery did not catch it, the sentence that becomes false, a candidate shape with its cost, and whether it blocks anything. Nothing about the system that produced it. The rule the review holds itself to: a local mistake is not a method finding; where the guidance already said what to do and it was not done, record NONE and propose nothing.

## The correction loop

Reverse-engineered documentation is provisional. Optimise the first draft so that someone who knows the product can say "these three rules are correct; this relationship is one-to-many; this permission is wrong; you missed this exception" rather than explain the area from scratch. Each such correction is recorded in the model: a person's word as TESTIMONY, a decision by someone with standing as an `Acceptance`, a wish as a change analysis, a dispute as a conflict (`examples/reading-stakeholder-material.md`, "Settling with the owners"). Then regenerate. Never patch a generated page by hand in a way that leaves the model wrong; the loop is

```
reconstruct -> draft -> check -> review against the source -> correct the model -> regenerate -> publish
```

and never "generate a page, then maintain the page forever". The review against the source runs once per hand-over and again after a model change large enough to rewrite a draft; the owners' corrections after publication enter the same loop at "correct the model".

When the repository that owns the reconstruction is to carry more than the pages and the drafts (a specification, a decision register, open-questions tables, a backlog, the review as the first of a series), `.agents/skills/repository-method/workflows/from-a-reconstruction.md` says what each record is filled from and what may not be written at all. It is optional, it starts only after the review stage above, and it changes nothing here: the model stays the source and the records are further projections of it.

When the pinned semantic-core itself is upgraded, the derived artefacts are redone in a fixed order: regenerate every rendered document (`check-artefacts` names the stale ones), re-check every authored draft (a rule may have been added), then republish. `docs/adoption.md`, "What the project derives from the pin", has the steps together with the pin's own.

## Completion report

Report separately, and briefly:

1. the area reconstructed, as its root concepts and what one relationship away was included;
2. the evidence inspected, by kind and layer, and what was deliberately not read;
3. what is strongly supported (DEMONSTRATED with corroboration);
4. important inferred or contradicted meaning, and settled rules whose implementation diverges;
5. unresolved questions, each with who can settle it;
6. the artefacts: the generated page in the formats delivered, the sketch and the portal, with the result of `check-artefacts` over the folder handed over; the authored functional draft and its implementation differences, each marked as written from the model at a named revision and digest, with the result of `check-draft` on the version handed over; and the review record, with the result of `check-draft --review`, or the statement that the drafts are unreviewed and why;
7. any finding about semantic-core itself: a shape the vocabularies could not express, a refusal that got in the way for a good reason, a gap the perspective should render differently. Record it as an open question for this repository, not as a workaround in the model.

Do not present the documentation as complete or authoritative because it generated successfully. It is reconstructed understanding with its evidence beside it, and the page says so at the top.

## Success

The documentation succeeds when a person who did not read the repository can understand the area's concepts, relationships, rules, permissions, workflows and screens well enough to discuss the software intelligently, from the functional draft alone. It succeeds as reverse-engineered documentation when an engineer or product owner who knows the system corrects specific propositions rather than explaining the feature again, and when the differences section names what has to change without anyone rereading the code to find it.
