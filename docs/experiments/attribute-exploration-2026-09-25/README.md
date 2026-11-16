# Standards-corpus attribute exploration — 2026-09-25

Research data, outside the canonical corpus. See the [completed record](../../standards-corpus-attribute-exploration-2026-09-25.md). No semantic promotion or source acquisition.

## Contents and authority

- `design.md`: protocol written before cell coding.
- `attributes.json`: authored operational dictionary, frozen before initial coding.
- `code-context.mjs`: authored, evidence-located assignments; generates the initial ternary contexts. It does not infer cells from text.
- `source-context.initial.json`, `witness-context.initial.json`: original coding. CSV files expose every state; JSON includes cell locators, reasons, scope, access and evidence-file hashes.
- `ancestry.json`: authored transmission controls and uncertainty. Family support is not proven historical independence.
- `analyse.mjs`: positive-projection formal concepts, all bounded nonvacuous rules, support/violation/unknown lists, a reduced bounded basis and cross-family leave-one-out calculations. Embedded self-checks test the research algorithm only.
- `results.initial.json`, `first-questions.md`, `initial-manifest.json`: preserved first computation/questions before reopening reviews. The manifest records the six frozen files, not the later executable scripts or a trusted third-party timestamp.
- `coding-review.json`, `review-context.mjs`: explicit later corrections; initial cells are never overwritten.
- `*.reviewed.json`, `*.reviewed.csv`: reviewed contexts/results. WITNESS semantic cells did not change; the unverified construction-history flag on the credit case was corrected separately.
- `explore.mjs`, `exploration.json`: eight first questions, initial/reviewed numbers, authored adjudications and all 22 family removals for each question. No new source rows.
- `corpus-phase-closure.md`: conclusions recorded before fresh implementation inspection.
- `inventory.mjs`: builds the research record's context inventory from reviewed data.
- `verify.mjs`: validates references, evidence hashes, frozen files, all cell states and deterministic regeneration of the machine results.

## Reproduce

From the repository root, using Node 24, with no installation or external dependencies:

```text
node docs/experiments/attribute-exploration-2026-09-25/code-context.mjs
node docs/experiments/attribute-exploration-2026-09-25/analyse.mjs
node docs/experiments/attribute-exploration-2026-09-25/review-context.mjs
node docs/experiments/attribute-exploration-2026-09-25/analyse.mjs --reviewed
node docs/experiments/attribute-exploration-2026-09-25/explore.mjs
node docs/experiments/attribute-exploration-2026-09-25/inventory.mjs
node docs/experiments/attribute-exploration-2026-09-25/verify.mjs
```

These commands write only this research directory and the generated inventory in the new research record. Do not rerun `code-context.mjs` after changing held evidence without first preserving this experiment: the hash check intentionally detects changed sources. Line locators refer to the evidence versions hashed by the context, not promises that future line numbers remain stable.

## Interpretation limits

PRESENT, ABSENT and UNKNOWN are not a three-valued ontology or Semantic Core standing. They are this analyst's reading states. An absent edge in the binary FCA projection is not a negative assertion. Implications are finite documentation regularities. Family collapse changes support counts, never creates a synthetic row by combining family members.

The reported executable cases were not rerun. Worked source examples are designed. No rule in SOURCE is automatically established in WITNESS. The trial stopped broad semantic inference after the initial UNKNOWN rate exceeded 90%; it completed only its eight frozen questions and coding review.
