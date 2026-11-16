/**
 * Earned library concepts.
 *
 * Reusable shapes with meaningful precedent that an empty semantic model
 * should **not** automatically begin with. A new model introduces one of
 * these only when its own scenarios make a sentence dishonest without it.
 * Each module header records its witnesses, how many unrelated corpora they
 * come from, and the standpoint it presupposes; the corpus records the same
 * in inspectable form.
 *
 * Several of these modules assume a first-person organisation: a boundary,
 * subjects we own, and third parties we observe or are told about. The event
 * origins (our system, a third party) and `canEvidenceExternalEffect` are the
 * clearest cases. A model with no first person (a court register, a
 * marketplace, a trial database) will find those rules unsayable rather than
 * false; see corpus/negative-space.md, "Assumptions the corpora share".
 *
 * Not here, on purpose: expectations (the two corpora disagree about stored
 * versus derived satisfaction), claims and evidence relations (one corpus),
 * decisions, accountability, attention, options, simulations, dependency and
 * external bindings (one corpus each, and several of them are opinionated
 * packs rather than library concepts). See docs/situation-room-semantic-extraction.md
 * and docs/reconciliation-2026-09-12.md.
 */

export type { Attributed } from "./attributed.js";
export { attribute, isAttributed, valueOfAttributed } from "./attributed.js";

export type { Absence, Knowledge } from "./knowledge.js";
export {
  known,
  missing,
  unavailable,
  purged,
  notYetReceived,
  isKnown,
  isAbsent,
  requireKnown,
} from "./knowledge.js";

export type { Link, LinkInput, LinkRelation, LinkTarget, ResolutionStatus } from "./link.js";
export { LINK_RELATIONS, RESOLUTION_STATUSES, link, unresolved, ambiguous, resolvedTo } from "./link.js";

export type {
  Explanation,
  ExplanationTerm,
  Projection,
  Projector,
  RestingOn,
  DefineProjectorInput,
} from "./projection.js";
export { defineProjector, term } from "./projection.js";

export type { BusinessEvent, CreateEventInput, EventDefinition, EventOrigin } from "./events.js";
export {
  EVENT_ORIGINS,
  assertSemanticEventType,
  canEvidenceExternalEffect,
  createEvent,
  defineEvent,
  recordedAt,
  requiresActor,
} from "./events.js";

export type {
  ChangedKey,
  Concern,
  ConcernIdentity,
  ConcernLifecycle,
  EvidenceSnapshot,
} from "./concern.js";
export {
  CONCERN_LIFECYCLES,
  changedKeys,
  concernKey,
  continueConcern,
  improveConcern,
  raiseConcern,
  resolveConcern,
  sameConcern,
  snapshotChanged,
  worsenConcern,
} from "./concern.js";
