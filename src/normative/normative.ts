/**
 * Normative expectations and their evaluation over a record of canonical
 * facts: stage 2 of docs/normative-sources-as-semantic-models-2026-09-24.md,
 * as reconciled in docs/normative-sources-stage-2-reconciliation-2026-09-24.md.
 *
 *   canonical reality (TARGET propositions, evidence, bearings, acceptances)
 *     +
 *   normative expectation, applicability conditions, relations between provisions
 *     ->
 *   evaluation (derived, addressable, reproducible; rests on both, writes into neither)
 *
 * An **expectation** is a payload on one DOMAIN proposition: the provision it
 * reads, at an edition, in one canonical spelling; the matter it rules on; the
 * parameters it leaves open; its period of force. The proposition keeps its
 * standing, derived from knowledge bearings like any other.
 *
 * A **relation** between provisions is sourced by a proposition with standing
 * and has a period of force: PREVAILS orders two expectations on a matter,
 * SPECIFIES binds an open parameter. Nothing else is built (DEEMS_SATISFIED_BY,
 * TRANSPOSES, PRESUMES_CONFORMITY were not exercised by the stage 1 witness).
 *
 * An **evaluation** is an addressable derived reading of one expectation, for
 * one subject, as at one moment. It is computed by `evaluate` from records and
 * returned; it is never stored and carries no compliance word. It reports
 * whether the expectation applies (and why, and settled by whom), how the
 * requirement's target propositions stand, what a population or a window the
 * record covers, which bindings and priorities it relied on, and what remains
 * unsettled. A person with standing draws the conclusion.
 *
 * The refusals and readings that carry the epistemics:
 *
 *   - a regime never restates a canonical fact: conditions and requirement
 *     leaves are TARGET propositions of the record, cited directly; the
 *     expectation is a DOMAIN proposition; knowledge never becomes a leaf;
 *   - every evaluation names the conditions under which the expectation
 *     applies; a condition with declared settlers is settled only by an
 *     acceptance from one of them, and an acceptance from anybody else is
 *     reported and settles nothing; evidence alone neither shows nor refutes
 *     such a condition, so a refuted one reads "does not apply, unsettled";
 *   - the expectation's own reading of its provision keeps its standing, and
 *     an evaluation applying a reading knowledge does not support says so;
 *   - a requirement is a term of JOINT and ALTERNATIVE nodes over propositions
 *     about the subject; a contradicted leaf contests the whole term, a joint
 *     reads its weakest leaf, an alternative its strongest, and a third
 *     support changes nothing; a contradicted binding or completeness
 *     statement is reported, never folded into the requirement's word;
 *   - a population is read member by member, each member's leaves about that
 *     member and standing for no other member, and capped at the standing of
 *     the proposition that says its enumeration is complete (F8);
 *   - a window is supplied with the name of the rule that computed it; an
 *     observation covers a closed period, never an open one, at the standing
 *     its evidence licenses, so a window a document covers is covered at
 *     ASSERTED and never as demonstrated; covered time is read along the
 *     term (a joint where all its parts are covered, an alternative where
 *     one is) and member by member; what no observation covers is uncovered,
 *     never "held throughout" (F10);
 *   - every reading concluded from the absence of a record names the relation
 *     it closed and the enumeration it closed it under (F4), the priority
 *     reading included: it is read against the evaluations in one call as at
 *     one moment, and an evaluation as at another moment is named, not read;
 *   - two applicable expectations on one matter for one subject, with no
 *     accepted PREVAILS in force between them, are a conflict the machinery
 *     reports and never resolves (F28); a PREVAILS is accepted on its source's
 *     standing or on an acceptance by a settler the relation declares, and an
 *     acceptance by anybody else orders nothing, as it settles nothing; every
 *     accepted displacer is listed and none is ranked or chosen; orderings
 *     are read between pairs and say so where they may not compose;
 *   - standing and coverage are two readings of one term: standing says what
 *     the record licenses about the term, coverage whether a route the term
 *     allows has observations over the window, read over the leaves the
 *     record does not contradict; where they part, the evaluation says so
 *     and never that a covered window means the requirement holds;
 *   - what the reading says, and the order it says it in, never follow the
 *     order of the call; the digest is over the request in canonical order;
 *   - `restsOn` is computed from every id the evaluation read, never supplied
 *     (F16), and the inputs digest covers everything that can change the
 *     reading: the records read, the request as built, the relations applied
 *     and the evaluations it was read against.
 *
 * What is not here, and why: docs/normative-sources-stage-2-reconciliation-2026-09-24.md,
 * section 5. In particular no rules language, no fixed point, no truth values
 * beside standing, no calendar, no modality, no incremental maintenance.
 *
 * Imports the kernel, the library and the reconnaissance model. It does not
 * import the inquiry (nothing may); it reads a `{ model, scopes }` value, which
 * an `Inquiry` satisfies.
 *
 * Classification: MACHINERY plus one OPINIONATED PACK stance (the evaluation's
 * readings), single witness family: the section 8 world, in tests/normative.
 */

import type { Instant } from "../kernel/time.js";
import { instant } from "../kernel/time.js";
import { formatSubjectRef } from "../kernel/refs.js";
import type { Explanation, ExplanationTerm } from "../library/projection.js";
import { term as explanationTerm } from "../library/projection.js";
import { canonical, sha256Hex } from "../reconnaissance/digest.js";
import type { Licence, Proposition, Standing, StandingSummary, WorkingModel } from "../reconnaissance/model.js";
import { ACCEPTED_STANDINGS, STANDINGS, standing } from "../reconnaissance/model.js";
import type { Period, PeriodInput } from "./period.js";
import { contains, formatPeriod, intersect, period, uncovered, union } from "./period.js";

export const CALCULATION_VERSION = "normative-evaluation/4";

// -- the record read ---------------------------------------------------------------

export type Scope = "DOMAIN" | "TARGET";

/** What an evaluation reads: a working model and the scope of every proposition. An `Inquiry` is one. */
export interface Reading {
  readonly model: WorkingModel;
  readonly scopes: ReadonlyMap<string, Scope>;
}

// -- provisions and expectations ---------------------------------------------------

/** A provision of one source at one edition. `source` is a catalog entry id. */
export interface Provision {
  readonly source: string;
  readonly edition: string;
  /** One canonical spelling: `30(3)(f)`, `3(22)`, `28(3)/sub3`, `GV.SC-05`. */
  readonly point: string;
}

const SOURCE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const POINT = /^(?:\d+[a-z]?(?:\([0-9a-z]+\))*(?:\/(?:sub|sent)\d+)?|[A-Z]{2}\.[A-Z]{2}-\d{2}|[A-Z]{2}-\d+(?:\(\d+\))?)$/;

export function provisionKey(provision: Provision): string {
  return `${provision.source}@${provision.edition}#${provision.point}`;
}

export interface Expectation {
  /** The provision key: the identity two independent derivations agree on. */
  readonly key: string;
  readonly proposition: string;
  readonly provision: Provision;
  /** What the provision rules on, so that two expectations competing for one matter can be found. */
  readonly matter: string;
  readonly parameters: readonly string[];
  readonly inForce?: Period;
}

export interface ExpectationInput {
  readonly proposition: string;
  readonly provision: Provision;
  readonly matter: string;
  readonly parameters?: readonly string[] | undefined;
  readonly inForce?: PeriodInput | undefined;
}

// -- relations between provisions -------------------------------------------------

export const RELATION_KINDS = ["PREVAILS", "SPECIFIES"] as const;
export type RelationKind = (typeof RELATION_KINDS)[number];

/** Who or what issued the relation, at which edition: a catalog entry, a guideline, a policy at a version. */
export interface RelationSource {
  readonly ref: string;
  readonly edition: string;
}

export interface ConditionInput {
  readonly proposition: string;
  /** IF: the expectation applies only if this holds. UNLESS: it applies unless this holds. Relations use IF only. */
  readonly sense?: "IF" | "UNLESS" | undefined;
  /** Sources whose acceptance settles the condition, as `system/type/id`, with `*` allowed as the id. Empty: the record can show it. */
  readonly settlers?: readonly string[] | undefined;
}

export interface Condition {
  readonly proposition: string;
  readonly sense: "IF" | "UNLESS";
  readonly settlers: readonly string[];
}

export type Relation =
  | {
      readonly id: string;
      readonly kind: "PREVAILS";
      readonly prevails: string;
      readonly over: string;
      readonly proposition: string;
      readonly source: RelationSource;
      readonly conditions: readonly Condition[];
      /** Sources whose acceptance makes the sourcing proposition accepted for ordering. With none declared, only the proposition's own standing does. */
      readonly settlers: readonly string[];
      readonly inForce?: Period;
    }
  | {
      readonly id: string;
      readonly kind: "SPECIFIES";
      readonly expectation: string;
      readonly parameter: string;
      readonly value: string;
      readonly proposition: string;
      readonly source: RelationSource;
      readonly inForce?: Period;
    };

export type RelationInput =
  | {
      readonly id: string;
      readonly kind: "PREVAILS";
      readonly prevails: string;
      readonly over: string;
      readonly proposition: string;
      readonly source: RelationSource;
      readonly conditions?: readonly ConditionInput[] | undefined;
      /** Who may settle the sourcing proposition for ordering, as `system/type/id` with `*` allowed as the id. */
      readonly settlers?: readonly string[] | undefined;
      readonly inForce?: PeriodInput | undefined;
    }
  | {
      readonly id: string;
      readonly kind: "SPECIFIES";
      readonly expectation: string;
      readonly parameter: string;
      readonly value: string;
      readonly proposition: string;
      readonly source: RelationSource;
      readonly inForce?: PeriodInput | undefined;
    };

