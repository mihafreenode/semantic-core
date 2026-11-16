# Packs: normative sources as data, read through the frozen machinery

Stage 3 of `docs/normative-sources-as-semantic-models-2026-09-24.md`, begun 2026-09-25 by the owner's instruction after the stage 2 freeze (`docs/normative-sources-stage-2-closure-2026-09-25.md`). The first checkpoint is `docs/normative-sources-stage-3-checkpoint-2026-09-25.md`.

A pack is a reading of one normative source at one edition: which provisions expect what of which kind of canonical thing, under which conditions settled by whom, with the provenance of every reading. It is data. It computes nothing, holds no fact about any organisation, and draws no conclusion. The world it is read against is data too. Where they meet is `src/normative`, frozen, and nothing here adds to it.

```text
packs/witness/halden.json        one synthetic organisational world (TARGET propositions, evidence, bearings)
packs/organisation/vocabulary.json   the shared vocabulary of canonical kinds and of matters; documentation, read by no code
packs/dora/, packs/gdpr/, packs/nis2/, packs/eu-2025-301/   the packs: DOMAIN propositions, knowledge evidence, expectation payloads, condition and requirement templates, relations, provenance, interpretation, classification
packs/<pack>/conformance/*.json  the pack's conformance corpus: cases as JSON, inputs and observable readings
packs/witness/cases/*.json       cross-pack cases over several packs and the one world
packs/bind.ts                    the binder: reads the JSON, refuses what a pack may not hold, concatenates world and packs into one reading, withholds a relation whose other end is not composed, turns a case's bindings into evaluation requests and relations
tests/packs/                     the corpora run; the cross-pack properties; the relation and specification variants; the seams; the executable witnesses of what cannot be said
mutations/packs.json             every semantic reading a pack makes must fail a mutation (`npm run mutate:packs`)
```

The second slice (`docs/normative-sources-stage-3-slice-2-2026-09-25.md`) added the NIS 2 pack (one expectation, the other end of the relation DORA Article 1(2) sources) and the Regulation 2025/301 pack (no expectation; one SPECIFIES relation binding the parameter DORA Article 19(4)(a) leaves open).

## What a pack holds

| field | what it is | checked by |
| --- | --- | --- |
| `source` | the catalog entry id, the edition string (the catalog `versions` row: Official Journal reference and date), instrument, identifier, URL, licence; where no catalog entry exists under the id, a `catalogNote` naming the entry that records the act | the binder; the catalog entry must exist or the note must name one that does (`tests/packs/seams.test.ts`) |
| `retrieval` | what was read, from where, when, how, and what was not read | the binder |
| `standpoint` | that the pack is a reading, not the source | |
| `concepts` | the instrument as a RULE concept; nothing else | the binder refuses any other kind |
| `propositions` | DOMAIN propositions about the instrument: our reading of each provision | the binder refuses one about anything else |
| `evidence`, `bearings` | knowledge records anchored under `knowledge/`, each a short quotation of the provision with its retrieval, bearing on the readings | the binder refuses another anchor or a quotation over twenty-five words |
| `conditionTemplates` | named conditions: sense, settlers (`{system}` bound by the case), provision basis, the shape of the world proposition the case binds | |
| `expectations` | one per provision point: the proposition, matter, subject kind, a short quotation, the interpretation, the classification, the condition templates it names, a requirement term or a population over leaf templates, a time mode and rule, open parameters, qualifications | the binder; the frozen module refuses the rest |
| `relations` | PREVAILS and SPECIFIES relations where source-backed, each with its basis and interpretation; their ends are provision keys, which may be another pack's; a PREVAILS relation's conditions are names of the pack's condition templates. A relation is passed to the machinery only when every expectation it names is composed, and is listed as withheld otherwise; a case that composes a relation with conditions must bind them | the binder; the frozen module |
| `translations`, `observations` | what the source calls each canonical kind; the interpretation choices | |

Classification of an expectation, per the stage 3 instruction: CLEAN, CLEAN_WITH_QUALIFICATION, KNOWN_LIMITATION (says which limitation), NEW_GAP (never enters a pack; recorded in the checkpoint with its witness).

## What a pack may not hold

