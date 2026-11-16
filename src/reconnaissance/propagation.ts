/**
 * Semantic propagation: from a change in meaning to the meaning it may reach.
 *
 * Discovery of relationships is interpretive and belongs to an agent reading a
 * repository. Traversal of relationships already recorded is not: given
 * `Approved enables ProductionRelease` and `ProductionRelease triggers
 * PlanningDemand`, that a change to Approved may reach PlanningDemand is graph
 * walking, and asking a language model to rediscover it would be using
 * probability where arithmetic suffices.
 *
 * The walk is bounded and inspectable:
 *
 *   - it follows the direction table on each relation (`RELATIONS`), so a
 *     change to what a report *reads* reaches the report and a change to the
 *     report reaches nothing;
 *   - it records, for every reached concept, the **best** path: the one whose
 *     weakest edge is strongest, then the fewest hops, then the first by
 *     proposition id. A one-hop shortcut supported by a name does not hide a
 *     two-hop route supported by tests. Every other edge by which the concept
 *     was reached is kept beside the path as an alternative, so nothing the
 *     walk examined disappears;
 *   - it carries the standing of every edge on the path, so a concept reached
 *     through a SUSPECTED edge arrives with low confidence however strong the
 *     first hop was: the weakest edge decides, and more than one hop is a
 *     derivation that is never stronger than one
 *     (corpus/precedents/dependency-explained-not-reachability.md);
 *   - it treats a contradicted edge as reachable and *contested*, and a
 *     concept is contested if **any** edge by which it was reached is
 *     contradicted, on the path or beside it. Whether a contradiction reaches
 *     the brief cannot depend on which route the walk happened to take;
 *   - it follows the edges a proposed change itself introduces at every
 *     budget, because they are the hypothesis under test and not a weak claim
 *     about the present, and it lists them apart from declined candidates;
 *   - it stops at a budget, and it reports what it stopped in front of. An
 *     incomplete walk that says nothing about its frontier reads as "no
 *     impact", which is the one thing it must never read as.
 *
 * Determinism: candidates are ordered by a total order (strength of the
 * weakest edge, hops, then the path's proposition ids), and nothing here
 * consults a clock. Extending a path never improves it under that order, so
 * the first time a concept is settled its recorded path is its best path.
 *
 * Bounded by hops only. There is no cap on the number of concepts reached and
 * no notion of a hub; a long lifecycle with bidirectional TRANSITIONS_TO edges
 * will reach most of itself under `standard`. That is a known limitation
 * awaiting the first real repository, which is what would say where a cap
 * belongs (docs/reconnaissance-reconciliation-2026-09-13.md, 2.5).
 *
 * Classification: MACHINERY. Single witness (docs/reconnaissance/example).
 * The budget presets are a stance about how much confidence is worth buying
 * at each stage and a project may replace them.
 */

import { RELATIONS, standing } from "./model.js";
import type { Confidence, Proposition, StandingSummary, WorkingModel } from "./model.js";

export interface Budget {
  readonly name: string;
  /** Maximum edges between a changed concept and a reached one. */
  readonly maxHops: number;
  /** Whether edges whose standing is not accepted (INFERRED, CLAIMED, SUSPECTED, UNSUPPORTED) are followed. */
  readonly followCandidates: boolean;
  /** Concepts the walk does not enter, e.g. areas the request explicitly excludes. */
  readonly exclude: readonly string[];
}

/**
 * Three ways of trading investigation cost for confidence. `quick` answers
 * "roughly what does this touch" from accepted meaning only; `standard`
 * follows candidate edges far enough to decompose work; `deep` keeps going
 * until the graph, not the budget, stops it.
 */
export const BUDGETS = {
  quick: { name: "quick", maxHops: 2, followCandidates: false, exclude: [] },
  standard: { name: "standard", maxHops: 4, followCandidates: true, exclude: [] },
  deep: { name: "deep", maxHops: 12, followCandidates: true, exclude: [] },
} as const satisfies Record<string, Budget>;

export type BudgetName = keyof typeof BUDGETS;