// -- requirement terms --------------------------------------------------------------

/** A leaf is a TARGET proposition id. JOINT: all are needed. ALTERNATIVE: any one suffices. */
export type TermInput = string | { readonly joint: readonly TermInput[] } | { readonly alternative: readonly TermInput[] };

export type Term =
  | { readonly kind: "LEAF"; readonly proposition: string }
  | { readonly kind: "JOINT"; readonly parts: readonly Term[] }
  | { readonly kind: "ALTERNATIVE"; readonly parts: readonly Term[] };

// -- requests ---------------------------------------------------------------------

export interface PopulationInput {
  readonly members: readonly { readonly member: string; readonly requirement?: TermInput | undefined }[];
  /** The evidence record that enumerates the members: a register, an inventory. */
  readonly enumeratedBy: string;
  /** The TARGET proposition that the enumeration is complete. Its standing caps the population's reading. */
  readonly completeness: string;
}

export interface WindowInput {
  readonly period: PeriodInput;
  /** The name of the rule the window was computed under: `eu-1182-71-art3`, `rolling-twelve-months`, `stated-by-source`. */
  readonly rule: string;
  /** Who computed it, as `system/type/id`. The machinery computes no window. */
  readonly computedBy: string;
}

export interface ObservationInput {
  readonly proposition: string;
  readonly evidence: string;
  /** The closed period the observation covers. An open end is refused. */
  readonly covers: PeriodInput;
}

export interface TimeInput {
  /** WITHIN: an observation covers some instant of the window. THROUGHOUT: the window's covered and uncovered parts. */
  readonly mode: "WITHIN" | "THROUGHOUT";
  readonly window: WindowInput;
  readonly observations: readonly ObservationInput[];
}

export interface EvaluationRequest {
  readonly id: string;
  /** The expectation's provision key. */
  readonly expectation: string;
  /** The concept the reading is about. */
  readonly subject: string;
  /** The moment the record is read as at: valid time. */
  readonly at: string;
  readonly conditions: readonly ConditionInput[];
  readonly requirement?: TermInput | undefined;
  readonly population?: PopulationInput | undefined;
  readonly time?: TimeInput | undefined;
}

export interface NormativeInput {
  readonly expectations: readonly ExpectationInput[];
  readonly relations?: readonly RelationInput[] | undefined;
  readonly requests: readonly EvaluationRequest[];
}

// -- the evaluation ----------------------------------------------------------------

/** A read-time summary of the conditions, never stored: see `readApplicability`. */
export const APPLICABILITY_READINGS = ["APPLIES", "APPLIES_UNSETTLED", "UNDETERMINED", "CONTESTED", "DOES_NOT_APPLY_UNSETTLED", "DOES_NOT_APPLY", "NOT_IN_FORCE"] as const;
export type ApplicabilityReading = (typeof APPLICABILITY_READINGS)[number];

/** What the record says of one condition's proposition, before its sense is applied. */
export const CONDITION_STATES = ["SETTLED", "SHOWN", "UNSETTLED", "UNKNOWN", "CONTESTED", "REFUTED"] as const;
export type ConditionState = (typeof CONDITION_STATES)[number];

export interface ConditionReading {
  readonly proposition: string;
  readonly sense: "IF" | "UNLESS";
  readonly standing: StandingSummary;
  readonly state: ConditionState;
  readonly settledBy?: string;
  /** Acceptances recorded from sources that are not among the declared settlers. They settle nothing. */
  readonly undeclaredAcceptances: readonly string[];
  readonly settlers: readonly string[];
}

export interface LeafReading {
  readonly proposition: string;
  readonly standing: StandingSummary;
}

export interface ParameterReading {
  readonly name: string;
  /** CONTESTED: one binding, whose sourcing proposition is contradicted; it is reported and not applied. */
  readonly state: "BOUND" | "UNBOUND" | "CONFLICT" | "CONTESTED";
  readonly bindings: readonly { readonly relation: string; readonly value: string; readonly standing: StandingSummary; readonly source: RelationSource }[];
}

export interface PopulationReading {
  readonly enumeratedBy: string;
  readonly completeness: { readonly proposition: string; readonly standing: StandingSummary };
  /** Each member with the term it was read by, so that a reader sees what was read for it; a member without a term was not examined. */
  readonly members: readonly { readonly member: string; readonly standing: StandingSummary; readonly term?: Term }[];
  readonly counts: Readonly<Record<StandingSummary, number>>;
  /** The members' joint reading, capped at the completeness proposition's standing. */
  readonly standing: StandingSummary;
}

export interface TimeReading {
  readonly mode: "WITHIN" | "THROUGHOUT";
  readonly window: Period;
  readonly rule: string;
  readonly computedBy: string;
  /** Each leaf's observed time within the window, and the standing its coverage rests on: the strongest licence at which the same time is covered. */
  readonly leaves: readonly { readonly proposition: string; readonly covered: readonly Period[]; readonly uncovered: readonly Period[]; readonly standing: StandingSummary }[];
  /** Each member's covered time, read along its own term, where the request has a population. */
  readonly members?: readonly { readonly member: string; readonly covered: readonly Period[]; readonly uncovered: readonly Period[]; readonly reading: CoverageReading; readonly standing: StandingSummary }[];
  /**
   * The time the requirement holds by its term: a joint where every part is
   * covered, an alternative where one is; for a population, where every member
   * is. WITHIN asks less: every part of a joint observed at some instant of
   * the window, not necessarily one instant, so it can read COVERED where
   * `covered` is empty.
   */
  readonly covered: readonly Period[];
  readonly uncovered: readonly Period[];
  readonly reading: CoverageReading;
  /**
   * What the coverage rests on: the strongest standing at which the evidence
   * listed as observations already covers the same time. A window a log
   * demonstrates over two months and a policy asserts over the year is
   * COVERED at ASSERTED; "held throughout" on a document is never read as
   * demonstrated (F10).
   */
  readonly standing: StandingSummary;
}

export type CoverageReading = "COVERED" | "PARTLY_COVERED" | "NOT_COVERED";

export interface PriorityReading {
  /** Other evaluations on the same matter and subject that also apply, with nothing in force ordering them. */
  readonly conflicts: readonly string[];
  /** Every evaluation whose expectation an accepted PREVAILS in force sets over this one, in id order: all of them, none ranked, none chosen. */
  readonly displacedBy: readonly string[];
  readonly prevailsOver: readonly string[];
  /** PREVAILS relations not applied, because a condition is not met or the proposition sourcing them is not accepted: an ordering that depends on something unsettled. */
  readonly unsettled: readonly string[];
  /** The other evaluations in this call on the same matter and subject as at the same moment, whatever their applicability: the enumeration the priority reading is closed under. */
  readonly readAgainst: readonly string[];
  /** Evaluations in this call on the same matter and subject as at another moment: named, and not read, because a conflict is between two expectations at one moment. */
  readonly atOtherMoments: readonly string[];
}

export interface Evaluation {
  readonly id: string;
  readonly expectation: string;
  readonly provision: Provision;
  /** The standing of the DOMAIN proposition that reads the provision: what knowledge says of the reading this evaluation applies. */
  readonly expectationReading: { readonly proposition: string; readonly standing: StandingSummary };
  readonly subject: string;
  readonly at: Instant;
  readonly applicability: { readonly reading: ApplicabilityReading; readonly conditions: readonly ConditionReading[] };
  readonly requirement?: { readonly standing: StandingSummary; readonly term: Term; readonly leaves: readonly LeafReading[] };
  readonly population?: PopulationReading;
  readonly time?: TimeReading;
  readonly parameters: readonly ParameterReading[];
  readonly priority: PriorityReading;
  /** What is assumed, not settled, with who could settle it; and every closure the reading rests on. */
  readonly qualifications: readonly string[];
  /** Every id the evaluation read: propositions, evidence, relations, the expectation. Computed, never supplied. */
  readonly restsOn: readonly string[];
  readonly explanation: Explanation;
  readonly calculationVersion: string;
  readonly inputsDigest: string;
}

// -- construction --------------------------------------------------------------------

const ID = /^[\p{L}\p{N}][\p{L}\p{N}_.:+@-]*$/u;
const REF_PATTERN = /^[\p{L}\p{N}_.:+@-]+\/[\p{L}\p{N}_.:+@-]+\/(?:\*|[\p{L}\p{N}_.:+@-]+)$/u;
const RULE = /^[a-z0-9]+(?:[-./][a-z0-9]+)*$/;

function requireId(what: string, id: unknown): string {
  if (typeof id !== "string" || !ID.test(id)) throw new Error(`${what} id must be letters or digits followed by letters, digits or "_ . : + @ -": received "${String(id)}"`);
  return id;
}

function requireText(what: string, value: unknown): string {
  if (typeof value !== "string" || value.trim() === "") throw new Error(`${what} must not be empty`);
  return value;
}

function requireProposition(reading: Reading, what: string, id: string, scope: Scope): void {
  if (!reading.model.propositions.has(id)) throw new Error(`${what} names unknown proposition "${id}"`);
  const actual = reading.scopes.get(id);
  if (actual !== scope) {
    throw new Error(
      scope === "TARGET"
        ? `${what} names "${id}", which is scoped ${actual ?? "nowhere"}. An evaluation reads canonical facts about the target; what a source expects is the expectation, never a leaf or a condition.`
        : `${what} names "${id}", which is scoped ${actual ?? "nowhere"}. An expectation is what a source expects, a DOMAIN proposition borne on by knowledge; a fact about the target is not an expectation.`,
    );
  }
}

