# Correcting the independent review's F1 and F2

Scope: fix the two reproducible presentation defects identified in the
[independent acceptance review](https://github.com/mihafreenode/state-in-production/blob/8c87b2abb771b9d78c0dcd0c69baffe070c690a2/docs/reviews/semantic-core-pr1/README.md).
The reviewed candidate was `94aab33f37da287eae7ec9e36667b32c296f3169`; its tree is
identical to merged revision `5004c3031dd3fc337189f5b502fc2eb2c8377d35`, the base of
this correction. The earlier acceptance recommendation was withdrawn. No
conferred-standing model change or consuming-project pin update is included.

## F1: do not infer evidence origin from the summary standing

The earlier design incorrectly assumed INFERRED always comes from a bounded
search. `standing()` derives it from `implements` **or** `searched`. Thus an
implementation, schema or contract produced an invented search explanation.

The qualification now examines the actual supporting licences. When `searched`
is present and `implements` is absent, INFERRED_FROM_SEARCH remains available.
When implementation evidence contributes, including mixed implementation/search
support, the neutral INFERRED_FROM_EVIDENCE says "inferred from the recorded
evidence, not independently verified" / "izpeljano iz zabeleženih dokazov, ne
neodvisno preverjeno". The existing support list still exposes each actual
licence and evidence id. Testimony does not transform an implementation into a
search. A structural search qualifier on implementation-only or mixed evidence
is refused, not silently rewritten.

Bare canonical answers and structurally qualified answers use the same derived
qualification. No bearing, evidence kind or standing computation changes.
Existing search-backed inputs retain their wording. Callers that used the
erroneous search speech act for non-search support must correct that input.

## F2: preserve relationship cardinality in strict canonical text

`inquiryPhrase()` now includes the recorded cardinality for an explicit language
policy. It adds a literal annotation identifying the direction of the count:

```text
Archive has Attachment [target instances per source instance: 1]
Archive has Attachment [target instances per source instance: 0..*]
»Archive« — ima — »Attachment« [število ciljnih primerkov na izvorni primerek: 1]
»Archive« — ima — »Attachment« [število ciljnih primerkov na izvorni primerek: 0..*]
```

The same canonical wording is used by validation, understanding, answer, trace
and controlled qualification. The notation is preserved, not interpreted as a
natural-language paraphrase. Counts/ranges, including `0..1`, `1..*`, `2..5` and
`*`, remain distinguishable. An explicit-language answer omitting the count is
refused. The exact count-bearing form is accepted; free wording such as "exactly
one" is still not certified for entailment.

Omitted-policy legacy phrasing is deliberately unchanged, including its inherited
cardinality omission in generated relationship summaries. Authored legacy answer
text can still include the count. This compatibility limit is not advertised as
strict assurance. Statements and relationships without cardinality are unchanged.
Canonical and presentation choices remain independent: the count annotation is
part of the canonical phrase, while its qualification follows presentation language.

## Verification

`tests/inquiry/evidence-cardinality.test.ts` was written before the fix: six cases
failed and three passed on the merged base. Its matrix covers IMPLEMENTATION,
SCHEMA and CONTRACT, each alone, with testimony, and with search; both languages;
bare canonical and structured answers; invalid search qualification; search-only
positive controls; six count/range forms; all four language combinations;
supported and unsupported counted relationships; every relevant document section;
Markdown and HTML; and the legacy boundary.

New mutations I19, I20 and I21 respectively restore the false structural search
qualification, restore the false bare-answer explanation, and remove cardinality.
The full regression and inquiry-mutation execution records are in
`validation/followup-regression.txt` and `validation/followup-mutations.txt`.
`validation/followup-before-tests.txt` retains the initial failing test run.
The original logs and independent review remain historical evidence; passing the
previous suite did not establish these two mappings were correct.

The consuming project separately reruns the independent probes and the actual
ZIURS integration against the exact correction commit. It preserves original
model/evidence bytes and keeps generated copies outside its public source tree.
This correction still does not prove entailment, source truth, the validity of
an evidence bearing, or institutional authority. Q16 remains open. Independent
re-review of F1/F2 is appropriate before the correction is accepted.
