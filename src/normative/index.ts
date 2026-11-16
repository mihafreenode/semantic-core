/**
 * Normative expectations and their evaluation over a record of canonical facts.
 *
 *   canonical reality + normative expectation, conditions, relations  ->  evaluation
 *
 * Stage 2 of docs/normative-sources-as-semantic-models-2026-09-24.md, as
 * reconciled in docs/normative-sources-stage-2-reconciliation-2026-09-24.md.
 * An evaluation is an addressable derived reading, never a stored status.
 *
 * Imports the kernel, the library and the reconnaissance model; nothing
 * imports it. It does not import the inquiry, and reads any `{ model, scopes }`.
 */

export type {
  ApplicabilityReading,
  Condition,
  ConditionInput,
  ConditionReading,
  ConditionState,
  CoverageReading,
  EvaluationRequest,
  Evaluation,
  Expectation,
  ExpectationInput,
  LeafReading,
  Normative,
  NormativeInput,
  ObservationInput,
  ParameterReading,
  PopulationInput,
  PopulationReading,
  PriorityReading,
  Provision,
  Reading,
  Relation,
  RelationInput,
  RelationKind,
  RelationSource,
  Scope,
  Term,
  TermInput,
  TimeInput,
  TimeReading,
  WindowInput,
} from "./normative.js";
export {
  APPLICABILITY_READINGS,
  CALCULATION_VERSION,
  CONDITION_STATES,
  RELATION_KINDS,
  buildNormative,
  evaluate,
  provisionKey,
  readApplicability,
  readCondition,
  readTerm,
  strongest,
  termLeaves,
  weakest,
} from "./normative.js";

export type { Period, PeriodInput } from "./period.js";
export { contains, formatPeriod, intersect, period, uncovered, union } from "./period.js";
