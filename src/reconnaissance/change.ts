/**
 * A proposed change, as a change in meaning, and what its analysis needs to
 * ask before anyone opens a file.
 *
 * Change analysis begins with meaning, not with grep. Given a request such as
 * "orders above EUR 50,000 require finance approval before fulfilment", an
 * agent proposes a **semantic delta**: which existing concepts change
 * meaning, which are new, which are removed, and which relationships the
 * change would add. That delta is a hypothesis about the system, not a
 * description of its code. Machinery then checks that the hypothesis is
 * coherent against the working model (every modified concept exists, every
 * added one is new, every relationship endpoint is either known or being
 * added), derives the seeds for propagation, and produces the deterministic
 * half of an investigation: which threads to follow, which contradictions the
 * change lands on, which reached concepts the model knows nothing beyond, and
 * which actions in reach leave no recorded evidence.
 *
 * The last of those is a negative-space check and it is phrased as a
 * question. An action the model shows nothing recording may be incomplete
 * investigation, a wrong reconstruction, technical debt, a compliance gap or
 * intentional. Machinery can notice the absence; it cannot classify it.
 *
 * Kept separate from the working model on purpose: the model is durable
 * understanding of the product; a delta, its propagation and its questions
 * belong to one proposed change and are discarded or superseded with it.
 *
 * Classification: MACHINERY. Single witness (docs/reconnaissance/example).
 */

import type { Budget, Propagation, Reach } from "./propagation.js";
import { propagate } from "./propagation.js";
import {
  RELATIONS,
  buildWorkingModel,
  conceptsOf,
  mergeModelInputs,
  openConflicts,
  phrase,
  relationshipsOf,
  standing,
  statementsAbout,
  understandingOf,
} from "./model.js";
import type { ConceptInput, Confidence, Conflict, Relation, StandingSummary, Understanding, WorkingModel } from "./model.js";

export const CHANGE_KINDS = ["ADD", "MODIFY", "REMOVE"] as const;
export type ChangeKind = (typeof CHANGE_KINDS)[number];

export interface ConceptChangeInput {
  readonly kind: ChangeKind;
  /** The concept id: existing for MODIFY and REMOVE, new for ADD. */
  readonly concept: string;
  /** What changes about its meaning, in one sentence. */
  readonly statement: string;
  /** Required for ADD: the concept as it would exist. */
  readonly definition?: Omit<ConceptInput, "id"> | undefined;
}

export interface RelationshipChangeInput {
  readonly from: string;
  readonly relation: Relation;
  readonly to: string;
  /** Why the change would create this relationship. */
  readonly statement: string;
  /** The cardinality the change proposes, in the model's form (`1`, `0..1`, `1..*`, `0..*`); checked by the same rule. */
  readonly cardinality?: string | undefined;
}

export interface SemanticDeltaInput {
  /** The request, in the requester's own words. Preserved verbatim. */
  readonly request: string;
  readonly changes: readonly ConceptChangeInput[];
  /** Relationships the change would add. Endpoints may be ADDed concepts. */
  readonly relationships?: readonly RelationshipChangeInput[] | undefined;
}

export interface SemanticDelta {
  readonly request: string;
  readonly changes: readonly ConceptChangeInput[];
  readonly relationships: readonly RelationshipChangeInput[];
  /** Existing concepts whose meaning the change touches: the propagation seeds. */
  readonly seeds: readonly string[];
  /** Concepts the change introduces. */
  readonly added: readonly string[];
}

/**
 * Check a proposed delta for structural coherence against the model. The
 * agent proposed the meaning; this says whether the proposal refers to
 * things that exist.
 */
