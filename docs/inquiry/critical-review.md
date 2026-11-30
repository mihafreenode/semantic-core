# PR #1: critical review of answer assurance and Slovenian terminology

**Correction after independent acceptance review:** the acceptance recommendation
below was withdrawn. F1 exposed the false assumption that every INFERRED standing
comes from search; F2 exposed omitted relationship cardinality. The follow-up
[correction record](evidence-cardinality-correction.md) supersedes those claims
and describes the bounded fixes. The earlier execution logs remain unchanged.

Reviewed revision: `87fe25e9444a2e42fb8518416851c873a1a1ab32` against pre-PR baseline
`e9f9881b75b4b66f02143c8c47d7c2001bc1322c`. This is a second adversarial pass by the
implementation agent, not a blind or independent human evaluation. The user's
review request governs this pass. The method's evidence/uncertainty principles
and the initial language design supply the requirements being checked.

## Reproduction and findings

`tools/reproduce-answer-assurance.mjs` runs unchanged on all three revisions.
Copy only that script into disposable older checkouts. It supplies a synthetic
archive, an observation, documentation, a bounded search and an unsupported
proposition. No institutional or case-study source is involved.
`validation/answer-baseline.txt` and `answer-initial-pr.txt` are captured before
the corrections. The baseline ignores the then-unknown explicit language policy;
those rows do not imply that it supported that policy.

| finding | baseline and initial PR | bounded correction |
| --- | --- | --- |
| P1: a supported id licenses unrelated answer prose | observation + an extra unsupported assertion, documentation + "independently verified", and a searched relationship + "verified causation" are accepted | explicit mode binds every answer to the exact canonical proposition or its controlled qualification; omission of text generates the supported canonical proposition |
| P1: acceptance suppresses qualification without adding evidence | confirmed acceptance permits an unsupported flat answer; an open conflict can likewise be concealed | explicit mode requires qualification from evidence standing and open conflict even with acceptance; acceptance remains recorded, never treated as a new bearing |
| P1: literal Markdown can hide qualifications | an authored `<!--` can hide the rest of a Markdown document | explicit-language Markdown escapes authored syntax; HTML already escapes it; the regression includes an attempted hidden qualifier |
| P2: Slovenian contradiction label overstates the conclusion | CONTRADICTED becomes OVRŽENO, suggesting disproof | Z NASPROTNIMI DOKAZI says evidence opposes the proposition, without settling its truth |
| P2: qualification grammatical wrappers and relationship inflection | qualification is wrapped around the proposition; relation wording yields e.g. `Arhiv ima Priloga` | display canonical proposition and qualification separately; relationship endpoints are quoted labels separated from the relation verb |

All three P1 mechanisms existed before the PR. The PR's new strict-path assurance
claim was nevertheless too broad because it inherited them. The Slovenian label
and grammatical presentation were introduced by the PR. The initial PR already
refused an unsupported controlled sentence followed by an unqualified assertion,
conjunction-based qualification and negation in explicit mode; regression tests
retain these refusals. No natural-language keyword entailment checker was added.

The initial new regression run failed eight cases and passed three. The corrected
suite also tests accepted weak propositions, inferred relationships, separate
qualification in answer/trace, and hostile Markdown. Mutation tests independently
remove reference binding, the acceptance boundary, literal Markdown delivery and
the answer's displayed qualification. Existing structural-marker tests were
strengthened so a second guard cannot conceal their removal.

## What the corrected strict contract guarantees

Every displayed answer reproduces a referenced canonical proposition. Extra
sentences, strengthened paraphrases, causal claims or conclusions cannot enter
through the answer's free text. A required qualification cannot be removed by
acceptance, custom words or an appended clause. Its displayed wording is derived
from evidence standing and conflict. Qualification is a separate line in answers
and a separate column in the trace; the original proposition is not conjugated,
negated, translated or otherwise grammatically transformed.

ASSERTED receives the presentation caveat "reported, not independently
established". INFERRED receives "inferred from a bounded search, not independently
verified" (this was the incorrect search-only assumption exposed by F1; see the
correction linked above).
The optional speech act INFERRED_FROM_SEARCH distinguishes that inference from
somebody's report. These presentation caveats do not change standing or evidence.

Explicit mode deliberately refuses old free paraphrases, including valid ones:
the machine cannot certify their equivalence. Migration is reviewable: retain the
authored input and render canonical references in an isolated copy, or record
additional propositions and their evidence separately. The actual integration
must report this change instead of silently describing it as unchanged prose.

## Broader limitations, not solved by this PR

Exact reference and text equality are structural guarantees, not semantic
entailment. A canonical proposition can itself contain multiple assertions,
overstate a source, invent causation or encode a misleading premise. A caller can
attach an observation to a proposition it does not demonstrate. The model cannot
verify that the evidence exists, that an excerpt says what the author claims,
that an exhaustive search was performed, or that a purported authority has the
claimed powers. Standing is derived from recorded classifications and bearings,
not proof that those classifications or bearings are justified. The inferred
causal example is still representable in the model; the corrected answer cannot
upgrade it to verified causation through a paraphrase.

Omitted-language English remains the historical compatibility path. Its keyword
guard accepts adversarial additions and some negations; this is reproduced, not
described as safe. Existing English fixtures remain byte-identical. The strict
guarantee must not be advertised for legacy input. Correcting arbitrary legacy
prose without changing its accepted language or output would require an
entailment guarantee this machinery does not have. A future removal or migration
of that path is a separate compatibility decision for the owner.

Conferred standing is still [Q16's separate question](conferred-standing.md).
Keeping strict answer qualifications visible after acceptance does not implement
institutional authority or resolve Q16/Q58. The reconnaissance model and its
acceptance semantics are unchanged.

## Slovenian terminology decisions

These are reviewed translations of this code's meanings, not a claim to an
official Slovenian terminology standard or an independent translator's approval.

| source term | Slovenian | distinction preserved |
| --- | --- | --- |
| DEMONSTRATED | IZKAZANO | support by an observation; no universal truth verdict |
| ASSERTED / asserts | NAVEDENO V VIRU / navaja | a documentary assertion, not independently verified fact |
| CLAIMED / claims | ZATRJEVANO / zatrjuje | a person's testimony, distinct from documentary assertion |
| INFERRED | IZPELJANO | the original search-only reading was incorrect; implements and searched both yield this standing, as corrected in F1 |
| SUSPECTED | NAKAZANO | naming suggests, not confirmation |
| UNSUPPORTED | NEPODPRTO | no supporting evidence, not falsehood |
| CONTRADICTED | Z NASPROTNIMI DOKAZI | contrary evidence, not disproof |
| UNRESOLVED | NERAZREŠENO | grounding from contradiction or open conflict |
| settled | zabeležena potrditev | acceptance recorded; not evidential proof |
| AUTHORITY | PRISTOJNOST | broader than a particular authorisation document; no new conferral semantics |
| DERIVED provenance | DETERMINISTIČNO IZPELJANO | deterministic derivation, distinct from model/heuristic inference |

"Opredelitev" labels the separate epistemic qualification. Canonical statements
are preserved verbatim. Punctuation inside a canonical statement no longer
creates doubled sentence grammar in a qualification wrapper. Authored English
names remain English under a Slovenian presentation; generated labels are
Slovenian. Technical identifiers remain stable.

## Acceptance boundary

Recommend acceptance only as multilingual **structural** inquiry assurance with
the documented strict/legacy distinction, after corrected regression, mutation
and actual-use integration results are recorded. It must not be represented as
verification of natural-language entailment, legal validity, causal explanation,
evidence truth or conferred standing. No case-study pin is changed by this review.
