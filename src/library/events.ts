/**
 * The business-event envelope and the origin taxonomy.
 *
 * A business event is a durable, attributed, **semantic** statement that
 * something meaningful happened. It is not raw telemetry and not an agent's
 * interpretation. Its name says what happened in the business
 * (`SignatureCompleted`, `InvoiceIssued`), never that a row changed.
 *
 * **Origin describes the semantic nature of the occurrence**, not which
 * software component emitted the record. The taxonomy is two questions:
 *
 *              | changed the world      | changed only our knowledge
 *   -----------+------------------------+---------------------------
 *   a person   | HUMAN_ACTIVITY         | HUMAN_ACTIVITY
 *   our system | SYSTEM_ACTION          | SYSTEM_DERIVATION
 *   a device   |                        | INDEPENDENT_OBSERVATION
 *   a third    |                        | EXTERNAL_REPORT
 *   party      |                        |
 *
 * The two empty cells are real. A device that acts (a lab robot performing a
 * step, a warehouse robot moving a pallet) and a third party that changes the
 * world and reports it (a carrier moving goods) have no cell, because both
 * corpora sit inside an organisation whose devices only sense and whose third
 * parties only report. The grid presupposes that first person; a model without
 * one should not inherit it unexamined (corpus/negative-space.md).
 *
 * Origin is fixed on the event *definition*, not supplied per instance. If a
 * type ever seems to need two origins, that is evidence it is two types.
 *
 * Deliberately absent from the envelope: an authority class. An event's
 * *occurrence* is always an authoritative record that something was asserted
 * or happened; epistemic weight belongs to the values inside the payload. One
 * field for both would force a single answer to two different questions.
 *
 * Classification: EARNED LIBRARY, two corpora. Situation Room exercises all
 * five origins; ledger-lab exercises three (`InvoiceIssued` is a
 * SYSTEM_ACTION, `PaymentReceived` an EXTERNAL_REPORT, `CreditNoteIssued` a
 * HUMAN_ACTIVITY) and found the taxonomy load-bearing in a domain with no
 * machines, routes or plans. INDEPENDENT_OBSERVATION and SYSTEM_DERIVATION
 * have a single corpus of witnesses. See corpus/precedents/event-origin-taxonomy.md.
 */

import type { ActorRef, SubjectRef } from "../kernel/refs.js";
import type { Instant } from "../kernel/time.js";
import type { Provenance } from "../kernel/provenance.js";
import { isAfter } from "../kernel/time.js";

export const EVENT_ORIGINS = [
  /** A person acting or asserting within the business. Someone is accountable. */
  "HUMAN_ACTIVITY",
  /** The world sensed or measured by something outside our reasoning. */
  "INDEPENDENT_OBSERVATION",
  /** A conclusion drawn from information already held. The system decided that X. */
  "SYSTEM_DERIVATION",
  /** A deed our deterministic system performed. The system sent/issued/rendered X. */
  "SYSTEM_ACTION",
  /** A third-party system asserting something about its own domain. */
  "EXTERNAL_REPORT",
] as const;

export type EventOrigin = (typeof EVENT_ORIGINS)[number];

/**
 * A human origin names an accountable person, so the actor is not optional.
 *
 * "Someone is accountable" is implemented as "the record names them". A human
 * act whose actor must not be recorded (a secret ballot, a whistleblower, a
 * de-identified patient) is refused here; neither corpus has one, and the
 * refusal is kept because both corpora depend on it.
 */
export function requiresActor(origin: EventOrigin): boolean {
  return origin === "HUMAN_ACTIVITY";
}

/**
 * Whether this origin can establish that something happened **outside** our
 * boundary. Our own deed is evidence that we did it, never *by itself* that
 * it landed; in the corpora only a third party or a device reports that the
 * outside world responded.
 *
 * "By itself" is the qualification the adversarial review added: deemed
 * service and constructive notice make our deed their receipt by conferred
 * legal effect, and that effect would be a rule outside this predicate. Its
 * consumer, the response ladder, lives in Situation Room, not here
 * (corpus/precedents/our-deed-is-not-their-receipt.md).
 */
export function canEvidenceExternalEffect(origin: EventOrigin): boolean {
  return origin === "EXTERNAL_REPORT" || origin === "INDEPENDENT_OBSERVATION";
}

const GENERIC_SHAPE =
  /^(?:Record|Entity|Row|Object|Data|State|Status|Field|Value)(?:Created|Updated|Deleted|Changed|Modified|Set)$/;

const GENERIC_EXACT: ReadonlySet<string> = new Set([
  "Event",
  "Changed",
  "Updated",
  "Created",
  "Deleted",
  "Notification",
  "WebhookReceived",
  "MessageProcessed",
  "RecordProcessed",
]);