export function budget(name: BudgetName, overrides: Partial<Omit<Budget, "name">> = {}): Budget {
  const base = BUDGETS[name];
  const maxHops = overrides.maxHops ?? base.maxHops;
  if (!Number.isInteger(maxHops) || maxHops < 1) {
    throw new Error(`A budget needs at least one hop: received ${maxHops}`);
  }
  return {
    name,
    maxHops,
    followCandidates: overrides.followCandidates ?? base.followCandidates,
    exclude: [...(overrides.exclude ?? base.exclude)],
  };
}

/** One edge crossed, readable as a sentence. */
export interface Hop {
  readonly proposition: string;
  readonly from: string;
  readonly relation: keyof typeof RELATIONS;
  readonly to: string;
  /** The direction the walk crossed it in: with the arrow or against it. */
  readonly direction: "forward" | "backward";
  readonly standing: StandingSummary;
  /** True when the edge is one the analysed change itself proposes. */
  readonly proposed: boolean;
}

export interface Reach {
  readonly concept: string;
  /** The changed concept the recorded path starts from. */
  readonly seed: string;
  readonly hops: number;
  /** The best path: strongest weakest edge, then fewest hops, then first by id. */
  readonly path: readonly Hop[];
  /** Every other edge by which the walk also reached this concept. */
  readonly alternatives: readonly Hop[];
  /** The weakest standing on the recorded path. */
  readonly weakest: StandingSummary;
  /** Whether any edge on the path, or any alternative into this concept, is contradicted. */
  readonly contested: boolean;
  readonly confidence: Confidence;
}

export interface Propagation {
  readonly budget: Budget;
  readonly seeds: readonly string[];
  /** Everything reached, seeds excluded, in stable order. */
  readonly reach: readonly Reach[];
  /** Reached entities, states, actions, records and obligations with no propagating edge onward but those they arrived by: the model knows nothing downstream of them. */
  readonly frontier: readonly string[];
  /** Edges the budget stopped in front of: `concept` was reached at the hop limit and has onward edges. */
  readonly truncated: readonly { readonly concept: string; readonly onward: readonly string[] }[];
  /** Candidate edges the budget declined to follow. Never contains a proposed edge. */
  readonly declined: readonly { readonly proposition: string; readonly standing: StandingSummary }[];
  /** Edges the analysed change proposes, followed at every budget. */
  readonly proposed: readonly string[];
}

/**
 * Order of standings for "weakest on the path". CONTRADICTED is not in the
 * order; it is carried as `contested` and forces low confidence.
 */
const STRENGTH: Readonly<Record<StandingSummary, number>> = {
  DEMONSTRATED: 5,
  ASSERTED: 4,
  INFERRED: 3,
  CLAIMED: 2,
  SUSPECTED: 1,
  UNSUPPORTED: 0,
  CONTRADICTED: 0,
};

/**
 * Confidence of a reach from its weakest edge, then capped for distance: a
 * multi-hop reach is a derivation and never stronger than medium. Inspect
 * this table before trusting a confidence word.
 */
export function confidenceOfPath(weakest: StandingSummary, hops: number, contested: boolean): Confidence {
  if (contested) return "low";
  let confidence: Confidence;
  switch (weakest) {
    case "DEMONSTRATED":
      confidence = "high";
      break;
    case "ASSERTED":
    case "INFERRED":
      confidence = "medium";
      break;
    default:
      confidence = "low";
  }
  if (hops > 1 && confidence === "high") confidence = "medium";
  return confidence;
}

/** Kinds that have downstream consumers worth asking about. */
const FRONTIER_KINDS: ReadonlySet<string> = new Set(["ENTITY", "STATE", "ACTION", "RECORD", "OBLIGATION"]);

function weaker(left: StandingSummary, right: StandingSummary): StandingSummary {
  return STRENGTH[left] <= STRENGTH[right] ? left : right;
}

type Relationship = Extract<Proposition, { kind: "RELATIONSHIP" }>;

interface Edge {
  readonly proposition: Relationship;
  readonly standing: StandingSummary;
  readonly accepted: boolean;
}