A fact about a particular organisation; a duplicated party, agreement, service or system; a compliance status or any compliance word; a concern, a notification, a workflow, a connector; an evaluation engine of its own; a rules language; any replacement for a stage 2 derivation. The binder refuses the first three where they are mechanical; `tests/packs/seams.test.ts` and the cross-pack tests hold the rest.

## How a case reads

A case names the packs it composes, the system whose officers may settle (`system`), the moment, changes to the world (acceptances, evidence, bearings, propositions), the bindings of every composed relation's conditions (`relations`), one or more requests and, per request, the expected observable readings or the refusal. A request names a pack, a provision point, the subject and its bindings: each condition template to a world proposition, each leaf template to a world proposition, a population's members with their bindings and the evidence enumerating them, a window and observations. The binder replaces names with ids and nothing else. Every reading, refusal, closure and digest is the frozen module's.

Cases are JSON so that a future independent implementation runs the same corpus from the same inputs; `tests/packs/expect.ts` says which fields a case may expect.

## What a leaf reads, and what it does not

A leaf template names a shape ("a test of the system was conducted") and the evidence that would demonstrate it. Four boundaries hold around every leaf, each in the source's own words where the source has them, and none is enforced beyond the leaf's subject (`tests/packs/boundaries.test.ts` holds them as scenarios, with the two the machinery cannot enforce asserted as limitations):

- **A requirement read is not its purpose achieved.** A source usually says what a provision is for: DORA Article 24(1) has the testing programme "for the purpose of assessing preparedness" (as read on 2026-09-27 for `docs/accessibility-conformance-effectiveness-2026-09-27.md`, section 14; the DORA pack holds no knowledge record for 24(1) and no expectation reads it); GDPR Article 28(3)(h) has information made available "to demonstrate compliance" (the pack's own quotation). The leaf reads the act or the content the provision requires; the purpose is a separate world proposition, in the source's words, that no leaf reads and no evaluation lifts. A pack's interpretation note may name the purpose in prose; the pack format has no relation from a provision to it, and a pack does not invent one. A knowledge record for the purpose sentence, with its retrieval, is the format's native way to carry it and is the better choice when a pack next reads the provision (Q61).
- **Evidence demonstrates what it read.** A test report demonstrates that the test ran and what it recorded, not the outcome the test was run for; a register extract demonstrates the rows extracted on that date, not the register's currency; a contract clause demonstrates what the contract says, not what the parties do (Q60). The leaf's `evidence` prose says which artefact demonstrates the leaf; a case draws the bearing on that leaf and on nothing wider, because the machinery checks that a leaf is about the evaluated subject (`buildTerm`) and nothing checks the bearing's reach.
- **A sample is not the population.** Where a provision ranges over members, the pack reads a population: one leaf per member, an enumeration, and a completeness proposition that caps the reading. A case that has examined some members binds those and leaves the rest unbound; the reading counts them as not examined. A single quantified world proposition ("every arrangement is documented") on a sample's evidence reads DEMONSTRATED, and nothing refuses it; do not write one.
- **The same fact may be a duty in one source and an aim in another.** A world proposition is a leaf of a binding expectation in one pack and the subject of an informative reading in another (a framework's outcome, a standard's functional statement) without changing shape, kind or id. The role is in the reading; a pack never marks a world proposition as a purpose or an outcome.

A case's `shows` names the reading the case exercises and, where a nearby wrong construction exists, the inference the case does not license (`.agents/skills/semantic-modeling/examples/scenario-design.md`, "The scenario card").

## The vocabulary

`packs/organisation/vocabulary.json` names the kinds of canonical thing the packs range over, with the provisions in each pack that do, and the matters expectations rule on: a matter is an identifier two packs must agree on for the machinery to read them as rivals, and neither pack owns it. It is documentation: the frozen machinery has no relation from an instance to its class (Q57), and no code reads it; a seam test checks that every expectation's subject kind and matter are listed. A world concept says in words which kind it instantiates; a pack expectation says which kind its subject is. No concept was added in either slice; the proposals from stage 1 (a function, a policy) are listed with why they were not needed here.

## Commands

```bash
npx vitest run tests/packs   # the corpora, the cross-pack properties, the seams, the witnesses
npm run mutate:packs         # every semantic reading a pack makes fails its mutation
npm run check                # the whole repository, packs included
```
