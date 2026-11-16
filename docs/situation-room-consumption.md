# Making Situation Room consume semantic-core

The intended dependency is downward: semantic-core, then reusable packs, then Open Situation Room, then its executable corpus, with learning pressure flowing back up as findings. This document is the next step, not a schedule.

Situation Room is a maintained project, so it consumes semantic-core the maintained way: the released tree present in its own repository as `semantic-core/`, recorded by tag and commit in a pin record beside it, with Situation Room's own model, evidence and implementation owned by the containing repository above it. `docs/adoption.md` is authoritative for the mechanics; this document says what Situation Room specifically gives up, keeps and replaces. Nothing in it changes Situation Room now; that project remains authoritative for its own executable world until the extracted contracts are stable.

## Preconditions

1. **The kernel contract is stable.** `src/kernel/` (references, time, identifiers, provenance, authority with R1) has not changed shape for at least one further extraction round, and its tests and mutations pass. It changed on 2026-09-12: R1 now consults a partial order (`outranks`) that does not rank FORECAST against SIMULATION; `isAtLeastAsStrong`, `isDefeasible` and `describesReality` are gone; segments, event types and id prefixes admit any script; the library's `Knowledge<T>` has no INACCESSIBLE and its concern lifecycle refuses transitions out of RESOLVED. Situation Room would keep INACCESSIBLE and a total order locally if it needs them, as a recorded difference, and this precondition restarts from that date.
2. **The witness manifest exists.** Situation Room and ledger-lab emit, from their running scenarios, the precedents each scenario witnesses; `tools/corpus.mjs` cross-checks the frontmatter and the labs win disagreements. Until then the counts in `corpus/INDEX.md` are assertions.
3. **The expectation question is settled or scoped.** Either a third corpus decides between stored and derived satisfaction, or the library offers the direction rule without the settlement mechanism and Situation Room keeps its clock locally.

## Steps, in order

1. **Cut a release tag** carrying the kernel, with the same semantic evolution discipline Situation Room already states for its published vocabularies: additive over mutation, stable meanings, no reuse of retired identifiers, unknown values read the conservative way, wire compatibility is not semantic compatibility.
2. **Replace Situation Room's `src/kernel/` from a pinned snapshot** of that tag, one module at a time, starting with `refs`, `time` and `ids` (pure machinery), then `provenance` and `authority`. Its `serialization.ts` and revival seam stay local until a persistence perspective exists here. Its isolation rule 2 ("imports nothing from outside its own directory") is relaxed for relative imports from the pinned `semantic-core/` directory and nothing else; its rule 6 ("never extracted into a shared library for product use") is reinterpreted: semantic-core is upstream of the lab, not a product consuming it.
3. **Replace library concepts where Situation Room's shape is identical**: `attributed`, `absence`, `link`, `projectors/contract`, `events/envelope` and `events/origin`, `assurance/concern`. Where Situation Room carries a single-corpus addition (acknowledgement, `arisesFrom`, `supports` participants), it keeps a local extension over the imported type.
4. **Leave in Situation Room, as reference implementation:** expectations with their clock, claims and the evidence relation, decisions and authority grants, accountability, the attention register, options and simulations, dependency and reverse impact, external bindings, the integration boundary, interactions and disclosure, all domain modules, persistence, renderers, the CLI, Atlas. Each is recorded in the extraction record with the classification that keeps it there.
5. **Run ledger-lab against the same tag**, pinned the same way, as a second consumer. Its hypothesis becomes a standing test: if an invoice story cannot be told with the imported kernel, the kernel is operational-planning-general and the finding travels back up.
6. **Move a pack into a release only after a second consumer needs one.** Attention, options, assurance, integration and dependency stay in Situation Room until another project independently requires the same stance.

## What flows back up

Findings, not code. A scenario in either lab that contradicts a kernel rule is recorded in `corpus/open-questions.md` with the scenario as evidence. A concept both labs independently need is a candidate for the library, with both scenarios as witnesses. A concept one lab needs stays where it is.

## What must not happen

- Moving Situation Room's authoritative application semantics here and deleting them there.
- Promoting a concept because Situation Room imports it widely.
- Letting semantic-core acquire Situation Room's worldview (an operational shared layer between business systems) as its default model.
- Letting the generated site or this record outrank the running lab.