function buildCondition(reading: Reading, what: string, input: ConditionInput, allowUnless: boolean): Condition {
  if (input === undefined || typeof input !== "object") throw new Error(`${what} is not a condition`);
  requireProposition(reading, what, input.proposition, "TARGET");
  const sense = input.sense ?? "IF";
  if (sense !== "IF" && sense !== "UNLESS") throw new Error(`${what} has sense "${String(sense)}"; IF or UNLESS`);
  if (sense === "UNLESS" && !allowUnless) throw new Error(`${what} is UNLESS; a relation's conditions say when it holds, so they are IF`);
  return { proposition: input.proposition, sense, settlers: requireSettlers(what, input.settlers) };
}

function requireSettlers(what: string, input: readonly string[] | undefined): string[] {
  const settlers = [...(input ?? [])];
  for (const settler of settlers) {
    if (typeof settler !== "string" || !REF_PATTERN.test(settler)) {
      throw new Error(`${what} names settler "${String(settler)}"; a settler is a source reference "system/type/id", with "*" allowed as the id`);
    }
  }
  return settlers;
}

function isAbout(proposition: Proposition, concept: string): boolean {
  return proposition.kind === "STATEMENT" ? proposition.about.includes(concept) : proposition.from === concept || proposition.to === concept;
}

function concernsOf(proposition: Proposition): string {
  return proposition.kind === "STATEMENT" ? proposition.about.join(", ") : `${proposition.from}, ${proposition.to}`;
}

/**
 * A term over TARGET propositions about `about`: the evaluation's subject, or
 * one population member. For a member, `others` are the population's other
 * members: a statement read as one member's leaf may not be about another of
 * them, or one collective statement would be read as a demonstration about
 * each member it names (stage 1 P13; N3 of the blind repeat). A relationship
 * between two members may be read for either end, and not for both.
 */
function buildTerm(reading: Reading, what: string, input: TermInput, leaves: Set<string>, about: string, others: ReadonlySet<string> = new Set()): Term {
  if (typeof input === "string") {
    requireProposition(reading, `${what} leaf`, input, "TARGET");
    const proposition = reading.model.propositions.get(input)!;
    if (!isAbout(proposition, about)) {
      throw new Error(
        `${what} leaf "${input}" is about ${concernsOf(proposition)}, not "${about}". A requirement reads propositions about what it is evaluated for; a proposition about one instance does not stand for another.`,
      );
    }
    const shared = proposition.kind === "STATEMENT" ? proposition.about.filter((concept) => concept !== about && others.has(concept)) : [];
    if (shared.length > 0) {
      throw new Error(
        `${what} leaf "${input}" is about ${concernsOf(proposition)}, which includes ${shared.join(", ")}, another member of the same population. A member's leaf is about that member and about no other member; a statement about several members is the collective claim itself, and reading it for one member would make a member-specific demonstration out of it.`,
      );
    }
    leaves.add(input);
    return { kind: "LEAF", proposition: input };
  }
  if (input !== null && typeof input === "object") {
    const joint = (input as { joint?: unknown }).joint;
    const alternative = (input as { alternative?: unknown }).alternative;
    if (Array.isArray(joint) === Array.isArray(alternative)) throw new Error(`${what} node must be either { joint: [...] } or { alternative: [...] }`);
    const parts = (Array.isArray(joint) ? joint : alternative) as readonly TermInput[];
    if (parts.length < 2) throw new Error(`${what} node has ${parts.length} part(s); a joint or an alternative joins at least two, and one part is a leaf`);
    return { kind: Array.isArray(joint) ? "JOINT" : "ALTERNATIVE", parts: parts.map((part) => buildTerm(reading, what, part, leaves, about, others)) };
  }
  throw new Error(`${what} is not a term: a proposition id, { joint: [...] } or { alternative: [...] }`);
}

interface BuiltRequest {
  readonly request: EvaluationRequest;
  readonly expectation: Expectation;
  readonly at: Instant;
  readonly conditions: readonly Condition[];
  readonly requirement?: { readonly term: Term; readonly leaves: ReadonlySet<string> };
  readonly population?: {
    readonly members: readonly { readonly member: string; readonly term?: Term; readonly leaves: ReadonlySet<string> }[];
    readonly enumeratedBy: string;
    readonly completeness: string;
  };
  readonly time?: {
    readonly mode: "WITHIN" | "THROUGHOUT";
    readonly window: Period & { readonly end: Instant };
    readonly rule: string;
    readonly computedBy: string;
    readonly observations: readonly { readonly proposition: string; readonly evidence: string; readonly covers: Period }[];
  };
}

export interface Normative {
  readonly expectations: ReadonlyMap<string, Expectation>;
  readonly relations: readonly Relation[];
  readonly requests: readonly BuiltRequest[];
}