/**
 * PascalCase in any script with case: an upper-case letter, then letters and
 * digits. A caseless script has no witness and would be refused. Until
 * 2026-09-12 this was ASCII-only, against the language policy this repository
 * asks every project to establish.
 */
const PASCAL_CASE = /^\p{Lu}[\p{L}\p{N}]*$/u;

export function assertSemanticEventType(type: string): void {
  if (!PASCAL_CASE.test(type)) {
    throw new Error(`Event type must be PascalCase: received "${type}"`);
  }
  if (GENERIC_EXACT.has(type) || GENERIC_SHAPE.test(type)) {
    throw new Error(
      `Event type "${type}" is generic. Business events name what happened in the ` +
        `business (SignatureCompleted, InvoiceIssued), not that a row changed.`,
    );
  }
}

export interface EventDefinition<TType extends string, TPayload> {
  readonly type: TType;
  readonly origin: EventOrigin;
  readonly payloadVersion: number;
  /** Phantom: carries the payload type without a runtime field. */
  readonly __payload?: TPayload;
}

export function defineEvent<TPayload, TType extends string = string>(definition: {
  readonly type: TType;
  readonly origin: EventOrigin;
  readonly payloadVersion: number;
}): EventDefinition<TType, TPayload> {
  assertSemanticEventType(definition.type);
  if (!Number.isInteger(definition.payloadVersion) || definition.payloadVersion < 1) {
    throw new Error(
      `Event payloadVersion must be a positive integer: received ${definition.payloadVersion}`,
    );
  }
  return definition;
}

export interface BusinessEvent<TType extends string = string, TPayload = unknown> {
  readonly id: string;
  readonly type: TType;
  readonly payloadVersion: number;
  readonly origin: EventOrigin;

  /** When it happened in the world. Exact; an approximate or unknown occurrence has no witness here. */
  readonly occurredAt: Instant;
  /** How we know, including `capturedAt`: when we recorded it. */
  readonly provenance: Provenance;

  /** Required when origin is HUMAN_ACTIVITY; someone is accountable. */
  readonly actor?: ActorRef;

  readonly primarySubject: SubjectRef;
  readonly affectedSubjects: readonly SubjectRef[];

  /** Groups events belonging to one situation. */
  readonly correlationId?: string;
  /**
   * The event whose handling produced this one.
   *
   * This is *record* causation, process bookkeeping, and must never be read
   * as a claim that one thing in the world brought about another. That claim
   * is a CAUSED_BY link with much stricter requirements.
   */
  readonly causationId?: string;

  readonly payload: TPayload;
}

/** When the system learned of the event, as distinct from when it happened. */
export function recordedAt(event: BusinessEvent): Instant {
  return event.provenance.capturedAt;
}

export interface CreateEventInput<TPayload> {
  readonly id: string;
  readonly occurredAt: Instant;
  readonly provenance: Provenance;
  readonly primarySubject: SubjectRef;
  readonly payload: TPayload;
  readonly actor?: ActorRef | undefined;
  readonly affectedSubjects?: readonly SubjectRef[] | undefined;
  readonly correlationId?: string | undefined;
  readonly causationId?: string | undefined;
}

export function createEvent<TType extends string, TPayload>(
  definition: EventDefinition<TType, TPayload>,
  input: CreateEventInput<TPayload>,
): BusinessEvent<TType, TPayload> {
  if (requiresActor(definition.origin) && input.actor === undefined) {
    throw new Error(
      `${definition.type} has origin HUMAN_ACTIVITY and must name the person accountable ` +
        `for it. If no person acted, the origin is wrong.`,
    );
  }

  // Nothing can be recorded before it happened. An event whose record predates
  // its occurrence would let later analysis use knowledge that was not yet
  // available. This assumes one clock: a source whose stamp runs ahead of our
  // capture clock is refused rather than recorded as two stamps. Both corpora
  // had one clock; the skew case is open (corpus/open-questions.md, Q17).
  if (isAfter(input.occurredAt, input.provenance.capturedAt)) {
    throw new Error(
      `${definition.type} occurred at ${input.occurredAt} but claims to have been recorded ` +
        `earlier, at ${input.provenance.capturedAt}.`,
    );
  }

  return {
    id: input.id,
    type: definition.type,
    payloadVersion: definition.payloadVersion,
    origin: definition.origin,
    occurredAt: input.occurredAt,
    provenance: input.provenance,
    primarySubject: input.primarySubject,
    affectedSubjects: input.affectedSubjects ?? [],
    payload: input.payload,
    ...(input.actor === undefined ? {} : { actor: input.actor }),
    ...(input.correlationId === undefined ? {} : { correlationId: input.correlationId }),
    ...(input.causationId === undefined ? {} : { causationId: input.causationId }),
  };
}
