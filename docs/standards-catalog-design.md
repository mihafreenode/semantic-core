# Design: the standards, frameworks and literature catalog

Status: design record, 2026-09-13. Written before the catalog was filled, and binding on it.
Nothing here changes semantic-core, any pack, any precedent or any classification.

The catalog is a body of researched external knowledge that lives beside the precedent corpus and is
never confused with it. The corpus records what our own scenarios forced. The catalog records what
other people's institutions require, describe, recommend or argue, the version in which they said it,
and the questions their saying it should make us ask.

## 1. Four things that must not become one thing

| kind | what it is | where it lives | what it may do |
| --- | --- | --- | --- |
| opinionated pack | a coherent professional way of reasoning, drafted as a standpoint with fables | `docs/packs/` | disagree with the core and with other packs |
| catalog source | a standard, regulation, framework, guidance document or piece of literature, at a stated version | `catalog/sources/` | impose, describe, recommend or explain, in its own words |
| assurance profile | a later artefact that uses selected catalog entries to challenge a concrete model | not built yet | ask a project for evidence |
| literature | writing that explains, motivates, criticises, compares or historically grounds a way of thinking | `catalog/sources/`, typed as literature | be influential without being normative |

There is no category called knowledge, compliance or governance. A file that would need one is misfiled.

The catalog is **not** a corpus. Nothing in it is a witness. A standard that says a thing is evidence
that an institution says that thing, and evidence of nothing else. No catalog entry may be cited as a
witness in `corpus/precedents/`, and the corpus validator's witness rule continues to accept only
scenarios registered by a source corpus.

## 2. Layout

```
catalog/
  README.md                 what this is, and how an agent loads it without loading it all
  taxonomy.md               the source-type taxonomy, authoritative for the `type` field
  applicability-model.md    the condition vocabulary and the four verdicts
  version-model.md          how editions, amendments and supersession are recorded
  fetch-policy.md           what to do when you go and read a source
  register.md               every externally referenced source found in the packs, researched or not
  collisions.md             terminology collisions across sources, by term
  queries.md                worked project descriptions and the conditions they map to
  pack-map.md               which pack speaks to which conditions
  sources/<id>.md           one researched entry per source edition
  INDEX.md                  generated: holdings, what we do not know, the staleness ranking
  ROUTER.md                 generated: the worked descriptions and their four-part answers
  CONDITIONS.md             generated: which entries name which condition and topic
  QUESTIONS.md              generated: assurance questions by situation and by entry, specialist routing
tools/
  catalog.mjs               loader, parser, derivations, renderers
  validate-catalog.mjs      deterministic validation; --write regenerates the four generated files
  catalog-route.mjs         the router as a command, and the entry card
  catalog-site.mjs          the human perspective, rendered by tools/build-site.mjs
```

The four generated files are generated and must never be hand-edited, exactly as `corpus/INDEX.md` is.
`npm run catalog` fails when any of them is stale.

## 3. The entry model

An entry describes **one edition of one source**. Not a source across time. `ISO 9001:2015` is an
entry; `ISO 9001` is a lineage, and a lineage is a field, not a file.

### 3.1 Frontmatter

Flat YAML in the subset the existing corpus parser already reads: scalars, lists of scalars, inline
lists. Structured values are encoded as pipe-delimited strings inside list items so that they stay
parseable, greppable and diff-readable without a YAML dependency.

