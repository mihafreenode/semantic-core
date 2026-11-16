---
id: morrey-siddiqi-1998-specification-animation
lineage: morrey-siddiqi-1998-specification-animation
title: A toolset to support the construction and animation of formal specifications, 1998
issuer: Ian Morrey, Jawed Siddiqi, Richard Hibberd and Graham Buckberry, in the Journal of Systems and Software (Elsevier)
identifier: DOI 10.1016/S0164-1212(97)10016-4
edition: Journal of Systems and Software, volume 41, issue 3, pages 147 to 160, 1998
status: current
status_checked: 2026-09-17
type: literature
type_confidence: clear
obligation_basis:
  - scholarly | in every use; a research article carries the authority of argument and evidence only
jurisdiction: [international]
text_availability: paywalled
url: https://doi.org/10.1016/S0164-1212(97)10016-4
packs: []
topics: [executable-specification, specification-animation, formal-methods, scenarios, requirements-validation]
applicability:
  - MAY APPLY | software-development, systems-engineering | the article concerns making a formal specification executable and running scenarios against it to see whether it behaves as intended, which is the loop this repository runs; whether its toolset or notation transfers is not established, because the text was not read
  - DOES NOT APPEAR RELEVANT | personal-data-processing, financial-reporting, measurement-activity | nothing in the metadata or the secondary description bears on these
versions:
  - Journal of Systems and Software 41(3), 147 to 160 | current | 1998-06-01 | the only edition; month taken from the volume, day not established
supersedes:
superseded_by:
related_sources: [some-2006-use-case-requirements, jain-2026-executable-specifications]
researched: 2026-09-17
research_depth: partial
---

# A toolset to support the construction and animation of formal specifications, 1998

## Source fact

SOURCE FACT. The article is by Ian Morrey, Jawed Siddiqi, Richard Hibberd and Graham Buckberry, published in the Journal of Systems and Software, volume 41, issue 3, pages 147 to 160, in 1998, by Elsevier, DOI 10.1016/S0164-1212(97)10016-4. These facts come from the publisher's registered metadata (Crossref), retrieved 2026-09-17.

SOURCE FACT. The article's own text was not read: the publisher's page is paywalled and no open copy was reached. Nothing below quotes it.

## Source summary

SOURCE SUMMARY (secondary). The description available to this entry is a secondary one: the founding article of this repository's method describes 1998 work on specification animation as taking a formal specification, transforming it into executable form, and running investigative scenarios against it to see whether the specification actually exhibited the intended behaviour. That is a paraphrase of a paraphrase, and it is all this entry holds about the content.

## Applicability hints

The article is relevant to anybody who wants to check a specification by running it rather than by reading it, and to this repository as the earliest lineage it can name for that idea. It is not a standard, imposes nothing, and is cited here for lineage.

## What it asks about

Whether a formal specification, made executable, behaves as its authors intended when scenarios are run against it; and what tooling makes constructing and animating such a specification practical.

## Semantic reading

OUR READING. The idea that a specification should be run against scenarios before anything is built is the idea this repository's forward machinery (`src/scenario`) makes concrete, with two differences the article could not have anticipated and this entry does not attribute to it: the specification here is ordinary TypeScript rather than a formal notation, and the economics of keeping prose, types, scenarios, tests and screens alive together changed when coding agents could maintain all of them. Whether the 1998 toolset's notion of animation matches this repository's notion of a run is not established, because the text was not read.

## Assurance questions

ASSURANCE QUESTION. Does the article's notion of animation include inspecting intermediate states, or only final outcomes? This repository snapshots every moment; the difference matters for what a scenario can be said to test.

ASSURANCE QUESTION. Did the article report on the practice of animation in use, or describe a toolset only?

## Specialist questions

SPECIALIST QUESTION. For a historian of formal methods: is this article the right lineage point for specification animation, or is there earlier work the founding article's phrase points at that this entry should name instead?

## Terminology

TERMINOLOGY. "Specification animation": executing a specification to observe its behaviour, as the secondary description uses the phrase. This repository says "run a scenario" and "a moment of a run" for the same activity and its unit; the words are not claimed to coincide with the article's definitions.

## Pack relationships

No opinionated pack cites this source. It is cited by `PHILOSOPHY.md` and by `docs/forward-slice-2026-09-17.md` as lineage for the method, which is a different relationship from a pack resting on a source, and this entry exists so that the lineage is catalogued rather than remembered.

## Provenance

Retrieved 2026-09-17: Crossref metadata for the DOI (title, authors, container, volume, issue, pages, year, publisher). Attempted and failed: the article's abstract and text through the publisher's DOI page and through an open-metadata service, both of which returned no abstract. Secondary description: the founding article of this repository's method, read 2026-09-17. The entry is `partial` because the source's own text was not read.

## Known gaps

The abstract and the article are unread. The publication month is inferred from the volume and may be wrong. Whether the toolset ran scenarios interactively or in batch, and what notation it animated, are not established.