export function semanticDelta(model: WorkingModel, input: SemanticDeltaInput): SemanticDelta {
  if (input.request.trim() === "") throw new Error("A semantic delta preserves the request it analyses; received none");
  if (input.changes.length === 0) throw new Error("A semantic delta changes at least one concept");

  const added = new Set<string>();
  const seeds = new Set<string>();
  const touched = new Set<string>();
  for (const change of input.changes) {
    if (!CHANGE_KINDS.includes(change.kind)) {
      throw new Error(`Change to "${change.concept}" has unknown kind "${change.kind}"; one of ${CHANGE_KINDS.join(", ")}`);
    }
    if (change.statement.trim() === "") {
      throw new Error(`Change to "${change.concept}" says nothing about what changes`);
    }
    if (touched.has(change.concept)) {
      throw new Error(`Concept "${change.concept}" is changed twice in one delta; state the change once`);
    }
    touched.add(change.concept);
    if (change.kind === "ADD") {
      if (model.concepts.has(change.concept)) {
        throw new Error(`Change ADDs "${change.concept}", which the model already has. If its meaning changes, the kind is MODIFY.`);
      }
      if (change.definition === undefined) {
        throw new Error(`Change ADDs "${change.concept}" without defining it (name and kind)`);
      }
      added.add(change.concept);
    } else {
      if (!model.concepts.has(change.concept)) {
        throw new Error(`Change ${change.kind}s "${change.concept}", which the model does not have. A new concept is an ADD.`);
      }
      seeds.add(change.concept);
    }
  }

  const relationships = input.relationships ?? [];
  for (const relationship of relationships) {
    if (!(relationship.relation in RELATIONS)) {
      throw new Error(`New relationship uses unknown relation "${relationship.relation}"`);
    }
    for (const end of [relationship.from, relationship.to]) {
      if (!model.concepts.has(end) && !added.has(end)) {
        throw new Error(`New relationship names "${end}", which neither the model nor the delta defines`);
      }
    }
    if (relationship.statement.trim() === "") {
      throw new Error(`New relationship ${relationship.from} ${relationship.relation} ${relationship.to} gives no reason`);
    }
    // An existing concept that acquires a new relationship changes meaning.
    for (const end of [relationship.from, relationship.to]) if (model.concepts.has(end)) seeds.add(end);
  }

  return {
    request: input.request,
    changes: [...input.changes],
    relationships: [...relationships],
    seeds: [...seeds].sort(),
    added: [...added].sort(),
  };
}

/**
 * The model as it would be with the delta's new concepts and relationships
 * present as UNSUPPORTED propositions, so propagation can walk through them.
 * Nothing about the real model changes; the hypothetical relationships are
 * marked by id prefix and standing.
 */
export function withDelta(model: WorkingModel, delta: SemanticDelta): WorkingModel {
  const concepts: ConceptInput[] = [];
  for (const change of delta.changes) {
    if (change.kind === "ADD" && change.definition !== undefined) {
      concepts.push({ id: change.concept, ...change.definition });
    }
  }
  const propositions = delta.relationships.map((relationship, index) => ({
    id: `DELTA-${index + 1}`,
    kind: "RELATIONSHIP" as const,
    from: relationship.from,
    relation: relationship.relation,
    to: relationship.to,
    cardinality: relationship.cardinality,
    note: relationship.statement,
  }));
  return buildWorkingModel(
    mergeModelInputs(toInput(model), { concepts, propositions, evidence: [], bearings: [] }),
  );
}

/** A model back to its input form, for merging. Lossless. */
export function toInput(model: WorkingModel) {
  return {
    concepts: [...model.concepts.values()],
    propositions: [...model.propositions.values()],
    evidence: [...model.evidence.values()].map((item) => ({
      id: item.id,
      kind: item.kind,
      anchor: item.anchor,
      revision: item.revision,
      provenance: item.provenance,
      excerpt: item.excerpt,
      reached: item.reached,
      enumeration: item.enumeration,
    })),
    bearings: [...model.bearings],
    conflicts: [...model.conflicts],
    resolutions: [...model.resolutions],
    acceptances: [...model.acceptances].map((entry) => ({
      proposition: entry.proposition,
      provenance: entry.provenance,
      note: entry.note,
    })),
  };
}

// -- the analysis -------------------------------------------------------------

export const THREAD_KINDS = [
  /** An edge on a propagation path whose standing is not accepted: verify or falsify it. */
  "WEAK_EDGE",
  /** An edge the delta itself proposes: find what would carry it. */
  "PROPOSED_EDGE",
  /** A contradiction the change lands on: resolve before the affected work can be estimated. */
  "CONTRADICTION",
  /** A reached concept the model knows nothing downstream of: what consumes it? */
  "FRONTIER",
  /** The budget stopped here with edges onward: continue at a larger budget or by hand. */
  "TRUNCATED",
  /** An action in reach with no RECORDS_IN edge: unrecorded, unmodelled, or intentional? */
  "UNRECORDED_ACTION",
  /** A changed concept about which nothing is stated: the meaning being changed is a name only. */
  "UNSTATED_MEANING",
  /** A relationship a REMOVE would take with it: what depends on it afterwards? */
  "SEVERED_EDGE",
] as const;