/** The only way to obtain a checked normative record: every expectation, relation and request against the reading. */
export function buildNormative(reading: Reading, input: NormativeInput): Normative {
  const expectations = new Map<string, Expectation>();
  for (const entry of input.expectations ?? []) {
    requireProposition(reading, "An expectation", entry.proposition, "DOMAIN");
    const provision = entry.provision;
    if (provision === undefined || typeof provision !== "object") throw new Error(`The expectation on "${entry.proposition}" names no provision`);
    if (!SOURCE.test(String(provision.source))) throw new Error(`The expectation on "${entry.proposition}" names source "${String(provision.source)}"; a source is a catalog entry id`);
    requireText(`The expectation on "${entry.proposition}" edition`, provision.edition);
    if (!POINT.test(String(provision.point))) {
      throw new Error(
        `The expectation on "${entry.proposition}" names point "${String(provision.point)}"; one canonical spelling: an article and its paragraphs and points in brackets ("30(3)(f)", "3(22)"), a subparagraph or sentence after a slash ("28(3)/sub3"), or a framework's own identifier ("GV.SC-05", "AU-11")`,
      );
    }
    const key = provisionKey(provision);
    if (expectations.has(key)) throw new Error(`Two expectations read ${key}; one provision at one edition is one expectation`);
    if ([...expectations.values()].some((other) => other.proposition === entry.proposition)) {
      throw new Error(`Proposition "${entry.proposition}" carries two expectations; a DOMAIN proposition states one provision's expectation`);
    }
    const parameters = [...(entry.parameters ?? [])];
    for (const name of parameters) requireId(`Parameter of ${key}`, name);
    expectations.set(key, {
      key,
      proposition: entry.proposition,
      provision: { source: provision.source, edition: provision.edition, point: provision.point },
      matter: requireId(`The matter of ${key}`, entry.matter),
      parameters,
      ...(entry.inForce === undefined ? {} : { inForce: period(`The period of force of ${key}`, entry.inForce) }),
    });
  }

  const relations: Relation[] = [];
  const relationIds = new Set<string>();
  for (const entry of input.relations ?? []) {
    requireId("Relation", entry.id);
    if (relationIds.has(entry.id)) throw new Error(`Duplicate relation id "${entry.id}"`);
    relationIds.add(entry.id);
    if (!reading.model.propositions.has(entry.proposition)) {
      throw new Error(`Relation "${entry.id}" is sourced by unknown proposition "${entry.proposition}". A priority or a binding is a claim with a source and a standing, never a bare field`);
    }
    if (entry.source === undefined || typeof entry.source !== "object") throw new Error(`Relation "${entry.id}" names no source`);
    requireText(`Relation "${entry.id}" source ref`, entry.source.ref);
    requireText(`Relation "${entry.id}" source edition`, entry.source.edition);
    const inForce = entry.inForce === undefined ? {} : { inForce: period(`The period of force of relation "${entry.id}"`, entry.inForce) };
    if (entry.kind === "PREVAILS") {
      for (const end of [entry.prevails, entry.over]) if (!expectations.has(end)) throw new Error(`Relation "${entry.id}" names unknown expectation "${end}"`);
      if (entry.prevails === entry.over) throw new Error(`Relation "${entry.id}" sets ${entry.prevails} over itself`);
      relations.push({
        id: entry.id,
        kind: "PREVAILS",
        prevails: entry.prevails,
        over: entry.over,
        proposition: entry.proposition,
        source: { ref: entry.source.ref, edition: entry.source.edition },
        conditions: (entry.conditions ?? []).map((condition, index) => buildCondition(reading, `Condition ${index + 1} of relation "${entry.id}"`, condition, false)),
        settlers: requireSettlers(`Relation "${entry.id}"`, entry.settlers),
        ...inForce,
      });
    } else if (entry.kind === "SPECIFIES") {
      const target = expectations.get(entry.expectation);
      if (target === undefined) throw new Error(`Relation "${entry.id}" binds a parameter of unknown expectation "${entry.expectation}"`);
      if (!target.parameters.includes(entry.parameter)) {
        throw new Error(`Relation "${entry.id}" binds "${entry.parameter}", which ${entry.expectation} does not leave open (${target.parameters.join(", ") || "none"})`);
      }
      relations.push({
        id: entry.id,
        kind: "SPECIFIES",
        expectation: entry.expectation,
        parameter: entry.parameter,
        value: requireText(`Relation "${entry.id}" value`, entry.value),
        proposition: entry.proposition,
        source: { ref: entry.source.ref, edition: entry.source.edition },
        ...inForce,
      });
    } else {
      throw new Error(`Relation "${String((entry as { id: string }).id)}" has kind "${String((entry as { kind: unknown }).kind)}"; one of ${RELATION_KINDS.join(", ")}`);
    }
  }

  const requests: BuiltRequest[] = [];
  const requestIds = new Set<string>();
  for (const request of input.requests ?? []) {
    requireId("Evaluation", request.id);
    if (requestIds.has(request.id)) throw new Error(`Duplicate evaluation id "${request.id}"`);
    requestIds.add(request.id);
    const what = `Evaluation "${request.id}"`;
    const expectation = expectations.get(request.expectation);
    if (expectation === undefined) throw new Error(`${what} reads unknown expectation "${request.expectation}"`);
    if (!reading.model.concepts.has(request.subject)) throw new Error(`${what} is about unknown concept "${request.subject}"`);
    const at = instant(requireText(`${what} moment`, request.at));
    if (!Array.isArray(request.conditions) || request.conditions.length === 0) {
      throw new Error(
        `${what} names no condition under which ${expectation.key} applies to "${request.subject}". An evaluation that does not say why the expectation applies cannot be checked by anyone; name at least one condition.`,
      );
    }
    const conditions = request.conditions.map((condition, index) => buildCondition(reading, `Condition ${index + 1} of ${what}`, condition, true));
    if ((request.requirement === undefined) === (request.population === undefined)) {
      throw new Error(`${what} has ${request.requirement === undefined ? "neither" : "both"} a requirement and a population; exactly one`);
    }
    let requirement: BuiltRequest["requirement"];
    if (request.requirement !== undefined) {
      const leaves = new Set<string>();
      requirement = { term: buildTerm(reading, `${what} requirement`, request.requirement, leaves, request.subject), leaves };
    }
    let population: BuiltRequest["population"];
    if (request.population !== undefined) {
      const p = request.population;
      if (!reading.model.evidence.has(p.enumeratedBy)) throw new Error(`${what} population is enumerated by unknown evidence "${p.enumeratedBy}"`);
      requireProposition(reading, `${what} population completeness`, p.completeness, "TARGET");
      if (!Array.isArray(p.members) || p.members.length === 0) throw new Error(`${what} population has no members; list every member the enumeration names`);
      const seen = new Set<string>();
      // A member's leaf is about that member and stands for no other: a statement about every member,
      // borne on once, would otherwise be counted once per member (stage 1 P13, blind review B3).
      const claimed = new Map<string, string>();
      const memberIds = new Set(p.members.map((entry) => entry.member));
      population = {
        enumeratedBy: p.enumeratedBy,
        completeness: p.completeness,
        members: p.members.map((entry) => {
          if (!reading.model.concepts.has(entry.member)) throw new Error(`${what} population member "${entry.member}" is not a concept`);
          if (seen.has(entry.member)) throw new Error(`${what} population lists "${entry.member}" twice`);
          seen.add(entry.member);
          const leaves = new Set<string>();
          const term = entry.requirement === undefined ? undefined : buildTerm(reading, `${what} member "${entry.member}" requirement`, entry.requirement, leaves, entry.member, memberIds);
          for (const leaf of leaves) {
            const other = claimed.get(leaf);
            if (other !== undefined) {
              throw new Error(
                `${what} member "${entry.member}" reads "${leaf}", which member "${other}" already reads. A member's leaf is about that member and stands for no other; one proposition borne on once is not evidence about two members.`,
              );
            }
            claimed.set(leaf, entry.member);
          }
          return term === undefined ? { member: entry.member, leaves } : { member: entry.member, term, leaves };
        }),
      };
    }
    let time: BuiltRequest["time"];
    if (request.time !== undefined) {
      const t = request.time;
      if (t.mode !== "WITHIN" && t.mode !== "THROUGHOUT") throw new Error(`${what} time mode "${String(t.mode)}"; WITHIN or THROUGHOUT`);
      if (t.window === undefined || typeof t.window !== "object") throw new Error(`${what} time has no window`);
      const window = period(`${what} window`, t.window.period);
      if (window.end === undefined) throw new Error(`${what} window is open-ended; a window a reading is judged over has an end`);
      if (!RULE.test(String(t.window.rule))) throw new Error(`${what} window names rule "${String(t.window.rule)}"; the rule that computed the window is named, in lower case with dashes`);
      if (!REF_PATTERN.test(String(t.window.computedBy)) || String(t.window.computedBy).endsWith("/*")) throw new Error(`${what} window says it was computed by "${String(t.window.computedBy)}"; a source reference "system/type/id"`);
      const allLeaves = new Set<string>([...(requirement?.leaves ?? []), ...(population?.members.flatMap((m) => [...m.leaves]) ?? [])]);
      const observations = (t.observations ?? []).map((observation, index) => {
        const label = `${what} observation ${index + 1}`;
        if (!allLeaves.has(observation.proposition)) throw new Error(`${label} is of "${observation.proposition}", which is not a leaf of the requirement`);
        if (!reading.model.bearings.some((b) => b.evidence === observation.evidence && b.proposition === observation.proposition && b.stance === "SUPPORTS")) {
          throw new Error(`${label}: evidence "${observation.evidence}" does not bear SUPPORTS on "${observation.proposition}"; an observation covers a period of what its evidence supports`);
        }
        if (observation.covers === undefined || observation.covers.end === undefined) {
          throw new Error(
            `${label} covers an open-ended period. An observation covers what was observed, from a start to an end; an open end would conclude that the state held until now because nothing recorded its end.`,
          );
        }
        return { proposition: observation.proposition, evidence: observation.evidence, covers: period(label, observation.covers) };
      });
      time = { mode: t.mode, window: { start: window.start, end: window.end }, rule: t.window.rule, computedBy: t.window.computedBy, observations };
    }
    requests.push({
      request,
      expectation,
      at,
      conditions,
      ...(requirement === undefined ? {} : { requirement }),
      ...(population === undefined ? {} : { population }),
      ...(time === undefined ? {} : { time }),
    });
  }
  return { expectations, relations, requests };
}

// -- readings ------------------------------------------------------------------------

function rank(summary: StandingSummary): number {
  return STANDINGS.indexOf(summary);
}

/** The weakest of several standings, a contradiction dominating: the joint-necessity reading (R1 over standing). */
export function weakest(standings: readonly StandingSummary[]): StandingSummary {
  if (standings.includes("CONTRADICTED")) return "CONTRADICTED";
  return standings.reduce((worst, next) => (rank(next) > rank(worst) ? next : worst), "DEMONSTRATED");
}

/** The strongest of several standings, a contradiction still dominating: a contradiction is never weighed away. */
export function strongest(standings: readonly StandingSummary[]): StandingSummary {
  if (standings.includes("CONTRADICTED")) return "CONTRADICTED";
  return standings.reduce((best, next) => (rank(next) < rank(best) ? next : best), "UNSUPPORTED");
}

export function readTerm(model: WorkingModel, t: Term): StandingSummary {
  if (t.kind === "LEAF") return standing(model, t.proposition).summary;
  const parts = t.parts.map((part) => readTerm(model, part));
  return t.kind === "JOINT" ? weakest(parts) : strongest(parts);
}

function matchesSettler(settler: string, source: string): boolean {
  if (settler.endsWith("/*")) return source.startsWith(settler.slice(0, -1));
  return settler === source;
}

/** What the record says of a condition's proposition, and who, if anybody with standing, settled it. */
export function readCondition(model: WorkingModel, condition: Condition): ConditionReading {
  const grade = standing(model, condition.proposition);
  const sources = model.acceptances.filter((a) => a.proposition === condition.proposition).map((a) => formatSubjectRef(a.provenance.source)).sort();
  const settledBy = sources.find((source) => condition.settlers.some((settler) => matchesSettler(settler, source)));
  const undeclaredAcceptances = sources.filter((source) => !condition.settlers.some((settler) => matchesSettler(settler, source)));
  const supports = Object.entries(grade.supports).some(([licence, ids]) => licence !== "declares" && ids.length > 0);
  let state: ConditionState;
  if (settledBy !== undefined) state = "SETTLED";
  else if (grade.summary === "CONTRADICTED") state = supports ? "CONTESTED" : "REFUTED";
  else if (grade.summary === "UNSUPPORTED") state = "UNKNOWN";
  else if (grade.summary === "DEMONSTRATED" && condition.settlers.length === 0) state = "SHOWN";
  else state = "UNSETTLED";
  return {
    proposition: condition.proposition,
    sense: condition.sense,
    standing: grade.summary,
    state,
    ...(settledBy === undefined ? {} : { settledBy }),
    undeclaredAcceptances,
    settlers: condition.settlers,
  };
}

type Outcome = "MET" | "MET_UNSETTLED" | "MET_BY_DEFAULT" | "UNKNOWN" | "CONTESTED" | "FAILED_UNSETTLED" | "FAILED";

/**
 * A condition's outcome once its sense is applied. Where settlers are
 * declared, evidence alone decides neither way: a demonstrated condition is
 * UNSETTLED (see `readCondition`), and a refuted one fails or is met only
 * unsettled. The reconnaissance model records an acceptance and no rejection,
 * so a declared settler can settle a condition as holding and never as not
 * holding; an IF condition with settlers therefore never reads as plainly
 * failed (docs/normative-sources-stage-2-review-2026-09-24.md, section 9).
 */
