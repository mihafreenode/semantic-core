# Vocabulary

The closed vocabularies every precedent uses. The validator in `tools/corpus.mjs` enforces the first three.

## Classification

| value | meaning |
| --- | --- |
| `CORE` | Broadly reusable semantics justified independently of Situation Room's product worldview or a particular business domain. Challenged against at least two substantially different contexts. |
| `EARNED_LIBRARY` | A reusable concept with meaningful precedent, but not something an empty semantic model should automatically begin with. A new model introduces it only when its own evidence requires it. |
| `OPINIONATED_PACK` | Reusable semantics expressing a coherent but non-universal way of thinking about a problem. Not flattened into CORE merely because it is useful across several domains. |
| `DOMAIN` | Concepts whose meaning belongs to Situation Room or to manufacturing, logistics, commerce, contracts, CRM, ERP, supply, or another concrete application domain. Corpus and reference-implementation material. |
| `MACHINERY` | Generators, projections, persistence, renderers, validators, scenario runners and other mechanisms that make semantics executable or inspectable. Reusable without being semantic meaning. |
| `CORPUS` | Scenarios, counterexamples, invariants, negative space and other evidence demonstrating why semantic distinctions exist. |
| `UNCLEAR` | The available evidence does not justify a confident classification. Preferred over forcing a concept into CORE. |

## Confidence

| value | meaning |
| --- | --- |
| `high` | Witnesses in two unrelated corpora, or one corpus with several independent scenarios and a stated refusal that has survived pressure. |
| `medium` | Several scenarios in one corpus, or two corpora where one only partly exercises the shape. |
| `low` | One scenario, or a shape the source corpus itself marks as provisional. |

Confidence is about the *evidence for the classification*, not about whether the idea is good.

## Shape

| value | meaning |
| --- | --- |
| `concept` | A thing the model can name and construct: a reference, an event, a concern. |
| `rule` | A constraint on how concepts may be combined or what a source may assert. |
| `distinction` | Two or more things that must not collapse into one representation. |
| `pattern` | A recurring way of arranging concepts to keep a sentence honest. |
| `mechanism` | Machinery that makes a semantic property observable or enforceable. |

## Witness accounting

Derived by `tools/corpus.mjs` from precedent and source frontmatter; shown in `INDEX.md` and on the site.

| term | meaning |
| --- | --- |
| witness | an executable scenario in which a sentence becomes false or unsayable without the concept; declared per precedent |
| corpus | an executable source project; two unrelated corpora begin to justify generality |
| family | the scenarios one world builder produces; declared per source as `family-id: scenario, scenario`; a scenario in no declared family is its own family |
| designed | a scenario its source authored to exercise the kernel; declared per source; a designed scenario that confirmed a concept is weak evidence for it, one that contradicted it is strong |
| concentration | the share of a precedent's witnesses from its dominant corpus, and from its dominant family |

## Gap kinds (from Situation Room's Atlas, for perspectives that expose model gaps)

When a perspective asks for something the model cannot say, classify the gap rather than filling it:

| kind | meaning |
| --- | --- |
| `MISSING_DOMAIN_FACT` | nothing in the model records this fact about the world |
| `MISSING_SEMANTIC_PROJECTION` | the facts exist; no derivation produces the answer |
| `MISSING_PROVENANCE` | the value exists; where it came from is not recorded |
| `MISSING_AUTHORIZATION_RULE` | who may see or do this is not modelled |
| `MISSING_TEMPORAL_RECONSTRUCTION` | the model cannot be rebuilt at an earlier moment |
| `UX_ONLY_PRESENTATION` | a presentation wish that needs no model change; recorded so it is not mistaken for one |

Gap status: `OPEN`, `NARROWED` (part answered; what remains is smaller and different), `CLOSED` (built), `BY_DESIGN` (the absence is a decision).

## Field availability (from Situation Room's Atlas resolver)

A perspective declares the semantic labels it wants, never the values. Each resolves to exactly one of:

| value | meaning |
| --- | --- |
| `RESOLVED` | the model says this, at this moment |
| `NOT_YET` | the model can say this, and nobody knew it yet |
| `MISSING` | nothing in the model ever says this; a gap |
| `WITHHELD` | a presentation judgement that the model does not enforce |

Collapsing `NOT_YET` into `MISSING` invents gaps at every early frame. Collapsing it the other way leaks the ending into the beginning. Collapsing `WITHHELD` into either claims an access rule the model does not have. `WITHHELD` is also the only home for "this viewer may not see it": it is an answer for a declared viewer at read time, never a kind of absence stored on a value (see `precedents/kinds-of-absence.md`).
