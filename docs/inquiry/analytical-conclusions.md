# Analytical conclusions from recorded premises

Implementation and limitation record; not a proof system. The neutral retention-schedule
comparison in [analysis.json](example/analysis.json) exposes a missing distinction:
observations establish what each schedule says, while the comparison is the analyst's.
The new record carries that reasoning without turning it into an observation.

## Evidence and implementation preflight

Baseline: `7b8b3fe32c0873d894887b82f3eb363dc9f16d9c`. The governing constraints are
`AGENTS.md`, principles 3, 8 and the inquiry working rule; semantic-modeling `core.md`,
sections 2, 9 and 12; and inquiry `method.md`, the evidence boundary and answer contract.
The owner requested upstream improvements and verification, followed by independent
review, with downstream adoption left to a later task. The observed baseline behavior
is evidence of a defect, not a requirement to preserve its misattribution.

| requirement / concern | implementation and verification | limit |
| --- | --- | --- |
| Keep source statements and analyst conclusions distinct | `Analysis`, `buildInquiry`, `analysis.test.ts`; source bearings go on premises | The analyst must still identify the distinction honestly |
| No invented evidence or promoted standing | Conclusion refuses SUPPORTS bearings; raw standing stays UNSUPPORTED or CONTRADICTED | Rationale is authored explanation, not evidence or an executable derivation |
| Knowledge never establishes a target fact | Same-scope premise references plus existing knowledge-bearing boundary | Mixed DOMAIN/TARGET reasoning is deliberately unsupported in this slice |
| Preserve missing and disputed premises | Derived premise readings; insufficient basis requires NOT_ESTABLISHED | A disputed premise is not automatically a contradiction of the conclusion |
| Preserve direct contradiction | UNRESOLVED/DISPUTED takes priority over analysis | No conflict is adjudicated |
| Qualification survives delivery | Explicit language required; answer, understanding and trace show analytical origin and rationale | Authored prose is not translated or checked for entailment |
| No silent transitive propagation | Self-reference and any analytical premise refused | Chained and mixed-scope analysis remain open in Q62; no general inference mechanism is implied |
| Reproducibility and compatibility | Digest includes analysis; empty/omitted analysis preserves prior shape; existing examples tested | Ordering remains input ordering, as elsewhere in inquiry |

No institutional conferral, authority verification, arithmetic engine, language registry,
change to reconnaissance standing, kernel vocabulary or frozen normative evaluator is
introduced. Institutional standing remains open in [conferred-standing.md](conferred-standing.md).
The existing language fix is retained; [language-design.md](language-design.md) distinguishes
strict English/Slovenian support from the legacy path.

## Baseline diagnosis

`OBSERVATION` licenses `demonstrates` in `src/reconnaissance/model.ts`, including when
provenance is EXTRACTED. If both observations are borne directly on the comparison,
the baseline therefore gives it **DEMONSTRATED**, not ASSERTED. Its bare answer has no
qualification. Supplying INFERRED_FROM_EVIDENCE fails because `requiredQualification`
falls back to REPORTED. REPORTED is the allowed explicit qualifier in this case,
not an automatically displayed qualification of the bare demonstrated answer.

That is a modeling and attribution gap, not just missing wording. Letting an answer
override its label would leave the comparison demonstrated in other views. Inventing
an analyst evidence record would make the inference its own evidence.

Run `node tools/reproduce-inquiry-analysis.mjs /path/to/baseline` and then the same
command without the argument. The script uses only the synthetic fixture and local
source; it writes nothing and needs no network. The baseline rejects the analytical
answer. The candidate accepts it with separate premise readings and an unchanged
UNSUPPORTED conclusion. Directly misbearing an observation without declaring an
analysis still passes in both: semantic entailment remains an explicit limitation.

## Input and derived behavior

`analyses` is optional on an inquiry, with one entry per analytical conclusion:

```json
{
  "proposition": "SHORTER",
  "premises": ["OLD", "NEW"],
  "rationale": "Compare the stated durations under the same starting event and record class; this does not establish actual retention practice."
}
```

