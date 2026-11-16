# Authority and question routing

Load when an unknown belongs to somebody other than the user, or when you are preparing questions for a workshop, a vendor enquiry or a specialist review.

## Two kinds of authority, kept apart

1. **Authority over a proposition in the model.** A source is authoritative about propositions it has standing over and a claimant about everything else. This decides how a value is *recorded*: as an established fact or as a claim with standing. It is part of the model. The precedent corpus met two sources of standing (owning a state, directly observing it); institutional domains add conferred standing (a court, an auditor, a physician), which no corpus here has witnessed (Q16). Which your domain recognises is a modelling decision to record.
2. **Authority to resolve a question about the model.** A person, role or system whose answer would settle an open question. This decides *whom to ask*. It is part of the project's uncertainty record, not of the model's meaning.

Do not confuse them. The customer is a claimant about whether goods arrived at their dock (the model has no established fact) and the authority on whether they will accept a partial delivery (a decision only they can make).

## Routing an open question

For each open question, name the smallest party that can settle it:

| the question is about | likely authority |
| --- | --- |
| a business rule, a tolerance, an exception the organisation would accept | product owner, operations lead, the customer whose process it is |
| what an external system or SDK actually does or guarantees | the vendor, or the system itself observed under test |
| an architectural boundary, a transaction strategy, what the platform can carry | a senior engineer |
| a contractual or regulatory interpretation, a retention period, a lawful basis | a lawyer, data protection officer, auditor or other qualified specialist |
| a security property, a threat that matters | a security specialist |
| what the words in a document meant to the person who wrote them | that person, if reachable; otherwise the document stays a claim |
| a fact about the world right now | the system of record that owns it, read, not guessed |

An agent is on this list for nothing. Its job is to produce the question.

## Packaging the question

A useful question carries, for its recipient: the scenario that exposed it; the current interpretation the model is running under; the provenance of the evidence involved; the concrete decision or fact required; and what will change in the model, scenarios and perspectives when it is answered. Group questions by recipient. A lawyer should receive the data flow and the specific interpretation needing judgment, not a specification to reconstruct.

## When the answer arrives

It is new evidence with a source, a method (usually manually entered or confirmed) and a capture time. Record it, reconcile the model, regenerate affected scenarios and perspectives, and close or narrow the open question with a note saying what settled it. Do not delete the question; a resolved question is part of why the model looks the way it does.

## Related

- `deciding-when-to-ask.md` for whether to ask at all.
- `corpus/precedents/authority-bounded-by-source-domain.md` for the model-side rule.
- `templates/open-question.md`.
