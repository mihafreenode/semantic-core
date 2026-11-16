# Situation Room semantic extraction record

Date: 2026-09-12. Source: the repository holding the source corpora, directories `ecosystem-lab/` (Open Situation Room), `ledger-lab/` (its independent replication) and `docs/design/operational-ecosystem/` (design basis). All three were untracked working-tree files at extraction time. Destination: this repository. Nothing in the source was modified.

This is an extraction and reconciliation record, not a rewrite of Situation Room and not an implementation of the full semantic-core framework. Situation Room remains authoritative for its own executable world.

**Reviewed and reconciled on the same date.** `docs/adversarial-review-2026-09-12.md` found substantial over-generalisation in this record's classifications and one factual error (ledger-lab I-7 was executable, with 50 tests and 29 mutations, not "under construction without a test"). `docs/reconciliation-2026-09-12.md` records what was accepted, partially accepted, rejected and deferred, and what changed. Where this record and the reconciliation disagree, the reconciliation is later and the executable sources are authoritative over both. Factual corrections are made in place below and marked; classifications and counts are left as they stood at extraction, because this is a record of what the extraction concluded and the corpus files carry the current state.

## 1. What was inspected

| material | where | what it is |
| --- | --- | --- |
| agent guidance | `ecosystem-lab/AGENTS.md` (483 lines), `ledger-lab/AGENTS.md` (~470 lines), root `AGENTS.md` diff | standing rules, settlements, findings, isolation rules, published-vocabulary contracts |
| design basis | `docs/design/operational-ecosystem/conceptual-reconstruction.md` (885 lines): kernel, three registers, epistemic spine, 23 invariants D-1..D-23, 13 ambiguities H-1..H-13, 18 simplification refusals I-1..I-18, bootstrap J | why the concepts exist |
| implementation plans | `wave-1-implementation-plan.md` (1823 lines, headings only), `ecosystem-lab/docs/design/situation-room/implementation-plan.md` (806 lines: seven distinctions, R1..R4, findings F-1..F-12, D-MS decisions) | how concepts were earned wave by wave |
| concept board | `ecosystem-lab/docs/design/situation-room/README.md`: 53-claim test matrix against the executable model | a perspective as a falsifiable acceptance target |
| kernel | `ecosystem-lab/src/kernel/*` (11 files), `ledger-lab/src/kernel/kernel.ts` | the two independent copies of the shared concepts |
| semantic modules | `events/`, `expectations/`, `assurance/concern.ts`, `observation.ts`, `projectors/contract.ts`, `execution/claim.ts`, `decisions/`, `assessments/`, `options/`, `simulations/`, `accountability/`, `attention/`, `viewing/awareness.ts`, `interactions/communication-obligation.ts`, `identity/binding.ts`, `dependency/edge.ts`, `integration/fit.ts`, `capability.ts`, `correction.ts` | headers and invariants read; bodies read where the header did not settle classification |
| ledger-lab modules | `expectations/`, `assurance/concern.ts`, `projectors/contract.ts`, `events/events.ts`, `billing/settlement.ts`, `application.ts`, `dispute/attribution.ts`, `world/half-paid-invoice.ts` | the second corpus's shapes and its recorded contradictions |
| scenarios | 18 registered in Situation Room (`src/world/*`), 5 executable stories in ledger-lab (*corrected 2026-09-12: this record said 4 plus "one world under construction, I-7, no test"; `tests/i7-changed-terms.test.ts` exists, passes, and the 217-test total already included it*) | the witnesses |
| tests and validators | `tests/architecture.test.ts`, `determinism.test.ts`, `isolation.test.ts`, `tests/kernel/*`, `tests/events/origin-taxonomy.test.ts`, `tests/atlas/ux1.test.ts` (head); 888 test cases in Situation Room, 217 in ledger-lab | semantic reasoning encoded as checks |
| mutation harness | `ledger-lab/scripts/mutate.mjs`, `mutations/i1.json` (20 mutations) | "every guarantee must fail a deliberate mutation" |
| inspection surfaces | `ecosystem-lab/src/atlas/*` (model, resolve, html, render, pack, pages/semantics, why, gaps), generated `atlas/failed-delivery.html` | the human-readable presentation approach |
| existing skills | `.agents/skills/*` (playwright, razor-wireframe-docs, mcp-app-reference-host-validation, runtime-reliability) and a second tool's skill directory | none is a semantic-modeling skill; only the frontmatter-plus-references format was reused |