function outcome(reading: ConditionReading): Outcome {
  if (reading.sense === "IF") {
    switch (reading.state) {
      case "SETTLED":
      case "SHOWN":
        return "MET";
      case "UNSETTLED":
        return "MET_UNSETTLED";
      case "UNKNOWN":
        return "UNKNOWN";
      case "CONTESTED":
        return "CONTESTED";
      case "REFUTED":
        return reading.settlers.length > 0 ? "FAILED_UNSETTLED" : "FAILED";
    }
  }
  switch (reading.state) {
    case "SETTLED":
    case "SHOWN":
      return "FAILED";
    case "UNSETTLED":
      return "UNKNOWN";
    case "UNKNOWN":
      return "MET_BY_DEFAULT";
    case "CONTESTED":
      return "CONTESTED";
    case "REFUTED":
      return reading.settlers.length > 0 ? "MET_UNSETTLED" : "MET";
  }
}

/** The applicability reading: a read-time summary of the conditions' outcomes, strongest objection first. */
export function readApplicability(conditions: readonly ConditionReading[], inForce: boolean): ApplicabilityReading {
  if (!inForce) return "NOT_IN_FORCE";
  const outcomes = conditions.map(outcome);
  if (outcomes.includes("FAILED")) return "DOES_NOT_APPLY";
  if (outcomes.includes("FAILED_UNSETTLED")) return "DOES_NOT_APPLY_UNSETTLED";
  if (outcomes.includes("CONTESTED")) return "CONTESTED";
  if (outcomes.includes("UNKNOWN")) return "UNDETERMINED";
  if (outcomes.includes("MET_UNSETTLED") || outcomes.includes("MET_BY_DEFAULT")) return "APPLIES_UNSETTLED";
  return "APPLIES";
}

function inForceAt(p: Period | undefined, at: Instant): boolean {
  return p === undefined || contains(p, at);
}

function emptyCounts(): Record<StandingSummary, number> {
  return Object.fromEntries(STANDINGS.map((summary) => [summary, 0])) as Record<StandingSummary, number>;
}

function leavesOf(t: Term): string[] {
  return t.kind === "LEAF" ? [t.proposition] : t.parts.flatMap(leavesOf);
}

// -- coverage in time, read along the term -----------------------------------------------

interface Coverage {
  /** Where the term holds on the observations: a joint where all parts do, an alternative where one does. */
  readonly covered: readonly Period[];
  /** Whether every part of a joint, or one part of an alternative, is observed at some instant: WITHIN's question. */
  readonly met: boolean;
}

const NOTHING_COVERED: Coverage = { covered: [], met: false };

function definedPeriods(periods: readonly (Period | undefined)[]): Period[] {
  return periods.filter((p): p is Period => p !== undefined);
}

/** The instants every set covers. */
function intersectAll(sets: readonly (readonly Period[])[]): readonly Period[] {
  const [first = [], ...rest] = sets;
  return rest.reduce<readonly Period[]>((acc, next) => union(definedPeriods(acc.flatMap((a) => next.map((b) => intersect(a, b))))), union(first));
}

function coverage(t: Term, byLeaf: ReadonlyMap<string, readonly Period[]>): Coverage {
  if (t.kind === "LEAF") {
    const covered = byLeaf.get(t.proposition) ?? [];
    return { covered, met: covered.length > 0 };
  }
  const parts = t.parts.map((part) => coverage(part, byLeaf));
  if (t.kind === "JOINT") return { covered: intersectAll(parts.map((p) => p.covered)), met: parts.every((p) => p.met) };
  return { covered: union(parts.flatMap((p) => p.covered)), met: parts.some((p) => p.met) };
}

function coverageReading(mode: "WITHIN" | "THROUGHOUT", c: Coverage, gaps: readonly Period[]): CoverageReading {
  if (mode === "WITHIN") return c.met ? "COVERED" : "NOT_COVERED";
  return gaps.length === 0 ? "COVERED" : c.covered.length > 0 ? "PARTLY_COVERED" : "NOT_COVERED";
}

/** What a supporting bearing of each licence lets its period be read as: the standing `standing()` would give a proposition borne on by that licence alone. */
const LICENCE_STANDING: Readonly<Record<Licence, StandingSummary>> = {
  demonstrates: "DEMONSTRATED",
  asserts: "ASSERTED",
  implements: "INFERRED",
  searched: "INFERRED",
  claims: "CLAIMED",
  suggests: "SUSPECTED",
  declares: "SUSPECTED",
};

/** The standing one evidence record's bearing licenses on a proposition, read from `standing()` so that the rule is the model's and not a second one. */
function observationStanding(grade: Standing, evidence: string): StandingSummary {
  for (const [licence, ids] of Object.entries(grade.supports) as [Licence, readonly string[]][]) if (ids.includes(evidence)) return LICENCE_STANDING[licence];
  return "UNSUPPORTED";
}

/** Standings an observation can rest on, strongest first; a contradiction is never an observation. */
const LEVELS: readonly StandingSummary[] = STANDINGS.filter((s) => s !== "CONTRADICTED");

interface Observed {
  readonly standing: StandingSummary;
  readonly period: Period;
}

/** Each leaf's covered time on the observations at `level` or stronger. */
function byLeafAt(observed: ReadonlyMap<string, readonly Observed[]>, level: StandingSummary): ReadonlyMap<string, readonly Period[]> {
  return new Map([...observed].map(([leaf, items]) => [leaf, union(items.filter((o) => rank(o.standing) <= rank(level)).map((o) => o.period))] as const));
}

function sameCoverage(a: Coverage, b: Coverage): boolean {
  return a.met === b.met && canonical(a.covered) === canonical(b.covered);
}

/**
 * The standing a coverage rests on: the strongest level at which the
 * observations already cover what all of them cover (B1 of the blind
 * review). A window covered by a log over two months and by a policy over
 * the year is covered at ASSERTED: the reading is the same at ASSERTED and
 * weaker, and narrower at DEMONSTRATED.
 */
function coverageStanding(read: (level: StandingSummary) => Coverage, whole: Coverage): StandingSummary {
  return LEVELS.find((level) => sameCoverage(read(level), whole)) ?? "UNSUPPORTED";
}

// -- canonical order for the digest ---------------------------------------------------

/** The items in the order of their canonical serialisation: one order for equivalent lists, whatever order they were given in (C1). */
function sortedBy<T>(items: readonly T[]): T[] {
  return [...items].sort((x, y) => {
    const a = canonical(x);
    const b = canonical(y);
    return a < b ? -1 : a > b ? 1 : 0;
  });
}

/** A term with the parts of every node in canonical order: a joint and an alternative are the same whichever way their parts are listed. */
function normalTerm(t: Term): Term {
  return t.kind === "LEAF" ? t : { kind: t.kind, parts: sortedBy(t.parts.map(normalTerm)) };
}

// -- evaluation ----------------------------------------------------------------------

const APPLYING: ReadonlySet<ApplicabilityReading> = new Set(["APPLIES", "APPLIES_UNSETTLED"]);

/**
 * Evaluate every request against the reading. Pure: the same records return
 * the same evaluations, digest included. Evaluations are returned in request
 * order; priority is read across them, because a conflict is between two.
 */
