/**
 * Work decomposition and rough estimation over an analysed change.
 *
 * An agent or an estimator proposes work items; machinery checks that each is
 * grounded, keeps the arithmetic honest and preserves the chain from an
 * estimate back to the meaning that justifies it:
 *
 *   estimate <- work item <- reached concept <- propagation path <- semantic delta <- request
 *
 * Grounding is refused, not advised. A work item with no purpose, one that
 * traces to no changed or reached concept, one citing evidence the model does
 * not have, one depending on a work item that does not exist, and one whose
 * confidence outranks the weakest propagation path it rests on are all
 * refused. The last is R1 in estimator's clothing: a derivation is never more
 * authoritative than its weakest input, and an estimate is a derivation over
 * a reconstructed model.
 *
 * Arithmetic is deterministic and preserved beside judgement. The naive serial
 * range over work items is always computed; a planning estimate that departs
 * from it must say why, and both are shown. Scenario ranges add per-assumption
 * adjustments to the base; the agent decides which assumptions are worth a
 * scenario, the machinery adds the numbers. An estimator who changes one work
 * item or invalidates one assumption can ask which items and scenarios that
 * touches without redoing the rest.
 *
 * Units: engineering-days, as a range, always. Story points and sizes are not
 * refused by principle; they are absent because nothing here has needed them,
 * and a second unit would need a rule for adding it to the first.
 *
 * Outcomes are recorded raw so that calibration can be added later without
 * an agent rewriting history: a predicted range, an actual figure, an
 * environment word and the surprises, compared mechanically.
 *
 * Classification: MACHINERY. Single witness (docs/reconnaissance/example).
 * The confidence-does-not-outrank-evidence rule is a stance a project could
 * loosen; it is enforced here because an unfounded "high" is the cheapest
 * way for a reconnaissance to look better than it is.
 */

import type { ChangeAnalysis } from "./change.js";
import type { Confidence } from "./model.js";
import { CONFIDENCES } from "./model.js";

export interface Range {
  readonly low: number;
  readonly high: number;
}

export const UNIT = "engineering-days" as const;

export const UNCERTAINTY_KINDS = [
  /** The implementation is poorly understood. */
  "IMPLEMENTATION",
  /** The business has not decided what should happen. */
  "REQUIREMENTS",
  /** An external contract or system has not been verified. */
  "EXTERNAL_SYSTEM",
  /** The working model itself may be wrong here. */
  "RECONSTRUCTED_MODEL",
] as const;

export type UncertaintyKind = (typeof UNCERTAINTY_KINDS)[number];

/**
 * Two kinds of work bought differently: changing the system, and proving that
 * nothing else broke. The aggregate is shown for each, because the first
 * question asked of a range is how much of it is which, and because the
 * second is where agent assistance changes the number most.
 */
export const WORK_KINDS = [
  /** Changes what the system does or means. */
  "CHANGE",
  /** Verifies that behaviour outside the change is unchanged: regression, migration checks, contract tests. */
  "VERIFICATION",
] as const;

export type WorkKind = (typeof WORK_KINDS)[number];

export interface AssumptionInput {
  readonly id: string;
  readonly statement: string;
  /** What is likely if the assumption is false. */
  readonly ifFalse?: string | undefined;
  /** Who or what could settle it: product owner, the ERP vendor, a senior engineer, a test. */
  readonly settledBy?: string | undefined;
}

export interface Assumption {
  readonly id: string;
  readonly statement: string;
  readonly ifFalse?: string;
  readonly settledBy?: string;
}

