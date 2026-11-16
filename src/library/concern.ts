/**
 * A concern: a condition that warrants attention, and its lifecycle.
 *
 * Two things are kept apart, and the whole deduplication story depends on it:
 *
 *   concern identity   what problem are we talking about?
 *   evidence snapshot  what did we know about it at this evaluation?
 *
 * Identity is stable while evidence evolves. An amount corrected from 84k to
 * 82k, still over the mandate, is the same concern with different evidence,
 * not a new one. An invoice at 28k outstanding and later at 8k outstanding is
 * the same overdue problem, not two.
 *
 * Identity is deliberately **not** a hash of the evidence set, nor prose, nor
 * a timestamp. It is the small set of business dimensions that make the
 * concern the same concern, formatted readably so a human debugging a
 * duplicate can see why two things collided.
 *
 * The lifecycle compares a concern against *its own last evaluation*. That is
 * a different question from whether the underlying subject is better off than
 * it once was, and the two must not be conflated (ledger-lab's half-paid
 * invoice is the witness: the concern is born after the payment, so it has
 * nothing to have improved from).
 *
 * The lifecycle invariants are enforced, not described. Until 2026-09-12 the
 * transition functions were unguarded setters, so a RESOLVED concern could be
 * worsened (REOPENED through the back door) and IMPROVED could be recorded
 * with nothing moved; the adversarial review probed both. Now a RESOLVED
 * concern accepts no further transition, and WORSENED and IMPROVED require a
 * snapshot that moved.
 *
 * Classification: EARNED LIBRARY, two corpora. The identity/snapshot split and
 * the five lifecycle states are the same in Situation Room and ledger-lab,
 * including under two coexisting concerns on one subject. The identity is
 * not identical: ledger-lab's has no `affects` and its key has three segments,
 * because nothing in an invoice story ties a concern to a separate
 * commitment. Acknowledgement (an attention fact that resolves nothing) and
 * `arisesFrom` (one concern growing out of another) are single-corpus
 * additions and are deliberately not here; see the attention pack precedents.
 * See corpus/precedents/concern-identity-vs-evidence.md.
 */

import type { Instant } from "../kernel/time.js";
import type { SubjectRef } from "../kernel/refs.js";
import { formatSubjectRef } from "../kernel/refs.js";

export interface ConcernIdentity {
  readonly concernType: string;
  readonly primarySubject: SubjectRef;
  /** Why it is a concern: the constraint or cause at issue. */
  readonly cause?: string;
  /** The obligation or commitment at stake, when one is. One corpus needed this. */
  readonly affects?: SubjectRef;
}

/** A readable, deterministic key. Not a hash: a collision has to be diagnosable. */
export function concernKey(identity: ConcernIdentity): string {
  return [
    identity.concernType,
    formatSubjectRef(identity.primarySubject),
    identity.cause ?? "-",
    identity.affects === undefined ? "-" : formatSubjectRef(identity.affects),
  ].join("|");
}

export function sameConcern(left: ConcernIdentity, right: ConcernIdentity): boolean {
  return concernKey(left) === concernKey(right);
}

/**
 * Lifecycle of the condition.
 *
 * WORSENED and IMPROVED exist because some evidence is *ordered*: "still bad"
 * and "worse than when you last looked" are different facts, and a planner
 * who acknowledged a 20-minute risk deserves to hear about a 74-minute one.
 * REOPENED is absent: no scenario in either corpus has produced a condition
 * that came back after being resolved, and the factories below refuse to
 * reach it by accident.
 */
export const CONCERN_LIFECYCLES = [
  "NEW",
  "ONGOING",
  "WORSENED",
  "IMPROVED",
  "RESOLVED",
] as const;
export type ConcernLifecycle = (typeof CONCERN_LIFECYCLES)[number];

/**
 * The minimal comparable values for one concern type.
 *
 * Deliberately not a copy of the business record. Only what determines whether
 * anything materially changed belongs here; everything else is referenced.
 */
export type EvidenceSnapshot = Readonly<Record<string, string | number | boolean>>;

export interface Concern {
  readonly key: string;
  readonly identity: ConcernIdentity;
  readonly lifecycle: ConcernLifecycle;
  readonly firstRaisedAt: Instant;
  readonly lastEvaluatedAt: Instant;
  readonly snapshot: EvidenceSnapshot;
  readonly resolvedAt?: Instant;
}

export function raiseConcern(
  identity: ConcernIdentity,
  snapshot: EvidenceSnapshot,
  at: Instant,
): Concern {
  return {
    key: concernKey(identity),
    identity,
    lifecycle: "NEW",
    firstRaisedAt: at,
    lastEvaluatedAt: at,
    snapshot,
  };
}

