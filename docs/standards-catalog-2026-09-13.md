# The first catalog wave, and what it survived

Status: record of work, 2026-09-13. Nothing here changes semantic-core, any pack, any precedent or any
classification. The design this wave implements is [the catalog design](standards-catalog-design.md).

## What was built

A standards, frameworks and literature catalog in `catalog/`, with:

- an entry per source edition, carrying facts, a summary, applicability conditions with verdicts and
  reasons, a semantic cache, assurance questions, specialist questions, the source's own senses of
  contested words, its relationship to the packs, its provenance and its gaps;
- a register of every externally referenced source found in the twenty opinionated packs, researched or
  not, with a stated reason for every gap;
- a type taxonomy, an applicability model, a version model and a fetch policy;
- a router that answers a project description in four parts, with the provenance of every suggestion;
- twenty eight terminology collisions recorded across sixty nine sources and resolved into nothing, with
  three further terms dropped for having only one side and a note saying where a second side would have
  to come from;
- deterministic validation, a test suite, and a browsable perspective in the generated site.

## Coverage, and what it is not

The register lists 324 distinct sources: everything the twenty packs cite, plus the sources this catalog
added on its own. Eighty six have entries, recounted against the files on 2026-09-18; this paragraph has
been behind the directory twice now, so the generated index is the count and this page is only the
design. The other 238 each carry a reason for having none: planned
by the first research wave and interrupted, treated as marginal by the citing pack itself, a retrieval
route rather than a source, or a discipline rather than a document. `catalog/INDEX.md` counts what is
held; `catalog/register.md` counts what is missing and why.

Four numbers matter more than the total. Twenty six entries are for sources whose normative text we
could not read, and each says so rather than reconstructing it. Thirty two are researched only
partially, which is a claim about our evidence rather than about our effort. Thirty three answer a question
no pack asked, because they are the European instruments a project here is most likely to meet and the
documents standing behind the four packs that cite nothing at all. And twenty two carry an ambiguous
type, because forcing a boundary case into one token would have destroyed the information that made it
worth holding.

One number is deliberately large. A hundred and twenty six sources are named by an entry and not held,
recorded as `external:` references. That is the visible edge of what the catalog knows, and it is derived
from the entries rather than narrated, so it cannot quietly stop being true.

## How to see whether it works

```bash
node tools/catalog-route.mjs --profiles
node tools/catalog-route.mjs --profile planning-software-and-ai-agents-for-an-eu-manufacturer
node tools/catalog-route.mjs --card gdpr-2016-679
npm run catalog
```

Twelve worked project descriptions are in `catalog/queries.md` and their answers in `catalog/ROUTER.md`.
They were not chosen to flatter the catalog: two of them are the same company with one fact changed, and
the answers differ in the way they should.

The progressive loading is not a slogan. The entries together are about 1.9 megabytes. A routed answer to
a full project description is about 13 kilobytes, and the card for one candidate is about 8, against 30
for that candidate's whole entry. An agent that routes, reads three cards and opens one entry has paid
about two per cent of the catalog to get a specific answer with its provenance attached.

## What the first demonstration broke

The router was built, the twelve descriptions were run through it, and the answers were wrong in ways
that were invisible until then. This is recorded because the defects were not in the router.

**Ranking by the sum of matching lines rewarded verbose entries.** An entry with four applicability
lines that each matched one broad condition outranked an entry with one line that matched the reader
exactly. Fixed by ranking on the best-fitting line, with a small allowance for breadth.

**Matching a condition counted the same whether the condition was rare or universal.** Half the catalog
is European, so matching a jurisdiction said nothing. Fixed by weighting a condition inversely to how
many entries name it, which is the standard way of saying that common words are cheap.

**A line's unmatched conditions were nearly free.** A line reading "public authority in the Union" scored
well for a private company in the Union. Fixed by scaling a line's fit by how much of it the reader
actually met.

**An entry that both accepted and declined the same reader always spoke with its acceptance.** The more
specific answer was hidden behind the vaguer one. Fixed by letting the facts decide which half speaks:
whichever line they fit better. This is what lets the router say that operational resilience for the
financial sector probably does not reach a software supplier with no financial customer, and name the
single contract that would reverse it.

**Fifty-three applicability lines named only who the reader was, never what they were doing.** This was
the real defect, and it was in the entries rather than in the tooling. A line saying a source may apply
to a private organisation in a member state repeats the reader's description back at them. Two rules now
make it impossible: a positive verdict must name at least one condition from the activity or commitment
groups, and the validator refuses an entry that breaks it. The lines were repaired by adding the trigger
each line's own prose already named, which is the diagnostic detail: the entries knew the trigger and had
not put it where the machine could see it.

**The promised cheap load was a lie.** The design said the first eighty lines of an entry were the facts
and the hints. Entries grew past that, so the contract is now kept by a command that prints exactly those
three sections rather than by a line count that had stopped being true.

## What the version model broke on

Four superseded editions were written specifically to test the version model, and they found an
assumption in it that is wrong about half the time: that what replaces a source is a later edition of it.