export interface WorkItemInput {
  readonly id: string;
  /** Names the semantic responsibility, not a file: "Delay production release until final approval". */
  readonly title: string;
  readonly purpose: string;
  /** Whether the item changes the system or verifies what must not change. */
  readonly kind: WorkKind;
  /** A free grouping word for tables: domain, authorization, persistence, integration, reporting, ui, regression. */
  readonly area: string;
  /** Concepts this item changes or verifies. Each must be a seed, an added concept or a reached concept. */
  readonly impacts: readonly string[];
  /** Evidence ids that locate the likely implementation. */
  readonly evidence: readonly string[];
  readonly dependsOn?: readonly string[] | undefined;
  readonly assumptions?: readonly string[] | undefined;
  /** Candidate acceptance implications, inferred unless the request stated them. */
  readonly acceptance?: readonly string[] | undefined;
  /** Existing behaviour this item must leave unchanged. */
  readonly regression?: readonly string[] | undefined;
  readonly risks?: readonly string[] | undefined;
  readonly estimate: Range;
  readonly confidence: Confidence;
  readonly uncertainty?: readonly UncertaintyKind[] | undefined;
  /** Why this confidence and not another. */
  readonly why: string;
}

export interface WorkItem {
  readonly id: string;
  readonly title: string;
  readonly purpose: string;
  readonly kind: WorkKind;
  readonly area: string;
  readonly impacts: readonly string[];
  readonly evidence: readonly string[];
  readonly dependsOn: readonly string[];
  readonly assumptions: readonly string[];
  readonly acceptance: readonly string[];
  readonly regression: readonly string[];
  readonly risks: readonly string[];
  readonly estimate: Range;
  readonly confidence: Confidence;
  readonly uncertainty: readonly UncertaintyKind[];
  readonly why: string;
  /** Derived: the weakest confidence among the propagation paths to this item's impacts. */
  readonly evidenceConfidence: Confidence;
}

export interface AdjustmentInput {
  /** The assumption whose failure adds this work. */
  readonly assumption: string;
  readonly adds: Range;
  readonly note: string;
}

export interface ScenarioInput {
  readonly id: string;
  readonly title: string;
  /** The assumptions this scenario takes to be false. */
  readonly failing: readonly string[];
}

export interface PlanningEstimateInput {
  readonly range: Range;
  /** Why the planning figure departs from the mechanical aggregate. Required. */
  readonly adjustment: string;
}

export interface WorkBreakdownInput {
  readonly assumptions?: readonly AssumptionInput[] | undefined;
  readonly workItems: readonly WorkItemInput[];
  readonly adjustments?: readonly AdjustmentInput[] | undefined;
  readonly scenarios?: readonly ScenarioInput[] | undefined;
  readonly planning?: PlanningEstimateInput | undefined;
}

export interface ScenarioEstimate {
  readonly id: string;
  readonly title: string;
  readonly failing: readonly string[];
  readonly adds: Range;
  readonly range: Range;
}

export interface Overlap {
  readonly items: readonly [string, string];
  readonly sharedEvidence: readonly string[];
  readonly sharedImpacts: readonly string[];
  readonly note: string;
}

export interface WorkBreakdown {
  readonly assumptions: readonly Assumption[];
  readonly workItems: readonly WorkItem[];
  readonly adjustments: readonly AdjustmentInput[];
  /** Mechanical: the serial sum of every work item's range. */
  readonly aggregate: Range;
  /** Mechanical: the serial sum per kind of work. The two add up to `aggregate`. */
  readonly aggregateByKind: Readonly<Record<WorkKind, Range>>;
  /** Judgement, preserved beside the arithmetic, never replacing it. */
  readonly planning?: { readonly range: Range; readonly adjustment: string };
  readonly scenarios: readonly ScenarioEstimate[];
  /** Work items sharing most of their evidence or most of their impacts: review for double counting. */
  readonly overlaps: readonly Overlap[];
  /** The weakest confidence among work items; the aggregate is no better. */
  readonly confidence: Confidence;
}

const RANK: Readonly<Record<Confidence, number>> = { high: 3, medium: 2, low: 1 };

function weakest(confidences: readonly Confidence[]): Confidence {
  return confidences.reduce<Confidence>((acc, entry) => (RANK[entry] < RANK[acc] ? entry : acc), "high");
}