Not inspected in depth: the .NET products (the foundation, the Manufacturing and Logistics products, solver capacity, the scheduling solver), `store/` and its SQL migrations beyond headers, the text renderer and CLI, Atlas stories and viewpoints, the wave-1 plan body.

## 2. Classification method

Every candidate was classified with the seven working categories defined in `corpus/vocabulary.md`. The test for a witness was a scenario in which a sentence becomes false or unsayable without the concept, never usage. For every CORE candidate the concept was challenged against the two available unrelated contexts: Situation Room's operational estate (contracts, logistics, manufacturing, integration) and ledger-lab's receivables (invoices, payments, disputes, credit notes). Where ledger-lab explicitly did *not* copy a concept, that was recorded as negative evidence. Widespread import of a type was disregarded as evidence.

Witness counts, corpora counts and concentration are derived mechanically from precedent frontmatter by `tools/corpus.mjs` and shown in `corpus/INDEX.md`. They are authored assertions about the labs, not readings of the labs; see section 11.

## 3. Candidate CORE concepts (6)

| precedent | challenge 1 (Situation Room) | challenge 2 (ledger-lab) | confidence |
| --- | --- | --- | --- |
| `subject-reference` | one order across a vendor migration; one person as actor, source and party | an invoice and a bank as roles; items with equal amounts need identities | high |
| `provenance-source-and-method` | extracted versus supplied references; derived facts outliving purged sources | an invoice we issued and a payment a bank reported, subtracted | high |
| `authority-class-and-strength-order` | exposure over a forecast is a forecast | R1 in a domain with no forecast; attributions under a total | high |
| `record-time-vs-occurrence-time` | what was known at 14:52; a withdrawn ETA | a credit-note world replayed to 1 May | high |
| `authority-bounded-by-source-domain` | the driver, the provider, the machine, the ERP | the bank and the customer, symmetric | high |
| `several-facts-not-one-status` | no route "delayed", no order "at risk" | no invoice "partially paid", gross and net both carried | medium |

Extracted as code: the first five as `src/kernel/` (with the deterministic clock and identifiers as MACHINERY). The sixth is a pattern and lives in the skill's core principles. FORECAST, SIMULATION and AI_INTERPRETATION, and four of eight provenance methods, have a single corpus of witnesses and are kept in the kernel only because a partial order would be a different rule; recorded in each module header.

*Reconciled 2026-09-12: the review found counterexamples for most of these six. The current classifications are in `corpus/INDEX.md`: `several-facts-not-one-status` is EARNED_LIBRARY; `subject-reference`, `authority-class-and-strength-order` and `authority-bounded-by-source-domain` are CORE at medium confidence with their bodies decomposed into the CORE rule and the library-grade shape; R1 is now enforced over a partial order (`outranks`), so the sentence above about a partial order being "a different rule" no longer describes the code. See `docs/reconciliation-2026-09-12.md`, section 2.*

## 4. Earned library concepts (16)

Extracted as code in `src/library/`: `no-bare-predicates` (attributed values), `kinds-of-absence`, `reference-resolution-and-causation` (typed links), `projection-explains-itself`, `event-origin-taxonomy`, `concern-identity-vs-evidence`. The last three have two corpora; the first three one.

Recorded as precedents only, not as code: `evidence-is-a-relation`, `claim-vs-record-of-assertion`, `expectation-direction`, `accountability-register-and-nobody`, `decision-judged-at-the-time`, `received-assessment-before-produced`, `our-deed-is-not-their-receipt`, `corrections-never-overwrite`, `identity-across-vendor-migration`, `amount-says-what-it-is-an-amount-of`. Reasons: single corpus (most), a contradiction between corpora (expectations), or a shape that depends on application types (decisions on authority grants, bindings on connectors).