function refuseIfResolved(concern: Concern, transition: string): void {
  if (concern.lifecycle === "RESOLVED") {
    throw new Error(
      `Concern ${concern.key} was resolved at ${concern.resolvedAt} and cannot be ${transition}. ` +
        `A condition that comes back after resolution has no lifecycle state here (REOPENED does ` +
        `not exist); the scenario that produces one is the scenario that would earn it.`,
    );
  }
}

function refuseIfUnmoved(concern: Concern, snapshot: EvidenceSnapshot, transition: string): void {
  if (!snapshotChanged(concern.snapshot, snapshot)) {
    throw new Error(
      `Concern ${concern.key} cannot be ${transition} on an identical snapshot. ` +
        `${transition.toUpperCase()} asserts that the evidence moved; if nothing moved, the ` +
        `evaluation is ONGOING.`,
    );
  }
}

/** The condition moved against us. Refused on a resolved concern or an unmoved snapshot. */
export function worsenConcern(concern: Concern, snapshot: EvidenceSnapshot, at: Instant): Concern {
  refuseIfResolved(concern, "worsened");
  refuseIfUnmoved(concern, snapshot, "worsened");
  return { ...concern, lifecycle: "WORSENED", lastEvaluatedAt: at, snapshot };
}

/** The condition moved in our favour, without going away. Refused on a resolved concern or an unmoved snapshot. */
export function improveConcern(concern: Concern, snapshot: EvidenceSnapshot, at: Instant): Concern {
  refuseIfResolved(concern, "improved");
  refuseIfUnmoved(concern, snapshot, "improved");
  return { ...concern, lifecycle: "IMPROVED", lastEvaluatedAt: at, snapshot };
}

/**
 * Record that it was looked at again and nothing needs saying.
 *
 * The snapshot may differ: whether a movement is material enough to be
 * WORSENED or IMPROVED is a per-type threshold the corpora never settled
 * (corpus/open-questions.md, Q6), so ONGOING is the evaluator's word that it
 * was not.
 */
export function continueConcern(
  concern: Concern,
  snapshot: EvidenceSnapshot,
  at: Instant,
): Concern {
  refuseIfResolved(concern, "continued");
  return { ...concern, lifecycle: "ONGOING", lastEvaluatedAt: at, snapshot };
}

/**
 * Only evidence that the condition no longer holds resolves a concern.
 *
 * A human seeing it, a payment arriving, a message being sent: each is
 * evidence about something, and none of them is the condition being gone.
 * Resolving twice is refused: the second call is either a mistake or a
 * condition that came back, and neither is a resolution.
 *
 * **Unenforced.** The first sentence is a rule for callers, not a check:
 * this function takes a snapshot and a moment and records no evidence that
 * the condition is gone, no resolver and no reason, so any caller can
 * resolve any open concern (principle 8 requires saying so where the rule
 * is stated; docs/cross-pack-semantic-review-adversarial-2026-09-25.md,
 * section 6). Only the second resolution is refused.
 */
export function resolveConcern(
  concern: Concern,
  snapshot: EvidenceSnapshot,
  at: Instant,
): Concern {
  refuseIfResolved(concern, "resolved again");
  return { ...concern, lifecycle: "RESOLVED", lastEvaluatedAt: at, resolvedAt: at, snapshot };
}

/** One value that moved between two snapshots. */
export interface ChangedKey {
  readonly key: string;
  /** Absent when the key did not exist in the earlier snapshot. */
  readonly before?: string;
  /** Absent when it has since gone. */
  readonly after?: string;
}

/**
 * **What** changed between two snapshots, not merely that something did.
 *
 * Keeping the keys turns "the situation has changed" into "was 20 min late,
 * now 74", which is the difference between a notification and a fact.
 * Deterministic order: keys sorted, so two runs produce identical output.
 */
export function changedKeys(
  before: EvidenceSnapshot,
  after: EvidenceSnapshot,
): readonly ChangedKey[] {
  const keys = [...new Set([...Object.keys(before), ...Object.keys(after)])].sort();
  const moved: ChangedKey[] = [];
  for (const key of keys) {
    if (before[key] === after[key]) continue;
    moved.push({
      key,
      ...(key in before ? { before: String(before[key]) } : {}),
      ...(key in after ? { after: String(after[key]) } : {}),
    });
  }
  return moved;
}

/** Whether anything moved. The boolean `changedKeys` reduces to. */
export function snapshotChanged(before: EvidenceSnapshot, after: EvidenceSnapshot): boolean {
  return changedKeys(before, after).length > 0;
}
