# Preserving provenance

Load when a value, link or classification is about to be stored without saying where it came from.

## The test

Could a reasonable person ask "says who?" about this value, and would the answer change what they do? If yes, the value carries who supplied it, how it was produced, when we learned it, and what it licenses us to conclude. If no (an identifier, a count, a timestamp we wrote ourselves, an enum our own code chose), leave it bare. Wrapping everything produces noise, and noise is how the distinction dies.

## The questions the corpora separated

| question | answered by | example | standing |
| --- | --- | --- | --- |
| how do we know? | provenance: source, method, method version, captured at, basis | supplied by the ERP; extracted from an email; derived by rule v3 from these two facts | the shape and the version rule have two corpora; the method vocabulary is one lineage's and closed (Q19) |
| what does it license? | authority class | established; derived; a forecast; a counterfactual; an interpretation | the tiers established / derived / interpretation have two corpora; forecast and simulation one; whether "a third party's observation" belongs on this axis is open (Q9) |
| what kind of occurrence produced it? | the event's origin | a person acted; a device sensed; our system concluded; our system did; a third party reported | library, two corpora, and it presupposes a first person whose system and whose third parties these are |

They vary independently in the corpora. A value the simulator generated to stand in for the outside world is an established fact inside the scenario. A value our code computed can be an observation (the machine vibrated above threshold, sensed) or a derivation (references extracted from an email we already had). Whether your model needs all three axes is a question for its scenarios; a model with no events has no origin, and a model with no first person has no "our system".

## Rules that should be machinery, not guidance

- A derived or inferred value names the version of the rule or model that produced it. "A rule computed this" is not an explanation without naming the rule.
- An inferred value may not be recorded as an established or derived fact.
- A derived value is never more authoritative than its weakest input, where the classes are comparable. The kernel does not order a forecast against a simulation.
- Nothing is recorded before it happened, on one clock; a domain with two clocks has a question the corpus did not answer (Q17).
- When a raw source is purged, provenance says so; the derived fact outlives it honestly.

In this repository these are factory refusals in `src/kernel` and `src/library`, with tests and mutations. A new model should reproduce them as refusals in its own machinery rather than as reminders. One rule the machinery cannot reach: a projector that consumes another projection without declaring it defeats the weakest-input rule, and only the projector's author can prevent that.

## What provenance does not say

What an extracted value licenses. An extracted email reference establishes a reference; an extracted laboratory result establishes the fact. The method says how; the authority class says what it licenses; do not let one decide the other.

## Where provenance goes on a perspective

Every displayed business value can answer "why?" by naming its source and class, and every derived number by naming its rule, inputs and evidence to open. A perspective that cannot show this for a field has found a gap: missing provenance, to be recorded, not filled.

## Precedents

- `corpus/precedents/provenance-source-and-method.md`
- `corpus/precedents/authority-class-and-strength-order.md`
- `corpus/precedents/no-bare-predicates.md`
- `corpus/precedents/record-time-vs-occurrence-time.md`
