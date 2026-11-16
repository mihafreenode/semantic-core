# Scenario design

Load when writing or reviewing a scenario.

## What a scenario is

A deterministic world and everything it produced: the sequence of things that happened (with who said so, how we learned it, and when), read at a moment. Same inputs, same world, byte-identical output. The scenario supplies the time and the identifiers; nothing in the model consults a clock or a random source.

## What a good scenario does

- **Forces or witnesses a distinction.** Its sentence becomes false or unsayable without some concept. Write that sentence first.
- **Can fail.** A fixture-supplied answer cannot be wrong and proves nothing. A small deterministic rule can be wrong, which is the whole value.
- **Is quiet when it should be.** A routine scenario that produces no alarm is not a weak scenario; it is the proof that the model does not cry wolf. Count what stayed silent.
- **Is awkward in one specific way.** Information arrives late. A party changes its mind. An external system refuses. Two things happen at once. The payment arrives *before* anything is wrong, so the concern is born after it and has nothing to have improved from. The contested item is the third of three, and two items cost the same, so no shortcut works.
- **Crosses a boundary when the domain has one.** In a first-person model: our deed versus their receipt, our request versus their record. In a model with no first person (a register, a marketplace, a trial), the boundary to cross is between the parties the model records, and "our deed" is not a sentence it can say.
- **Names its capability needs honestly.** What it *requires* (without which the story is impossible or dishonest) versus what merely *enriches* it. A value being present in the fixture is not a requirement.
- **Replays to a moment if anything about the past matters.** A scenario that cannot be rebuilt at an earlier moment cannot host a perspective there, and should say so rather than fake it.

## Reviewing a scenario

- Which precedent(s) does it witness? Add it to their frontmatter, or explain why it witnesses none. Register its world-builder family and whether it was designed to exercise a concept in the source's frontmatter, so the index does not count two readings of one world as two witnesses.
- Does it introduce a concept? Then it is the forcing scenario and must say what sentence forced it.
- Does it borrow a Situation Room concept without an independent reason? Remove the concept and see whether the scenario still makes sense.
- Would a mutation of the rule under test change the output? If not, the scenario is decoration.
- Is anything nondeterministic? Then it is not reproducible and cannot be compared across runs.

## The scenario card

A scenario that reads evidence (a reconnaissance fixture, a pack case, a normative fixture, an inquiry witness) states, in its header or its `shows`, the following. Each item is one line; a scenario that cannot fill one of them is usually decoration.

1. **The propositions and their referents.** What each sentence is about: an act, a state, a document's content, a person's word, an outcome of use. Two sentences about two referents are two propositions, however alike they read.
2. **The evidence bearing on each, and what its kind licenses.** Documentation asserts, a test or an observation demonstrates, an artefact implements, a person claims, a name suggests. Say what each artefact read or ran, because that is as far as its bearing may reach.
3. **The expected independent standings.** One per proposition, derived, never written: DEMONSTRATED beside CONTRADICTED beside UNSUPPORTED is a normal reading, not a fault.
4. **The relation between the propositions, if any.** A requirement that supports an outcome, a member of a population, a claim about a record: a relation is itself a proposition with its own standing, and no standing crosses it.
5. **The forcing sentence.** What the model must be able to say, and which concept or distinction it becomes unsayable without.
6. **The forbidden inference.** What the evidence must not let the model say: a pass read as the property, a sample read as the population, a requirement met read as its purpose achieved, a document read as a practice.
7. **Whether a `Conflict` should exist.** Two propositions that cannot both hold are a conflict; a rule beside a practice, a requirement beside an outcome, a test beside its result are not.
8. **The nearby wrong model.** The plausible modelling move the scenario is written to catch, stated so that a reader can check the scenario would fail if it were made: a bearing drawn one proposition too far, a leaf of the wrong chain inside a term, a quantified proposition on a sample's evidence. Where the machinery does not refuse the wrong move, assert what it reads as a LIMITATION, so that a later change announces itself.

The card is not a template to fill for its own sake. Its value is item 6 and item 8: a scenario that names no forbidden inference and no wrong model tests nothing that a mutation could not test better. `tests/packs/boundaries.test.ts` and `tests/reconnaissance/boundaries.test.ts` carry the card in each describe.

## Adversarial scenarios

Write some scenarios to break the model rather than to exercise it: the case where the abstraction should not hold, the domain where the rule points the other way, the accumulation where a single-event assumption lies. ledger-lab exists because Situation Room's authors wanted their kernel attacked from an unrelated domain; the half-paid invoice broke stored satisfaction on the first story. That is the scenario doing its job.

## Precedents

- `corpus/sources/situation-room.md` and `corpus/sources/ledger-lab.md` list every registered scenario and what it is about.
- `corpus/precedents/silence-is-the-product.md`
- `corpus/precedents/record-time-vs-occurrence-time.md`
- `corpus/precedents/capability-required-vs-enhances.md`