interface Arc {
  readonly edge: Edge;
  readonly direction: "forward" | "backward";
  readonly next: string;
}

/** Outgoing arcs per concept, following the direction table, in sorted order. */
function adjacency(model: WorkingModel): ReadonlyMap<string, readonly Arc[]> {
  const out = new Map<string, Arc[]>();
  const push = (from: string, arc: Arc) => {
    const list = out.get(from) ?? [];
    list.push(arc);
    out.set(from, list);
  };
  const relationships = [...model.propositions.values()]
    .filter((proposition): proposition is Relationship => proposition.kind === "RELATIONSHIP")
    .sort((a, b) => a.id.localeCompare(b.id));
  for (const proposition of relationships) {
    const grade = standing(model, proposition.id);
    const edge: Edge = { proposition, standing: grade.summary, accepted: grade.accepted };
    const rule = RELATIONS[proposition.relation];
    if (rule.forward) push(proposition.from, { edge, direction: "forward", next: proposition.to });
    if (rule.backward) push(proposition.to, { edge, direction: "backward", next: proposition.from });
  }
  return out;
}

interface Candidate {
  readonly concept: string;
  readonly seed: string;
  readonly path: readonly Hop[];
  readonly weakest: StandingSummary;
}

/** The total order over candidate paths. Negative means `a` is the better path. */
function compareCandidates(a: Candidate, b: Candidate): number {
  const strength = STRENGTH[b.weakest] - STRENGTH[a.weakest];
  if (strength !== 0) return strength;
  const hops = a.path.length - b.path.length;
  if (hops !== 0) return hops;
  const ids = a.path.map((hop) => hop.proposition).join("|").localeCompare(b.path.map((hop) => hop.proposition).join("|"));
  if (ids !== 0) return ids;
  return a.concept.localeCompare(b.concept);
}

/**
 * Walk from the changed concepts, settling each reached concept on its best
 * path and keeping every other edge that reached it.
 *
 * `proposed` names relationship propositions the analysed change introduces;
 * they are followed whatever the budget says about candidates.
 */
