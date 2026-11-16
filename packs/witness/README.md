# The witness world: Halden Payments, once

`halden.json` is one synthetic organisational reality, recorded once and read by every pack. It descends from the section 8 world of `docs/normative-sources-as-semantic-models-2026-09-24.md` through the stage 1 target half and the stage 2 fixture world, reduced to what the first two packs read and extended where they needed a fact the earlier worlds did not hold (a second processing activity, the rows of the record of processing activities, the register rows that classify each arrangement). It is a designed family, one author, public and neutral by construction; it is weighed as the corpus weighs a designed family, and nothing in it comes from any real organisation.

Every proposition is a TARGET proposition about an instance, in words no regime owns where that was possible. Where the organisation's own document uses a regime's word (its function register, its incident record, the officer's classification of the occurrence), the proposition says what the document or the person says, and the pack's condition template says who settles it.

## Concepts and the vocabulary they instantiate

The frozen machinery has no relation from an instance to its class (Q57). Each concept's `description` says in words which kind of `packs/organisation/vocabulary.json` it instantiates; this table is the same statement, and no code reads either.

| concept | kind | vocabulary |
| --- | --- | --- |
| `w.Halden`, `w.MeridianIT` | ENTITY | Party |
| `w.G2031`, `w.Arr02` to `w.Arr12` | ENTITY | Agreement |
| `w.Hosting` | ENTITY | Service |
| `w.CustomerApp`, `w.CardSwitch`, `w.Ledger` | ENTITY | System |
| `w.Occ0814` | ENTITY | Occurrence |
| `w.RegisterOfInformation`, `w.FunctionRegister`, `w.ProcessingRecord` | RECORD | Record |
| `w.ProcAppHosting`, `w.ProcPayroll` | ACTION | Operation |

## What both packs read

| canonical fact | DORA reads it as | GDPR reads it as |
| --- | --- | --- |
| `T04`, clause 14 of G-2031 grants audit rights | the 30(3)(e)(i) element | the audit half of 28(3)(h) |
| `w.G2031` | an ICT contractual arrangement supporting a critical or important function | the contract governing a processor's processing |
| `w.Occ0814` | classified major by the incident record (`T28`) | classified a breach by the officer (`T-OCC-BREACH`) |
| `E-RI-REG`, the register of information | the enumeration of the 28(3) population | nothing |
| `E-ROPA-INDEX`, the record of processing activities | nothing | the enumeration of the 30(1) population |

The second slice added three facts NIS 2 reads and no concept: `T-IDENTIFIED` (identification under national rules transposing NIS 2 Article 3, the authority's to settle, and the condition of the relation DORA Article 1(2) sources), `T-OCC-SIGNIFICANT` (the incident record's classification under NIS 2 Article 23(3)), and `T-NIS-EARLY-WARNING`. The occurrence `w.Occ0814` now carries three regime classifications, one per pack that reads it, and remains one occurrence.

## What an extract demonstrates

Every evidence record here is one artefact at one revision, and its kind is the artefact's: an extract of a contract clause, a register or a test report is an OBSERVATION of that artefact and demonstrates what the artefact shows at that revision. It does not demonstrate what the artefact is about: clause 9 demonstrates that the contract names the provider as processing on the customer's behalf, and the processing itself is a question of fact the declared settler settles (`T06`, Q60); a register extract dated 12 January demonstrates the register as of that date, and its currency over a period is the coverage reading, never the standing; a test report demonstrates that the test ran and what it recorded, and the capability the test was run for is a proposition nothing here bears on. Where the world needs a fact about the whole (every row, every member, the whole period), it is a population over enumerated members with its completeness proposition, never a single quantified proposition on a sample's evidence. `tests/packs/boundaries.test.ts` holds each of these as a scenario over this world, with the constructions the machinery would accept and should not written out as limitations.

## Cases

`cases/` holds the cross-pack cases, which compose both packs over this world. Each pack's own corpus is under `packs/<pack>/conformance/`. A case may change the world (acceptances, evidence, bearings, propositions) and the file on disk never changes; `tests/packs/cross.test.ts` checks it.