export function evaluate(reading: Reading, input: NormativeInput): readonly Evaluation[] {
  const built = buildNormative(reading, input);
  const { model } = reading;
  const drafts = built.requests.map((request) => draftEvaluation(reading, built, request));

  // What stops a PREVAILS relation from ordering: a condition not met, or a sourcing proposition not accepted.
  // Accepted for ordering: demonstrated or asserted without contradiction, or accepted by one of the
  // relation's declared settlers. An acceptance by anybody else settles nothing here, exactly as it
  // settles nothing on a condition (B4 of the blind review, Q58).
  const withheld = (r: Extract<Relation, { kind: "PREVAILS" }>): string[] => {
    const reasons: string[] = [];
    const source = standing(model, r.proposition);
    const acceptedBy = model.acceptances.filter((a) => a.proposition === r.proposition).map((a) => formatSubjectRef(a.provenance.source)).sort();
    const settledBy = acceptedBy.find((s) => r.settlers.some((settler) => matchesSettler(settler, s)));
    const undeclared = acceptedBy.filter((s) => !r.settlers.some((settler) => matchesSettler(settler, s)));
    const standsOnEvidence = source.contradicts.length === 0 && ACCEPTED_STANDINGS.has(source.summary);
    if (settledBy === undefined && !standsOnEvidence) {
      const acceptance =
        undeclared.length === 0 ? "" : `, accepted by ${undeclared.join(", ")} (${r.settlers.length === 0 ? "the relation declares no settler" : `not among its declared settlers ${r.settlers.join(", ")}`}; an acceptance orders only from a declared settler)`;
      reasons.push(source.summary === "CONTRADICTED" ? `${r.proposition}, which is contradicted${acceptance}` : `${r.proposition}, which is ${source.summary} and not accepted${acceptance}`);
    }
    // A relation condition's acceptance by a source its settlers do not name is reported and settles nothing, as a request condition's is (C2).
    const pending = r.conditions.map((c) => readCondition(model, c)).filter((c) => outcome(c) !== "MET");
    if (pending.length > 0) {
      reasons.push(
        `${pending.map((c) => `${c.proposition}${c.undeclaredAcceptances.length === 0 ? "" : ` (accepted by ${c.undeclaredAcceptances.join(", ")}, not among its declared settlers ${c.settlers.join(", ")}, which settles nothing)`}`).join(", ")}, not met`,
      );
    }
    return reasons;
  };

  // Priority: two applicable expectations on one matter for one subject.
  for (const a of drafts) {
    if (!APPLYING.has(a.applicability)) continue;
    const onMatter = drafts.filter((b) => b !== a && b.subject === a.subject && b.matter === a.matter && b.expectation.key !== a.expectation.key);
    // A conflict is between two expectations at one moment: an evaluation as at another moment is named and not read (B2 of the blind review).
    // Rivals are read in id order, so that what the reading says, and the order it says it in, never follow the order of the call (C2).
    const rivals = onMatter.filter((b) => b.at === a.at).sort((x, y) => (x.id < y.id ? -1 : x.id > y.id ? 1 : 0));
    for (const b of onMatter.filter((b) => b.at !== a.at)) a.otherMoments.push({ id: b.id, at: b.at });
    for (const b of rivals) {
      // The priority reading rests on every rival's applicability, whether or not it applies now.
      a.readAgainst.push({ id: b.id, expectation: b.expectation.key, applicability: b.applicability });
      a.restsOn.add(b.expectation.key);
      a.restsOn.add(b.expectation.proposition);
      for (const c of b.conditions) a.restsOn.add(c.proposition);
      if (!APPLYING.has(b.applicability)) continue;
      const between = built.relations.filter(
        (r): r is Extract<Relation, { kind: "PREVAILS" }> =>
          r.kind === "PREVAILS" && inForceAt(r.inForce, a.at) && ((r.prevails === a.expectation.key && r.over === b.expectation.key) || (r.prevails === b.expectation.key && r.over === a.expectation.key)),
      );
      for (const r of between) {
        a.restsOn.add(r.id);
        a.restsOn.add(r.proposition);
        for (const c of r.conditions) a.restsOn.add(c.proposition);
        a.relationsRead.push(r);
      }
      const ordering = between.filter((r) => withheld(r).length === 0);
      for (const r of between.filter((r) => withheld(r).length > 0)) {
        a.unsettled.add(r.id);
        a.qualifications.push(`The ordering of ${a.expectation.key} and ${b.expectation.key} by ${r.id} depends on ${withheld(r).join(" and ")}; it is reported, not applied.`);
      }
      const winners = new Set(ordering.map((r) => r.prevails));
      if (ordering.length > 0 && winners.size === 1) {
        const relation = ordering[0]!;
        if (relation.over === a.expectation.key) {
          // Every accepted displacer is listed; none is ranked or chosen, and the order of the call plays no part (N1 of the blind repeat).
          a.displacedBy.add(b.id);
          // The reading that displaces this one keeps its own standing, and this evaluation says so where knowledge does not support it (blind review B8).
          const rivalReading = standing(model, b.expectation.proposition);
          const rivalText = rivalReading.accepted
            ? ""
            : ` The reading of ${b.expectation.key} in ${b.expectation.proposition} that displaces this one is ${rivalReading.summary}: ${rivalReading.summary === "CONTRADICTED" ? "knowledge evidence contradicts it" : "no knowledge evidence documents or demonstrates it and no acceptance settles it"}.`;
          a.qualifications.push(`Displaced by ${b.id} (${b.expectation.key}) under ${relation.id}, sourced by ${relation.proposition} (${standing(model, relation.proposition).summary}), whose conditions are met.${rivalText}`);
        } else {
          a.prevailsOver.add(b.id);
        }
        continue;
      }
      // Two applicable expectations with no accepted ordering in force between them are a conflict, and stay one while
      // every ordering between them is withheld: an unaccepted relation suspends nothing (blind review B6).
      a.conflicts.add(b.id);
      a.qualifications.push(
        ordering.length > 0
          ? `Conflict with ${b.id}: PREVAILS relations in force order ${a.expectation.key} and ${b.expectation.key} both ways; the machinery does not choose.`
          : between.length > 0
            ? `Conflict with ${b.id}: ${a.expectation.key} and ${b.expectation.key} both apply to ${a.subject} on matter ${a.matter}, and the PREVAILS relations between them in this record (${between.map((r) => r.id).sort().join(", ")}) are none of them accepted and met, so none orders; the machinery does not choose, and the pair stays a conflict until an ordering is settled by whoever has standing over the two sources.`
            : `Conflict with ${b.id}: ${a.expectation.key} and ${b.expectation.key} both apply to ${a.subject} on matter ${a.matter}, and the PREVAILS relations between them in this record are none; the machinery does not choose, and the ordering is for whoever has standing over the two sources.`,
      );
    }
    // Orderings are read between pairs and never composed: an evaluation both displaced and prevailing on one matter says so (blind review B7).
    if (a.displacedBy.size > 0 && a.prevailsOver.size > 0) {
      a.qualifications.push(
        `Displaced by ${[...a.displacedBy].sort().join(", ")} and prevailing over ${[...a.prevailsOver].sort().join(", ")} on matter ${a.matter} in this call: each ordering was read between one pair, and nothing here reads them together or transitively, so the orderings applied may not compose.`,
      );
    }
    const elsewhere = a.otherMoments.length === 0 ? "" : ` Evaluated on matter ${a.matter} for ${a.subject} as at another moment, and not read: ${a.otherMoments.map((b) => `${b.id} (as at ${b.at})`).sort().join(", ")}.`;
    a.qualifications.push(
      `Priority: read against the evaluation(s) on matter ${a.matter} for ${a.subject} as at ${a.at} in this call: ${rivals.length === 0 ? "none" : rivals.map((b) => b.id).sort().join(", ")}.${elsewhere} Closure: an expectation on ${a.matter} not evaluated in this call as at ${a.at} was not read.`,
    );
  }

  return drafts.map((draft) => finish(reading, draft));
}

interface Draft {
  readonly id: string;
  readonly expectation: Expectation;
  readonly expectationReading: { readonly proposition: string; readonly standing: StandingSummary };
  /** The request as built: what the evaluation was asked, digested beside what it read. */
  readonly asked: unknown;
  readonly readAgainst: { readonly id: string; readonly expectation: string; readonly applicability: ApplicabilityReading }[];
  readonly otherMoments: { readonly id: string; readonly at: Instant }[];
  readonly subject: string;
  readonly matter: string;
  readonly at: Instant;
  readonly applicability: ApplicabilityReading;
  readonly conditions: readonly ConditionReading[];
  readonly requirement?: { readonly standing: StandingSummary; readonly term: Term; readonly leaves: readonly LeafReading[] };
  readonly population?: PopulationReading;
  readonly time?: TimeReading;
  readonly parameters: readonly ParameterReading[];
  readonly qualifications: string[];
  readonly restsOn: Set<string>;
  readonly conflicts: Set<string>;
  readonly prevailsOver: Set<string>;
  readonly unsettled: Set<string>;
  readonly displacedBy: Set<string>;
  readonly evidenceRead: Set<string>;
  readonly relationsRead: Relation[];
}

