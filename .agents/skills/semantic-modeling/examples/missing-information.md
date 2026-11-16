# Missing information

Load when the evidence does not say, or a value the model wants is not there.

## Not every "we do not have this" is the same

Before writing `null`, `undefined`, an empty string or a default, decide *which* absence this is, and say so in the representation. The precedent corpus branched on four kinds; they are a starting vocabulary, not a taxonomy to choose from:

| the situation | what the corpus recorded |
| --- | --- |
| it should exist and does not | missing |
| it exists somewhere and we could not obtain it | unavailable, with a reason |
| it existed and was deliberately disposed of | purged, with when and under which policy |
| it is expected and has not arrived | not yet received, from whom |

Kinds the corpus named and never represented, because no scenario branched on them: not supported (this source cannot answer the question at all) and not applicable (the question does not apply to this subject). Kinds your domain may need that the corpus never met: unmeasured (in science, not a defect), unknown occurrence time (Q17), redacted. Add a kind only when a scenario branches on it, and name it in your model's terms.

## A viewer-relative absence is not a kind of value

"It exists and this viewer may not see it" is a fact about the viewer, not about the value. Stored on the value it is wrong for every other reader. Answer it at read time, for a declared viewer, as the resolver's WITHHELD availability (see `perspective-exposes-a-gap.md`), never as a stored absence. Whether a *derived* thing (a concern raised on restricted evidence) respects visibility scope is an open question the corpus did not settle (Q18).

## Rules

- No default. A default silently re-collapses the kinds into one, which is the failure this distinction exists to prevent. If a consumer needs a value, it fails loudly or shows the absence.
- No normative gloss in the kind. "Missing" does not mean "something is wrong" and "unavailable" does not mean "try again later"; the first is a rule's judgement and the second an integration posture, and both belong to the consumer.
- Never infer a business negative from an integration absence. "Nothing has been sent" is a certain negative only when our own record is complete by construction; "the connector returned nothing" is not "the answer is none".
- Distinguish "the model cannot say this" from "nobody knew this yet" from "this scenario does not build it". They call for a modelling decision, patience, and a fixture change respectively.
- A silence that was never investigated must leave a trace, or it is indistinguishable from one that was. "I could not finish looking" and "I looked and there is nothing to say" are opposite silences.

## Then

If the missing information matters to a decision in the model, it becomes an open question with an authority (see `deciding-when-to-ask.md`). If it does not, record the absence and move on; most of a real estate is legitimately unknown on day one.

## Precedents

- `corpus/precedents/kinds-of-absence.md`
- `corpus/precedents/silence-is-the-product.md`
- `corpus/precedents/capability-required-vs-enhances.md` (for "not claimed" versus "unavailable")
- `corpus/precedents/perspective-declares-labels-not-values.md` (for WITHHELD)