## 5. Candidate opinionated packs (6 precedents, 5 packs)

| pack | precedents | stance it encodes |
| --- | --- | --- |
| attention | `attention-facts-are-independent` | seven independent attention facts, deferral suppresses repetition not change, transfer on acceptance, nothing scheduled |
| awareness and briefing | `omission-may-not-close-over` | may-see then must-see then should-see; a briefing is composed and never stored |
| assurance | `silence-is-the-product` | deterministic perspectives, evaluations versus observations, two ledgers, PASS never persisted, INCOMPLETE always |
| options and simulation | `option-set-is-a-question` | no ranking, every consequence a simulation, a run remembers its baseline |
| integration | `capability-required-vs-enhances` (and the response ladder in `our-deed-is-not-their-receipt`) | progressive, truthfully partial integration; per-capability conformance; unknown never means the reassuring thing |
| dependency and reverse impact | `dependency-explained-not-reachability` | phraseable directed edges, multi-hop is derivation, incomplete is not "no impact" |

None is extracted as code. Each is coherent and reusable across domains within Situation Room's worldview and clearly a stance another product could reject.

## 6. Application and domain concepts (left in Situation Room and ledger-lab)

Orders, commitments, deliveries, routes and stops, machines, operations, capacity bands, downtime windows, telemetry detection, the event catalogues (`DeliveryFailed`, `MachineStopped`, `SignatureCompleted`, `InvoiceIssued`), the per-subject Situation views and their fields, the ten viewpoints, cases with classification, completeness, routing and promotion, authority scopes with case classifications and mandate amounts, communication-obligation policy (notify-within), the concept board and its test matrix, invoices, settlements, billed items, credit notes, payment terms. Each remains authoritative where it is. `case-vs-concern` records Case as UNCLEAR rather than DOMAIN because one corpus found the split load-bearing.

## 7. Reusable machinery

| machinery | disposition |
| --- | --- |
| deterministic clock and seeded identifiers | extracted to `src/kernel/time.ts`, `ids.ts` |
| determinism lint (banned nondeterministic calls) and the guard that guards the guard | extracted to `tests/determinism.test.ts` |
| revival seam test (no casts to factory-guarded types) | extracted to `tests/architecture.test.ts`; the JSON.parse boundary half waits for a persistence perspective |
| mutation harness | extracted to `tools/mutate.mjs` with `mutations/kernel.json` (11 mutations, all killed) |
| Atlas share-pack shell: inlined CSS, no CDN, low fidelity, derived versus authored | adapted into `tools/build-site.mjs` |
| label-declaring resolver, four availabilities, gap kinds and statuses | recorded as vocabulary and as `perspective-declares-labels-not-values`; code to be generalised later |
| scenario registry (`defineScenario`, `scenarioNames`) | not extracted; trivial and bound to `ScenarioWorld`; a corpus-level scenario record replaces it for now |
| serialization and revival through factories | not extracted; needs a persistence perspective to be honest |
| SQLite store and migrations, text renderer, CLI, `why` traversal, `known-at` | not extracted; reference persistence and reference read surface; recorded as future extraction candidates in `docs/inspection-site.md` |
| Atlas story, moment, screen, viewpoint model and the completion test | not extracted; planned in `docs/inspection-site.md` |

## 8. Corpus material

`corpus/sources/situation-room.md` and `corpus/sources/ledger-lab.md` register 22 executable scenarios with what each is about. `corpus/negative-space.md` preserves the rejected and deferred generalisations from D, I, F, the Wave-3 and Wave-4 settlements and ledger-lab's standing rules. `corpus/open-questions.md` preserves eleven unresolved questions with what exposed them and who could settle them. The semantics page's right-sentence/wrong-sentence pairs are folded into the relevant precedents' observable consequences.

## 9. Unresolved classifications and single-witness concepts