function requireRange(what: string, range: Range): Range {
  if (!Number.isFinite(range.low) || !Number.isFinite(range.high)) {
    throw new Error(`${what} range must be finite numbers`);
  }
  if (range.low < 0) throw new Error(`${what} range cannot be negative: received ${range.low}`);
  if (range.high < range.low) {
    throw new Error(`${what} range has high ${range.high} below low ${range.low}. A range is low to high, and a point estimate is low equal to high.`);
  }
  return { low: range.low, high: range.high };
}

export function addRanges(left: Range, right: Range): Range {
  return { low: left.low + right.low, high: left.high + right.high };
}

/**
 * The only way to obtain a `WorkBreakdown`. Grounded against the analysis it
 * decomposes: impacts must be seeds, added or reached concepts, evidence must
 * be in the model, dependencies must resolve and not cycle.
 */
export function workBreakdown(analysis: ChangeAnalysis, input: WorkBreakdownInput): WorkBreakdown {
  // What each concept licenses a work item touching it to claim, derived once
  // in the analysis: a changed concept licenses what the model understands
  // about it; a reached concept the weaker of its path and that understanding;
  // an added concept is new meaning nothing in the existing system constrains,
  // so it licenses high and the item's uncertainty about it is a REQUIREMENTS
  // matter it declares itself.
  const grounded = new Map<string, Confidence>(analysis.grounding.map((entry) => [entry.concept, entry.confidence]));

  const assumptions: Assumption[] = [];
  const assumptionIds = new Set<string>();
  for (const assumption of input.assumptions ?? []) {
    if (assumptionIds.has(assumption.id)) throw new Error(`Duplicate assumption id "${assumption.id}"`);
    if (assumption.statement.trim() === "") throw new Error(`Assumption "${assumption.id}" states nothing`);
    assumptionIds.add(assumption.id);
    assumptions.push({
      id: assumption.id,
      statement: assumption.statement,
      ...(assumption.ifFalse === undefined ? {} : { ifFalse: assumption.ifFalse }),
      ...(assumption.settledBy === undefined ? {} : { settledBy: assumption.settledBy }),
    });
  }

  const ids = new Set(input.workItems.map((item) => item.id));
  if (ids.size !== input.workItems.length) throw new Error("Work item ids must be unique");
  if (input.workItems.length === 0) throw new Error("A work breakdown has at least one work item");

  const workItems: WorkItem[] = [];
  for (const item of input.workItems) {
    if (item.title.trim() === "") throw new Error(`Work item "${item.id}" has no title`);
    if (item.purpose.trim() === "") {
      throw new Error(`Work item "${item.id}" has no purpose. A work item explains why it exists or it is a file list.`);
    }
    if (item.why.trim() === "") throw new Error(`Work item "${item.id}" gives no reason for its confidence`);
    if (!WORK_KINDS.includes(item.kind)) {
      throw new Error(
        `Work item "${item.id}" has kind "${item.kind}"; one of ${WORK_KINDS.join(", ")}. ` +
          `Changing the system and verifying that nothing else broke are bought differently and are totalled apart.`,
      );
    }
    if (item.impacts.length === 0) {
      throw new Error(`Work item "${item.id}" impacts no concept; it traces to no semantic change and cannot be estimated from one`);
    }
    for (const concept of item.impacts) {
      if (!grounded.has(concept)) {
        throw new Error(
          `Work item "${item.id}" impacts "${concept}", which the change neither seeds, adds nor reaches. ` +
            `Either the propagation missed a relationship (record it in the model) or the item is out of scope.`,
        );
      }
    }
    for (const evidence of item.evidence) {
      if (!analysis.model.evidence.has(evidence)) {
        throw new Error(`Work item "${item.id}" cites evidence "${evidence}", which the model does not have`);
      }
    }
    for (const dependency of item.dependsOn ?? []) {
      if (!ids.has(dependency)) throw new Error(`Work item "${item.id}" depends on unknown work item "${dependency}"`);
      if (dependency === item.id) throw new Error(`Work item "${item.id}" depends on itself`);
    }
    for (const assumption of item.assumptions ?? []) {
      if (!assumptionIds.has(assumption)) throw new Error(`Work item "${item.id}" rests on unknown assumption "${assumption}"`);
    }
    if (!CONFIDENCES.includes(item.confidence)) {
      throw new Error(`Work item "${item.id}" has confidence "${item.confidence}"; one of ${CONFIDENCES.join(", ")}`);
    }
    for (const kind of item.uncertainty ?? []) {
      if (!UNCERTAINTY_KINDS.includes(kind)) {
        throw new Error(`Work item "${item.id}" names unknown uncertainty "${kind}"; one of ${UNCERTAINTY_KINDS.join(", ")}`);
      }
    }
    const estimate = requireRange(`Work item "${item.id}" estimate`, item.estimate);

    const evidenceConfidence = weakest(item.impacts.map((concept) => grounded.get(concept) ?? "low"));
    if (RANK[item.confidence] > RANK[evidenceConfidence]) {
      throw new Error(
        `Work item "${item.id}" claims ${item.confidence} confidence but the weakest propagation path to what it impacts ` +
          `licenses ${evidenceConfidence}. An estimate is never more confident than the evidence it rests on; ` +
          `strengthen the path (investigate) or lower the confidence.`,
      );
    }

    workItems.push({
      id: item.id,
      title: item.title,
      purpose: item.purpose,
      kind: item.kind,
      area: item.area,
      impacts: [...item.impacts],
      evidence: [...item.evidence],
      dependsOn: [...(item.dependsOn ?? [])],
      assumptions: [...(item.assumptions ?? [])],
      acceptance: [...(item.acceptance ?? [])],
      regression: [...(item.regression ?? [])],
      risks: [...(item.risks ?? [])],
      estimate,
      confidence: item.confidence,
      uncertainty: [...(item.uncertainty ?? [])],
      why: item.why,
      evidenceConfidence,
    });
  }

  assertAcyclic(workItems);

  const aggregate = workItems.map((item) => item.estimate).reduce(addRanges, { low: 0, high: 0 });
  const aggregateByKind: Record<WorkKind, Range> = { CHANGE: { low: 0, high: 0 }, VERIFICATION: { low: 0, high: 0 } };
  for (const item of workItems) aggregateByKind[item.kind] = addRanges(aggregateByKind[item.kind], item.estimate);

  const adjustments: AdjustmentInput[] = [];
  const adjustedAssumptions = new Set<string>();
  for (const adjustment of input.adjustments ?? []) {
    if (!assumptionIds.has(adjustment.assumption)) {
      throw new Error(`Adjustment names unknown assumption "${adjustment.assumption}"`);
    }
    if (adjustedAssumptions.has(adjustment.assumption)) {
      throw new Error(`Assumption "${adjustment.assumption}" has two adjustments; state what its failure adds once`);
    }
    if (adjustment.note.trim() === "") throw new Error(`Adjustment for "${adjustment.assumption}" says nothing`);
    adjustedAssumptions.add(adjustment.assumption);
    adjustments.push({ assumption: adjustment.assumption, adds: requireRange(`Adjustment for "${adjustment.assumption}"`, adjustment.adds), note: adjustment.note });
  }

  const scenarios: ScenarioEstimate[] = [];
  const scenarioIds = new Set<string>();
  for (const scenario of input.scenarios ?? []) {
    if (scenarioIds.has(scenario.id)) throw new Error(`Duplicate scenario id "${scenario.id}"`);
    scenarioIds.add(scenario.id);
    if (scenario.failing.length === 0) {
      throw new Error(`Scenario "${scenario.id}" has no failing assumption; the base estimate already is that scenario`);
    }
    let adds: Range = { low: 0, high: 0 };
    for (const assumption of scenario.failing) {
      const adjustment = adjustments.find((entry) => entry.assumption === assumption);
      if (adjustment === undefined) {
        throw new Error(
          `Scenario "${scenario.id}" fails assumption "${assumption}" but no adjustment says what that adds. ` +
            `A scenario without arithmetic behind it is a sentence, not an estimate.`,
        );
      }
      adds = addRanges(adds, adjustment.adds);
    }
    scenarios.push({ id: scenario.id, title: scenario.title, failing: [...scenario.failing], adds, range: addRanges(aggregate, adds) });
  }

  let planning: WorkBreakdown["planning"];
  if (input.planning !== undefined) {
    const range = requireRange("Planning estimate", input.planning.range);
    if (input.planning.adjustment.trim() === "") {
      const departs = range.low !== aggregate.low || range.high !== aggregate.high;
      throw new Error(
        departs
          ? `A planning estimate (${range.low}-${range.high}) that departs from the mechanical aggregate (${aggregate.low}-${aggregate.high}) must say why. ` +
              `Never silently replace arithmetic with intuition.`
          : `A planning estimate equal to the mechanical aggregate (${aggregate.low}-${aggregate.high}) still records a judgement and must say what it is, ` +
              `even "accepted as computed". Omit the planning estimate if there is none.`,
      );
    }
    planning = { range, adjustment: input.planning.adjustment };
  }

  return {
    assumptions,
    workItems,
    adjustments,
    aggregate,
    aggregateByKind,
    ...(planning === undefined ? {} : { planning }),
    scenarios,
    overlaps: overlaps(workItems),
    confidence: weakest(workItems.map((item) => item.confidence)),
  };
}