| key | meaning |
| --- | --- |
| `id` | kebab-case, equal to the filename, edition-bearing where editions differ |
| `lineage` | the id of the source across editions, shared by every edition entry |
| `title` | the canonical title as the issuer writes it |
| `issuer` | issuing organisation, or authors for literature |
| `identifier` | the exact identifier: standard number, CELEX or OJ reference, DOI, ISBN |
| `edition` | edition, version or year as the issuer states it |
| `status` | `current`, `amended`, `superseded`, `withdrawn`, `evolving`, `unknown` |
| `status_checked` | the date the status was last established, ISO 8601 |
| `type` | one token from `taxonomy.md` |
| `type_confidence` | `clear` or `ambiguous`; `ambiguous` requires a paragraph in the entry |
| `obligation_basis` | list; one source may be several things at once to different readers |
| `jurisdiction` | list of jurisdiction tokens |
| `text_availability` | `public`, `partially-public`, `paywalled`, `restricted`, `unknown` |
| `url` | the authoritative location, preferring the issuer's own |
| `packs` | list of `pack-id \| why this source \| fetch status claimed by the pack` |
| `topics` | router tokens naming what the source is about |
| `applicability` | list of `VERDICT \| condition tokens \| reason` |
| `versions` | list of `identifier \| status \| date \| note` |
| `supersedes`, `superseded_by` | entry ids, or `external:` plus an identifier when no entry exists |
| `still_relevant_for` | present on superseded entries: why an old edition still matters |
| `researched` | the date the cached reading was made |
| `research_depth` | `full`, `partial` or `stub` |

`obligation_basis` is a separate axis from `type` on purpose. A certifiable management-system standard
is voluntary in general, contractual when a customer demands it, and evidence of a legal presumption
in a few regimes. The type does not move; the basis list carries all three, each with its condition.

### 3.2 Required sections, cheap ones first

The order is a loading contract, not a style preference. The three cheap sections come first so that an
entry card can be cut from the top of the file. Entries grew past the eighty lines the first draft of
this design assumed, so the contract is kept by a command rather than by a line count:
`node tools/catalog-route.mjs --card <id>` prints exactly those three sections and nothing else.

1. `## Source fact` (SOURCE FACT) bibliographic, version and status facts, each traceable to the
   provenance section.
2. `## Source summary` (SOURCE SUMMARY) what the source addresses, in our own words, short.
3. `## Applicability hints` (APPLICABILITY HINT) the prose behind the frontmatter verdicts.
4. `## What it asks about` the semantic cache: obligation families, distinctions, actors and
   responsibilities, expected decisions, evidence and records, lifecycle and time, review, correction,
   retention and reassessment, external dependencies, assurance implications.
5. `## Semantic reading` (SEMANTIC READING) which distinctions bear on semantic-core or on a pack.
   Ours, never the source's.
6. `## Assurance questions` (ASSURANCE QUESTION) questions we could later ask of a project.
7. `## Specialist questions` (SPECIALIST QUESTION) what only a qualified person may answer, each with
   the kind of specialist named.
8. `## Terminology` this source's senses of collision-prone words, with no attempt to reconcile them.
9. `## Pack relationships` which packs cite it, for what, and why this source rather than a neighbour.
10. `## Provenance` what was retrieved, when, from where, what failed, what rests on prior familiarity.
11. `## Known gaps` what could not be established, and what would establish it.

### 3.3 The six markers

Every assertion in an entry belongs to exactly one of these, and the section it sits in declares which.

- **SOURCE FACT** established from an authoritative source and traceable to the provenance section.
- **SOURCE SUMMARY** our concise paraphrase of what the source addresses.
- **SEMANTIC READING** our reading of what distinctions matter to a model. Ours.
- **ASSURANCE QUESTION** a question to put to a project later.
- **APPLICABILITY HINT** a condition suggesting a project should investigate the source.
- **SPECIALIST QUESTION** something a lawyer, auditor, security professional, quality specialist,
  regulator, customer, certification body, notified body, accreditation body or other competent
  authority must answer.

A semantic reading may never be written as a requirement. The validator enforces the crude half of
this: the word `shall`, the marker of normative standards text, may appear only in `## Source fact`,
`## Source summary` and `## Terminology`. A normative sentence anywhere else is either a quotation in
the wrong place or our interpretation wearing a costume.

## 4. Source-type taxonomy