function draftEvaluation(reading: Reading, built: Normative, request: BuiltRequest): Draft {
  const { model } = reading;
  const { expectation, at } = request;
  const restsOn = new Set<string>([expectation.key, expectation.proposition]);
  const evidenceRead = new Set<string>();
  const qualifications: string[] = [];

  const inForce = inForceAt(expectation.inForce, at);
  if (!inForce && expectation.inForce !== undefined) {
    qualifications.push(`${expectation.key} is in force over ${formatPeriod(expectation.inForce)}, which does not contain ${at}.`);
  }

  // What knowledge says of the reading of the provision this evaluation applies.
  const normativeReading = standing(model, expectation.proposition);
  if (!normativeReading.accepted) {
    qualifications.push(
      normativeReading.summary === "CONTRADICTED"
        ? `The reading of ${expectation.key} in ${expectation.proposition} is contradicted by knowledge evidence; this evaluation applies a reading of the provision the record disputes.`
        : `The reading of ${expectation.key} in ${expectation.proposition} is ${normativeReading.summary}: no knowledge evidence documents or demonstrates it and no acceptance settles it; this evaluation applies a reading of the provision the record does not support.`,
    );
  }

  const conditions = request.conditions.map((condition) => readCondition(model, condition));
  for (const condition of conditions) {
    restsOn.add(condition.proposition);
    for (const source of condition.undeclaredAcceptances) {
      qualifications.push(
        condition.settlers.length === 0
          ? `${condition.proposition} was accepted by ${source}; the condition declares no settler, so the record shows it and that acceptance settles nothing here.`
          : `${condition.proposition} was accepted by ${source}, who is not among its declared settlers (${condition.settlers.join(", ")}); that acceptance settles nothing here.`,
      );
    }
    const settlerText = condition.settlers.length === 0 ? "the record" : condition.settlers.join(", ");
    if (condition.sense === "UNLESS" && condition.state === "UNKNOWN") {
      qualifications.push(
        `Applies unless ${condition.proposition}; nothing establishes it. Closure: the bearings on ${condition.proposition} and the acceptances by its declared settlers in this record, which are none; settled by ${settlerText}.`,
      );
    } else if (condition.state === "UNKNOWN") {
      qualifications.push(`${condition.proposition} is not established; nothing bears on it. Settled by ${settlerText}.`);
    } else if (condition.state === "UNSETTLED") {
      qualifications.push(`${condition.proposition} is ${condition.standing}, not settled; settled by ${settlerText}.`);
    } else if (condition.state === "CONTESTED") {
      qualifications.push(`${condition.proposition} is contested: evidence supports and contradicts it; settled by ${settlerText}.`);
    } else if (condition.state === "REFUTED" && condition.settlers.length > 0) {
      qualifications.push(
        `${condition.sense === "IF" ? "Does not apply on the record, unsettled" : "The exception does not hold on the record, unsettled"}: ${condition.proposition} is contradicted and nothing supports it; settled by ${settlerText}, and no declared settler has accepted a reading of it.`,
      );
    } else if (condition.state === "REFUTED") {
      qualifications.push(`${condition.sense === "IF" ? "Does not apply on the record" : "The exception does not hold on the record"}: ${condition.proposition} is contradicted and nothing supports it.`);
    } else if (condition.sense === "UNLESS") {
      qualifications.push(`Does not apply: the exception ${condition.proposition} is ${condition.state === "SETTLED" ? `settled by ${condition.settledBy}` : "shown"}.`);
    }
  }
  const applicability = readApplicability(conditions, inForce);

  // Parameters: SPECIFIES relations in force at the moment.
  const relationsRead: Relation[] = [];
  const parameters = expectation.parameters.map((name): ParameterReading => {
    const bindings = built.relations.filter(
      (r): r is Extract<Relation, { kind: "SPECIFIES" }> => r.kind === "SPECIFIES" && r.expectation === expectation.key && r.parameter === name && inForceAt(r.inForce, at),
    );
    for (const binding of bindings) {
      restsOn.add(binding.id);
      restsOn.add(binding.proposition);
      relationsRead.push(binding);
    }
    const read = bindings.map((b) => ({ relation: b.id, value: b.value, standing: standing(model, b.proposition).summary, source: b.source }));
    // A contradicted source contests the binding; it is reported, not applied, and never folded into the requirement's word (F12).
    // A contested binding is not a candidate: the bindings that can bind are those whose source is not contradicted (blind review B9).
    const contested = read.filter((b) => b.standing === "CONTRADICTED");
    const candidates = read.filter((b) => b.standing !== "CONTRADICTED");
    const state = candidates.length > 1 ? "CONFLICT" : candidates.length === 1 ? "BOUND" : contested.length > 0 ? "CONTESTED" : "UNBOUND";
    for (const b of contested) {
      qualifications.push(
        `Parameter ${name} of ${expectation.key} is bound to ${b.value} by ${b.relation}, and ${bindings.find((r) => r.id === b.relation)!.proposition}, which sources the binding, is contradicted; the binding is contested, not applied, and the requirement is read without it.`,
      );
    }
    if (state === "UNBOUND") {
      qualifications.push(`Parameter ${name} of ${expectation.key} is unbound. Closure: the SPECIFIES relations for ${name} in force at ${at} in this record, which are none.`);
    } else if (state === "CONFLICT") {
      qualifications.push(`Parameter ${name} of ${expectation.key} is bound ${candidates.length} ways (${candidates.map((b) => `${b.relation}: ${b.value}`).join("; ")}) with no ordering between them; the machinery does not choose.`);
    }
    return { name, state, bindings: read };
  });
  const bound = parameters.flatMap((p) => (p.state === "BOUND" ? p.bindings.filter((b) => b.standing !== "CONTRADICTED").map((b) => b.standing) : []));

  let requirement: Draft["requirement"];
  if (request.requirement !== undefined) {
    const leaves = [...request.requirement.leaves].sort().map((proposition) => ({ proposition, standing: standing(model, proposition).summary }));
    leaves.forEach((leaf) => restsOn.add(leaf.proposition));
    requirement = { standing: weakest([readTerm(model, request.requirement.term), ...bound]), term: request.requirement.term, leaves };
  }

  let population: PopulationReading | undefined;
  if (request.population !== undefined) {
    const p = request.population;
    restsOn.add(p.completeness);
    restsOn.add(p.enumeratedBy);
    evidenceRead.add(p.enumeratedBy);
    const counts = emptyCounts();
    const members = p.members.map((entry) => {
      entry.leaves.forEach((leaf) => restsOn.add(leaf));
      restsOn.add(entry.member);
      const reading: StandingSummary = entry.term === undefined ? "UNSUPPORTED" : readTerm(model, entry.term);
      counts[reading] += 1;
      return entry.term === undefined ? { member: entry.member, standing: reading } : { member: entry.member, standing: reading, term: entry.term };
    });
    const completeness = { proposition: p.completeness, standing: standing(model, p.completeness).summary };
    // A contradicted completeness says the enumeration may omit members: nothing is read of the whole, and no member is contradicted by it.
    const completenessCap: StandingSummary = completeness.standing === "CONTRADICTED" ? "UNSUPPORTED" : completeness.standing;
    const capped = weakest([...members.map((m) => m.standing), completenessCap, ...bound]);
    qualifications.push(
      `Population: the ${members.length} member(s) listed as enumerated by ${p.enumeratedBy}; ${counts.UNSUPPORTED} not examined. Closure: that enumeration, whose completeness is ${p.completeness} at ${completeness.standing}, which caps the population's reading.`,
    );
    if (completeness.standing === "CONTRADICTED") {
      qualifications.push(`The completeness of ${p.enumeratedBy}, ${p.completeness}, is contradicted: the enumeration may omit members, so nothing is read of the population as a whole beyond UNSUPPORTED, whatever its listed members show.`);
    }
    population = { enumeratedBy: p.enumeratedBy, completeness, members, counts, standing: capped };
  }

  let time: TimeReading | undefined;
  if (request.time !== undefined) {
    const t = request.time;
    // Each leaf's observed time in the window, each observation at the standing its evidence licenses;
    // an observation of one leaf covers nothing of another, and a document covers at ASSERTED, never as demonstrated.
    const observed = new Map<string, Observed[]>();
    for (const o of t.observations) {
      restsOn.add(o.evidence);
      evidenceRead.add(o.evidence);
      const inWindow = intersect(o.covers, t.window);
      const grade = standing(model, o.proposition);
      // A leaf the record contradicts covers nothing: a state the record disputes is not read as held for any time (blind review B5).
      if (grade.summary === "CONTRADICTED") continue;
      if (inWindow !== undefined) observed.set(o.proposition, [...(observed.get(o.proposition) ?? []), { standing: observationStanding(grade, o.evidence), period: inWindow }]);
    }
    const contradictedLeaves = [...new Set(t.observations.map((o) => o.proposition))].filter((p) => standing(model, p).summary === "CONTRADICTED").sort();
    const weakestLevel = LEVELS[LEVELS.length - 1]!;
    const byLeaf = byLeafAt(observed, weakestLevel);
    const leafIds = request.requirement !== undefined ? [...request.requirement.leaves] : (request.population?.members ?? []).flatMap((m) => [...m.leaves]);
    const leaves = [...new Set(leafIds)].sort().map((proposition) => {
      const leafAt = (level: StandingSummary): Coverage => coverage({ kind: "LEAF", proposition }, byLeafAt(observed, level));
      const covered = byLeaf.get(proposition) ?? [];
      return { proposition, covered, uncovered: uncovered(t.window, covered), standing: contradictedLeaves.includes(proposition) ? "CONTRADICTED" : coverageStanding(leafAt, leafAt(weakestLevel)) };
    });
    let wholeAt: (level: StandingSummary) => Coverage;
    let members: TimeReading["members"];
    if (request.requirement !== undefined) {
      const term = request.requirement.term;
      wholeAt = (level) => coverage(term, byLeafAt(observed, level));
    } else {
      // A population holds where every member does: a member with no requirement read is covered nowhere.
      const memberAt = (m: { readonly term?: Term }, level: StandingSummary): Coverage => (m.term === undefined ? NOTHING_COVERED : coverage(m.term, byLeafAt(observed, level)));
      const listed = request.population?.members ?? [];
      members = listed.map((m) => {
        const c = memberAt(m, weakestLevel);
        const gaps = uncovered(t.window, c.covered);
        return { member: m.member, covered: c.covered, uncovered: gaps, reading: coverageReading(t.mode, c, gaps), standing: coverageStanding((level) => memberAt(m, level), c) };
      });
      wholeAt = (level) => {
        const perMember = listed.map((m) => memberAt(m, level));
        return { covered: intersectAll(perMember.map((c) => c.covered)), met: perMember.every((c) => c.met) };
      };
    }
    const whole = wholeAt(weakestLevel);
    const gaps = uncovered(t.window, whole.covered);
    const read = coverageReading(t.mode, whole, gaps);
    // A population's coverage is capped by its completeness as its standing is: a contradicted enumeration may omit members,
    // so the listed members' coverage is at most part of the population's (blind review B10).
    const completenessCap: StandingSummary | undefined = population === undefined ? undefined : population.completeness.standing === "CONTRADICTED" ? "UNSUPPORTED" : population.completeness.standing;
    const restsAt = completenessCap === undefined ? coverageStanding(wholeAt, whole) : weakest([coverageStanding(wholeAt, whole), completenessCap]);
    const readCapped: CoverageReading = population?.completeness.standing === "CONTRADICTED" && read === "COVERED" ? "PARTLY_COVERED" : read;
    time = { mode: t.mode, window: t.window, rule: t.rule, computedBy: t.computedBy, leaves, ...(members === undefined ? {} : { members }), covered: whole.covered, uncovered: gaps, reading: readCapped, standing: restsAt };
    for (const leaf of contradictedLeaves) {
      qualifications.push(`${leaf} is contradicted; its ${t.observations.filter((o) => o.proposition === leaf).length} observation(s) cover nothing: a state the record contradicts is not read as held for any time.`);
    }
    if (population !== undefined && population.completeness.standing === "CONTRADICTED") {
      qualifications.push(
        `The completeness of ${population.enumeratedBy}, ${population.completeness.proposition}, is contradicted: the window is read over the listed members only, so the population's coverage is at most ${readCapped}, at ${restsAt}.`,
      );
    }
    // Standing and coverage are two readings of one term, and they answer two questions. Where the record
    // contradicts the requirement and another route still has observations over the window, both are said,
    // and COVERED is said not to mean that the requirement holds (B5 and N2 of the blind repeat, the owner's decision).
    const contradictedWord = requirement?.standing === "CONTRADICTED" ? "requirement" : population?.standing === "CONTRADICTED" ? "population" : undefined;
    if (contradictedWord !== undefined && readCapped !== "NOT_COVERED") {
      const routes = leaves.filter((l) => l.covered.length > 0).map((l) => l.proposition);
      qualifications.push(
        `Two readings, not one: the ${contradictedWord} is CONTRADICTED and the window is ${readCapped} at ${restsAt}. Standing says what the record licenses about the term, and a contradiction is never weighed away. Coverage says whether a route the term allows has observations over the window, read over its leaves the record does not contradict: here ${routes.join(", ")}. COVERED does not mean the ${contradictedWord} holds; nothing here says that.`,
      );
    }
    const observedText = leaves.map((l) => `${l.proposition} ${l.covered.length === 0 ? "nowhere" : `${l.covered.map(formatPeriod).join(", ")} at ${l.standing}`}`).join("; ");
    const memberText = members === undefined ? "" : ` Members covered: ${members.filter((m) => m.reading === "COVERED").length} of ${members.length}.`;
    const closure = `Closure: the ${t.observations.length} observation(s) listed in ${request.request.id}, each over the period its author listed, which no record here checks.`;
    qualifications.push(`The window ${formatPeriod(t.window)} was computed under rule ${t.rule} by ${t.computedBy}, outside this machinery.`);
    qualifications.push(
      t.mode === "WITHIN"
        ? `The requirement is ${readCapped === "COVERED" ? "" : "not "}observed within the window by its term, at ${restsAt}: every part of a joint at some instant of it, one part of an alternative. Observed: ${observedText}.${memberText} ${closure}`
        : `Covered ${whole.covered.length === 0 ? "nowhere" : whole.covered.map(formatPeriod).join(", ")} at ${restsAt}; uncovered ${gaps.length === 0 ? "nowhere" : gaps.map(formatPeriod).join(", ")}: a joint holds where all its parts are observed, an alternative where one is. Observed: ${observedText}.${memberText} What no observation covers is not read as held. ${closure}`,
    );
    if (rank(restsAt) > rank("DEMONSTRATED")) {
      const demonstrated = wholeAt("DEMONSTRATED").covered;
      qualifications.push(
        `The window's coverage rests on evidence that ${restsAt === "ASSERTED" ? "asserts" : restsAt === "INFERRED" ? "implements or searched" : restsAt === "CLAIMED" ? "claims" : "suggests"}, not on what was observed or tested: demonstrated ${demonstrated.length === 0 ? "nowhere" : demonstrated.map(formatPeriod).join(", ")}; covered at ${restsAt} ${whole.covered.length === 0 ? "nowhere" : whole.covered.map(formatPeriod).join(", ")}. A state a document says held is asserted for that time, never held throughout (F10).`,
      );
    }
  }

  // The request as built, with every list whose order is not semantic in canonical order, so that equivalent requests
  // have one digest whatever order their conditions, parts, members or observations were listed in (C1).
  const asked = {
    conditions: sortedBy(request.conditions),
    ...(request.requirement === undefined ? {} : { requirement: normalTerm(request.requirement.term) }),
    ...(request.population === undefined
      ? {}
      : {
          population: {
            enumeratedBy: request.population.enumeratedBy,
            completeness: request.population.completeness,
            members: sortedBy(request.population.members.map((m) => ({ member: m.member, ...(m.term === undefined ? {} : { term: normalTerm(m.term) }) }))),
          },
        }),
    ...(request.time === undefined ? {} : { time: { ...request.time, observations: sortedBy(request.time.observations) } }),
  };

  return {
    id: request.request.id,
    expectation,
    expectationReading: { proposition: expectation.proposition, standing: normativeReading.summary },
    asked,
    readAgainst: [],
    otherMoments: [],
    subject: request.request.subject,
    matter: expectation.matter,
    at,
    applicability,
    conditions,
    ...(requirement === undefined ? {} : { requirement }),
    ...(population === undefined ? {} : { population }),
    ...(time === undefined ? {} : { time }),
    parameters,
    qualifications,
    restsOn,
    conflicts: new Set(),
    prevailsOver: new Set(),
    unsettled: new Set(),
    displacedBy: new Set(),
    evidenceRead,
    relationsRead,
  };
}