The conclusion and premises are existing propositions. Record assumptions and the
comparison rule in the rationale; when an assumption itself needs evidence, make it
a premise rather than hiding its uncertainty in prose. Put observations on the
source propositions, not on the comparison. No direct supporting bearing may also
claim to establish a declared analytical conclusion. If independent evidence later
establishes the conclusion, record that separately rather than silently changing its
origin. Direct contradicting bearings on the conclusion are allowed.

With all premises DEMONSTRATED, ASSERTED or INFERRED and outside open conflict, the
answer requires ANALYST_INFERENCE. Its standalone sentence and qualification label
identify the analyst's inference, distinct from the existing INFERRED_FROM_EVIDENCE
wording for direct implementation-based inference. This says only that the reasoning has recorded
evidenced premises, not that they are true or entail the conclusion. The premises'
individual standings and parties remain visible. Missing, merely claimed, suggested
or disputed premises instead require NOT_ESTABLISHED. A contradiction of the conclusion
itself requires DISPUTED. `Acceptance` does not waive these qualifications or repair
a premise. A declared analytical conclusion cannot be named as a question's
`answeredBy`, regardless of standing. This is a narrow structural refusal, not
assurance that the question remains open until answered meaningfully: an unrelated
evidenced premise can still be used to close a question about the conclusion. The
existing question check does not establish relevance between `about` and
`answeredBy`; it also permits a contradicted non-analytical proposition. The
reviewer must check what the proposed answer actually settles.

The premise-support boundary has three less obvious consequences:

- ASSERTED documentation can qualify even when the evidence belongs only to the
  ASKER and the premise is scoped TARGET. This is still the asker's evidence, not
  independent target verification; the premise reading retains that party.
- INFERRED premises qualify, including implementation-based or bounded-search
  readings. Their inference is not converted into observation or demonstration.
- A participant in a resolved conflict can qualify again if its own standing
  meets the support check and no other open conflict restricts it. A resolution
  names a refinement; it does not erase the participants or withdraw their
  bearings, and there is no machine-designated "losing side". A direct
  CONTRADICTS bearing continues to prevent the premise from qualifying.

These are checks of recorded support, not truth, relevance or which interpretation
should prevail. Attaching an unrelated supported premise and a rationale such as
"Because" still passes; the analyst attribution is mandatory, but entailment is
not checked.

`groundingOf` continues to report INFERENCE for a conclusion without direct evidence,
and adds an `analysis` reading containing rationale, premise readings and
`basisSupported`. That boolean is a narrow check over premise support, not a stored
standing or a verdict on the reasoning. `traceOf` adds separate premise traces;
its direct evidence steps remain empty unless evidence contradicts the conclusion.
The analytical trace discloses the conclusion's own grounding and direct evidence
even when that conclusion is absent from the answer, separately from premise support.
Its standing paragraph names the conclusion and any open conflicts involving it.
The inquiry still propagates no standing. Answer wording, analytical attribution,
premise standings and rationale survive both Markdown and HTML in English and Slovenian.

## Limits and review targets

This is one designed witness family. It earns a bounded inquiry feature, not a general
inference calculus. Incorrect mathematics, false assumptions, wrong evidence excerpts
and fabricated reasoning can pass the structure checks. The tests deliberately retain
a false comparison as an unverified analyst claim. An author can also omit `analyses`
and misclassify a bearing; this patch cannot detect meaning from natural-language text.
The unimplemented semantics of chained and mixed DOMAIN/TARGET reasoning are
tracked in `corpus/open-questions.md`, Q62. The current refusals remain in force;
the question does not authorize either feature or a general inference mechanism.

No automatic arithmetic, temporal applicability, institutional authority or independent
verification is claimed. The reviewer should attack those boundaries as well as malformed
references, laundering through DOMAIN premises, self-reference, direct supports, premise
and conclusion contradictions, acceptance, digest changes, and rendering in both languages.
The test and mutation results describe only what ran; independent acceptance review is
still required before downstream adoption.

## Verification record for the initial candidate

The records below describe initial candidate `5b72964`, before the independent
review corrections. They are retained unchanged; later validation does not
retroactively extend their coverage or change their recorded outputs.

