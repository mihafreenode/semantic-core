# The wireframe perspective: design record

Date: 2026-09-17. Subject: a fourth perspective over the reconnaissance working model, a low-fidelity sketch of an area's screens (`src/reconnaissance/wireframe.ts`, `node tools/recon.mjs wireframe`), and the guidance that goes with it: how an existing user interface is read as evidence (`.agents/skills/reconnaissance/examples/reading-screens.md`), how a sketch is generated, hand-built, explored and reviewed (`.agents/skills/semantic-modeling/examples/wireframe-perspective.md`), and the first optional technology note (`.agents/skills/reconnaissance/technologies/blazor.md`). The ideas were adapted from established wireframe-documentation practice; this record says which were kept, which were refused and why, and what waits for the first real screens.

## 1. Verdict

**One renderer over the working model, two skill examples, one optional technology note. No new skill, no dependency, no forward renderer.**

The 2026-09-15 assessment's reasoning holds again: the semantic questions are the ones the model already answers (what does a screen show, what does it offer, what guards it, how well does each stand), the audience differs, and a new audience gets a new perspective over the same model. The renderer takes the same page file as the product page, so one area yields both from one model.

## 2. What was adopted, in this repository's terms

| practice | what it became here |
| --- | --- |
| semantic approximation over visual imitation: a wireframe explains a screen to someone who never saw the application | the sketch renders meaning only: what a screen reads, offers, requires and forbids, with its standing; layout, wording, density and navigation are dropped and the page says so |
| a discovery checklist for screens: purpose, hierarchy, navigation, actions and consequences, selection and filtering, forms and validation, dialogs, states, permission differences, opaque widgets | the "What to look for on a screen" list in `reading-screens.md`, each item mapped to the concept kinds, relations and layers the model already has |
| mapping rules from widget to meaning: grid to table, toolbar to grouped actions, modal to labelled panel | reversed into "The reverse mapping": what a widget is evidence *for* (a grid is a READS; a disabled button is a FORBIDS or REQUIRES candidate at the `ui` layer; a validation message is a RULE statement) and what it must never become |
| evidence labels: observed in browser, confirmed from source, confirmed by test, documented but not reproduced, inferred, unknown | the existing standings, derived by `standing()` and never written by hand; the table "Three kinds of screen evidence" says which artefact earns which |
| known and unknown for opaque widgets, never fabricated behaviour | an UNSUPPORTED or SUSPECTED statement plus an open question |
| explore discipline: state the mental model before HTML, reject cosmetic variants, compare on information architecture, keep alternatives beside the baseline | "Exploring alternatives" in `wireframe-perspective.md`, with the one addition the model forces: an accepted alternative changes the model and the baseline is regenerated; the alternative's HTML is never maintained |
| the cheapest useful medium: a sketch for where information belongs, the real application for whether a control is usable | kept as written, plus the reconnaissance rule that the observed application is never modified to answer a sketch's question |
| browser review at a desktop and a narrow viewport, bounded waits, clean console, screenshots as diagnostics not golden images | kept, with the tooling rule below |
| an action is clickable | a button jumps to the action's consequences on the same page, so the sketch is navigable without a script |

## 3. What was refused, and why

| practice | why not |
| --- | --- |
| a wireframe and the production UI as two projections of an accepted intent that may lead each other and are reconciled afterwards | principle 1: the model is the source and perspectives are regenerated; a fix is never carried between perspectives. Implement, reconcile and onboarding-sync modes have no counterpart here |
| a prose "UX contract" as the durable knowledge | the working model is the durable knowledge; the page and the sketch are rendered from it |
| a vendored or fetched stylesheet framework | the site builder's rule: one inlined stylesheet, no CDN, no font, no script that computes meaning; the sketch must open from a zip |
| a catalogue and onboarding layer above the screen packages | semantic-core owns no product onboarding; the generated site's plan (`docs/inspection-site.md`) already reserves a page for generated perspectives |
| screenshot pipelines, image tooling, per-screen file packages | not needed by the witness; one self-contained page per area |
| a legacy-migration mode with its own contract | reconnaissance is the capture half and the model is the technology-neutral contract; nothing new is needed |
| a browser dependency in this repository | the tooling policy is TypeScript and vitest only. The sketch is a projection of meaning, so what this repository tests deterministically is its structure, content, gaps, self-containment and reproducibility. Browser review belongs to the consuming workspace, with its own tooling, when appropriate |