Nine types, defined in `catalog/taxonomy.md` and enumerated by the validator:

`law-or-regulation`, `harmonised-or-referenced-standard`, `certifiable-management-system-standard`,
`technical-standard`, `professional-standard`, `framework`, `guidance`, `literature`,
`historical-intellectual-source`.

Ambiguity is recorded, not resolved. `type_confidence: ambiguous` forces a paragraph naming the two
readings and what would settle the question, and the router shows the ambiguity rather than hiding it.

## 5. The version model

Rules, stated in `catalog/version-model.md` and enforced where mechanical:

- An entry is an edition. The title in the entry always carries the edition marker.
- `lineage` groups editions. The register groups by lineage and shows every edition we hold.
- `supersedes` and `superseded_by` form a chain. A chain that points at a source we have not researched
  uses the `external:` prefix and an identifier, so the gap is visible rather than silent.
- `status_checked` dates the status claim. `researched` dates the cached reading. They differ: a status
  can be rechecked cheaply, a reading cannot.
- A superseded edition is kept when a decision made under it still stands. It must then carry
  `still_relevant_for`. Deleting it would make an old decision unauditable.
- A future maintenance pass can find every conclusion at risk by sorting on `status_checked` and
  `researched`, without reading a single entry body.

## 6. The applicability model

Applicability is a set of conditions with a verdict and a reason, never a boolean, and never a legal
determination.

Four verdicts: `MAY APPLY`, `LIKELY RELEVANT`, `DOES NOT APPEAR RELEVANT`,
`REQUIRES SPECIALIST DETERMINATION`.

Conditions come from one controlled vocabulary defined in `catalog/applicability-model.md`, grouped as
jurisdiction, organisation kind, role in a value chain, activity or product, and commitment
(a contract, a certification, a customer requirement, an engagement). The same vocabulary is the
router's query language, which is why it is controlled: a token that means something in a query and
something else in an entry would make the router lie.

Two rules hold everywhere:

- **Never infer applicability from a title.** A standard about information security is not thereby
  relevant to an information-security project. The reason field must name the source's own trigger,
  its scope clause, its defined terms or its addressees.
- **Never conclude.** No entry says a source applies. Entries say what would make it worth
  investigating and who decides. Every entry carries at least one specialist question for this reason.

## 7. Register before entries

`catalog/register.md` inventories every externally referenced source found in the packs, whether or
not it has been researched. A register row carries the citation as the pack made it, the pack, the
reason the pack chose it, a provisional type, and either a link to an entry or a stated reason for not
researching it yet. Entries are the depth; the register is the completeness. The validator checks that
every entry appears in the register and that every entry link in the register resolves.

The register also carries the sources the catalog added on its own, which no pack cites: the European
instruments a project in this environment is most likely to meet, and the documents that stand behind a
pack's vocabulary where the pack named no source. Their rows say so, as `none (neighbour of <pack>.md)`
in the cited-by column. Keeping them in the same register is what makes the second sentence of the
previous paragraph true in both directions, and it keeps visible the fact that a quarter of the catalog
answers a question no pack asked.

This is what keeps the catalog honest about its own coverage. A source cited by a pack and absent from
the register is a bug. A source in the register without an entry is a known gap with a reason.

## 8. Terminology collisions

The pack work established that established disciplines use the same word for different questions.
The catalog treats that as information.

`catalog/collisions.md` holds one section per collision-prone term. Each section lists the senses, each
sense naming the entry it comes from and the question that sense answers. The section never picks a
winner and never defines the term for the repository. Where a pack adopted one sense, the section says
which pack and which sense, as a fact about the pack.

Terms under watch at the start, from the cross-pack analysis: authority, standing, evidence,
confidence, uncertainty, fact, finding, decision, review, correction, cause, control, requirement,
conformity, performance, responsibility, ownership, custody, verification, validation, acceptance,
closure, finality, assurance, risk, accuracy, materiality, significance.

