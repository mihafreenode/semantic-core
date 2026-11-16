# Classifying concepts

Load when deciding whether a concept is CORE, EARNED LIBRARY, OPINIONATED PACK, DOMAIN, MACHINERY, CORPUS or UNCLEAR. Definitions are in `corpus/vocabulary.md`.

## The procedure

1. **State the concept without the source project's name for it.** If you cannot, it is probably domain or pack vocabulary.
2. **Find the witnesses.** Executable scenarios in which a sentence becomes false or unsayable without the concept. Not scenarios that merely use the type.
3. **Count unrelated corpora, and families within them.** One corpus establishes a precedent inside its worldview. Two unrelated corpora begin to justify generality. Two scenarios from one world builder are one family, not two witnesses, and a scenario designed to exercise the concept is weak evidence for it unless it contradicted it. Record the concentration honestly; the index derives the numbers from what you record.
4. **Challenge against two substantially different contexts, including one outside the corpus's standpoint.** For a CORE candidate, name two contexts (an operations estate and a billing ledger; a repair shop and a court register) and say what the concept does in each. If it only makes sense in one, it is not CORE. If it is unsayable in a model with no first person, or in a system of record, say so in its known limitations and do not call it CORE without that qualification.
5. **Ask whether an empty model could honestly begin without it.** If yes, it is EARNED LIBRARY at most, however well witnessed.
6. **Ask whether it encodes a stance.** A coherent way of thinking about attention, options, assurance or integration that another product could reasonably reject is an OPINIONATED PACK, however reusable.
7. **Ask whether it is meaning or mechanism.** A resolver, a registry, a renderer, a clock is MACHINERY even when it enforces a semantic rule.
8. **Prefer UNCLEAR over promotion.** When the evidence points two ways, record the question in `corpus/open-questions.md`.

## Worked classifications from the extraction

| concept | classification | why |
| --- | --- | --- |
| a role-qualified subject reference: the three rules | CORE (medium) | identical in operations and billing; a vendor migration scenario and an invoice both need its rules. The fixed triple with `type` in identity is library-grade: reclassification and ownerless referents are unmet (Q13, Q14) |
| authority class: the tiers established / derived / interpretation, and R1 over established inputs | CORE (medium) | held in a domain designed for forecasts and in one with no forecast at all. FORECAST and SIMULATION as classes, and R1's reach into them, are library; the order between them is not defined |
| the source-domain rule: authority is contextual to the proposition | CORE (medium) | discovered independently in both corpora, symmetric across the boundary. The enumeration "owns or observes" is what the corpora met; conferred standing is unwitnessed (Q16) |
| several facts, not one status | EARNED LIBRARY | downgraded from CORE on 2026-09-12: both corpora store the status words of lifecycles they own; what they refuse is a derived summary stored as data |
| attributed values (the type) | EARNED LIBRARY | the rule has two corpora; the type has one, and the other got by without it |
| expectation direction | EARNED LIBRARY (medium) | two first-person corpora for the direction rule; the settlement mechanism is contested; a model with no first person cannot say it |
| the attention register | OPINIONATED PACK | four scenarios, one worldview about human attention that a product with reminders would reject |
| capability fit | OPINIONATED PACK | a stance about progressive, truthfully partial integration |
| a case (work someone owns) | UNCLEAR | one corpus has it, the other did without it |
| orders, routes, machines, invoices, credit notes | DOMAIN | their meaning belongs to the application domain |
| the label-declaring perspective resolver | MACHINERY | a mechanism that makes gaps observable; reusable without being meaning |
| the concept board's test matrix | CORPUS | evidence about how a perspective exposes gaps, not a concept |

## Traps

- Promoting because a TypeScript type is widely imported.
- Promoting because the concept is elegant.
- Flattening a pack into the core because it is useful across several domains; usefulness is not universality.
- Forcing a classification when the honest answer is UNCLEAR.
- Counting two readings of one world as two witnesses, or a story designed to exercise a concept as independent evidence for it.
- Classifying CORE a rule that presupposes the corpus's standpoint (a first person, not a system of record, instants from systems) without saying so; the first extraction did this for six concepts and the review found counterexamples for most of them.
- Stating a mixed classification in the frontmatter's single field without decomposing it in the body: say which part is CORE and which is library.

## Precedents

- `corpus/INDEX.md` for the current classification of every extracted shape and its derived evidence.
- `docs/situation-room-semantic-extraction.md` for the full record, including what was left behind and why.