export function propagate(
  model: WorkingModel,
  seeds: readonly string[],
  limits: Budget,
  proposed: ReadonlySet<string> = new Set(),
): Propagation {
  for (const seed of seeds) {
    if (!model.concepts.has(seed)) throw new Error(`Cannot propagate from unknown concept "${seed}"`);
  }
  const arcs = adjacency(model);
  const excluded = new Set(limits.exclude);
  const sortedSeeds = [...new Set(seeds)].sort();
  const seedSet = new Set(sortedSeeds);

  const settled = new Map<string, { candidate: Candidate; alternatives: Map<string, Hop> }>();
  const declined = new Map<string, StandingSummary>();
  const followedProposed = new Set<string>();

  const toHop = (arc: Arc): Hop => ({
    proposition: arc.edge.proposition.id,
    from: arc.edge.proposition.from,
    relation: arc.edge.proposition.relation,
    to: arc.edge.proposition.to,
    direction: arc.direction,
    standing: arc.edge.standing,
    proposed: proposed.has(arc.edge.proposition.id),
  });

  /** Expand one concept's outgoing arcs into candidates, or record them as alternatives and declines. */
  const expand = (from: Candidate, queue: Candidate[]): void => {
    if (from.path.length >= limits.maxHops) return;
    const arrivedBy = from.path[from.path.length - 1]?.proposition;
    for (const arc of arcs.get(from.concept) ?? []) {
      if (excluded.has(arc.next)) continue;
      // Crossing back over the edge this concept was reached by says nothing new.
      if (arc.edge.proposition.id === arrivedBy) continue;
      const contested = arc.edge.standing === "CONTRADICTED";
      const isProposed = proposed.has(arc.edge.proposition.id);
      if (isProposed) followedProposed.add(arc.edge.proposition.id);
      if (!arc.edge.accepted && !contested && !isProposed && !limits.followCandidates) {
        declined.set(arc.edge.proposition.id, arc.edge.standing);
        continue;
      }
      if (seedSet.has(arc.next)) continue;
      const hop = toHop(arc);
      const already = settled.get(arc.next);
      if (already !== undefined) {
        // Reached before by a better or equal path: keep the edge as an alternative.
        if (!already.candidate.path.some((step) => step.proposition === hop.proposition)) {
          already.alternatives.set(hop.proposition, hop);
        }
        continue;
      }
      const path = [...from.path, hop];
      queue.push({ concept: arc.next, seed: from.seed, path, weakest: path.map((step) => step.standing).reduce(weaker) });
    }
  };

  const queue: Candidate[] = [];
  for (const seed of sortedSeeds) expand({ concept: seed, seed, path: [], weakest: "DEMONSTRATED" }, queue);

  while (queue.length > 0) {
    queue.sort(compareCandidates);
    const best = queue.shift();
    if (best === undefined) break;
    const already = settled.get(best.concept);
    if (already !== undefined) {
      const last = best.path[best.path.length - 1];
      if (last !== undefined && !already.candidate.path.some((step) => step.proposition === last.proposition)) {
        already.alternatives.set(last.proposition, last);
      }
      continue;
    }
    settled.set(best.concept, { candidate: best, alternatives: new Map() });
    expand(best, queue);
  }

  const reach: Reach[] = [...settled.values()]
    .map(({ candidate, alternatives }) => {
      const alternativeHops = [...alternatives.values()].sort((a, b) => a.proposition.localeCompare(b.proposition));
      const contested =
        candidate.path.some((step) => step.standing === "CONTRADICTED") ||
        alternativeHops.some((step) => step.standing === "CONTRADICTED");
      return {
        concept: candidate.concept,
        seed: candidate.seed,
        hops: candidate.path.length,
        path: candidate.path,
        alternatives: alternativeHops,
        weakest: candidate.weakest,
        contested,
        confidence: confidenceOfPath(candidate.weakest, candidate.path.length, contested),
      };
    })
    .sort((a, b) => a.hops - b.hops || a.concept.localeCompare(b.concept));

  // What the budget stopped in front of: concepts settled at the hop limit
  // whose onward arcs lead somewhere the walk never settled.
  const truncated = reach
    .filter((entry) => entry.hops === limits.maxHops)
    .map((entry) => ({
      concept: entry.concept,
      onward: [...new Set(
        (arcs.get(entry.concept) ?? [])
          .filter((arc) => !settled.has(arc.next) && !seedSet.has(arc.next) && !excluded.has(arc.next))
          .map((arc) => arc.next),
      )].sort(),
    }))
    .filter((entry) => entry.onward.length > 0);

  // A reached concept is on the frontier when the model records no
  // propagating arc out of it other than the edges it arrived by, and it is
  // the kind of thing that has consumers. A report or an external system is
  // where meaning ends up, not somewhere it flows on from.
  const frontier = reach
    .filter((entry) => FRONTIER_KINDS.has(model.concepts.get(entry.concept)?.kind ?? "ENTITY"))
    .filter((entry) => {
      const arrivedBy = new Set([entry.path[entry.path.length - 1]?.proposition, ...entry.alternatives.map((hop) => hop.proposition)]);
      return (arcs.get(entry.concept) ?? []).every((arc) => arrivedBy.has(arc.edge.proposition.id));
    })
    .map((entry) => entry.concept);

  return {
    budget: limits,
    seeds: sortedSeeds,
    reach,
    frontier,
    truncated,
    declined: [...declined.entries()]
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([proposition, grade]) => ({ proposition, standing: grade })),
    proposed: [...followedProposed].sort(),
  };
}

/** The sentence for one hop, in the direction it was crossed. */
export function phraseHop(model: WorkingModel, hop: Hop): string {
  const from = model.concepts.get(hop.from)?.name ?? hop.from;
  const to = model.concepts.get(hop.to)?.name ?? hop.to;
  return `${from} ${RELATIONS[hop.relation].phrase} ${to}`;
}

/** The standing label a brief shows for a hop: the change's own edges read PROPOSED, not UNSUPPORTED. */
export function hopLabel(hop: Hop): string {
  return hop.proposed ? "PROPOSED" : hop.standing;
}