function finish(reading: Reading, draft: Draft): Evaluation {
  const { model } = reading;
  const restsOn = [...draft.restsOn].sort();
  const because: ExplanationTerm[] = [
    explanationTerm("provision", `${draft.expectation.key} (${draft.expectation.proposition}, ${standing(model, draft.expectation.proposition).summary})`),
    ...draft.conditions.map((c) => explanationTerm(`condition ${c.sense}`, `${c.proposition}: ${c.standing}, ${c.state}${c.settledBy === undefined ? "" : ` by ${c.settledBy}`}`)),
    ...(draft.requirement === undefined ? [] : [explanationTerm("requirement", `${draft.requirement.standing} over ${draft.requirement.leaves.map((l) => `${l.proposition} ${l.standing}`).join(", ")}`)]),
    ...(draft.population === undefined ? [] : [explanationTerm("population", `${draft.population.standing}; completeness ${draft.population.completeness.proposition} ${draft.population.completeness.standing}`)]),
    ...(draft.time === undefined ? [] : [explanationTerm("window", `${draft.time.reading} at ${draft.time.standing} ${formatPeriod(draft.time.window)} under ${draft.time.rule}`)]),
    ...draft.parameters.map((p) => explanationTerm(`parameter ${p.name}`, p.state === "BOUND" ? `${p.bindings[0]!.value} by ${p.bindings[0]!.relation} (${p.bindings[0]!.standing})` : p.state)),
    ...draft.qualifications.map((q) => explanationTerm("qualification", q)),
  ];
  const requirementText =
    draft.requirement !== undefined ? `requirement ${draft.requirement.standing}` : draft.population !== undefined ? `population ${draft.population.standing}` : "no requirement";
  const priorityText = draft.displacedBy.size > 0 ? `; displaced by ${[...draft.displacedBy].sort().join(", ")}` : draft.conflicts.size > 0 ? `; in conflict with ${[...draft.conflicts].sort().join(", ")}` : "";
  const explanation: Explanation = {
    summary: `${draft.id} as at ${draft.at}: ${draft.expectation.key} ${draft.applicability} for ${draft.subject}; ${requirementText}${draft.time === undefined ? "" : `; window ${draft.time.reading} at ${draft.time.standing}`}${priorityText}; ${draft.qualifications.length} qualification(s).`,
    because,
  };
  if (explanation.summary.trim() === "") throw new Error(`Evaluation ${draft.id} produced no explanation`);

  // The standing as digested omits acceptedBy, which the reconnaissance model takes from the first acceptance in model order;
  // the acceptances themselves are digested, in canonical order, so nothing is lost and the order of the model plays no part (C1).
  const read = (id: string) => (model.propositions.has(id) ? { proposition: id, standing: { ...standing(model, id), acceptedBy: undefined }, acceptances: sortedBy(model.acceptances.filter((a) => a.proposition === id)) } : undefined);
  const byId = <T extends { readonly id: string }>(items: readonly T[]): T[] => [...new Map(items.map((item) => [item.id, item] as const)).values()].sort((x, y) => (x.id < y.id ? -1 : x.id > y.id ? 1 : 0));
  // Everything that can change the reading: what was asked, what was read, the relations applied, the evaluations read against.
  const inputsDigest = `sha256:${sha256Hex(
    canonical({
      version: CALCULATION_VERSION,
      expectation: draft.expectation,
      request: { id: draft.id, subject: draft.subject, at: draft.at },
      asked: draft.asked,
      conditions: sortedBy(draft.conditions),
      propositions: restsOn.map(read).filter((x) => x !== undefined),
      evidence: [...draft.evidenceRead].sort().map((id) => model.evidence.get(id)),
      relations: byId(draft.relationsRead),
      readAgainst: byId(draft.readAgainst),
      otherMoments: byId(draft.otherMoments),
    }),
  )}`;

  return {
    id: draft.id,
    expectation: draft.expectation.key,
    provision: draft.expectation.provision,
    expectationReading: draft.expectationReading,
    subject: draft.subject,
    at: draft.at,
    applicability: { reading: draft.applicability, conditions: draft.conditions },
    ...(draft.requirement === undefined ? {} : { requirement: draft.requirement }),
    ...(draft.population === undefined ? {} : { population: draft.population }),
    ...(draft.time === undefined ? {} : { time: draft.time }),
    parameters: draft.parameters,
    priority: {
      conflicts: [...draft.conflicts].sort(),
      displacedBy: [...draft.displacedBy].sort(),
      prevailsOver: [...draft.prevailsOver].sort(),
      unsettled: [...draft.unsettled].sort(),
      readAgainst: draft.readAgainst.map((r) => r.id).sort(),
      atOtherMoments: draft.otherMoments.map((r) => r.id).sort(),
    },
    qualifications: [...draft.qualifications],
    restsOn,
    explanation,
    calculationVersion: CALCULATION_VERSION,
    inputsDigest,
  };
}

/** Every leaf a term reads, in order. For fixtures that check `restsOn`. */
export function termLeaves(t: Term): readonly string[] {
  return leavesOf(t);
}
