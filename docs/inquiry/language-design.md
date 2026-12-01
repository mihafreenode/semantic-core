# Language-aware inquiry: contract, scenarios and review rationale

Scope: multilingual canonical qualification and the complete inquiry perspective.
Done means both languages run the method, preserve evidence and uncertainty, and
render every inquiry section. This is machinery over the existing model. It does
not add a standing, evidence kind, legal rule, translation service or certification.
The separate [conferred-standing assessment](conferred-standing.md) leaves Q16 open.

The [critical PR review](critical-review.md) corrects the initial assurance scope:
explicit-language answers now bind all answer wording to the canonical proposition,
including supported propositions. Acceptance cannot remove a required strict
qualification. The original proposition and its qualification render separately.

## Evidence and governing requirements

Baseline: upstream `e9f9881b75b4b66f02143c8c47d7c2001bc1322c`.
`AGENTS.md`, Language bootstrap, and semantic-modeling `core.md` section 11 require
independent working, canonical and presentation language choices. The baseline
`src/inquiry/inquiry.ts`, `hasQualifier`, instead imports English `QUALIFIERS` from
`src/reconnaissance/draft.ts`; `src/inquiry/document.ts` hardcodes English prose.
The baseline behaviour is implementation evidence, not permission to weaken the
method's answer assurance requirement. The directing task requires multilingual
operation and backward compatibility, not case-specific validation exceptions.

Before changes, `node tools/reproduce-inquiry-language.mjs` reproduced rejection
of Slovenian `ni ugotovljeno`, acceptance after adding English, and acceptance of
the misleading English `not disputed`. The captured output is
[language-before.txt](validation/language-before.txt). The script is neutral and
runs without a case study, dependencies or network. Run it on the baseline by
copying only this script into a disposable baseline checkout; run unchanged on
the candidate for comparison. The configured input is ignored by the baseline.

Requirements extracted for implementation review:

| requirement | implementation / verification |
| --- | --- |
| canonical language is a project choice | `InquiryInput.language.canonical`; `language.test.ts` |
| unsupported propositions never gain support through wording | `requiredQualification`, exact templates, unchanged `groundingOf` and `standing`; adversarial tests |
| no arbitrary user qualifier dictionary | closed language codes, rejected configuration keys, no caller-supplied regex or word lists |
| backward-compatible English | omitted policy retains legacy English; existing English fixtures remain byte-identical |
| independently configurable presentation | `language.presentation`; mixed-language tests in both directions |
| complete Slovenian document | all sections, closed vocabulary labels, explanatory text, evidence provenance, search/reachability wording, relation verbs and digest footer |
| missing/unsupported configuration has explicit behaviour | policy validation tests; contract below |
| institutional standing is not silently resolved | separate limitation tests and Q16 witness |

Not assessed: automatic translation, language detection, unrestricted prose
understanding, other perspectives' localization, or truth of authored evidence.
Existing English reconnaissance draft checking is outside this inquiry change.

## Decision: a structural speech act with a controlled realization

Considered: a caller-supplied qualifier list is easy but would allow `certainly`
to satisfy the same guard as `not established`. A repository-owned multilingual
substring list fixes language coverage but still confuses negation, quotations,
another proposition's qualification, and a speaker's actual commitment. A bare
`qualified: true` flag would permit flat prose with an invisible disclaimer.
Storing an epistemic status would duplicate the standing the model already derives.

Chosen: optional `qualification` on the answer claim names a *speech act*, not a
standing: NOT_ESTABLISHED, DISPUTED, REPORTED, TENTATIVE, INFERRED_FROM_SEARCH,
INFERRED_FROM_EVIDENCE or ANALYST_INFERENCE. Search-specific wording requires searched support without
implements support; implementation/schema/contract or mixed support uses neutral
evidence wording. See the [F1/F2 correction](evidence-cardinality-correction.md).
ANALYST_INFERENCE is reserved for a declared analytical conclusion with supported
premises. Both its sentence and standalone label attribute the inference to the
analyst and say that the reasoning is not mechanically verified. It does not
replace direct evidence inference. Initial analytical inputs using
INFERRED_FROM_EVIDENCE must migrate to ANALYST_INFERENCE; missing or disputed
bases retain NOT_ESTABLISHED, and a disputed conclusion still requires DISPUTED.
See the [analytical contract](analytical-conclusions.md).
The permitted act is
checked against the proposition's derived grounding and standing, with unresolved
conflict taking priority. With no `text`, the factory generates a complete
canonical-language sentence enclosing the exact proposition. If `text` is given,
it must equal that whole sentence. The exact sentence without a marker is also
accepted. Appended assertions, negated markers, a qualified different proposition
and quoted keyword tricks are refused. The renderer displays the canonical
proposition verbatim and its qualification separately in the presentation language.
Supported answers also require exact canonical text or a controlled qualification;
omitting their text generates the canonical proposition. Free paraphrases must
be reviewed and migrated, not silently treated as equivalent.