export type ThreadKind = (typeof THREAD_KINDS)[number];

/** A thread for the next investigator, machine-generated and phrased as a question. */
export interface Thread {
  readonly kind: ThreadKind;
  readonly concept: string;
  readonly proposition?: string;
  readonly question: string;
}

export interface ChangeAnalysis {
  readonly delta: SemanticDelta;
  /** The model the walk ran over: the working model plus the delta's hypothetical edges. */
  readonly model: WorkingModel;
  readonly propagation: Propagation;
  readonly threads: readonly Thread[];
  /** Open conflicts touching a seed or a reached concept. */
  readonly conflicts: readonly Conflict[];
  /**
   * How well the model understands each changed (existing) concept. This is
   * the confidence a work item changing that concept may claim; added
   * concepts are not here because nothing in the existing system is known
   * about them, and their uncertainty is a REQUIREMENTS matter the work item
   * declares.
   */
  readonly seeds: readonly Understanding[];
  /**
   * What a work item touching each concept in the blast surface may claim:
   * for a changed concept, what the model understands about it; for a reached
   * concept, the weaker of the path that reached it and what the model
   * understands about it; for an added concept, high. One derivation, used by
   * the work breakdown and the briefs alike, so the number in a table can
   * never disagree with the prose beside it. Until 2026-09-13 a reached
   * concept was graded by its path alone, so a contradicted statement about
   * it capped nothing (final review, P1).
   */
  readonly grounding: readonly Grounding[];
  /** Propositions about anything in reach that citable evidence contradicts, whether or not a Conflict names them. */
  readonly contradicted: readonly string[];
}

export interface Grounding {
  readonly concept: string;
  readonly role: "changed" | "added" | "reached";
  /** Confidence carried by the recorded path; absent for changed and added concepts. */
  readonly path?: Confidence;
  readonly understanding: Understanding;
  /** The ceiling a work item touching this concept may claim. */
  readonly confidence: Confidence;
}

const CONFIDENCE_RANK: Readonly<Record<Confidence, number>> = { high: 3, medium: 2, low: 1 };

function weakerConfidence(left: Confidence, right: Confidence): Confidence {
  return CONFIDENCE_RANK[left] <= CONFIDENCE_RANK[right] ? left : right;
}

/**
 * Deterministic analysis of a delta: propagate, then ask the questions the
 * walk exposes. No interpretation happens here; what needs interpreting is
 * returned as a thread.
 */
