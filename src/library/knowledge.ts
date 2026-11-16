/**
 * Not every absence is the same absence.
 *
 * `null` is the single most common way a semantic model degrades. A signature
 * we have not received yet and a photograph whose raw source was purged are
 * different operational situations that both render as a dash the moment
 * they share a representation.
 *
 * The kinds below are a library vocabulary, not a fixed taxonomy. Four are
 * facts about the world or about our record of it. A fifth, INACCESSIBLE
 * ("it exists and this viewer may not see it"), was here until 2026-09-12 and
 * was moved out: it is a fact about a *viewer*, it carried no viewer, and so
 * a stored INACCESSIBLE was wrong for every other reader who might see it.
 * The viewer-relative answer belongs to a read-time resolver for a declared
 * viewer, which is the WITHHELD availability recorded in corpus/vocabulary.md
 * and classified as machinery. Whether concerns raised on restricted evidence
 * respect visibility scope is the question underneath (corpus/open-questions.md,
 * Q18). Situation Room keeps its own INACCESSIBLE locally; two further kinds
 * its integration boundary names (not supported, not applicable) no scenario
 * has forced.
 *
 * Classification: EARNED LIBRARY, single corpus. Situation Room branches on
 * these distinctions (`failed-delivery-after-purge`, `agent-cannot-finish`,
 * the not-yet-received signature in `external-signature`). ledger-lab noticed
 * two further kinds of not-knowing in its disputed-line story and carried
 * them as prose, because nothing there branched on the difference.
 * See corpus/precedents/kinds-of-absence.md.
 */

import type { Instant } from "../kernel/time.js";
import type { SubjectRef } from "../kernel/refs.js";

export type Absence =
  /** It should exist and does not. Whether that is wrong is a rule's judgement, not this kind's. */
  | { readonly kind: "MISSING" }
  /** It exists somewhere, and we could not obtain it. */
  | { readonly kind: "UNAVAILABLE"; readonly reason?: string }
  /** It existed and was deliberately disposed of under a retention policy. */
  | { readonly kind: "PURGED"; readonly purgedAt: Instant; readonly policy?: string }
  /** Expected, not yet arrived; optionally from whom. */
  | { readonly kind: "NOT_YET_RECEIVED"; readonly expectedFrom?: SubjectRef };

export type Knowledge<T> = { readonly kind: "KNOWN"; readonly value: T } | Absence;

export const known = <T>(value: T): Knowledge<T> => ({ kind: "KNOWN", value });

export const missing = (): Absence => ({ kind: "MISSING" });

export const unavailable = (reason?: string): Absence =>
  reason === undefined ? { kind: "UNAVAILABLE" } : { kind: "UNAVAILABLE", reason };

export const purged = (purgedAt: Instant, policy?: string): Absence =>
  policy === undefined ? { kind: "PURGED", purgedAt } : { kind: "PURGED", purgedAt, policy };

export const notYetReceived = (expectedFrom?: SubjectRef): Absence =>
  expectedFrom === undefined
    ? { kind: "NOT_YET_RECEIVED" }
    : { kind: "NOT_YET_RECEIVED", expectedFrom };

export function isKnown<T>(
  knowledge: Knowledge<T>,
): knowledge is { kind: "KNOWN"; value: T } {
  return knowledge.kind === "KNOWN";
}

export function isAbsent<T>(knowledge: Knowledge<T>): knowledge is Absence {
  return knowledge.kind !== "KNOWN";
}

/**
 * Read a known value, or fail loudly.
 *
 * There is no `orElse` / `orDefault` helper, and that is deliberate: a default
 * silently re-collapses the kinds of absence into one, which is the exact
 * failure this module exists to prevent.
 */
export function requireKnown<T>(knowledge: Knowledge<T>, what: string): T {
  if (!isKnown(knowledge)) {
    throw new Error(`${what} is not known: ${knowledge.kind}`);
  }
  return knowledge.value;
}