No bearing, acceptance or standing is created by qualification. Unsupported stays
UNSUPPORTED; a demonstrated proposition in an open conflict remains UNRESOLVED.
The underlying model's human acceptance semantics are unchanged, including their
documented inability to verify the acceptor's standing (Q58). Strict answers keep
required qualifications even when acceptance marks the proposition settled; the
legacy exemption remains only in omitted-language mode. This does not repair or
verify authority. Qualification metadata cannot bypass the exact text check even
on a proposition for which a hedge would otherwise be optional.

## Configuration and use

Record the human policy as before; copy its language choices into the inquiry:

```json
"language": { "canonical": "sl", "presentation": "sl" }
```

Both values are required if `language` is present. Supported exact codes are `en`
and `sl`; `sl-SI`, null, incomplete objects and unknown codes fail explicitly.
There is no automatic fallback, external file loading or language detection.
The working language remains a human collaboration choice, not an input to the
validator. Multiple presentation languages are separate deterministic renderings
of the same authored content; changing the presentation code changes the digest.

```json
{ "proposition": "P-HRAMBA", "qualification": "NOT_ESTABLISHED" }
```

For the reference proposition this produces:
`Za trditev »Arhiv hrani vse priloge.« ni ugotovljeno, da drži.`
No English parenthesis is required. `qualifiedClaimText` is available for callers
that need the exact sentence. Configurations are repository-owned in
`src/inquiry/language.ts` (qualification and relation wording) and
`src/inquiry/messages.ts` (complete English and Slovenian inquiry messages).
The presentation deliverers own their shared footer and evidence-list labels.
Adding another language requires code review, a complete catalogue and the same
adversarial and rendering tests. User data cannot register new templates.

Authored statements, names, questions, evidence excerpts, notes and identifiers
are never machine-translated. Thus English canonical prose remains English inside
a Slovenian presentation; generated language is Slovenian. Relationship verbs
follow canonical language so relationship propositions also have a canonical
sentence. Templates use quotation to avoid inflecting arbitrary concept names;
relationship wording does not perform Slovenian grammatical inflection. Slovenian
relationship endpoints are quoted labels separated from the relation verb.
With an explicit policy, a relationship's cardinality is included verbatim with
a canonical-language label identifying target instances per source instance.
That annotation is required in supplied strict answer text. Legacy omitted-policy
relationship summaries retain the historical omission; they have no strict
canonical-completeness guarantee.
Explicit-language Markdown renders authored text literally, so Markdown/HTML
syntax in a proposition or evidence passage cannot hide a qualification.

## English compatibility boundary

The original English-only hedge and generated-heading limitation is resolved
for explicit English and Slovenian policies. It is not resolved by extending
the old substring list, and callers cannot supply their own hedge dictionary.
Other languages still require a reviewed configuration and complete generated
messages. Authored source passages and statements remain in their recorded
language; selecting a presentation language is not a translation request.

Omitting `language` preserves the historical English lexical qualification path,
the existing inquiry digest and rendered bytes. Direct negated and quoted marker
attacks now fail. This compatibility path remains a heuristic: it cannot prove
that arbitrary prose qualifies the cited proposition rather than another one.
Existing valid English inquiries still validate; previously accepted misleading
wording is not a compatibility promise. For the full controlled assurance contract,
use explicit `{"canonical":"en","presentation":"en"}` and migrate weak claims
to structured qualification or exact canonical sentences. Free English paraphrases
are not accepted by the strict contract merely because they contain a keyword.

This boundary is deliberate and visible: retaining arbitrary old English prose
and proving its meaning mechanically are incompatible requirements. The new
language-aware path never falls back to the English heuristic. Tests cover both.

## Reference and reproducibility

`docs/inquiry/example/slovenian.json` is a wholly synthetic archive inquiry, with
all three evidence parties, established and unsupported propositions, testimony,
name-only suggestion, contradictory evidence, an open conflict, open and answered
questions, and all procedure purposes. Its evidence passages and capture times
are scenario data, not claims about a real archive. `slovenian.md` and
`slovenian.html` are generated and checked by `npm run inquiry`.

```sh
npm ci --ignore-scripts
npm run check
npm run mutate:inquiry
node tools/reproduce-inquiry-language.mjs
node tools/inquiry.mjs validate docs/inquiry/example/slovenian.json
node tools/inquiry.mjs render docs/inquiry/example/slovenian.json --as html
```

Use an LF checkout (`git -c core.autocrlf=false clone ...`) for the complete
regression suite. The frozen specification-assurance example checker compares
raw bytes and reports CRLF-converted generated files stale. Normalizing those
checkout files to their unchanged Git LF bytes fixes that environment issue;
no frozen skill content or expected result is changed.

Validation logs record commands, versions, exit codes and output. A passing suite
demonstrates these cases; it is not a proof of all language semantics. Translation
review by a Slovenian-speaking method owner remains appropriate before release.
