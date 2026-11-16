/**
 * No bare predicates.
 *
 * The system knows *"the driver reported customer closed"*, never *"the
 * customer was closed"*. A value that asserts something about the world must
 * carry who asserted it and what that licenses you to conclude.
 *
 * `Attributed<T>` is how that is said in types. It is **not** a wrapper for
 * everything. Wrapping a case id or a row count in provenance produces noise,
 * and noise is how the distinction dies. Wrap a value when a reasonable
 * person could ask "says who?" and the answer would change what they do:
 *
 *   wrap        a contract amount, a requested delivery date, a projected
 *               completion, a commitment status, a classification
 *   leave bare  identifiers, counts, timestamps of records we wrote
 *               ourselves, enum values chosen by our own code
 *
 * Classification: EARNED LIBRARY, single corpus. Situation Room uses it
 * throughout; ledger-lab deliberately did not copy it, because its first
 * stories carried attribution on events and projections instead and no
 * sentence became dishonest without the wrapper. The *rule* (no bare
 * predicates) has two corpora of witnesses; this *type* has one.
 * See corpus/precedents/no-bare-predicates.md.
 */

import type { AuthorityClass } from "../kernel/authority.js";
import type { Provenance } from "../kernel/provenance.js";

/**
 * Phantom brand: a compile-time marker with no runtime representation, so an
 * `Attributed<T>` serialises as the three fields that matter and nothing else.
 */
declare const ATTRIBUTED: unique symbol;

export interface Attributed<T> {
  readonly value: T;
  readonly authority: AuthorityClass;
  readonly provenance: Provenance;
  readonly [ATTRIBUTED]?: true;
}

/**
 * Runtime identity, kept module-private.
 *
 * A brand carried as a property could be copied onto any object literal. This
 * registry cannot be reached from outside the module, so `isAttributed` really
 * does mean "went through `attribute` and passed the consistency checks".
 */
const attributedValues = new WeakSet<object>();

/** The only constructor. */
export function attribute<T>(
  value: T,
  authority: AuthorityClass,
  source: Provenance,
): Attributed<T> {
  assertConsistent(authority, source);
  const result: Attributed<T> = { value, authority, provenance: source };
  attributedValues.add(result);
  return result;
}

/**
 * Authority and method are independent axes, but not every pairing is
 * coherent. These are the two that would quietly destroy the distinction:
 *
 *  - an INFERRED value is a belief; calling it an AUTHORITATIVE_FACT is
 *    exactly the "correlation becomes certainty" failure the rule exists
 *    to prevent;
 *  - a DERIVED_FACT claims reproducibility, which an inference cannot offer.
 *
 * EXTRACTED is deliberately not refused as a fact. Situation Room's extracted
 * email references establish a reference and not a fact; an OCR of a printed
 * laboratory report establishes the fact. The kernel once carried a predicate
 * (`isDefeasible`) that called extraction defeasible while this factory
 * accepted it as a fact; the predicate had no consumer and was removed.
 */
function assertConsistent(authority: AuthorityClass, source: Provenance): void {
  if (source.method === "INFERRED" && authority === "AUTHORITATIVE_FACT") {
    throw new Error(
      "An INFERRED value cannot be an AUTHORITATIVE_FACT. " +
        "Record what was inferred and by which model, not that it is settled.",
    );
  }
  if (source.method === "INFERRED" && authority === "DERIVED_FACT") {
    throw new Error(
      "An INFERRED value cannot be a DERIVED_FACT. " +
        "DERIVED_FACT claims deterministic reproducibility; use FORECAST or " +
        "AI_INTERPRETATION.",
    );
  }
}

export function isAttributed(candidate: unknown): candidate is Attributed<unknown> {
  return typeof candidate === "object" && candidate !== null && attributedValues.has(candidate);
}

/**
 * Read the value, deliberately verbosely.
 *
 * There is no implicit unwrap and no `valueOf`. Reaching the value should be
 * a visible act, so that code which drops the attribution is visible in review.
 */
export function valueOfAttributed<T>(attributed: Attributed<T>): T {
  return attributed.value;
}