function assertAcyclic(items: readonly WorkItem[]): void {
  const state = new Map<string, "visiting" | "done">();
  const byId = new Map(items.map((item) => [item.id, item]));
  const visit = (id: string, trail: readonly string[]): void => {
    const mark = state.get(id);
    if (mark === "done") return;
    if (mark === "visiting") {
      throw new Error(`Work items depend on each other in a cycle: ${[...trail, id].join(" -> ")}. Nothing in a cycle can start.`);
    }
    state.set(id, "visiting");
    for (const dependency of byId.get(id)?.dependsOn ?? []) visit(dependency, [...trail, id]);
    state.set(id, "done");
  };
  for (const item of items) visit(item.id, []);
}

/**
 * Whether two lists overlap enough to ask about: the smaller is contained in
 * the larger, or they share at least two entries and at least half of the
 * smaller. One shared entry between larger lists is ordinary in a cohesive
 * codebase and is not flagged.
 */
function substantialOverlap(a: readonly string[], b: readonly string[]): readonly string[] {
  if (a.length === 0 || b.length === 0) return [];
  const shared = a.filter((id) => b.includes(id)).sort();
  const smaller = Math.min(a.length, b.length);
  if (shared.length === smaller) return shared;
  return shared.length >= 2 && shared.length * 2 >= smaller ? shared : [];
}

