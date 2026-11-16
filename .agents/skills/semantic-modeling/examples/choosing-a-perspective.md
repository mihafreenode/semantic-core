# Choosing a perspective

Load when deciding which perspective to generate next, or when building a new kind of perspective.

## What a perspective is

A deliberately incomplete representation of the semantic model for a particular audience or engineering concern: a clickable sketch for a user, an executable relational schema for a database developer, an API contract for an integration engineer, a scenario timeline for a domain expert, a compiling sketch for a technology stack, a document for a reviewer. It preserves the meaning relevant to its audience, uses that audience's real tools where practical, makes information loss visible, and never becomes a source of truth.

## Choosing the next one

Pick the perspective most likely to produce **useful disagreement** about the part of the model you are least sure of:

| you are unsure about | generate | who will object |
| --- | --- | --- |
| whether the actions and interruptions make sense to the people doing the work | a clickable low-fidelity sketch per scenario moment | a user or UX reviewer |
| whether relationships and lifecycles are right | an executable relational schema loaded with a scenario | a database developer |
| whether events and identities are unambiguous across a boundary | an API or event contract that validates | an integration engineer |
| whether the story is realistic | a scenario timeline with who said what and when | a domain expert |
| whether the rules are complete | a compiling type sketch and the scenario as tests | a developer or an agent |

A dead screen in a real target environment can reveal more than a paragraph describing what the screen might someday contain. For the sketch itself, what it preserves and drops, how alternatives are explored and how it is reviewed, see `wireframe-perspective.md`.

## Building a new kind of perspective

1. Name the audience or concern and what they must be able to do with it (query it, compile it, click it, validate it).
2. Decide what the perspective preserves and what it drops, and make the loss visible on the artefact itself.
3. Declare, never fabricate. A perspective asks the model for labels and receives values with their authority; what the model cannot say is rendered as a gap, not invented. See `perspective-exposes-a-gap.md`.
4. Carry every epistemic distinction by a label, heading or sentence, never by colour alone. A forecast band must not be paintable like a plan.
5. Keep it low fidelity while it is an exploration; a polished surface invites acceptance instead of argument.
6. Make it self-contained and reproducible: two builds byte-identical, no external dependencies a reader from a zip would miss.
7. Prove the completion criterion: deleting every artefact of the perspective changes nothing in the executable model.

## Do not generate the architecture by accident

A relational perspective is not the production schema; a type sketch does not fix aggregate boundaries; an API perspective does not settle deployment or authentication. Say so on the artefact. Stopping one level before architecture is the point.

## Precedents

- `corpus/precedents/perspective-declares-labels-not-values.md`
- `corpus/precedents/projection-explains-itself.md` (what every derived value must be able to show)
- `docs/inspection-site.md` (the plan for this repository's own generated site)