The validator checks that every sense in `collisions.md` names an entry that exists and that the term
appears in that entry's `## Terminology` section. Collisions therefore cannot drift away from sources.

## 9. Progressive loading

The catalog is designed to be large and to be read in small pieces. Five levels:

| level | artefact | cost | what it answers |
| --- | --- | --- | --- |
| L0 | `ROUTER.md` | small | which handful of sources might matter here, and why |
| L1 | `INDEX.md` register table | moderate | what we hold, at which edition, with what status |
| L2 | an entry card, `node tools/catalog-route.mjs --card <id>` | small per entry | the facts, the summary and the applicability hints |
| L3 | the whole entry | moderate per entry | the semantic cache, the questions, the provenance |
| L4 | the source itself, at `url` | external | what the source actually says |

`tools/catalog-route.mjs` answers a project description in four parts, because they are four different
things:

| part | what it holds |
| --- | --- |
| investigate | the sources whose own trigger the conditions match, ranked, each with its reason and the provenance of the cached reading |
| probably not reached by these facts | sources that say in their own words why these conditions do not reach them, each with the fact that would reverse it |
| needs specialist determination | the questions that belong to a named competent person |
| packs worth reading | the ways of reasoning in this repository, reached either through the authored pack map or because a candidate source is cited by that pack |

Its contract:

- it returns at most six ranked candidates, plus up to four more added to cover a condition the ranked
  set ignored, and every addition says which condition it is there for;
- it never returns the whole catalog, and says how many candidates it suppressed;
- it names any condition no entry addresses, as a gap in the catalog rather than a finding about the
  reader;
- it always surfaces a specialist question, so that no route ends in a conclusion;
- it names lineage siblings of any candidate so a superseded edition is never returned silently;
- it carries the assurance questions of the first few candidates, so that the cache is retrieved by
  situation and not only listed by source;
- it is deterministic: the same conditions return the same answer, in any order, with ties broken by
  entry id.

Ranking is by the best-fitting line of an entry rather than by the sum of its lines, conditions are
weighted inversely to how many entries name them, and a line's fit is scaled by how much of it the
reader met. An entry that both accepts and declines the same reader speaks with whichever line the facts
fit better.

An agent's instruction is L0, then L2 on at most three candidates, then L3 on at most one. That
sequence is written into `catalog/README.md` because an agent that loads the catalog has misused it.

## 10. Copyright discipline

Standards text is copyrighted and much of it is sold. The catalog stores identifiers, structure,
concise paraphrase, our interpretation and short quotations only.

- Quotations are at most twenty five words, in quotation marks, with the clause or paragraph number.
  The validator counts the words in every double-quoted string and fails on a longer one.
- Clause numbers and titles are facts and are recorded freely.
- Where the normative text is not publicly available, the entry says so in `text_availability` and in
  `## Provenance`, and does not reconstruct the text from memory or from secondary summaries. A
  paraphrase built from a secondary source is labelled as such at the point of use.
- No entry contains a table of a standard's requirements copied in order. A cache of concerns is not a
  substitute for the document.

## 11. Deterministic validation

`tools/validate-catalog.mjs` enforces, and `npm run check` runs it:

1. every entry's frontmatter carries the required keys, and every enumerated value is in vocabulary;
2. `id` equals the filename, and `lineage` is shared by at least the entry itself;
3. the eleven sections are present, in order;
4. every `applicability` line parses as verdict, conditions and reason; the verdict is one of four; every
   condition is defined in `applicability-model.md`; the reason is not empty;
5. every `versions` line parses; `supersedes` and `superseded_by` resolve to an entry or carry `external:`;
6. a `superseded` or `withdrawn` entry carries `still_relevant_for`;
7. every pack named in `packs` exists in `docs/packs/`;
8. every entry appears in `register.md`, and every entry link in `register.md` resolves;
9. every term sense in `collisions.md` names an existing entry whose `## Terminology` mentions the term;
10. every relative link inside `catalog/` resolves to a file that exists;
11. `shall` appears only in the three sections permitted to quote normative text;
12. no double-quoted string exceeds twenty five words;
13. every entry carries at least one applicability line and at least one specialist question, and a
    `full` entry carries at least three assurance questions;
