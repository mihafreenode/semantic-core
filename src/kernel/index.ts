/**
 * The kernel: concepts with witnesses in at least two unrelated corpora.
 *
 * Deliberately absent, because their evidence is thinner or their meaning is
 * still contested: attributed values, the kinds of absence, typed links, the
 * event envelope, concerns and projections live in `src/library/` as earned
 * library concepts. Expectations are not in code at all, because the two
 * corpora disagree about them (see corpus/open-questions.md). Domain
 * vocabulary, meaning subject types, event catalogues, concern types and
 * status words, is never here.
 *
 * Not everything in these files is CORE. Each header says which part has two
 * corpora behind it and which part is library-grade vocabulary carried here
 * because a factory branches on it. The reconciliation record
 * (docs/reconciliation-2026-09-12.md) lists what a fork should earn before
 * inheriting.
 *
 * The kernel is generic. The vocabulary is not.
 */

export type { Brand } from "./brand.js";

export type { Instant, Duration, Clock } from "./time.js";
export {
  instant,
  compareInstants,
  isBefore,
  isAfter,
  milliseconds,
  seconds,
  minutes,
  hours,
  days,
  addDuration,
  between,
  ScenarioClock,
} from "./time.js";

export type { SubjectRef, ActorRef, PartyRef, SourceRef } from "./refs.js";
export { subjectRef, formatSubjectRef, parseSubjectRef, subjectRefEquals } from "./refs.js";

export type { AuthorityClass } from "./authority.js";
export { AUTHORITY_CLASSES, outranks, isCitableAsEvidence } from "./authority.js";

export type { Provenance, ProvenanceInput, ProvenanceMethod } from "./provenance.js";
export { PROVENANCE_METHODS, provenance } from "./provenance.js";

export type { Ids, IdFactoryOptions } from "./ids.js";
export { createIds } from "./ids.js";
