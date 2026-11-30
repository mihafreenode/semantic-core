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
| The institution adopted the motion by its authorised procedure. | Separate proposition, question about applicable authority and conditions | UNSUPPORTED until there is a justified bearing or human acceptance; the model cannot derive procedural conferral |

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