14. `researched` and `status_checked` are ISO dates;
15. `INDEX.md`, `ROUTER.md` and `QUESTIONS.md` match what the loader derives;
16. every `LIKELY RELEVANT` or `MAY APPLY` line names at least one condition from the activity or
    commitment groups, so that a positive verdict never rests on who the reader is alone;
17. `pack-map.md` names only packs that exist and conditions that are defined, and every pack it maps
    carries a sentence saying what it speaks to;
18. an identifier that claims to be a CELEX number, a DOI, an RFC number or an ISBN has that kind's
    shape, and an identifier naming a standards body carries a year. This cannot check that an
    identifier is right, only that it is not malformed, which is worth doing because a mistyped
    identifier survives every review by looking like the real thing and is the one field a later reader
    pastes into somebody else's search box.

Rules 11, 12 and 13 protect the distinction the whole catalog exists to keep: source is not
interpretation, cache is not copy, and a route never ends in a conclusion. Rule 16 was added after the
router was first demonstrated, because fifty-three lines across the first wave named a jurisdiction and
an organisation kind and never said what the reader was doing. The reasons those lines carried already
named the trigger. The conditions did not, so the router could not see it, and the answers were full of
sources nobody had a reason to read.

## 12. The human perspective

`npm run site` gains a catalog section. A source page answers, in this order and with the derived and
authored halves visibly separated:

What is this? When might I care? Which pack uses it, and why that source? What questions does it
raise? What evidence might I need? Who should answer the difficult questions? Which exact source and
version did this come from?

The site rules do not change: self-contained, low fidelity on purpose, every distinction carried by a
label or a sentence rather than by colour, derived visibly different from authored, and the page never
a source of truth.

## 13. Adversarial cases this design must survive

Recorded here as design obligations, and tested at the end of the build.

| case | how the model holds |
| --- | --- |
| two versions of the same standard | two entries, one lineage, a supersession chain, both routable |
| voluntary in general, mandatory by contract | one type, several `obligation_basis` values, each with its condition |
| applies only to a role | conditions are role tokens; the verdict names the role, not the organisation |
| full text not publicly available | `text_availability` plus a provenance statement, and no reconstruction |
| two traditions, one term | `collisions.md` records both senses and picks neither |
| influential but not normative | `type: framework` or `literature` with `obligation_basis: voluntary-guidance` or `scholarly` |
| superseded source, old decision | `status: superseded` with `still_relevant_for`, kept deliberately |
| several relevant, none definitely applicable | several `MAY APPLY` verdicts and a `REQUIRES SPECIALIST DETERMINATION` |
| only a specialist can answer | the specialist question is mandatory, and the router surfaces it |
| applicability changed after the project began | `status_checked` and `researched` date every conclusion; the register sorts on them |

None of these is resolved by flattening the model. Each is resolved by carrying more structure.

## 14. Non-goals for this wave

- No assurance profiles. Not for data protection, not for operational resilience, not for any
  management-system standard. This wave builds the material they will later use.
- No change to semantic-core, to any pack's semantics, to precedents, to classifications or to
  executable scenarios.
- No broad regulatory coverage outside Europe for completeness. Non-European sources enter when they
  are genuinely influential or already form the lineage of a pack.
- No promotion of any catalog reading into the corpus. A standard is not a witness.

## 15. Success criterion

Not a list of standards. The catalog succeeds when an agent can find a small, justified set of external
lenses worth investigating, load reliable cached knowledge about them, tell normative source from our
interpretation at a glance, and put better questions to engineers and specialists without pretending to
be either.