UNCLEAR (3): `expectation-satisfaction-stored-vs-derived` (the two corpora disagree), `case-vs-concern` (one corpus has Case, the other did without it), `placement-requires-standing` (may be the source-domain rule applied inward).

Single-witness (2): `identity-across-vendor-migration` (only `erp-replaced`), `dependency-explained-not-reachability` (only `machine-reverse-impact`).

Single-corpus (18 of 32): every pack, most library concepts, and three of the six values in two otherwise two-corpus vocabularies (authority classes FORECAST, SIMULATION, AI_INTERPRETATION; origins INDEPENDENT_OBSERVATION, SYSTEM_DERIVATION). The full list is derived in `corpus/INDEX.md`.

Concepts that feel fundamental and have weak executable evidence: received assessments (designed against a board claim, no estimator exists), the dependency graph (one scenario), external bindings (one scenario), money (one corpus, cross-currency refusal proved only by a unit test).

## 10. What was deliberately left behind

- Situation Room's worldview as a default: an operational shared layer between business systems, expectation/attribution/attention registers, the Situation read contract. A new model may arrive at some of it; it must not start from it.
- All application semantics (section 6) and all opinionated packs as code (section 5).
- Expectation code, because of the stored-versus-derived contradiction.
- Claims and the evidence relation as code, because one corpus has them and the second had no need.
- Persistence, renderers, CLI, Atlas stories: machinery bound to application types.
- The Situation Room concept board's terminology.
- The design documents themselves. They are cited by section; copying 2,700 lines of design reconstruction would have made the corpus a mirror rather than a distillation.

## 11. Known limitations of this extraction

- **Witness counts are frontmatter-derived.** Nothing here runs the labs. Every count in `corpus/INDEX.md` is the extracting agent's assertion about which scenarios witness which shape. The labs are authoritative; a witness manifest emitted by them is the first reconciliation step.
- **Two corpora only, and not independent in origin.** ledger-lab was written by the same directing effort to attack Situation Room's kernel. It is independent in code and domain, not in authorship. A third corpus from an unrelated team would be materially stronger evidence. *Added 2026-09-12:* the larger dependence is inside Situation Room, whose three designed vertical stories (section F of the design record) and the day that composes them account for 45% of all witness citations; the index now derives witness families and the designed share so this is visible per precedent.
- **A shared standpoint was not recorded.** Both corpora are written from inside a first-person organisation that is not the system of record for the objects it summarises and is fed by systems that emit precise instants. Several extracted rules presuppose that standpoint. *Added 2026-09-12;* recorded in `corpus/negative-space.md`, "Assumptions the corpora share".
- **The extraction was performed by one agent in one pass.** Classification confidence reflects the evidence found, not independent review.
- **Some source material was read by header only** (section 1). A precedent's known limitations say where.

## 12. Recommended later reconciliation work

1. Emit a witness manifest from both labs and cross-check it in `tools/corpus.mjs`; fail when they disagree.
2. Settle or scope the expectation question (open question Q1) before extracting any expectation code.
3. Run a third, unrelated corpus (a repair shop, a claims process, a public register) against `src/kernel` and `src/library` with ledger-lab's method: hand-copy, re-justify per file, record contradictions as findings.
4. Generalise the label-declaring resolver and gap register from Atlas over any perspective kind and build the inspection site per `docs/inspection-site.md`.
5. Decide whether the packs (attention, options, assurance, integration, dependency) become packages, one at a time, when a second consumer needs one.
6. Follow `docs/situation-room-consumption.md` to make Situation Room import the kernel, one module at a time, after steps 1 and 2.
7. Revisit the three UNCLEAR precedents and the eleven open questions as new scenarios arrive; close or narrow them with the scenario as evidence, never by argument.

## 13. Validation performed

In this repository: `npm run typecheck` passes; `npm test` passes (11 files, 81 tests); `npm run corpus` validates 32 precedents over 2 sources with every witness resolving to a registered scenario and every required section present; `npm run mutate` kills 11 of 11 mutations; `npm run site` renders 37 pages. No file in `src/`, `tests/` or `tools/` imports from outside this repository or from an undeclared package. The source repository was not modified.