export function analyseChange(model: WorkingModel, delta: SemanticDelta, limits: Budget): ChangeAnalysis {
  const hypothetical = withDelta(model, delta);
  const proposedIds = new Set(delta.relationships.map((_, index) => `DELTA-${index + 1}`));
  // Added concepts are changed meaning too: what they attach to is reached.
  const propagation = propagate(hypothetical, [...delta.seeds, ...delta.added], limits, proposedIds);
  const inReach = new Set([...delta.seeds, ...delta.added, ...propagation.reach.map((entry) => entry.concept)]);

  const threads: Thread[] = [];
  const weakSeen = new Set<string>();
  const weakEdge = (propositionId: string, concept: string): void => {
    if (weakSeen.has(propositionId) || proposedIds.has(propositionId)) return;
    const grade = standing(hypothetical, propositionId);
    if (grade.accepted) return;
    weakSeen.add(propositionId);
    const proposition = hypothetical.propositions.get(propositionId);
    const sentence = proposition === undefined ? propositionId : phrase(hypothetical, proposition);
    threads.push({
      kind: "WEAK_EDGE",
      concept,
      proposition: propositionId,
      question: `"${sentence}" stands ${describe(grade.summary)}. Does the implementation bear it out, and what else consumes it?`,
    });
  };
  // Every edge the walk examined, on a path or beside it, is a thread when it is not accepted.
  for (const entry of propagation.reach) {
    for (const hop of entry.path) weakEdge(hop.proposition, hop.to);
    for (const hop of entry.alternatives) weakEdge(hop.proposition, entry.concept);
  }
  // A contradicted relationship touching anything the change reaches is a
  // thread whether or not the walk crossed it. A contradiction in reach is
  // the most estimate-changing finding there is, and its visibility cannot
  // depend on the direction table or on which route the walk took.
  const contradicted = new Set<string>();
  for (const concept of [...inReach].sort()) {
    for (const relationship of relationshipsOf(hypothetical, concept)) {
      if (standing(hypothetical, relationship.id).summary !== "CONTRADICTED") continue;
      contradicted.add(relationship.id);
      weakEdge(relationship.id, concept);
    }
  }
  // The same argument for a contradicted *statement* about anything in reach.
  // A Conflict record is richer modelling and, when one names the statement,
  // its thread covers this; but the safety property must not depend on an
  // agent having recorded one (final review of 2026-09-13, P1).
  const named = new Set(hypothetical.conflicts.flatMap((conflict) => conflict.between));
  const statementSeen = new Set<string>();
  for (const concept of [...inReach].sort()) {
    for (const statement of statementsAbout(hypothetical, concept)) {
      const grade = standing(hypothetical, statement.id);
      if (grade.summary !== "CONTRADICTED") continue;
      contradicted.add(statement.id);
      if (named.has(statement.id) || statementSeen.has(statement.id)) continue;
      statementSeen.add(statement.id);
      threads.push({
        kind: "CONTRADICTION",
        concept,
        proposition: statement.id,
        question: `"${statement.statement}" is supported by ${[...Object.values(grade.supports).flat()].sort().join(", ") || "nothing"} and contradicted by ${grade.contradicts.join(", ")}. No conflict record refines it. Is the rule wrong, too broad, or is the contradicting artefact a defect or a privileged exception? The change reaches ${name(hypothetical, concept)}.`,
      });
    }
  }

  // Every relationship the delta proposes is a thread, whether or not the walk
  // crossed it: its endpoints are usually both seeds, so the walk never does.
  delta.relationships.forEach((relationship, index) => {
    const id = `DELTA-${index + 1}`;
    const proposition = hypothetical.propositions.get(id);
    const sentence = proposition === undefined ? id : phrase(hypothetical, proposition);
    threads.push({
      kind: "PROPOSED_EDGE",
      concept: relationship.to,
      proposition: id,
      question: `The change proposes "${sentence}" (${relationship.statement}). What implementation would carry it, and what existing behaviour does it displace?`,
    });
  });

  const conflicts = openConflicts(hypothetical).filter((conflict) =>
    conflict.between.some((id) => {
      const proposition = hypothetical.propositions.get(id);
      if (proposition === undefined) return false;
      return conceptsOf(proposition).some((concept) => inReach.has(concept));
    }),
  );
  for (const conflict of conflicts) {
    const [a, b] = conflict.between.map((id) => {
      const proposition = hypothetical.propositions.get(id);
      return proposition === undefined ? id : phrase(hypothetical, proposition);
    }) as [string, string];
    const concept = conceptOfConflict(hypothetical, conflict, inReach);
    threads.push({
      kind: "CONTRADICTION",
      concept,
      proposition: conflict.id,
      question: `"${a}" and "${b}" cannot both hold as stated (${conflict.note}). Is this a privileged exception, a defect, or a reconstruction that is too broad? The change reaches it.`,
    });
  }

  for (const concept of propagation.frontier) {
    threads.push({
      kind: "FRONTIER",
      concept,
      question: `${name(hypothetical, concept)} is reached and the model records nothing downstream of it. What consumes it: events, jobs, reports, exports, notifications?`,
    });
  }
  for (const stop of propagation.truncated) {
    threads.push({
      kind: "TRUNCATED",
      concept: stop.concept,
      question: `The ${limits.name} budget stopped at ${name(hypothetical, stop.concept)} with edges onward to ${stop.onward.map((id) => name(hypothetical, id)).join(", ")}. Follow them at a larger budget if the estimate depends on them.`,
    });
  }

  for (const id of [...inReach].sort()) {
    const concept = hypothetical.concepts.get(id);
    if (concept === undefined) continue;
    if (concept.kind === "ACTION") {
      const records = [...hypothetical.propositions.values()].some(
        (proposition) => proposition.kind === "RELATIONSHIP" && proposition.relation === "RECORDS_IN" && proposition.from === id,
      );
      if (!records) {
        threads.push({
          kind: "UNRECORDED_ACTION",
          concept: id,
          question: `${concept.name} is an action in reach and the model shows nothing recording it. Incomplete investigation, no audit evidence, or intentional?`,
        });
      }
    }
    // Asked of the changed concepts only: a change to meaning the model
    // cannot state is a change to a name.
    if (delta.seeds.includes(id) && statementsAbout(hypothetical, id).length === 0) {
      threads.push({
        kind: "UNSTATED_MEANING",
        concept: id,
        question: `${concept.name} is being changed and no statement in the model says what it means today; the model knows it by name and relationships only. Reconstruct its meaning before estimating a change to it.`,
      });
    }
  }

  // A REMOVE takes its relationships with it. The walk propagates from the
  // removed concept as from any changed one; this says which edges go.
  for (const change of delta.changes) {
    if (change.kind !== "REMOVE") continue;
    for (const relationship of relationshipsOf(hypothetical, change.concept)) {
      const other = relationship.from === change.concept ? relationship.to : relationship.from;
      const grade = standing(hypothetical, relationship.id);
      threads.push({
        kind: "SEVERED_EDGE",
        concept: other,
        proposition: relationship.id,
        question: `Removing ${name(hypothetical, change.concept)} severs "${phrase(hypothetical, relationship)}" [${grade.summary}]. What does ${name(hypothetical, other)} do without it, and what replaces the relationship?`,
      });
    }
  }

  threads.sort((a, b) => a.kind.localeCompare(b.kind) || a.concept.localeCompare(b.concept) || (a.proposition ?? "").localeCompare(b.proposition ?? ""));

  const seeds = delta.seeds.map((seed) => understandingOf(hypothetical, seed));

  const grounding: Grounding[] = [
    ...seeds.map((understanding): Grounding => ({ concept: understanding.concept, role: "changed", understanding, confidence: understanding.confidence })),
    ...delta.added.map((concept): Grounding => ({ concept, role: "added", understanding: understandingOf(hypothetical, concept), confidence: "high" })),
    ...propagation.reach.map((entry): Grounding => {
      const understanding = understandingOf(hypothetical, entry.concept);
      return {
        concept: entry.concept,
        role: "reached",
        path: entry.confidence,
        understanding,
        confidence: weakerConfidence(entry.confidence, understanding.confidence),
      };
    }),
  ];

  return { delta, model: hypothetical, propagation, threads, conflicts, seeds, grounding, contradicted: [...contradicted].sort() };
}