Environment: Node.js 24.19.0, npm 11.17.0, Git 2.55.0.windows.3; locked TypeScript
7.0.2 and Vitest 5.0.0. Dependencies were installed with `npm ci`; the lockfile
was not changed. Dependency security was not assessed by this inquiry change.

- [Baseline reproduction](validation/analytical-before.txt) and
  [candidate reproduction](validation/analytical-after.txt), generated by the same
  script and neutral fixture.
- [Full check output](validation/analytical-check.txt): typecheck, tests, corpus,
  catalog and generated examples. The same check stages run with test CLI overrides
  `--maxWorkers=2 --testTimeout=30000`; no repository test configuration changes.
- [Mutation output](validation/analytical-mutations.txt): the existing inquiry
  mutations and the added provenance, premise, closure, digest and delivery mutations.
  The initial run skipped the existing multiline I6/I7 patterns because the source
  checkout used CRLF. After restoring LF in that source file, the
  [targeted rerun](validation/analytical-mutations-repeat.txt) exercises those same
  manifest entries. The two logs together account for every mutation; a no-op is
  not counted as a detected mutation.
- [Bounded mutation verification](validation/analytical-mutations-final.txt) uses
  [this executable record](validation/run-mutations.mjs) and the same tracked
  manifest against `tests/inquiry`. It requires passing unmutated and restored
  suites, records actual assertion failures, and refuses timeout and common process-error
  headers as mutation detections. The independent review identified that this log
  combines executions from before and after the runner's error-classifier change:
  its first block lacks the later `selected` field. It is not a single replay of
  the committed runner. The corrected candidate's full run below supersedes it
  as current mutation verification; the mixed-run record stays available.
- [Verification summary](validation/analytical-verification.json) derives the
  test totals, unique detected mutation ids and reproducibility hashes from those
  runs. The bounded runner was resumed at I6 after its initial error classifier
  mistook quoted document text in an assertion diff for an infrastructure error;
  classification now examines error headers. The next unmutated run verifies
  restoration before continuing. No rejected or skipped execution counts as a kill.

Later full-suite runs encountered default five-second subprocess test timeouts,
first in the pin and inquiry CLI tests and then in the pin test alone after
capping worker concurrency. The [parallel run](validation/analytical-check-parallel-timeouts.txt)
and [capped run](validation/analytical-check-capped-timeout.txt) are retained.
The final run uses a bounded 30-second test timeout with unchanged assertions.
These execution limits are not claims about application performance.

The first full run found only checkout line-ending differences in the frozen
specification-assurance generated examples. Each affected file was compared with
its Git blob; replacing CRLF by LF produced the exact published bytes. Those bytes
were restored from HEAD without regenerating or changing the frozen examples,
and the full check was rerun. On Windows, use `git -c core.autocrlf=false clone`
for a fresh review checkout so exact-byte checks see the published files.

An internal implementation review found and corrected a question-closure bypass:
the old question rule accepts a contradicted proposition, so a contradicted
analytical conclusion could otherwise close a question. Analytical conclusions
are now excluded from `answeredBy` regardless of standing. The review also caught
malformed test inputs that exercised an earlier refusal instead of the intended
guard; those tests now use valid conflict records and specific refusal assertions.
This internal feedback preceded the independent acceptance review and did not
replace it.

## Corrections following independent review

The independent review of `5b72964` accepted the bounded feature with limitations
and identified additional delivery, guidance and test gaps. The
[correction record](review3-corrections.md) maps those findings to the new
ANALYST_INFERENCE qualification, complete analytical trace, strengthened tests,
explicit limits and generated fixtures. The raw evidence standing is unchanged.

[Correction regression](validation/review3-regression.txt),
[the complete bounded mutation run](validation/review3-mutations.txt) and
[focused probes](validation/review3-probes.json) record implementer verification
of the correction candidate. They do not constitute independent reacceptance of
the new revision or authorize downstream adoption. The
[validation index](validation/README.md) distinguishes those runs from the
immutable initial records.

The second independent review accepted `4fb81ba`. Its remaining nonblocking
test gaps and standing-paragraph presentation issue are addressed in the
[bounded follow-up](review3-corrections.md#second-independent-review-and-bounded-follow-up),
with separate review4 validation records. The review3 records remain historical.