/**
 * Pairs of work items sharing most of their evidence or most of their
 * impacts. Impacts are checked because they are the mandatory field and the
 * one grounding already uses; evidence is optional, and two items with the
 * same impacts and no evidence were once summed without a word (review
 * finding 2.3). Flagged, not refused: two items may legitimately touch one
 * concept or one aggregate.
 */
function overlaps(items: readonly WorkItem[]): readonly Overlap[] {
  const out: Overlap[] = [];
  for (let i = 0; i < items.length; i += 1) {
    for (let j = i + 1; j < items.length; j += 1) {
      const a = items[i];
      const b = items[j];
      if (a === undefined || b === undefined) continue;
      const sharedEvidence = substantialOverlap(a.evidence, b.evidence);
      const sharedImpacts = substantialOverlap(a.impacts, b.impacts);
      if (sharedEvidence.length === 0 && sharedImpacts.length === 0) continue;
      const reasons: string[] = [];
      if (sharedEvidence.length > 0) reasons.push(`cite ${sharedEvidence.length} of the same artefacts`);
      if (sharedImpacts.length > 0) reasons.push(`impact ${sharedImpacts.length} of the same concepts`);
      out.push({
        items: [a.id, b.id],
        sharedEvidence,
        sharedImpacts,
        note: `${a.id} and ${b.id} ${reasons.join(" and ")}; one coherent change or two? Check for double counting.`,
      });
    }
  }
  return out;
}

