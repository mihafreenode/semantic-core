# The standards, frameworks and literature catalog

Cached, versioned, provenance-bearing knowledge about external sources: what they are, when they might
matter, which pack leans on them, what questions they should make us ask, and who has to answer the
ones we cannot.

**Do not load this catalog.** Load the router, then at most three entries. An agent that reads
`catalog/sources/` in bulk has misused it, and will be worse at the task than one that read three
entries carefully.

## How to use it

| step | what to load | cost |
| --- | --- | --- |
| 1 | `node tools/catalog-route.mjs <tokens>`, which returns only what was asked. [ROUTER.md](ROUTER.md) holds the same answers pre-rendered for a reader without a shell | small |
| 2 | the card for at most three candidates: `node tools/catalog-route.mjs --card <id>` gives the facts, the summary and the applicability hints, and nothing else | small |
| 3 | the whole of at most one entry: the semantic cache, the questions, the provenance | moderate |
| 4 | the source itself, at the `url` in the entry, under [the fetch policy](fetch-policy.md) | external |

Condition tokens are defined in [applicability-model.md](applicability-model.md). Worked project
descriptions and the tokens they map to are in [queries.md](queries.md).

An answer has four parts, because they are four different things: what to investigate, what these facts
do not appear to reach, what only a competent person can settle, and which of this repository's own
packs is worth reading beside them. Every suggestion carries the provenance of the cached reading behind
it, so that a reader can check it rather than trust it.

## What is here

| file | what it is | authored or derived |
| --- | --- | --- |
| [register.md](register.md) | every externally referenced source found in the packs, researched or not | authored |
| [sources/](sources) | one entry per researched source edition | authored, from fetched sources |
| [taxonomy.md](taxonomy.md) | the source-type and obligation-basis vocabularies | authored |
| [applicability-model.md](applicability-model.md) | the four verdicts and every condition token | authored |
| [version-model.md](version-model.md) | how editions, amendments and supersession are recorded | authored |
| [collisions.md](collisions.md) | one section per term that traditions use differently | authored |
| [queries.md](queries.md) | worked project descriptions and the tokens they map to, with their assumptions | authored |
| [pack-map.md](pack-map.md) | which pack speaks to which conditions | authored |
| [fetch-policy.md](fetch-policy.md) | what to do when you go and read a source | authored |
| [INDEX.md](INDEX.md) | holdings, counts, the staleness ranking | generated |
| [ROUTER.md](ROUTER.md) | the worked descriptions and their answers | generated |
| [CONDITIONS.md](CONDITIONS.md) | which entries name which condition and topic | generated |
| [QUESTIONS.md](QUESTIONS.md) | the assurance and specialist question caches | generated |

The design that binds all of it is [docs/standards-catalog-design.md](../docs/standards-catalog-design.md).

## What the catalog is not

- **Not a corpus.** Nothing here is a witness. A standard saying a thing is evidence that an institution
  says it, and evidence of nothing else. No precedent may cite a catalog entry as a witness.
- **Not a pack.** A pack is a coherent professional way of reasoning that we authored. An entry is a
  cache of what somebody else published, at a stated version.
- **Not an assurance profile.** Profiles will later select entries to challenge a concrete model. None
  exists yet, and building one is a separate wave of work.
- **Not advice.** No entry says a source applies to anyone. Every entry carries at least one question
  that belongs to a named kind of specialist, and the router surfaces one on every route.

## Reading an entry

Six markers separate what we know from what we think:

| marker | where it lives | what it is |
| --- | --- | --- |
| SOURCE FACT | `## Source fact` | established from an authoritative source, traceable to the provenance section |
| SOURCE SUMMARY | `## Source summary` | our concise paraphrase of what the source addresses |
| APPLICABILITY HINT | `## Applicability hints` | conditions suggesting a project should investigate it |
| SEMANTIC READING | `## Semantic reading` | our reading of what distinctions bear on a model; ours, not the source's |
| ASSURANCE QUESTION | `## Assurance questions` | a question we could put to a project |
| SPECIALIST QUESTION | `## Specialist questions` | what only a qualified person may answer |

The word `shall` may appear only in the three sections that quote or paraphrase a source. That rule is
mechanically enforced, and it exists because the easiest mistake in a catalog like this is for our
reading to acquire the grammar of a requirement.

## Copyright

Standards text is copyrighted and much of it is sold. Entries hold identifiers, clause numbers, clause
titles, concise paraphrase, our interpretation and quotations of at most twenty five words. Where the
normative text was not available, the entry says so and does not reconstruct it. The validator counts
the words in every quotation.

## Commands

```bash
npm run catalog          # validate; fail if a generated page is stale
npm run catalog:write    # regenerate INDEX.md, ROUTER.md, QUESTIONS.md and CONDITIONS.md
node tools/catalog-route.mjs --profiles
node tools/catalog-route.mjs --profile planning-software-and-ai-agents-for-an-eu-manufacturer
node tools/catalog-route.mjs eu-eea controller personal-data-processing employee-data
node tools/catalog-route.mjs --card gdpr-2016-679
node tools/catalog-route.mjs --list
```
