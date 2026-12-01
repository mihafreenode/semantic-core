# Conferred standing: record witness for Q16, still open

Scope: investigate expressibility, not decide any jurisdiction's procedural law.
Evidence: `tests/inquiry/conferred-standing.test.ts`, the current
`src/reconnaissance/model.ts` evidence licences, `Acceptance`, and `standing`.
This is an analytical assessment over code and a neutral synthetic witness.

## Three referents

An assembly's record says that a motion was adopted and reproduces a participant's
prediction. The generic scenario applies equally to a board or adjudicating body;
it assumes no particular parliament's rules.

| proposition | current representation | what this does and does not establish |
| --- | --- | --- |
| The inspected record exists and contains those words. | OBSERVATION bearing on record content | DEMONSTRATED content at the inspected revision; not authenticity, procedural validity or the truth of every sentence inside |
| The predicted effect will occur. | DOCUMENTATION bearing on the asserted proposition, with the passage anchored separately | ASSERTED; the record's authority over a decision does not establish a forecast |
| The institution adopted the motion by its authorised procedure. | Separate proposition, question about applicable authority and conditions | UNSUPPORTED without a supporting bearing; acceptance can mark it settled but leaves that evidence standing unchanged; the model cannot derive procedural conferral |

These referents can be stored separately without conflating their sentences. But
the *reason* the decision has institutional force cannot be expressed as an
enforced distinction with current primitives. Merely drawing the content
observation's bearing onto the decision makes it DEMONSTRATED. The factory cannot
tell that the bearing exceeded what was observed. The test deliberately asserts
this limitation; it is not a recommended representation.

`Acceptance` records an affirmer, time, basis and note, but its factory checks
CONFIRMED provenance, not whether that source has authority for that proposition
(also Q58). Even a visitor's confirmation marks an unsupported proposition settled.
Replacing procedural conferral with acceptance therefore loses the distinction
between the procedure establishing the institutional fact and a person affirming
our model. Adding more notes preserves an explanation for a reviewer, not a
machine-checkable conferral relation. There is semantic loss for automated
consumers, although a careful human-readable model can preserve the distinction.

## Operational improvement: preserve the distinction in the inquiry

The inquiry method now makes this separation explicit before retrieval:
`.agents/skills/inquiry/method.md`, "Institutional records: content, assertions
and acts". The audit entry point also distinguishes its requirement to obtain
acceptance from someone with standing from the factory's inability to verify
that standing. These are changes to how an inquiry is prepared and reviewed;
no new evidence kind, conferral engine or authority check is implemented.

The fixture exercises both the existing limitation and the protection available
after a careful author keeps the referents apart. In explicit English and
Slovenian inquiries, an unsupported decision remains qualified after a visitor's
acceptance; its question remains open and the qualification survives Markdown
and HTML. A contradicted decision still requires DISPUTED after acceptance.
These checks protect the qualification of recorded uncertainty. They do not
detect a false bearing that has already promoted an institutional claim to
DEMONSTRATED, and they do not validate an affirmer's credentials.

The legacy path without a `language` policy has a weaker contract: an acceptance
by an arbitrary affirmer can exempt an unsupported institutional proposition from
qualification and allow a flat answer. The evidence standing remains UNSUPPORTED,
but that does not prevent the answer from overstating it. This behavior predates
the institutional-record guidance and remains a compatibility limitation. Use
an explicit English or Slovenian policy to preserve required qualifications;
neither policy verifies institutional authority.

The fixture's open authority question remains open because no `answeredBy` is
recorded. This is not a relevance guarantee: the existing factory can accept an
unrelated evidenced proposition as its answer. The reviewer must check whether
the named proposition actually settles the authority question.

An observed record of adoption also leaves a separate proposition about present
effect unsupported. The fixture does not infer that the act is ineffective:
it records the missing evidence of commencement, suspension or reversal as a
question. A disputed procedure and an effective act are not necessarily
contradictory; the applicable rules and their competent interpreters settle
that relationship, not a generic evidence grade.

## Proposal for owner review only — no model extension implemented

If further independent witnesses justify it, investigate an explicit relation
between a conferring rule, an authorised role, a decision act, its subject and
scope, time of effect, conditions and authenticated record. The derived outcome
would say what institutional proposition the act establishes under that rule,
without changing what it establishes about forecasts, facts recited in reasons,
or performance. A record is evidence of an act; it is not automatically the act,
and in some domains publication or registration itself is constitutive. Both
shapes must remain expressible. This is proposed semantics, not a new evidence kind.

Boundaries and counterexamples a future design must survive:

- Unauthenticated copy, draft minutes or press summary versus the authoritative record.
- Proper officer acting outside the subject-matter scope or after authority expires.
- A correct record of an act lacking a required condition, versus an irregular act
  that remains effective pending reversal. Invalidity must not be guessed.
- Adopted decision versus later entry into force, publication, suspension or appeal.
- A motion's reasons and a participant's forecast remain assertions even when the
  operative decision has force.
- A correction or superseding decision preserves earlier records and their temporal reach.

Assurance implications: conferral evidence must not be self-authorising; unknown
conditions stay unknown; competing authority and contested validity stay visible;
there is no general rank of official sources; no authority flows automatically
to all propositions supported by one document. A structural conferral record
would still require source review: recording invented authority in valid fields
cannot be prevented by shape validation alone.

Q16 is not resolved. Settlement needs independent institutional witnesses and
competent domain review of what actually confers authority, its conditions and
effects. The present witness earns a question and refusal tests for future designs,
not a universal rule or an institutional-evidence enum.
