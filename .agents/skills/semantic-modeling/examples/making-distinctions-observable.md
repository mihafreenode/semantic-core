# Making distinctions observable

Load when a semantic distinction sounds important and nothing yet depends on it.

## The question

If this distinction matters, where could we observe the difference? Acceptable answers:

- A scenario that produces a different result, or fails, when the distinction is collapsed.
- A factory that refuses the collapsed form at construction.
- A perspective that renders the two forms differently, and not by colour alone.
- A mutation that collapses the distinction and is killed by a test.

If there is no convincing answer, the distinction does not belong in the model yet. Record it as a candidate in the open questions if you expect a scenario to force it.

## Worked precedents

- **Kinds of absence.** The difference between "waiting for the signature" and "the signature is missing" is observable: a purge test shows `purged`, a paused clock returns `unavailable` with a reason, and there is no default that would collapse them. Without the `requireKnown` refusal the distinction would be prose. The counter-case: "this viewer may not see it" was a kind of absence with no viewer on it, so nothing could observe the difference between one viewer and another; it was moved to the read-time resolver.
- **Predicates nobody consumes.** The kernel carried `isDefeasible`, `describesReality`, `isDeed` and `introducesWorldInformation`; only their own tests called them, and one of them contradicted a library factory. A mutation flipping any of them was "killed" only by a test restating its name. They were removed on 2026-09-12; the distinctions they named stay in the documentation until something depends on them.
- **Origin is fixed per event type.** If a type seems to need two origins, the observable consequence is two types. `OutboundDispatched` and `DeliveryReceiptReceived` describe one message and are two events.
- **Deferral suppresses repetition, not material change.** Observable as a briefing that returns an item to active when the underlying concern worsens *and* something moved since the snapshot it was deferred against. Either conjunct alone produces a visibly wrong screen.
- **A route has no "delayed" state.** Observable because the renderer has no field to compose "Delayed (resolved)" from; a failed stop and a resolved concern render as two things.
- **"Everything else is fine" has to be earned.** Observable as a briefing factory that throws when a must-see item is omitted and the closing claim is kept.

## From guidance to machinery

When a distinction has an observable consequence in one scenario, ask whether the check can become deterministic: a refusal in a factory, a type that cannot express the collapsed form, a schema constraint, an architecture test over the source tree. The determinism lint and the revival seam test in this repository are examples: what began as "do not call `Date.now()`" and "do not cast to `Attributed`" became tests that scan the code. A guard should also guard itself: a test that a lint would catch a planted violation, so a pattern that silently stops matching does not report success.

## Anti-patterns

- A distinction carried only by a comment or a naming convention.
- Two enum values that every consumer treats identically.
- A field added because a diagram had a box for it.

## Precedents

- `corpus/precedents/kinds-of-absence.md`
- `corpus/precedents/several-facts-not-one-status.md`
- `corpus/precedents/attention-facts-are-independent.md`
- `corpus/precedents/omission-may-not-close-over.md`