Two of the four are clean. A 2013 information security standard is superseded by its 2022 edition, and a
2009 risk management standard by its 2018 edition, same lineage, same committee. The other two are not. A
private project group's occupational safety document was withdrawn by its publisher and its role was
taken over by an international standard that is not an edition of it. A directive was repealed and a
regulation, a different kind of instrument with a different legal mechanism, took its place.

So `lineage` and `superseded_by` answer different questions, and the model now says so. The lineage says
what a source is a version of; the supersession says what to read instead. When they disagree, the
disagreement is the finding: migrating from the withdrawn document to the standard that replaced it is
not the routine business of adopting a new edition, and a shared lineage would have implied that it was.

## The interruption, recorded rather than hidden

The research wave ran as twenty parallel agents. Sixteen were killed by a usage limit partway through,
most of them after finishing their research and before writing their entries. The consequences are
visible in the catalog rather than papered over:

- entries written before the interruption are unaffected, and each still states what it read and what it
  could not;
- the neighbours those entries point at, which were assigned to agents that never wrote them, are
  recorded as `external:` references, which the version model already defines as the visible edge of what
  the catalog holds;
- the register lists every one of them as `not researched: interrupted`, with the pack that cited it.

Nothing was filled from memory or from secondary summaries to make the catalog look complete. A gap in
this catalog is a result, not an embarrassment, and an entry that says it could not read the normative
text is worth more than one that pretends otherwise.

## Adversarial check

The design named ten cases that must not be resolved by flattening the model. Each is checked against
what the catalog actually does, with a real example.

| case | what the catalog does | example |
| --- | --- | --- |
| two versions of the same standard | two entries, one `lineage`, a supersession chain, both routable, the older carrying `still_relevant_for` | `iso-iec-27001-2013` beside `iso-iec-27001-2022`, and `iso-31000-2009` beside `iso-31000-2018`; a route that returns the current edition names the older one as a sibling |
| voluntary generally, mandatory by contract | one `type`, several `obligation_basis` values, each with the condition under which it holds | `iso-9001-2015` is voluntary guidance, contractual on a customer's demand, and certifiable, in three lines |
| a regulation that applies only to a role | conditions are role and activity tokens; the verdict names the role, never the organisation | `cyber-resilience-act-2024-2847` separates manufacturer from importer and distributor |
| a standard whose full text is not public | `text_availability`, a provenance statement saying the normative text was not read, and no reconstruction | every ISO entry; `iso-iec-27001-2022` says exactly what was and was not read |
| two traditions, one term | `catalog/collisions.md` records both senses, names the entry each came from, and picks neither | verification, in the metrology, quality and systems-engineering senses |
| influential but not normative | `type: framework` with `obligation_basis: voluntary-guidance`, and an applicability line saying no instrument names it | `coso-erm-2017` |
| a superseded source still relevant to an old decision | `status: superseded` with `still_relevant_for`, kept deliberately, reachable from its successor | `directive-95-46-ec`, kept because the two Working Party opinions this catalog holds read its articles and not the Regulation's |
| several relevant, none definitely applicable | several `MAY APPLY` verdicts and at least one `REQUIRES SPECIALIST DETERMINATION` in the same answer | the records-in-a-dispute description returns five traditions and settles none |
| a question only a specialist can answer | mandatory in every entry, surfaced on every route, and separated from the investigate list | the artificial-intelligence role classification, which the router refuses to compute |
| applicability changed after the project began | `status_checked` and `researched` date every conclusion separately, and `INDEX.md` sorts on them | the staleness ranking, which a maintenance pass reads without opening an entry |

Two of these deserve more than a row.

**The specialist case is the one the catalog exists for.** A project that asks whether it is a provider or
a deployer of an artificial-intelligence system gets no answer from the router, on purpose. It gets the
article that defines each role, the article that moves the role when a system is modified or rebranded,
the fact that the determination is about a specific system and its documentation, and the instruction to
ask a lawyer. That is a better outcome than a confident classification, and it is the outcome the design
was built to force.

**The negative case earns its place by naming its own reversal.** Saying that a source probably does not
reach a reader is only useful if it also says what would change that. Every `DOES NOT APPEAR RELEVANT`
line carries the fact that would reverse it, and the router renders the two in separate columns so that
a reader cannot see the refusal without seeing the condition attached to it.

## What is deliberately absent

- **No assurance profiles.** Not for data protection, not for operational resilience, not for any
  management-system standard. This wave built the material they will use.
- **No broad non-European regulatory coverage.** Non-European sources are here where they are genuinely
  influential or already form the lineage of a pack.
- **No promotion of any catalog reading into the corpus.** A standard is not a witness, and
  `tests/catalog.test.ts` enforces the separation.
- **No house definitions.** The collisions page resolves nothing, on purpose.

## What the next wave should do

1. **Fill the interrupted entries**, working from the register's `not researched: interrupted` rows. They
   are known, named and already attached to the packs that cited them.
2. **Fix the applicability lines of entries written before the trigger rule existed.** The rule now
   prevents the defect; entries predating it were repaired by hand and should be reviewed once by
   somebody who did not write them.
3. **Add a second edition for a lineage the packs actually rely on.** The version model is demonstrated;
   it is not yet load-bearing.
4. **Only then consider profiles.** A profile built on a catalog whose gaps are visible is honest. One
   built on a catalog that looks complete is not.
