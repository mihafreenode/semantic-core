# Premature abstraction

Load when two things look the same and you want one type, or when a concept seems general enough to promote.

## The default is to wait

Two concrete concepts that arrived at one shape from unrelated stories are *evidence about the shape*. Merging them destroys exactly that evidence. Keep them apart, record the resemblance as a candidate pattern, and let a third case either repeat the shape or break it. The third case usually differs in precisely the way that would have broken the premature abstraction.

## Worked precedent

ledger-lab found that applying a payment to an invoice and attributing a customer's complaint to a billed item had the same five parts: an outside thing, our subject, an author, an authority class, a reason. It did not merge them. The third story, a credit note, had the same parts and differed in one respect: the issuing act itself placed it, with no separate ceremony. A shared `Placement` type built after two witnesses would have imposed a ceremony the business does not recognise on the third. See `corpus/precedents/placement-requires-standing.md`.

Situation Room found that a decision somebody owes, a return time maintenance owes us, and an update we owe a customer are three wrappers over one existing mechanism (an expectation with a direction). It reused the mechanism and refused a fourth concept for a fourth audience. Then it *declined* to generalise the machine's missing return-time notification into the same mechanism merely because the shape matched, because the direction was opposite and the discharging act different, and recorded that as a finding. See `corpus/precedents/expectation-direction.md`.

## Questions before merging

- Which concrete sentence becomes impossible or dishonest with two types instead of one? No sentence, no merge.
- Do the two differ in who may author them, what settles them, or what direction they point? Any difference is a reason to wait.
- Would the merged type need a `kind` field to keep behaving differently? Then it is two types with a shared shape, and the shape can be a pattern in the corpus without being a type in the code.
- Is the resemblance in the *names* (`eta` and `eta`) or in the *shape of the situation* (a third party's statement that may later be withdrawn)? Only the second transfers.

## Questions before promoting to the core

- Does the meaning survive removal of the domain and product assumptions that produced it?
- Is there a witness in an unrelated corpus, or only many uses in one?
- Is the evidence usage (a type imported widely) or semantics (a scenario that becomes false without it)? Import fan-in is implementation evidence.
- Could a new, empty model honestly begin without it? If yes, it is library at most.

## Anti-patterns

- A universal base type ("everything is a Thing with relations").
- A vocabulary that must grow when a customer buys a product.
- A derived figure summarising "the ways X can move": it stops being true the moment a story adds a way.
- Classification for its own sake ("the registry contains examples of all three kinds").

## Precedents

- `corpus/precedents/placement-requires-standing.md`
- `corpus/precedents/expectation-direction.md`
- `corpus/open-questions.md` (Q2, Q3, Q7 are recorded merges that were declined)