/** The ceiling for one concept in the blast surface, or undefined when the change does not touch it. */
export function groundingOf(analysis: ChangeAnalysis, concept: string): Grounding | undefined {
  return analysis.grounding.find((entry) => entry.concept === concept);
}

function describe(summary: StandingSummary): string {
  switch (summary) {
    case "INFERRED":
      return "on implementation artefacts alone; nothing states or tests it";
    case "CLAIMED":
      return "on a person's word alone; nothing read or run in the system bears it out";
    case "SUSPECTED":
      return "on a name alone";
    case "UNSUPPORTED":
      return "with nothing bearing on it";
    case "CONTRADICTED":
      return "contradicted";
    default:
      return summary.toLowerCase();
  }
}

function name(model: WorkingModel, concept: string): string {
  return model.concepts.get(concept)?.name ?? concept;
}

function conceptOfConflict(model: WorkingModel, conflict: Conflict, inReach: ReadonlySet<string>): string {
  for (const id of conflict.between) {
    const proposition = model.propositions.get(id);
    if (proposition === undefined) continue;
    const hit = [...conceptsOf(proposition)].sort().find((concept) => inReach.has(concept));
    if (hit !== undefined) return hit;
  }
  return conflict.between[0];
}

/** Reach entries grouped by the reached concept's kind, for a blast-surface table. */
export function reachByKind(analysis: ChangeAnalysis): ReadonlyMap<string, readonly Reach[]> {
  const out = new Map<string, Reach[]>();
  for (const entry of analysis.propagation.reach) {
    const kind = analysis.model.concepts.get(entry.concept)?.kind ?? "ENTITY";
    const list = out.get(kind) ?? [];
    list.push(entry);
    out.set(kind, list);
  }
  return new Map([...out.entries()].sort((a, b) => a[0].localeCompare(b[0])));
}