## 4. What was built

| item | what | test | mutation |
| --- | --- | --- | --- |
| renderer | `renderWireframe(model, { title, roots })` in `src/reconnaissance/wireframe.ts`: scope from roots as the page does; one screen per VIEW in scope; fields from READS with one level of HAS beneath an entity; buttons from the actions a view reads, each with its requires, forbids and enables conditions and a gap where nothing guards it; consequences per action, phrased by `actionClauses` shared with the page; observed statements apart from other statements; actions and concepts in the area no screen shows, as questions; a section saying what the sketch does not show; the evidence index. Deterministic, escaped, one inlined stylesheet | `tests/reconnaissance/wireframe.test.ts`; `example.test.ts` asserts the committed sketch is current and byte-identical | R32 (a gap dropped silently), R33 (the stylesheet imported from a URL), R34 (a label without its standing), R35 (an unshown action dropped) |
| shared phrasing | `actionClauses` extracted from `document.ts` and exported, so the page and the sketch phrase a consequence identically; page output unchanged | `example.test.ts` (page byte-identical) | none |
| command | `node tools/recon.mjs wireframe <page.json> <model.json> [findings ...]`; `example` renders and checks `wireframe.html` | `npm run recon` | none |
| worked example | `docs/reconnaissance/example/wireframe.html`, generated; the README notes the gap it exposes | `example.test.ts` | none |
| guidance | `reading-screens.md` (screens as evidence of three things; what to look for; the reverse mapping; three kinds of screen evidence; reading the sketch's gaps; browser tooling; technology notes), `wireframe-perspective.md` (what a sketch is; two sources one contract; rules; alternatives; cheapest medium; review), routing rows in both `SKILL.md` files, the loop and a stopping criterion in `method.md`, a pointer in `choosing-a-perspective.md` | none: guidance | none |
| technology note | `technologies/blazor.md`: constructs of one component-model stack mapped onto the rows of `reading-screens.md`, and what that stack cannot tell you; adds no concept, relation, evidence kind or layer; the pattern for any future note | none | none |

Validation: `npm run check` passes (20 files, 247 tests; corpus, catalog and the example's four outputs current); `npm run mutate:recon` 35 mutations, 0 survived, 0 no-ops. The worked example's sketch was opened in a browser at a desktop width and at 375 by 812: no console output, document width equal to viewport width, every gap legible.

## 5. Decisions worth recording

**The sketch is over the working model only.** A system designed forward from intent has no executable model in this repository yet, so a forward sketch is hand-built and follows the same rules by hand; `wireframe-perspective.md` says so rather than pretending a renderer exists. When a forward model exists as code, the same contract (labels declared, values fetched with their standing, gaps rendered, nothing invented) applies to whatever renders it. The alternative, expressing a proposed system as a `WorkingModelInput` so the existing renderer can draw it, was considered and not taken: the reconnaissance vocabularies are about an existing system and refuse simulated provenance on purpose.

**Gaps are the point.** The worked example's approval screen renders its Shows region as a gap although the implementation excerpt says the screen shows the approver and the time. The READS to the approval record was never recorded, and the sketch renders what the model holds, not what an excerpt hints. Four mutations resurrect four ways of making the sketch look more finished than the model is.

**Screens are evidence of three things and never of a rule by themselves.** What a screen shows and offers are READS; what guards a control is the `ui` layer's opinion about one permission rule that the server and the database also bear on. The reverse mapping's "never" column exists because reading a screen tempts an agent to write the layer's opinion down as the rule.

**Browser observation is a write.** Starting the system under observation to look at its screens is a write against whatever it owns. Screenshots supplied by people are the default OBSERVATION evidence; observation on a copy is the director's decision per case; the component source, at INFERRED, is what remains otherwise.

**Tooling is the workspace's.** The skill says how to recognise Playwright in a consuming workspace and what to do with it, and what to say once when it is absent. This repository carries no browser dependency and tests the sketch's structure instead.

**Technology notes are optional and additive to nothing.** The method is technology-neutral; a note maps one stack's constructs onto the method's rows and stops. The first note covers a component-model web stack because that is what the first real screens will be built with. A stack that seems to need a new kind, relation or layer is a finding for the skill, not a line in a note.

## 6. Perspective apart from delivery

Added the same day, after the first renderer was inspected. It built HTML strings directly, as the page and the two briefs build Markdown strings directly: four perspectives, each welded to one format. Adding a second format to any of them would have meant reading the model a second time, and the documentation semantics would have been reconstructed per format.

**The boundary.** A *perspective* is a reading of the model for an audience. A *delivery format* is how a document reaches that audience. A perspective builds a technology-neutral `Document` (`src/presentation/document.ts`); a deliverer renders one (`src/presentation/html.ts` today). Neither knows the other's decisions: the perspective writes no tag, class or page break, and the deliverer asks the model nothing. Adding a format is one deliverer; adding a perspective is one builder; there is never one renderer per perspective and format. The architecture test holds `src/presentation/` to importing no semantic module, and the kernel and library to importing nothing from it.

**The document model.** Sections with a stable id and a role (navigation, screen, region, consequences); paragraphs, callouts, gaps; a field a screen shows, an action it offers with its conditions and a link to its consequences, a clause, a rule with its observations, an evidence list; inline text, code, terms, standings and links. A standing is carried flattened (`Grade`: the word, the confidence, settled, the evidence ids on each side). The model holds exactly what the one perspective on it needs; a table enters when the page migrates, an image reference when a perspective needs one, and nothing before.

**What HTML owns.** The page shell, the inlined stylesheet, the responsive frame (two regions abreast, then full width, stacked on a narrow screen), anchors for in-page navigation, the markup of each element, and comment markers around every section carrying its id, so a later publication step can cut the page along its sections. What it does not own: which sections exist, what they say, which gaps there are.

**Smallest adjustment.** Only the wireframe was moved onto the model, because it was the new code and the one emitting HTML. The page and the briefs still build Markdown directly; each is a `Document` builder and a Markdown deliverer away from the same boundary, and the constraint on that migration is that their committed outputs stay byte-identical or are regenerated deliberately. Tests prove the boundary is real rather than nominal: every string in the wireframe document is scanned for markup, and the HTML deliverer is tested over a hand-built document no perspective produced.

**Where this goes.** The default artefact can become one self-contained product-model page: concepts, rules, permissions, workflows and screens from the page and wireframe perspectives delivered together, searchable and navigable by section id, with evidence and gaps visible. A wiki, an issue tracker, a word-processor file or a printable file is then a deliverer over selected sections of the same documents, and pagination, keep-together and printable evidence references are decisions those deliverers make.

Validation after the split: `npm run check` passes (21 files, 257 tests); `npm run mutate:recon` 36 mutations, 0 survived, 0 no-ops; R33, R34 and the new R36 now target the deliverer, since dropping a gap or a standing on the way to the page is the deliverer's way of lying.

## 7. The page migrated onto the document model

Done the same day, on the direction that the next real use is a browsable product-model portal and that the page should prove a substantial perspective can use the boundary without becoming HTML-aware. The briefs were left alone; their Markdown is useful and nothing blocks the first witness on them.

**What moved.** `renderProductDocumentation` became `productDocument`, a builder that returns a `Document` with ten sections (purpose, concepts, relationships, rules, permissions with one subsection per authority and the enforcement-by-layer matrix, workflows, current UI behaviour, discrepancies and requests, unknowns, evidence), plus the old function kept as that document delivered as Markdown. The builder writes no tag, no table syntax and no hard line break. Everything the page said is still said; what changed is who decides how it looks.

**What the model needed.** Three additions, each forced by the page: a table block (the concepts table and the enforcement matrix), one level of nesting in a list item (a request's changes beneath it), and a richer rule block (the proposition's id as a label, the settlement sentence, the note) alongside a `Grade` that carries `accepted` and the supports grouped by licence in the machinery's order, because the page's standing line shows both and the wireframe had only needed a flat list. Nothing else was added.

**The Markdown deliverer.** `src/presentation/markdown.ts` owns heading levels from depth, the hard break after a rule's sentence, blockquotes for callouts, pipe tables, the abbreviation of an inline standing to its word, and the continuity of a list: consecutive line-shaped blocks run on without a blank line, so an entries-then-absence sequence reads as one list. With those decisions the deliverer reproduces the committed page byte for byte; the migration was checked by `npm run recon` reporting the Markdown page current without regeneration, and `example.test.ts` still asserts it.

**What the page gained.** The same document delivered as HTML is now `docs/reconnaissance/example/product-documentation.html`, generated and checked beside the Markdown, with a table of contents the format adds over the top-level sections. `node tools/recon.mjs document ... --as html` chooses the format at the command line; the perspective never sees the choice. A gap in the page (an unknown, an area with no permission or no screen) is a dashed box in HTML and a list line in Markdown, from one block.

**What was deliberately not done.** No kicker or colophon on the page document, because either would have changed the committed Markdown; both are one line away when the portal wants them. No other delivery format. No change to the briefs. The two shared helpers the page used to import from the brief renderer stay there for the briefs' own use.

**Tests and mutations.** `markdown.test.ts` covers the deliverer over a hand-built document; `example.test.ts` scans every string of the page document for markup, table syntax, list markers and trailing hard breaks, and asserts the HTML portal current. Three mutations were added: a gap dropped by the Markdown deliverer, a standing line without accepted or candidate, and a settled-but-diverging rule rendered as merely settled.

Validation: `npm run check` passes (22 files, 267 tests); `npm run mutate:recon` 39 mutations, 0 survived, 0 no-ops.

## 8. One portal per area

Done the same day, on the direction that an area is handed over as one composed `product-model.html`, that the page and the wireframe stay independent perspectives, and that the portal is a publication of them, not a new semantic authority and not a giant perspective. No broader portal infrastructure was added.

**The composition step.** `src/presentation/compose.ts` concatenates the sections of several documents under one title, takes the front matter it is given, and refuses two sections with one id at any depth, because links and anchors resolve by id. That is all it does. `src/reconnaissance/portal.ts` makes the two choices that need a perspective's knowledge and makes them nowhere else: the sketch's evidence section is dropped, because both perspectives derive it from the same roots and the two lists are identical (a test asserts the equality rather than assuming it); and the sketch's own disclaimer travels into the portal as a note at the head of its screens, since the portal's front matter is the page's. The portal's sections are exactly the page's, then the sketch's screens, then one evidence index; `example.test.ts` asserts this structurally, so the portal cannot come to say anything the perspectives do not.

**Delivery.** `node tools/recon.mjs portal <page.json> <model.json> [findings ...] [--request ...] [--as html|markdown]`, HTML by default; the worked example commits `product-model.html` and checks it for staleness with the rest. The HTML deliverer's table of contents now spans the page's sections and the screens, which is what makes the portal navigable without any portal-specific code.

**What was not built.** No portal over several areas, no index page, no search, no cross-area links, no per-section publication to a wiki. Each is a deliverer or a composition over documents that already exist, and none is needed for the first witness.

Validation: `npm run check` passes (23 files, 271 tests); `npm run mutate:recon` 40 mutations, 0 survived, 0 no-ops.

## 9. After the first real run

The workflow was pointed at a real application (which one is not recorded here, on purpose). Two pieces of feedback came back, and both were answered as guidance, not machinery.

**The evidence layer is right; a reader still needs a story.** The generated pages and portal answer "why do we believe this?" and are hard to read as an account of how the product works. What was wanted beside them is a draft in product language telling the most likely coherent story the evidence supports, and a list of where today's implementation differs from that story: expected behaviour, observed behaviour, why it matters where the evidence says, the likely behavioural correction, and the confidence or open question. Both are agent judgment applied to the model (prefer settled meaning, synthesise compatible observations, never manufacture certainty, treat a settled-but-diverging rule as story plus difference and an open conflict as unresolved), so they were added to `workflows/document.md` as authored projections of the working model, marked as such, rewritten whenever the model changes, and never a second hand-kept model. A machinery renderer for either was considered and not built: what they need is the writer's judgment over standing, and encoding a presentation preference as executable semantics is what the design record has refused throughout. If the drafts converge on a shape that machinery could render honestly, that is a later slice with its own witness.

**The skill must be portable and reveal nothing about the systems it is used on.** A confidential repository will pin this tree; the skill has to work from its own files plus that workspace's evidence, its examples have to be synthetic, and nothing about a real system may flow back into the skill or into this repository's records. That is now the fifth overriding rule of the reconnaissance skill and a working rule in `AGENTS.md`. The existing examples were checked against it; they use the worked example's fictional vocabulary throughout.

## 10. Three findings from the first real run, answered

The run returned three open questions, written as neutral scenarios so they could travel; they are `corpus/open-questions.md` Q21 to Q23, with what remains open recorded there. What was done about each, in this repository:

| finding | guidance | machinery | perspective |
| --- | --- | --- | --- |
| a consequence in the differences is a claim nothing checks; a manual step was read as a leak | a consequence cites its proposition or says it is not established; a kept consequence becomes a proposition and its contrary evidence is looked for; a human decision point is a control until shown otherwise | `check-draft` refuses a "Why it matters" line that neither cites nor hedges | none |
| a layer's negative finding stated unscoped collides silently with another layer's positive one | negative findings name their layer; a technology-neutral table of what each layer can show and cannot tell you | none (recognising a statement of absence is reading, not machinery) | every rule and relationship says which layers bear on it (`[read at db]`), on the page and in the sketch; the committed page was regenerated for it |
| the authored projections were unchecked, and summaries dropped hedges | a five-line citation convention; a summary keeps every hedge the document had | `src/reconnaissance/draft.ts`, six finding kinds over identifiers and standings, exit 1 on any | none |

The draft check is over words, not meaning, and says so in its header and in the workflow: a clean check means the draft is consistent with the model's identifiers and standings, and the reader's corrections decide whether the model is right.

Validation: `npm run check` passes (24 files, 283 tests); `npm run mutate:recon` 45 mutations, 0 survived, 0 no-ops; R41 to R44 disable one check each and R45 hides the layers.

## 11. A proposed screen checked against the model

Added the same day, from the reverse half of an idea in the founding article: a wireframe is a test of whether the model can truthfully support the user experience being drawn. The sketch is model-first; this is proposal-first. `src/reconnaissance/proposal.ts` takes a proposal file (the screen's name, the proposer's words verbatim, the source, what it shows and offers as concept names, the structure its layout assumes, its presentation claims) and answers every label from the working model: RESOLVED, CANDIDATE, NAMED or MISSING for a concept; an offered action's recorded authority, or a gap, and a refusal to offer a state; what is recorded between two concepts a layout puts together, or a gap; presentation claims listed and never counted as gaps. It is a perspective, built as a document and delivered as Markdown or HTML (`node tools/recon.mjs propose`), and the proposal never enters the model.

This gives the one kind of stakeholder sentence that had nowhere to go, the design proposal, a place that is neither the model nor the bin: the check turns "this would be better as master-detail" into a list of what such a screen would need the model to hold, each item a reading task or a product decision. The corpus's four availabilities are reduced to these four on purpose: NOT_YET needs a moment and WITHHELD needs a viewer, and both wait for a forward model that runs.

The worked example gains `proposal.json` (an approval workspace with a Reject button the model does not know and a master-detail over relationships nothing records) and a generated `proposal-check.md`. Three mutations: a name-only concept resolving as meaning, an unguarded action offered without a gap, assumed structure passing unrecorded.

Validation: `npm run check` passes (25 files, 297 tests); `npm run mutate:recon` 48 mutations, 0 survived, 0 no-ops.

## 12. Seven findings from the second real run, answered

The draft check earned its place on its first real use: across five drafts already handed over it caught roughly forty unsupported consequences, seventeen unqualified weak claims and three false settlements, the failure modes recorded a day earlier as undetectable. It also produced seven findings, `corpus/open-questions.md` Q24 to Q30. What was done about each:

| finding | vocabulary or machinery | check | guidance |
| --- | --- | --- | --- |
| a contradicted proposition about a platform version had to be presented as a product difference | propositions carry a `subject`, MEANING or CONSTRUCTION; the page marks construction | never demands a CONSTRUCTION proposition in the differences | `discovering-semantics.md` |
| a prefixed heading read as no section, and one mistake reported as twenty-one findings | | the heading may contain the phrase; a missing section is one finding naming the near miss | |
| dividing a reading by layer collided three ways, and nothing said how to divide | the factory refuses two propositions stating one edge | | `examples/dividing-a-reconstruction.md` |
| the line was the unit of qualification, and qualifiers were literal substrings | | the unit is the paragraph, list item or table row; qualifiers match by stem | convention updated |
| a rule that matched nothing reported like a rule that passed | | consequences found in table columns; per-rule examined counts; the command names rules that examined nothing | |
| nothing mechanically kept a write out of the pinned tree | `tools/check-pin.mjs` hashes the pin against its record | | `docs/adoption.md`: guards are the arrangement; a `tree hash` row |
| a settled decision resting on testimony had to be hedged | | a settled proposition is exempt whatever its standing | |

Two refinements the tests forced while building this: a qualifier is matched on the unit's prose with its citations removed, since an identifier such as `P-CLAIM` is not a hedge; and "settled" is read at the sentence rather than the paragraph, since a decision named in one sentence must not make every citation in the paragraph a settlement claim. The duplicate-edge refusal keys on cardinality too: two statements of one edge with different cardinalities are two claims about its shape and may both stand, which is also how a change proposes a new cardinality on an existing edge.

Validation: `npm run check` passes (30 files, 339 tests); `npm run mutate:recon` 53 mutations, 0 survived, 0 no-ops (R49 to R53 added: construction demanded in the differences, a duplicate edge accepted, a settled claim hedged, the line as unit again, per-proposition missing-section findings again); the committed page did not change, since the worked example has no construction proposition.

## 13. Three findings from the third real run, answered

The third run upgraded its snapshot five times in one session and used the check across five documents. It produced three findings, `corpus/open-questions.md` Q31 to Q33, and checked a fourth candidate against `examples/dividing-a-reconstruction.md` before dropping it as already answered. What was done about each:

| finding | machinery | guidance |
| --- | --- | --- |
| a rendered page, portal or published folder said nothing about the model or snapshot it came from, so staleness was found only by regenerating and comparing | a `Provenance` on the document model; every perspective stamps the model digest (`modelDigest`, SHA-256 over a canonical form of the built model, written out in `src/` because it imports no platform module); the command stamps the pinned tree's hash when the tree is a pin; both deliverers render one sentence and `readProvenance` reads it back; `check-artefacts` reports which committed files are stale against the model and the tree | `workflows/document.md`: run it before handing over and after every change; mark the draft with the digest the pages carry |
| the upgrade procedure ended at the pin and left the derived artefacts' order, and the guard's lifting, unwritten | | `docs/adoption.md`: lift and restore the guard as steps; regenerate, re-check, republish, in that order |
| the per-rule report printed the same sentence for an area with nothing to check and for a draft that ignored everything | `subjects` beside `examined` in the draft check; the command prints a line only when subjects are many and examined is zero, worded for the rule | `workflows/document.md`: what zero of zero and zero of many mean |

Two decisions worth stating. The worked example under `docs/reconnaissance/example/` is stamped as rendered by an unpinned tree and never with a tree hash, for two reasons that coincide: its outputs are part of the tree being hashed, and a pinned copy running `npm run check` must reproduce them byte for byte. The digest is of the built model in the order it holds its records, not of the input files, so that two input files merged in either order digest alike when the model they build is the same, and a cosmetic reordering of bearings counts as a change, since the page may change with it.

What is not covered mechanically: the pinned branch of the stamp, which only a tree with a record beside it exercises. `withMachinery` and the read-back are tested; the decision to stamp is a two-line function in the command.

Validation: `npm run check` passes (33 files, 357 tests); `npm run mutate:recon` 57 mutations, 0 survived, 0 no-ops (R54 to R57 added: settled propositions counted as weak subjects, the Markdown provenance line dropped, acceptances left out of the digest, the machinery stamp ignored); the committed example documents changed by their last line only. Run over a small draft, the subject column did its first job at once: a "Why it matters" written mid-item is one the consequence rule cannot see, and the command now says so as two owed and none examined rather than as a silent zero.

## 14. Six findings from the first adversarial review, answered

The first review of authored drafts against their source found fourteen defects in five drafts; six of the twelve method-relevant ones entered at evidence capture and would have been caught by one caller or effect enumeration. The method findings are `corpus/open-questions.md` Q34 to Q39. The review's own verdict on what to adopt, test and record was followed:

| finding | vocabulary or machinery | check or page | guidance |
| --- | --- | --- | --- |
| an orphan routine's role list became the model's sharpest conflict; a live routine read as a leftover copy | `reached` on evidence (callers and their enumeration; callers none is a finding); the factory refuses a built artefact bearing on REQUIRES or FORBIDS without it; an unreached artefact licenses `declares`, never supports or contradicts; a proposition on a dead declaration alone is SUSPECTED; a conflict resting on one is refused | the matrix marks `declares (unreached)`; the page lists a dead declaration under discrepancies; the draft check asks for it under the differences | "A declaration is not enforcement until something reaches it" |
| "no procedure anywhere updates one", from a search by name | SEARCH evidence with a required `enumeration` (set, and NAME, TEXT or REFERENCES); by name it suggests, by text or references it bears like a reading | a name-searched absence is SUSPECTED, so the weak-claim rule fires; the page lists what was searched | "Scope and enumeration are different questions"; a negative claim carries no consequence clause |
| a hedge over a one-pass inventory hid a scope change; two demonstrated propositions in several hundred with the tests unread | | the page counts the propositions a test bears on and renders a gap when none does | the tests inventory as a step before drafting; "An uncertainty is not a chore" |
| two passages of one draft contradicted each other and both passed | | the check returns a concordance and the command prints it with `--concordance` | read the draft against itself |
| three permissive layers never composed into one sentence | | | compose the path for every write |
| a consequence inherited a hazard the target's platform no longer has | | | cite the CONSTRUCTION proposition that records the version |

Also adopted, because the user asked for it and it is the shape that made the review usable: the review's format, as "Review the drafts against the source" in the documentation workflow. Draft claim, independent reading, trace, where the derivation failed, required correction, confidence saying which steps were read and which reasoned; then the claims traced and held, the inventory of what was not read, and the order of correction: model, drafts, checks, republish. Nothing of the system reviewed travels with it.

Two decisions worth stating. Reachability lives on the evidence record and not on the bearing or the proposition, because it is a fact about the artefact (what calls it) and the same artefact bears on several propositions. An unreached declaration is taken out of both supports and contradicts rather than weakened, because a dead routine says nothing about the running system in either direction; the `declares` licence keeps it visible and counts for nothing. The SEARCH kind carries the enumeration rather than a field on the statement, because a search is a reading of a set and goes stale with the set, like every other artefact.

Recorded as open rather than built, on the review's own advice: reachability required only where a bearing enters a conflict; a mechanical refusal of a consequence clause after an absence; a check that a hedge names who would establish it; cross-draft polarity; the unconstrained-paths view.

Then, at the user's request, the pass itself became a stage (Q40). Three rules the check enforces: every draft ends with `Unreviewed against source.` or the line its review record yields (`REVIEW_LINE_MISSING`); given the record with `--review`, the check compares the line with the record (`REVIEW_LINE_STALE`) and reads which cited propositions were traced, held or corrected; and the must-trace classes, differences, settled rules, enforcement claims and diverging propositions, cannot be sampled (`REVIEW_COVERAGE_INCOMPLETE`). Independence (a reader who did not write the drafts, holding the drafts and the target and nothing else) and the sampling discipline are guidance, since nothing can check who read what.

The first workspace upgraded onto this snapshot the same day and reported back (Q41 to Q43). The reachability rule forced fifteen caller searches; nine were dependencies the guard should not have asked about, and it now keys on what a relation is about (`isEnforcementClaim`: REQUIRES to an authority, GOVERNS from one, FORBIDS) rather than on its name. One of the six permission searches overturned a finding of the workspace's own review: a routine the review had declared dead, with the search that licensed it printed, is reached, and the conflict it carried is live in both directions; the review recorded the correction as dated work beside itself. Guidance gained what that teaches: a search is evidence only when it was run and its output read, and a composite record cannot answer one reachability question. And the release had a defect: `npm run check` inside a pin failed on the artefact check over the worked example, stamped "unpinned" while the released tree hashes; artefacts inside the tree being checked are now compared on the model alone, since the tree's own hash covers them.

Validation: `npm run check` passes (35 files, 380 tests); `npm run mutate:recon` 67 mutations, 0 survived, 0 no-ops (R58 to R63 added: reachability not required, a dead declaration bearing as support or contradiction, a conflict resting on one accepted, a name search licensing like a text search, the tests gap dropped, the concordance listing single mentions; R64 to R66 for the review stage: a draft with no review line passing, an untraced must-trace proposition unreported, a correction read as held; R67, the guard keyed on the relation name again; R5 and R28 repointed at the corroboration line, which now also excludes `declares`). The worked example gained reachability on its two enforcement artefacts and a search by name that suggests immutability while the administration endpoint contradicts it, which is the failure in miniature; its page now lists what reaches each artefact, what the search enumerated, and that tests bear on five of its twelve propositions.

## 15. Deferred to the first real screens

- Whether one screen per VIEW is the right grain, or whether a screen that reads a dozen entities needs regions the model cannot yet name.
- Whether navigation between screens needs a relation, or stays a statement about two views.
- Whether presentation states (loading, empty, error, read-only) ever force a concept, or always stay as FORBIDS and REQUIRES candidates.
- Whether the reverse mapping over-records: a real component tree may tempt one READS per column, and the "never" column may need a count-based rule.
- Whether a validation message's wording belongs in the excerpt or deserves a statement of its own.
- Whether the "not shown by any screen" list is useful at the size a real area produces, or needs to be filtered by concept kind.
- Whether a second technology note repeats the first's shape, or shows the shape was wrong.
- Whether the briefs migrate onto the document model, so that an issue comment can carry one, or stay as they are until a format asks for them.
- Whether a product with several areas wants one portal per area, as now, or an index over them; and whether a wiki publication takes the portal whole or selected sections by id.
