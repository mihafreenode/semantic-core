# A perspective exposes a model gap

Load when a generated screen, schema, contract or document wants something the model cannot say.

## The rule

A gap is an output, not a failure to finish the perspective. Do not fill it in the perspective. Do not change the model to make the screen look finished. Report it, classify it, attribute it to the scenarios that hit it, and leave it visible.

## Four availabilities

When a perspective asks the model for a label at a moment, the answer is exactly one of:

- **resolved**: the model says this, at this moment, with an authority class attached;
- **not yet**: the model can say this, and nobody knew it yet at this moment;
- **missing**: nothing in the model, in any scenario, ever says this; a gap;
- **withheld**: a presentation judgement (this audience should not see it) that the model does not enforce, marked as unenforced.

Collapsing not-yet into missing invents gaps at every early frame. Collapsing the other way leaks the ending into the beginning. Collapsing withheld into either claims an access rule the model does not have.

## Two different absences that look like one

A label that resolves nowhere in *this* scenario but resolves in another is a **fixture gap** (this world does not build the thing that would say it). A label that resolves in *no* scenario is a **modelling gap**. Printing them as one list sends fixture gaps to the modelling table.

## Classify the gap

| kind | meaning | who decides next |
| --- | --- | --- |
| missing domain fact | nothing records this about the world | a modelling decision, possibly a question for a domain authority |
| missing semantic projection | the facts exist; no derivation produces the answer | a modelling decision |
| missing provenance | the value exists; its source is not recorded | a modelling decision |
| missing authorization rule | who may see or do this is not modelled | model review, possibly a security or legal question |
| missing temporal reconstruction | the model cannot be rebuilt at an earlier moment | a scenario fixture decision |
| presentation only | no model change; recorded so it is not mistaken for one | the perspective |

Give the gap a status as a declared field (open, narrowed, closed, by design), because a register that records its own resolution in prose stops being true a few iterations later.

## Promotion

Rank open gaps by how many independent scenarios hit them. One instance is a wish; the same shape from three unrelated scenarios is the evidence a single instance cannot supply. Situation Room's `Decision` concept arrived this way: three scenarios' screens wanted "who decided, what, when, under what authority, why", and the wireframes rendered the hole rather than inventing it until a modelling decision closed the gap.

## What the perspective may do instead

Render the declared label as missing, in words. Compose headlines only from labels that resolve. Describe an alternative branch as described-only, never promote it to executable. Record what it deliberately did not invent (a historical baseline, a severity ranking, a connected causation) so nobody mistakes restraint for oversight.

## Precedents

- `corpus/precedents/perspective-declares-labels-not-values.md`
- `corpus/precedents/decision-judged-at-the-time.md` (a concept that a perspective's gap produced)
- `corpus/vocabulary.md` (gap kinds, statuses, availabilities)
