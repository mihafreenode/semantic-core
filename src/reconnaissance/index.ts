/**
 * Reconnaissance: semantic-core applied in the reverse direction, then used
 * to reason about a proposed change.
 *
 *   documentation + source + tests + schemas
 *     -> evidence -> propositions -> working semantic model      (model.ts)
 *   proposed change
 *     -> semantic delta -> propagation -> threads                (change.ts, propagation.ts)
 *     -> work items -> estimate, assumptions, scenarios          (work.ts)
 *     -> investigation brief, estimator brief                    (brief.ts)
 *   working model, an area named by root concepts
 *     -> product documentation page                              (document.ts)
 *     -> low-fidelity wireframe of the area's screens             (wireframe.ts)
 *     -> both published as one product-model portal              (portal.ts)
 *   a proposed screen, as declared labels
 *     -> each label answered from the model, gaps exposed        (proposal.ts)
 *
 * The boundary this module keeps: agents propose meaning; machinery records,
 * relates, validates, propagates and calculates over what was proposed. A
 * deterministic walk over a wrong relationship is reliably wrong, so nothing
 * here claims correctness; it claims reproducibility, inspectability and a
 * chain from every estimate back to the request.
 *
 * Two artefacts are kept apart on purpose. The working model is durable
 * understanding of a product and grows with every investigation. A change
 * analysis (delta, propagation, work items, assumptions, estimates) belongs
 * to one proposed change and is superseded with it.
 *
 * Imports the kernel and the library; nothing imports it. This is the first
 * opinionated pack carried as code in this repository, and AGENTS.md says why.
 */

export type {
  Acceptance,
  AcceptanceInput,
  Bearing,
  BearingInput,
  Concept,
  ConceptInput,
  ConceptKind,
  Confidence,
  Conflict,
  ConflictInput,
  Enumeration,
  EnumerationMethod,
  Evidence,
  EvidenceInput,
  EvidenceKind,
  Licence,
  Reachability,
  Proposition,
  PropositionInput,
  PropositionSubject,
  ProvenanceLike,
  Reevaluation,
  Relation,
  Resolution,
  ResolutionInput,
  StaleEvidence,
  Stance,
  Standing,
  StandingSummary,
  Understanding,
  WorkingModel,
  WorkingModelInput,
} from "./model.js";
export {
  ACCEPTED_STANDINGS,
  BUILT_KINDS,
  CONCEPT_KINDS,
  CONFIDENCES,
  isEnforcementClaim,
  ENUMERATION_METHODS,
  EVIDENCE_KINDS,
  LICENCES,
  LICENSES,
  PROPOSITION_SUBJECTS,
  isUnreached,
  RELATIONS,
  RELATION_NAMES,
  STANCES,
  STANDINGS,
  acceptancesOf,
  buildWorkingModel,
  conceptsOf,
  isSettledRuleDivergence,
  licenceOf,
  mergeModelInputs,
  openConflicts,
  phrase,
  relationshipsOf,
  staleness,
  standing,
  statementsAbout,
  understandingOf,
} from "./model.js";

export type { Budget, BudgetName, Hop, Propagation, Reach } from "./propagation.js";
export { BUDGETS, budget, confidenceOfPath, hopLabel, phraseHop, propagate } from "./propagation.js";

export type {
  ChangeAnalysis,
  Grounding,
  ChangeKind,
  ConceptChangeInput,
  RelationshipChangeInput,
  SemanticDelta,
  SemanticDeltaInput,
  Thread,
  ThreadKind,
} from "./change.js";
export { CHANGE_KINDS, THREAD_KINDS, analyseChange, groundingOf, reachByKind, semanticDelta, toInput, withDelta } from "./change.js";

export type {
  AdjustmentInput,
  Assumption,
  AssumptionInput,
  Comparison,
  OutcomeInput,
  Overlap,
  PlanningEstimateInput,
  Range,
  ScenarioEstimate,
  ScenarioInput,
  UncertaintyKind,
  WorkBreakdown,
  WorkBreakdownInput,
  WorkItem,
  WorkItemInput,
  WorkKind,
} from "./work.js";
export {
  UNCERTAINTY_KINDS,
  UNIT,
  WORK_KINDS,
  addRanges,
  compareOutcomes,
  dependentsOfAssumption,
  schedule,
  workBreakdown,
} from "./work.js";

export { renderEstimatorBrief, renderInvestigationBrief } from "./brief.js";

export type { DocumentationInput, DocumentationScope } from "./document.js";
export { actionClauses, documentationScope, enumerationText, evidenceItem, grade, layersOf, productDocument, reachText, renderProductDocumentation } from "./document.js";

export type { WireframeInput } from "./wireframe.js";
export { renderWireframe, wireframeDocument } from "./wireframe.js";

export { productModelDocument, renderProductModel } from "./portal.js";

export type { ActionResolution, Availability, LabelResolution, ProposalResolution, RelationResolution, ScreenProposal } from "./proposal.js";
export { AVAILABILITIES, proposalDocument, renderProposal, resolveProposal } from "./proposal.js";

export type { Concordance, DraftCheck, DraftFinding, DraftFindingKind, DraftInput, ReviewCoverage, ReviewStamp, ReviewVerdict } from "./draft.js";
export { DRAFT_FINDING_KINDS, QUALIFIERS, checkDraft, readReviewStamp, reviewLine } from "./draft.js";

export { canonical, modelDigest, sha256Hex } from "./digest.js";
