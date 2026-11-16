---
id: no-bare-predicates
title: An attributed value carries who asserted it and what that licenses
shape: concept
classification: EARNED_LIBRARY
confidence: medium
witnesses:
  - situation-room/failed-delivery
  - situation-room/external-signature
  - situation-room/machine-failure
related:
  - authority-bounded-by-source-domain
  - provenance-source-and-method
  - authority-class-and-strength-order
sources:
  - ecosystem-lab/src/kernel/attributed.ts
  - ledger-lab/src/kernel/kernel.ts (header: what was not copied)
---

## Shape

`Attributed<T> = { value, authority, provenance }`, constructed only through a factory that refuses incoherent pairings (an INFERRED value may not be an AUTHORITATIVE_FACT or a DERIVED_FACT) and whose runtime identity cannot be forged with an object literal. Reading the value is a visible act; there is no implicit unwrap.

## Meaning

The *rule* is broader than the type: no stored field asserts something about the world without naming who said so and what that licenses. The type is one way to say it. Not everything is wrapped; identifiers, counts and our own timestamps stay bare, because noise is how the distinction dies.

## Witnesses

- `situation-room/failed-delivery`: the requested delivery date, the commitment window and the claim standing are attributed; the delivery identifier is not.
- `situation-room/external-signature`: a contract amount supplied by the CRM is an AUTHORITATIVE_FACT; a classification inferred from an email body may be an AI_INTERPRETATION and never a fact.
- `situation-room/machine-failure`: an extended due moment after a paused clock is re-attributed as a DERIVED_FACT with the arithmetic named, because claiming the contract supplied the new date would be a bare predicate.

## Observable consequence

A parsed JSON object with the right three fields is not attributed; only a value that went through the factory is. A test that forges one fails. A view can always answer "says who?" for any displayed business value.

## Invariants

- INFERRED + AUTHORITATIVE_FACT is refused; INFERRED + DERIVED_FACT is refused.
- `isAttributed` is true only for factory-constructed values.
- Persisted values are revived through the factory, never cast.

## Deliberate negative space

- Not a wrapper for everything. Situation Room's guidance lists what to wrap and what to leave bare.
- No `valueOf` or implicit coercion.

## Evidence concentration

One corpus. ledger-lab explicitly did **not** copy this type: its first stories carried attribution on events and projections and no sentence became dishonest without the wrapper. The underlying rule has two corpora (see `authority-bounded-by-source-domain`); the type has one.

## Known limitations

- The factory refuses two pairings (INFERRED as a fact or a derivation) and accepts EXTRACTED as an AUTHORITATIVE_FACT. Until 2026-09-12 the kernel also carried `isDefeasible`, which called EXTRACTED defeasible; kernel and library disagreed about what extraction licenses, and the kernel predicate had no consumer. It was removed: what an extracted value licenses is the caller's decision, recorded in the authority class.
- The WeakSet identity trick is a runtime mechanism, not a semantic property; a different implementation language would need another way to say "passed the checks".
- Situation Room's own persistence had to add a revival seam (factories on the way back from rows) to keep the guarantee honest; that is machinery a consumer must reproduce.

## Classification

EARNED LIBRARY, medium confidence. The rule it enforces (`authority-bounded-by-source-domain`) is CORE in its contextual form; the type that enforces it has one corpus of witnesses, three designed stories in three families, and one corpus that got by without it. A new model should state the rule and adopt the type only when a scenario's value would otherwise be stored bare.

## Sources

- `ecosystem-lab/src/kernel/attributed.ts`; `ecosystem-lab/tests/kernel/attribution.test.ts`
- `ecosystem-lab/AGENTS.md`: "No bare predicates"
- `ledger-lab/src/kernel/kernel.ts` header, listing `Attributed<T>` among concepts deliberately not copied