/** Which work items and scenarios an assumption's failure would reopen. Derived. */
export function dependentsOfAssumption(breakdown: WorkBreakdown, assumption: string): {
  readonly workItems: readonly string[];
  readonly scenarios: readonly string[];
  readonly adjustment: AdjustmentInput | undefined;
} {
  if (!breakdown.assumptions.some((entry) => entry.id === assumption)) {
    throw new Error(`Unknown assumption "${assumption}"`);
  }
  return {
    workItems: breakdown.workItems.filter((item) => item.assumptions.includes(assumption)).map((item) => item.id),
    scenarios: breakdown.scenarios.filter((scenario) => scenario.failing.includes(assumption)).map((scenario) => scenario.id),
    adjustment: breakdown.adjustments.find((entry) => entry.assumption === assumption),
  };
}

/** Work items in an order that respects dependencies; ties by id. */
export function schedule(breakdown: WorkBreakdown): readonly string[] {
  const remaining = new Map(breakdown.workItems.map((item) => [item.id, new Set(item.dependsOn)]));
  const order: string[] = [];
  while (remaining.size > 0) {
    const ready = [...remaining.entries()]
      .filter(([, deps]) => deps.size === 0)
      .map(([id]) => id)
      .sort();
    const next = ready[0];
    if (next === undefined) throw new Error("Unreachable: acyclic dependencies always leave a ready item");
    order.push(next);
    remaining.delete(next);
    for (const deps of remaining.values()) deps.delete(next);
  }
  return order;
}

// -- outcomes, for later calibration -----------------------------------------

export interface OutcomeInput {
  readonly workItem: string;
  /** Engineering days actually spent. Raw; never rounded by an agent. */
  readonly actual: number;
  /** A word for the delivery environment: "agent-assisted", "manual", "pair". */
  readonly environment: string;
  readonly outcome: "completed" | "abandoned" | "split";
  readonly surprises?: readonly string[] | undefined;
}

export interface Comparison {
  readonly workItem: string;
  readonly predicted: Range;
  readonly actual: number;
  readonly verdict: "below" | "within" | "above";
  readonly environment: string;
  readonly outcome: OutcomeInput["outcome"];
  readonly surprises: readonly string[];
}

/** Predicted against actual, mechanically. The explanation of the pattern is somebody else's job. */
export function compareOutcomes(breakdown: WorkBreakdown, outcomes: readonly OutcomeInput[]): readonly Comparison[] {
  return outcomes
    .map((outcome) => {
      const item = breakdown.workItems.find((entry) => entry.id === outcome.workItem);
      if (item === undefined) throw new Error(`Outcome names unknown work item "${outcome.workItem}"`);
      if (!Number.isFinite(outcome.actual) || outcome.actual < 0) {
        throw new Error(`Outcome for "${outcome.workItem}" has an impossible actual: ${outcome.actual}`);
      }
      const verdict: Comparison["verdict"] =
        outcome.actual < item.estimate.low ? "below" : outcome.actual > item.estimate.high ? "above" : "within";
      const comparison: Comparison = {
        workItem: item.id,
        predicted: item.estimate,
        actual: outcome.actual,
        verdict,
        environment: outcome.environment,
        outcome: outcome.outcome,
        surprises: [...(outcome.surprises ?? [])],
      };
      return comparison;
    })
    .sort((a, b) => a.workItem.localeCompare(b.workItem));
}
