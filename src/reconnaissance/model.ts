/**
 * The working semantic model of an existing system, reconstructed from
 * evidence.
 *
 * semantic-core normally runs forward: intent, candidate meaning, coherent
 * model, implementation. Reconnaissance runs it backwards: documentation,
 * source, tests and schemas are **evidence**; an agent reads them and
 * proposes **propositions** about what the system means; machinery records
 * which evidence bears on which proposition and derives, when asked, how well
 * each proposition stands. Nothing an agent proposes becomes true by being
 * written down, and nothing here is a specification. It is a working model,
 * supported by inspectable evidence, that is good enough to make the next
 * engineering decision better.
 *
 * Four shapes, all borrowed from the precedent corpus rather than invented:
 *
 *   concept       something the system means: an order, the state Approved,
 *                 the action Approve, the Manager authority, the ERP. A node
 *                 for relationships to join. Not every class is one; not every
 *                 one has a class.
 *   proposition   a sentence with its own identity so that evidence can bear
 *                 on it (corpus/precedents/claim-vs-record-of-assertion.md).
 *                 Either a statement about concepts ("approved orders cannot
 *                 be edited") or a relationship between two of them ("Approved
 *                 enables ProductionRelease"). A relationship is a proposition
 *                 because it can be wrong, and because the agent proposing it
 *                 is not evidence for it.
 *   evidence      an artefact that was read or run: a documentation section, a
 *                 test, a symbol, a schema object, a contract, an observed
 *                 behaviour, or (weakest) a name. Anchored by a `SubjectRef`
 *                 whose system is the repository's *role*, whose type is the
 *                 artefact kind and whose id is a stable name, so the anchor
 *                 survives a line moving; the revision is recorded beside it.
 *   bearing       the relation between an artefact and a proposition:
 *                 SUPPORTS or CONTRADICTS (corpus/precedents/evidence-is-a-relation.md).
 *                 Standing is derived from bearings and never stored
 *                 (corpus/precedents/several-facts-not-one-status.md).
 *
 * What a piece of evidence licenses depends on its kind, and the kinds are
 * deliberately not ranked against each other as "more trustworthy":
 * documentation *asserts* intended meaning; a test or an observed behaviour
 * *demonstrates* executable behaviour; an implementation artefact shows what
 * was *built*; a name merely *suggests*. Documentation and implementation can
 * disagree, and when they do the correct reconstruction is usually to keep
 * both and record the contradiction, not to pick the more official-looking
 * one (`.agents/skills/semantic-modeling/examples/conflicting-evidence.md`).
 *
 * The derived standing therefore says *which kinds* support and contradict a
 * proposition, and only then compresses that into one word for a table. The
 * word is a read-time summary, and the facts it summarises are returned with
 * it so that nobody has to trust the word.
 *
 * Two refusals carry the epistemics:
 *
 *   - evidence is what was read or run. Its provenance method may be
 *     EXTRACTED, OBSERVED, SUPPLIED, MANUALLY_ENTERED or CONFIRMED, never
 *     INFERRED or DERIVED: what an agent inferred from the artefacts is a
 *     proposition, and a proposition cannot be its own evidence
 *     (`isCitableAsEvidence` in the kernel says the same of AI_INTERPRETATION);
 *   - a contradiction is data. Once recorded it stays recorded; a later
 *     resolution names a refined proposition and leaves the history readable
 *     (corpus/precedents/corrections-never-overwrite.md).
 *
 * Classification: MACHINERY for the bookkeeping (identifiers, references,
 * standing derivation) and OPINIONATED PACK ("reconnaissance") for the
 * vocabularies and the stance that any contradiction makes a proposition
 * contested regardless of how many supports it has. That stance is the
 * assurance pack's (corpus/precedents/evidence-is-a-relation.md) and it is
 * chosen here on purpose: reconnaissance exists to surface disagreement for a
 * later agent or person, not to weigh it away. Single witness: the worked
 * example in docs/reconnaissance/example. Nothing here is CORE.
 */

import type { SubjectRef } from "../kernel/refs.js";
import { formatSubjectRef, subjectRef } from "../kernel/refs.js";
import type { Provenance, ProvenanceInput } from "../kernel/provenance.js";
import { provenance } from "../kernel/provenance.js";
import type { Instant } from "../kernel/time.js";
import { compareInstants, instant } from "../kernel/time.js";

// -- concepts -----------------------------------------------------------------

/**
 * The kinds a reconstructed concept may have. A small list chosen for what
 * the blast surface needs to say ("a report reads this state"; "an external
 * system is told about it"), not an ontology. A concept whose kind is unclear
 * is ENTITY, which claims only that the system means something by the name.
 */
export const CONCEPT_KINDS = [
  /** A thing with business identity, usually with a lifecycle. */
  "ENTITY",
  /** A named condition of an entity: Draft, Approved, Released. */
  "STATE",
  /** An operation that meaningfully changes the world: Approve, Release, Export. */
  "ACTION",
  /** A business rule or invariant the system enforces or claims to. */
  "RULE",
  /** An actor, role, permission or policy that confers the right to act. */
  "AUTHORITY",
  /** Persisted evidence of something having happened: an audit record. */
  "RECORD",
  /** A system outside the boundary: ERP, CRM, a payment provider, a queue. */
  "EXTERNAL",
  /** A report, screen, projection or KPI that reads other meaning. */
  "VIEW",
  /** Something owed: an approval that must be obtained, a deadline, evidence to retain. */
  "OBLIGATION",
] as const;

export type ConceptKind = (typeof CONCEPT_KINDS)[number];

export interface Concept {
  readonly id: string;
  readonly name: string;
  readonly kind: ConceptKind;
  readonly description?: string;
}

export interface ConceptInput {
  readonly id: string;
  readonly name: string;
  readonly kind: ConceptKind;
  readonly description?: string | undefined;
}

// -- relationships ------------------------------------------------------------

/**
 * A closed, phraseable relation vocabulary. Every entry carries the phrase a
 * reader sees, so an edge can always be read as a sentence
 * (corpus/precedents/dependency-explained-not-reachability.md). `RELATED_TO`
 * is refused by omission: a relation nobody can phrase is reachability
 * pretending to be an explanation.
 *
 * `forward` and `backward` are the propagation rules: whether a change to the
 * meaning of `from` may reach `to`, and whether a change to `to` may reach
 * `from`. They are a table so they can be read and disagreed with.
 */
export const RELATIONS = {
  /** `from` being the case makes `to` possible: Approved enables ProductionRelease. */
  ENABLES: { phrase: "enables", forward: true, backward: false },
  /** `from` brings `to` about: ProductionRelease triggers ErpExport. */
  TRIGGERS: { phrase: "triggers", forward: true, backward: false },
  /** `from` needs `to` first: Approval requires ManagerAuthority. A change to what is required reaches what requires it. */
  REQUIRES: { phrase: "requires", forward: false, backward: true },
  /** `from` (a rule or authority) governs `to`. Either changing reaches the other. */
  GOVERNS: { phrase: "governs", forward: true, backward: true },
  /** `from` leaves persisted evidence in `to`: Approval is recorded in ApprovalRecord. */
  RECORDS_IN: { phrase: "is recorded in", forward: true, backward: false },
  /** `from` reads the meaning of `to`: OutstandingOrdersReport reads Approved. A change to what is read reaches the reader. */
  READS: { phrase: "reads", forward: false, backward: true },
  /** `from` may become `to`: Submitted may become Approved. Lifecycle neighbours reach each other. */
  TRANSITIONS_TO: { phrase: "may become", forward: true, backward: true },
  /** `from` being the case forbids `to`: Approved forbids Edit. */
  FORBIDS: { phrase: "forbids", forward: true, backward: false },
  /**
   * `from` structurally holds or references `to`: Customer has Contact;
   * Customer has AccountManager. The one relation about
   * shape rather than behaviour, added on 2026-09-15 for reconstruction of a
   * product model, where the relationships people ask about first are
   * ownership and assignment and their cardinalities. Either side changing
   * reaches the other, which is the conservative reading and the one that
   * makes entities into hubs; the reach cap that would bound it is still
   * deferred to the first real repository. Cardinality is a rendered
   * annotation on the proposition (`cardinality`), never propagated.
   */
  HAS: { phrase: "has", forward: true, backward: true },
} as const;

export type Relation = keyof typeof RELATIONS;

export const RELATION_NAMES = Object.keys(RELATIONS).sort() as readonly Relation[];

// -- propositions -------------------------------------------------------------

/**
 * What a proposition is about. Added 2026-09-17 after a real run: a
 * disagreement between two documents about which platform version a system
 * targets is a true, useful, contradicted proposition, and it is not a
 * product rule. Until then a statement about what the software means and a
 * statement about how it was built had the same shape, and every consumer
 * had to guess; the draft check demanded the platform disagreement under
 * "implementation differences", where it does not belong.
 *
 *   MEANING        what the software means: a rule, a permission, a lifecycle, a
 *                  relationship between business concepts. The default.
 *   CONSTRUCTION   how the software is built: a platform, a version, a
 *                  deployment shape, a library. Kept, graded and rendered like
 *                  any proposition; never a product difference.
 */
export const PROPOSITION_SUBJECTS = ["MEANING", "CONSTRUCTION"] as const;
export type PropositionSubject = (typeof PROPOSITION_SUBJECTS)[number];

export type Proposition =
  | {
      readonly id: string;
      readonly kind: "STATEMENT";
      /** A short sentence, comparable, not an essay. Prose belongs in `note`. */
      readonly statement: string;
      /** The concepts the statement is about. At least one. */
      readonly about: readonly string[];
      readonly subject: PropositionSubject;
      readonly note?: string;
    }
  | {
      readonly id: string;
      readonly kind: "RELATIONSHIP";
      readonly from: string;
      readonly relation: Relation;
      readonly to: string;
      readonly subject: PropositionSubject;
      /**
       * How many `to` one `from` has, as `1`, `0..1`, `1..*` or `0..*`. A
       * proposition like any other part of the relationship: evidence bears
       * on it and standing is derived. Rendered; never propagated. The
       * reverse count is a second relationship proposition, the way a schema
       * states it.
       */
      readonly cardinality?: string;
      readonly note?: string;
    };

/** `1`, `0..1`, `1..*`, `0..*`, `2..5`: a count or a range, nothing else. */
const CARDINALITY = /^(\d+|\*)(\.\.(\d+|\*))?$/;

export type PropositionInput =
  | {
      readonly id: string;
      readonly kind: "STATEMENT";
      readonly statement: string;
      readonly about: readonly string[];
      /** MEANING unless said otherwise. */
      readonly subject?: PropositionSubject | undefined;
      readonly note?: string | undefined;
    }
  | {
      readonly id: string;
      readonly kind: "RELATIONSHIP";
      readonly from: string;
      readonly relation: Relation;
      readonly to: string;
      readonly cardinality?: string | undefined;
      readonly subject?: PropositionSubject | undefined;
      readonly note?: string | undefined;
    };

function requireSubject(what: string, subject: PropositionSubject | undefined): PropositionSubject {
  if (subject === undefined) return "MEANING";
  if (!PROPOSITION_SUBJECTS.includes(subject)) {
    throw new Error(`${what} has subject "${subject}"; one of ${PROPOSITION_SUBJECTS.join(", ")}. MEANING is what the software means, CONSTRUCTION how it is built.`);
  }
  return subject;
}

/** The sentence a proposition makes, for briefs and error messages. */
export function phrase(model: WorkingModel, proposition: Proposition): string {
  if (proposition.kind === "STATEMENT") return proposition.statement;
  const from = model.concepts.get(proposition.from);
  const to = model.concepts.get(proposition.to);
  return `${from?.name ?? proposition.from} ${RELATIONS[proposition.relation].phrase} ${to?.name ?? proposition.to}`;
}

/** The concepts a proposition is about. */
export function conceptsOf(proposition: Proposition): readonly string[] {
  return proposition.kind === "STATEMENT" ? proposition.about : [proposition.from, proposition.to];
}

// -- evidence -----------------------------------------------------------------

/**
 * What kind of artefact was read or run. The kind decides what a supporting
 * bearing licenses (see `LICENSES`); it is not a trust ranking.
 */
export const EVIDENCE_KINDS = [
  /** A specification, manual, policy, regulation or design document. Asserts intended meaning. */
  "DOCUMENTATION",
  /** An automated test. Demonstrates behaviour the build enforces. */
  "TEST",
  /** Behaviour observed in a running system: a log, a trace, a production record. Demonstrates behaviour occurred. */
  "OBSERVATION",
  /** A symbol, handler, class, module or configuration. Shows what was built. */
  "IMPLEMENTATION",
  /** A table, column, constraint, migration or index. Shows what is persisted. */
  "SCHEMA",
  /** An API operation, message, event definition or integration contract. Shows what is exchanged. */
  "CONTRACT",
  /** Lexical similarity only: a name that looks related. Suggests, nothing more. */
  "NAMING",
  /**
   * A person's word: a stakeholder note, an annotation on a screenshot, an
   * email, what was said in a meeting. Claims; it is what somebody said, and
   * an assertion beyond the speaker's standing is a claim (core.md, 2).
   * Distinct from DOCUMENTATION, which asserts the system's intended meaning
   * and is accepted for propagation; testimony never is. Distinct from an
   * `Acceptance`, which is a person with standing affirming a proposition the
   * model already holds. A stakeholder's *request* is not testimony about the
   * system at all; it is a semantic delta and belongs to a change analysis.
   */
  "TESTIMONY",
  /**
   * A search over a delimited set of artefacts, recorded so that an absence
   * can be evidence: "no routine under db/ updates this record". It carries
   * an `enumeration`, what set was searched and how, because an absence is
   * exactly as strong as its enumeration. A search by name over a naming
   * convention the system does not consistently follow enumerates the wrong
   * set and *suggests* only; a search by text or by references over a
   * bounded set is a reading of what is built and licenses like one. Added
   * on 2026-09-18 after a reconstruction wrote "no procedure anywhere
   * updates one" from a name search, while the only writer was an upsert a
   * scheduled job took on every run.
   */
  "SEARCH",
] as const;

export type EvidenceKind = (typeof EVIDENCE_KINDS)[number];

/** How a set of artefacts was enumerated: by name, by the text of their bodies, or by the references to them. */
export const ENUMERATION_METHODS = ["NAME", "TEXT", "REFERENCES"] as const;
export type EnumerationMethod = (typeof ENUMERATION_METHODS)[number];

/** What set was searched and how it was delimited: "the routines under db/procedures", by TEXT. */
export interface Enumeration {
  readonly set: string;
  readonly by: EnumerationMethod;
}

/**
 * What reaches an artefact that declares an enforcement: the callers or
 * entry points found, and how they were enumerated. Empty `callers` with an
 * enumeration is "a search found none": a declaration nothing reaches, which
 * is a finding (a dead declaration belongs in the differences) rather than a
 * failure to record. Required on IMPLEMENTATION, SCHEMA and CONTRACT
 * evidence that bears on a REQUIRES or FORBIDS relationship, because a
 * declaration is not enforcement until something reaches it: a reconstruction
 * recorded an orphan routine's role list as the model's sharpest conflict,
 * and a routine whose name read as a leftover copy as unused, when it ran on
 * every sign-in. Two failures, opposite directions, one missing step.
 */
export interface Reachability {
  readonly callers: readonly string[];
  readonly enumeration: Enumeration;
}

/**
 * Whether a proposition states an enforcement: who may do what, or what may
 * not happen when. A REQUIRES whose target is an AUTHORITY, a GOVERNS whose
 * source is one, or a FORBIDS. A bearing from a built layer on one of these
 * must say what reaches the artefact. Not every REQUIRES is one: "release
 * requires approval" is a dependency between two things that happen, and a
 * handler implementing it is not a declaration that can be dead in the way a
 * role check can. The first workspace to meet the guard answered fifteen
 * refusals, nine of them on dependencies where the answer was never in
 * doubt; the guard keyed on the relation's name, and it now keys on what
 * the relation is about.
 */
export function isEnforcementClaim(concepts: ReadonlyMap<string, Concept>, proposition: Proposition): boolean {
  if (proposition.kind !== "RELATIONSHIP") return false;
  if (proposition.relation === "FORBIDS") return true;
  if (proposition.relation === "REQUIRES") return concepts.get(proposition.to)?.kind === "AUTHORITY";
  if (proposition.relation === "GOVERNS") return concepts.get(proposition.from)?.kind === "AUTHORITY";
  return false;
}

/** Evidence kinds that show what was built, and so can be declared without being reached. */
export const BUILT_KINDS: ReadonlySet<EvidenceKind> = new Set<EvidenceKind>(["IMPLEMENTATION", "SCHEMA", "CONTRACT"]);

/** What a supporting bearing of each kind licenses. */
export const LICENSES = {
  DOCUMENTATION: "asserts",
  TEST: "demonstrates",
  OBSERVATION: "demonstrates",
  IMPLEMENTATION: "implements",
  SCHEMA: "implements",
  CONTRACT: "implements",
  NAMING: "suggests",
  TESTIMONY: "claims",
  SEARCH: "searched",
} as const satisfies Record<EvidenceKind, string>;

/**
 * The licences a bearing can carry: one per evidence kind, plus `declares`
 * for a bearing from an artefact nothing reaches, whatever its stance. A dead
 * declaration neither supports nor contradicts what the running system does;
 * it declares, and the page says so. A SEARCH by name licenses `suggests`
 * rather than `searched`.
 */
export type Licence = (typeof LICENSES)[EvidenceKind] | "declares";
export const LICENCES: readonly Licence[] = ["asserts", "demonstrates", "implements", "suggests", "claims", "searched", "declares"];

export interface Evidence {
  readonly id: string;
  readonly kind: EvidenceKind;
  /**
   * A stable anchor: `repo/Test/CannotShipUnapprovedOrder`,
   * `docs/Section/user-manual-7.3`, `repo/Migration/20260301_AddApproval`.
   * The system segment is the repository's role, never a URL or a product.
   */
  readonly anchor: SubjectRef;
  /** The revision (commit, tag, document version) the artefact was read at. */
  readonly revision?: string;
  /** How it was captured: who read it, by what method, when. */
  readonly provenance: Provenance;
  /** Presentation only: a quoted line, a line range, a paragraph. Never identity. */
  readonly excerpt?: string;
  /** What reaches this artefact; see `Reachability`. Only on built kinds. */
  readonly reached?: Reachability;
  /** What a SEARCH enumerated; see `Enumeration`. Only on SEARCH. */
  readonly enumeration?: Enumeration;
}

export interface EvidenceInput {
  readonly id: string;
  readonly kind: EvidenceKind;
  /** Either a `SubjectRef` or its canonical string `system/type/id`. */
  readonly anchor: SubjectRef | string;
  readonly revision?: string | undefined;
  readonly provenance: ProvenanceLike;
  readonly excerpt?: string | undefined;
  readonly reached?: Reachability | undefined;
  readonly enumeration?: Enumeration | undefined;
}

/** Whether a bearing from this artefact declares rather than bears: it was searched for callers and none was found. */
export function isUnreached(artefact: Evidence): boolean {
  return artefact.reached !== undefined && artefact.reached.callers.length === 0;
}

/**
 * A provenance as it arrives from JSON: the source as a canonical string or a
 * ref, `capturedAt` as an ISO string. Revived through the kernel factories.
 */
export interface ProvenanceLike {
  readonly source: SubjectRef | string;
  readonly method: Provenance["method"];
  readonly capturedAt: Instant | string;
  readonly methodVersion?: string | undefined;
  readonly note?: string | undefined;
}

/**
 * Methods by which an artefact can have been captured. INFERRED and DERIVED
 * are refused: what was inferred is a proposition, and a derived value names
 * no artefact. SIMULATOR_GENERATED is refused because reconnaissance reads an
 * existing system, not a scenario world.
 */
const EVIDENCE_METHODS: ReadonlySet<Provenance["method"]> = new Set([
  "EXTRACTED",
  "OBSERVED",
  "SUPPLIED",
  "MANUALLY_ENTERED",
  "CONFIRMED",
]);

export const STANCES = ["SUPPORTS", "CONTRADICTS"] as const;
export type Stance = (typeof STANCES)[number];

export interface Bearing {
  readonly evidence: string;
  readonly proposition: string;
  readonly stance: Stance;
  /** Why this artefact bears on this proposition, in one sentence. */
  readonly note?: string;
}

export interface BearingInput {
  readonly evidence: string;
  readonly proposition: string;
  readonly stance: Stance;
  readonly note?: string | undefined;
}

// -- conflicts and acceptance -------------------------------------------------

/**
 * Two propositions that cannot both hold as stated. Data, not prose: the
 * conflict stays visible until a resolution names the refined proposition
 * that reconciles them, and stays in the record afterwards.
 *
 * A rule against a practice is not automatically a conflict. "Rule R requires
 * X" and "the practice performed Y" can both hold, and a conflict between them
 * would say they cannot. Two constructions exist today, and no relation is
 * added for either:
 *
 *   A. descriptive shorthand: one proposition about the behaviour ("the part
 *      is measured after operation 30"), an `Acceptance` by whoever decided
 *      it, and a contradicting bearing from what runs or was built. This is
 *      the construction the page and the draft check read as a settled rule
 *      the implementation diverges from, provided the proposition also names
 *      a RULE or OBLIGATION concept (`isSettledRuleDivergence`).
 *   B. explicit prescriptive form: a proposition about a RULE or OBLIGATION
 *      concept ("work instruction rev 4 requires measurement after operation
 *      30") and a separate proposition about the observed practice. Both stand
 *      independently and nothing contradicts anything. This is the honest
 *      construction before anybody has settled the rule; the page and the
 *      draft check do not list it as a difference.
 *
 * Neither construction marks a departure as such, and a permission to depart
 * is not recorded anywhere (docs/cross-pack-semantic-review-adversarial-2026-09-25.md,
 * section 2; recorded as open questions there, not decided here).
 */
export interface Conflict {
  readonly id: string;
  readonly between: readonly [string, string];
  /** Why they appear incompatible, in one sentence. */
  readonly note: string;
}

export interface ConflictInput {
  readonly id: string;
  readonly between: readonly [string, string];
  readonly note: string;
}

export interface Resolution {
  readonly conflict: string;
  /** The refined proposition that reconciles the two, e.g. "immutable except for OverrideApprovedOrder authority". */
  readonly refined: string;
  readonly note: string;
}

export interface ResolutionInput {
  readonly conflict: string;
  readonly refined: string;
  readonly note: string;
}

/**
 * A person or team accepting a candidate proposition into the working model
 * on their own authority. Provenance method must be CONFIRMED: acceptance is
 * a human affirming what was proposed, not a further inference.
 *
 * An acceptance records who accepted a proposition. It does not establish
 * whether that party had standing to settle it: nothing in the model says
 * which sources may settle which propositions, and the factory accepts any
 * confirmed acceptance (corpus/open-questions.md, Q58, open). Every
 * acceptance is a historical fact and all of them are read, in canonical
 * order (`acceptancesOf`); none is the authority by position.
 */
export interface Acceptance {
  readonly proposition: string;
  readonly provenance: Provenance;
  readonly note?: string;
}

export interface AcceptanceInput {
  readonly proposition: string;
  readonly provenance: ProvenanceLike;
  readonly note?: string | undefined;
}

// -- the model ----------------------------------------------------------------

export interface WorkingModelInput {
  readonly concepts: readonly ConceptInput[];
  readonly propositions: readonly PropositionInput[];
  readonly evidence: readonly EvidenceInput[];
  readonly bearings: readonly BearingInput[];
  readonly conflicts?: readonly ConflictInput[] | undefined;
  readonly resolutions?: readonly ResolutionInput[] | undefined;
  readonly acceptances?: readonly AcceptanceInput[] | undefined;
}

export interface WorkingModel {
  readonly concepts: ReadonlyMap<string, Concept>;
  readonly propositions: ReadonlyMap<string, Proposition>;
  readonly evidence: ReadonlyMap<string, Evidence>;
  readonly bearings: readonly Bearing[];
  readonly conflicts: readonly Conflict[];
  readonly resolutions: readonly Resolution[];
  readonly acceptances: readonly Acceptance[];
}

const ID = /^[\p{L}\p{N}][\p{L}\p{N}_.:+@-]*$/u;

function requireId(what: string, id: string): string {
  if (!ID.test(id)) {
    throw new Error(`${what} id must be letters or digits followed by letters, digits or "_ . : + @ -": received "${id}"`);
  }
  return id;
}

function requireSentence(what: string, text: string): string {
  if (text.trim() === "") throw new Error(`${what} must not be empty`);
  return text;
}

function requireEnumeration(what: string, enumeration: Enumeration): void {
  requireSentence(`${what} set`, enumeration.set);
  if (!ENUMERATION_METHODS.includes(enumeration.by)) {
    throw new Error(`${what} is "by ${String(enumeration.by)}"; one of ${ENUMERATION_METHODS.join(", ")}`);
  }
}

function reviveRef(value: SubjectRef | string): SubjectRef {
  if (typeof value === "string") {
    const parts = value.split("/");
    if (parts.length !== 3) {
      throw new Error(`A reference must read "system/type/id": received "${value}"`);
    }
    const [system, type, id] = parts as [string, string, string];
    return subjectRef(system, type, id);
  }
  return subjectRef(value.system, value.type, value.id, value.label);
}

function reviveProvenance(what: string, like: ProvenanceLike): Provenance {
  const input: ProvenanceInput = {
    source: reviveRef(like.source),
    method: like.method,
    capturedAt: typeof like.capturedAt === "string" ? instant(like.capturedAt) : like.capturedAt,
    methodVersion: like.methodVersion,
    note: like.note,
  };
  if (!EVIDENCE_METHODS.has(input.method)) {
    throw new Error(
      `${what} cannot have provenance method ${input.method}. Evidence is what was read or run; ` +
        `what was inferred from it is a proposition, and a proposition cannot be its own evidence.`,
    );
  }
  return provenance(input);
}

/**
 * The only way to obtain a `WorkingModel`. Every record is checked here, so a
 * model revived from JSON is checked by the same rules as one built in code
 * (tests/architecture.test.ts: construct through factories, never cast).
 */
export function buildWorkingModel(input: WorkingModelInput): WorkingModel {
  for (const key of ["concepts", "propositions", "evidence", "bearings"] as const) {
    if (!Array.isArray(input[key])) {
      throw new Error(`Model input has no "${key}" list. A model names all four of concepts, propositions, evidence and bearings, empty where it has none; a findings file may omit the ones it adds nothing to, and is merged with mergeModelInputs first`);
    }
  }
  const concepts = new Map<string, Concept>();
  for (const concept of input.concepts) {
    requireId("Concept", concept.id);
    if (concepts.has(concept.id)) throw new Error(`Duplicate concept id "${concept.id}"`);
    if (!CONCEPT_KINDS.includes(concept.kind)) {
      throw new Error(`Concept "${concept.id}" has unknown kind "${concept.kind}"; one of ${CONCEPT_KINDS.join(", ")}`);
    }
    concepts.set(concept.id, {
      id: concept.id,
      name: requireSentence(`Concept "${concept.id}" name`, concept.name),
      kind: concept.kind,
      ...(concept.description === undefined ? {} : { description: concept.description }),
    });
  }

  const propositions = new Map<string, Proposition>();
  const edges = new Map<string, string>();
  for (const proposition of input.propositions) {
    requireId("Proposition", proposition.id);
    if (propositions.has(proposition.id)) throw new Error(`Duplicate proposition id "${proposition.id}"`);
    if (proposition.kind === "STATEMENT") {
      requireSentence(`Proposition "${proposition.id}" statement`, proposition.statement);
      if (proposition.about.length === 0) {
        throw new Error(`Proposition "${proposition.id}" is about no concept; a statement about nothing cannot propagate`);
      }
      for (const concept of proposition.about) {
        if (!concepts.has(concept)) {
          throw new Error(`Proposition "${proposition.id}" is about unknown concept "${concept}"`);
        }
      }
      propositions.set(proposition.id, {
        id: proposition.id,
        kind: "STATEMENT",
        statement: proposition.statement,
        about: [...proposition.about],
        subject: requireSubject(`Proposition "${proposition.id}"`, proposition.subject),
        ...(proposition.note === undefined ? {} : { note: proposition.note }),
      });
    } else {
      if (!(proposition.relation in RELATIONS)) {
        throw new Error(
          `Proposition "${proposition.id}" uses unknown relation "${proposition.relation}"; ` +
            `one of ${RELATION_NAMES.join(", ")}. A relation nobody can phrase is not a relationship.`,
        );
      }
      for (const end of [proposition.from, proposition.to]) {
        if (!concepts.has(end)) {
          throw new Error(`Proposition "${proposition.id}" relates unknown concept "${end}"`);
        }
      }
      if (proposition.from === proposition.to) {
        throw new Error(`Proposition "${proposition.id}" relates "${proposition.from}" to itself`);
      }
      if (proposition.cardinality !== undefined && !CARDINALITY.test(proposition.cardinality)) {
        throw new Error(
          `Proposition "${proposition.id}" has cardinality "${proposition.cardinality}"; ` +
            `a cardinality reads like "1", "0..1", "1..*" or "0..*". What it means in words belongs in the note.`,
        );
      }
      // One edge is one proposition. Two readers stating the same relationship
      // as two propositions doubles its apparent corroboration and nothing
      // downstream can tell; each layer's evidence bears on the one instead.
      // Two statements of one edge with *different* cardinalities are two
      // claims about its shape and may both stand (and a change may propose a
      // new cardinality on an existing edge). Added 2026-09-17 after a
      // reconstruction divided by layer found the same edge twice
      // (corpus/open-questions.md, Q26).
      const edge = `${proposition.from}|${proposition.relation}|${proposition.to}|${proposition.cardinality ?? ""}`;
      const twin = edges.get(edge);
      if (twin !== undefined) {
        throw new Error(
          `Propositions "${twin}" and "${proposition.id}" both state ${proposition.from} ${proposition.relation} ${proposition.to}${proposition.cardinality === undefined ? "" : ` (${proposition.cardinality})`}. ` +
            `One edge is one proposition; let each layer's evidence bear on it instead of stating it twice, which doubles its apparent corroboration.`,
        );
      }
      edges.set(edge, proposition.id);
      propositions.set(proposition.id, {
        id: proposition.id,
        kind: "RELATIONSHIP",
        from: proposition.from,
        relation: proposition.relation,
        to: proposition.to,
        subject: requireSubject(`Proposition "${proposition.id}"`, proposition.subject),
        ...(proposition.cardinality === undefined ? {} : { cardinality: proposition.cardinality }),
        ...(proposition.note === undefined ? {} : { note: proposition.note }),
      });
    }
  }

  const evidence = new Map<string, Evidence>();
  const anchors = new Map<string, string>();
  for (const item of input.evidence) {
    requireId("Evidence", item.id);
    if (evidence.has(item.id)) throw new Error(`Duplicate evidence id "${item.id}"`);
    if (!EVIDENCE_KINDS.includes(item.kind)) {
      throw new Error(`Evidence "${item.id}" has unknown kind "${item.kind}"; one of ${EVIDENCE_KINDS.join(", ")}`);
    }
    const anchor = reviveRef(item.anchor);
    const anchorKey = `${formatSubjectRef(anchor)}@${item.revision ?? ""}`;
    const duplicate = anchors.get(anchorKey);
    if (duplicate !== undefined) {
      throw new Error(
        `Evidence "${item.id}" anchors the same artefact at the same revision as "${duplicate}" ` +
          `(${formatSubjectRef(anchor)}). One artefact, one evidence record; add a bearing instead.`,
      );
    }
    anchors.set(anchorKey, item.id);
    if (item.kind === "SEARCH" && item.enumeration === undefined) {
      throw new Error(
        `Evidence "${item.id}" is a SEARCH with no enumeration. An absence is exactly as strong as what was searched: ` +
          `record the set and how it was delimited (${ENUMERATION_METHODS.join(", ")}).`,
      );
    }
    if (item.kind !== "SEARCH" && item.enumeration !== undefined) {
      throw new Error(`Evidence "${item.id}" carries an enumeration but is ${item.kind}; an enumeration belongs to a SEARCH. For what reaches an artefact, record "reached".`);
    }
    if (item.reached !== undefined && !BUILT_KINDS.has(item.kind)) {
      throw new Error(`Evidence "${item.id}" says what reaches it but is ${item.kind}; only a built artefact (${[...BUILT_KINDS].join(", ")}) is reached or unreached.`);
    }
    if (item.enumeration !== undefined) requireEnumeration(`Evidence "${item.id}" enumeration`, item.enumeration);
    if (item.reached !== undefined) {
      requireEnumeration(`Evidence "${item.id}" reached.enumeration`, item.reached.enumeration);
      for (const caller of item.reached.callers) requireSentence(`Evidence "${item.id}" caller`, caller);
    }
    evidence.set(item.id, {
      id: item.id,
      kind: item.kind,
      anchor,
      provenance: reviveProvenance(`Evidence "${item.id}"`, item.provenance),
      ...(item.revision === undefined ? {} : { revision: item.revision }),
      ...(item.excerpt === undefined ? {} : { excerpt: item.excerpt }),
      ...(item.reached === undefined ? {} : { reached: { callers: [...item.reached.callers], enumeration: { ...item.reached.enumeration } } }),
      ...(item.enumeration === undefined ? {} : { enumeration: { ...item.enumeration } }),
    });
  }

  const bearings: Bearing[] = [];
  const seenBearings = new Set<string>();
  for (const bearing of input.bearings) {
    if (!evidence.has(bearing.evidence)) {
      throw new Error(`Bearing cites unknown evidence "${bearing.evidence}"`);
    }
    if (!propositions.has(bearing.proposition)) {
      throw new Error(`Bearing bears on unknown proposition "${bearing.proposition}"`);
    }
    if (!STANCES.includes(bearing.stance)) {
      throw new Error(`Bearing stance must be SUPPORTS or CONTRADICTS: received "${bearing.stance}"`);
    }
    const key = `${bearing.evidence}|${bearing.proposition}`;
    if (seenBearings.has(key)) {
      throw new Error(
        `Evidence "${bearing.evidence}" bears twice on proposition "${bearing.proposition}". ` +
          `One artefact cannot both support and contradict one sentence; if it seems to, the sentence is two.`,
      );
    }
    seenBearings.add(key);
    const artefact = evidence.get(bearing.evidence);
    const target = propositions.get(bearing.proposition);
    if (
      artefact !== undefined &&
      target !== undefined &&
      target.kind === "RELATIONSHIP" &&
      isEnforcementClaim(concepts, target) &&
      BUILT_KINDS.has(artefact.kind) &&
      artefact.reached === undefined
    ) {
      throw new Error(
        `Evidence "${artefact.id}" (${formatSubjectRef(artefact.anchor)}) bears on "${target.id}", which states an enforcement (${target.relation} ${target.relation === "GOVERNS" ? "from" : "to"} an authority, or a prohibition), ` +
          `and does not say what reaches it. A declaration is not enforcement until something reaches it: record "reached" with the callers found ` +
          `and how they were enumerated, or with none found.`,
      );
    }
    bearings.push({
      evidence: bearing.evidence,
      proposition: bearing.proposition,
      stance: bearing.stance,
      ...(bearing.note === undefined ? {} : { note: bearing.note }),
    });
  }

  const conflicts: Conflict[] = [];
  const conflictIds = new Set<string>();
  for (const conflict of input.conflicts ?? []) {
    requireId("Conflict", conflict.id);
    if (conflictIds.has(conflict.id)) throw new Error(`Duplicate conflict id "${conflict.id}"`);
    conflictIds.add(conflict.id);
    const [a, b] = conflict.between;
    for (const end of [a, b]) {
      if (!propositions.has(end)) throw new Error(`Conflict "${conflict.id}" names unknown proposition "${end}"`);
    }
    if (a === b) throw new Error(`Conflict "${conflict.id}" sets proposition "${a}" against itself`);
    for (const end of [a, b]) {
      const bearingsOn = bearings.filter((bearing) => bearing.proposition === end);
      const unreached = bearingsOn.filter((bearing) => {
        const artefact = evidence.get(bearing.evidence);
        return artefact !== undefined && isUnreached(artefact);
      });
      if (bearingsOn.length > 0 && unreached.length === bearingsOn.length) {
        throw new Error(
          `Conflict "${conflict.id}" sets "${a}" against "${b}", but "${end}" rests only on declarations nothing reaches ` +
            `(${unreached.map((bearing) => bearing.evidence).join(", ")}). Nothing running disagrees; record the dead declaration as a difference, not a conflict.`,
        );
      }
    }
    requireSentence(`Conflict "${conflict.id}" note`, conflict.note);
    conflicts.push({ id: conflict.id, between: [a, b], note: conflict.note });
  }

  const resolutions: Resolution[] = [];
  for (const resolution of input.resolutions ?? []) {
    if (!conflictIds.has(resolution.conflict)) {
      throw new Error(`Resolution names unknown conflict "${resolution.conflict}"`);
    }
    if (!propositions.has(resolution.refined)) {
      throw new Error(`Resolution of "${resolution.conflict}" names unknown refined proposition "${resolution.refined}"`);
    }
    const conflict = conflicts.find((entry) => entry.id === resolution.conflict);
    if (conflict !== undefined && conflict.between.includes(resolution.refined)) {
      throw new Error(
        `Resolution of "${resolution.conflict}" picks one side ("${resolution.refined}") as the refinement. ` +
          `A resolution names a refined proposition that reconciles both; choosing a winner deletes the other from history.`,
      );
    }
    requireSentence(`Resolution of "${resolution.conflict}" note`, resolution.note);
    resolutions.push({ conflict: resolution.conflict, refined: resolution.refined, note: resolution.note });
  }

  const acceptances: Acceptance[] = [];
  for (const acceptance of input.acceptances ?? []) {
    if (!propositions.has(acceptance.proposition)) {
      throw new Error(`Acceptance names unknown proposition "${acceptance.proposition}"`);
    }
    if (acceptance.provenance.method !== "CONFIRMED") {
      throw new Error(
        `Acceptance of "${acceptance.proposition}" has method ${acceptance.provenance.method}; ` +
          `accepting a candidate is a person affirming it (CONFIRMED), not a further inference.`,
      );
    }
    acceptances.push({
      proposition: acceptance.proposition,
      provenance: reviveProvenance(`Acceptance of "${acceptance.proposition}"`, acceptance.provenance),
      ...(acceptance.note === undefined ? {} : { note: acceptance.note }),
    });
  }

  return { concepts, propositions, evidence, bearings, conflicts, resolutions, acceptances };
}

/**
 * Combine model inputs: the initial reconstruction plus what an investigation
 * found. Concatenation, then the same factory, so findings are checked by the
 * same rules as the model they extend. A findings file may omit any list it
 * adds nothing to: an investigation that found only bearings has no new
 * concepts to declare, and a missing list is not a malformed one. (A workspace
 * that omitted `concepts` met a property-of-undefined crash instead of a
 * sentence, and bisected the file into quarters to find out why.)
 */
export function mergeModelInputs(...inputs: readonly Partial<WorkingModelInput>[]): WorkingModelInput {
  return {
    concepts: inputs.flatMap((input) => input.concepts ?? []),
    propositions: inputs.flatMap((input) => input.propositions ?? []),
    evidence: inputs.flatMap((input) => input.evidence ?? []),
    bearings: inputs.flatMap((input) => input.bearings ?? []),
    conflicts: inputs.flatMap((input) => input.conflicts ?? []),
    resolutions: inputs.flatMap((input) => input.resolutions ?? []),
    acceptances: inputs.flatMap((input) => input.acceptances ?? []),
  };
}

// -- standing -----------------------------------------------------------------

/**
 * The one-word summary of a proposition's standing, from strongest to weakest
 * for the purpose of propagation, with CONTRADICTED outside the order.
 *
 *   DEMONSTRATED   a test or an observed behaviour supports it
 *   ASSERTED       documentation supports it, nothing executable does
 *   INFERRED       only implementation, schema or contract artefacts support it:
 *                  the code appears to do this; nothing states or tests it
 *   CLAIMED        only a person's word supports it: a stakeholder said so and
 *                  nothing read or run in the system bears it out yet
 *   SUSPECTED      only a name suggests it
 *   UNSUPPORTED    recorded as important; nothing bears on it
 *   CONTRADICTED   citable evidence contradicts it, whatever else supports it
 */
export const STANDINGS = [
  "DEMONSTRATED",
  "ASSERTED",
  "INFERRED",
  "CLAIMED",
  "SUSPECTED",
  "UNSUPPORTED",
  "CONTRADICTED",
] as const;

export type StandingSummary = (typeof STANDINGS)[number];

/**
 * Confidence in a proposition: a partition, exactly one per proposition, and
 * a chosen cut rather than a definition. The cuts are this repository's,
 * set by the reconnaissance pack's own stance in `standing()` and nowhere
 * else: high at two or more distinct corroborating licences (a name, a
 * person's word and a dead declaration do not count), medium at DEMONSTRATED
 * or ASSERTED on one, low otherwise and always under a contradiction. No
 * external instrument sets them, and moving a cut is a change to the pack.
 */
export const CONFIDENCES = ["high", "medium", "low"] as const;
export type Confidence = (typeof CONFIDENCES)[number];

export interface Standing {
  readonly proposition: string;
  readonly summary: StandingSummary;
  /** Supporting evidence ids by what they license. */
  readonly supports: Readonly<Record<Licence, readonly string[]>>;
  readonly contradicts: readonly string[];
  /** How many distinct licences other than a name or a person's word support it: documentation plus a test plus code is 3. */
  readonly corroboration: number;
  /**
   * Whether propagation treats the proposition as part of the accepted model.
   * DEMONSTRATED or ASSERTED without contradiction, or a recorded acceptance
   * without contradiction. A stance, stated in `ACCEPTED_STANDINGS`.
   */
  readonly accepted: boolean;
  /**
   * Every source that recorded an `Acceptance` for the proposition, each
   * once, in canonical order of its reference (`system/type/id`); absent when
   * nobody has. Who accepted, not whether they had standing to settle it
   * (corpus/open-questions.md, Q58): no acceptor is the authority by position.
   * Until 2026-09-25 this was the first acceptance in input order, so
   * reversing a findings file changed the person a page named as settler
   * (docs/cross-pack-semantic-review-adversarial-2026-09-25.md, F-13).
   */
  readonly acceptedBy?: readonly SubjectRef[];
  /**
   * Whether a person with standing has recorded an `Acceptance` for the
   * proposition, whatever the evidence says. Not the same fact as `accepted`:
   * that one is for propagation over the current system and a contradiction
   * removes it; this one is for the product page and a contradiction does
   * not, because a product owner's decision that administrators may add any
   * role stands while the UI still restricts the selector. The page renders a
   * settled and contradicted proposition as "settled, implementation
   * diverges" under Known discrepancies, not as a dispute. Derived when
   * asked, never stored (docs/reconnaissance-reconstruction-assessment-2026-09-15.md, 7).
   */
  readonly settled: boolean;
  /** Confidence in the proposition itself, from diversity of support. */
  readonly confidence: Confidence;
}

/**
 * Which standings propagation follows as accepted meaning. Documentation is
 * included on purpose: what a system is documented to mean is meaning a
 * change has to reckon with even where the code disagrees, and the
 * disagreement, once found, is a CONTRADICTED standing that removes the
 * proposition from this set until it is refined.
 */
export const ACCEPTED_STANDINGS: ReadonlySet<StandingSummary> = new Set(["DEMONSTRATED", "ASSERTED"]);

/**
 * Every acceptance of a proposition, in canonical order: by the source's
 * reference (`system/type/id`), then by capture time, then by note. Input
 * order never selects anything; two acceptances by one source are two
 * historical facts and both are returned. Read by `standing()` and by the
 * page's settled line (document.ts). The order is a presentation order and
 * confers nothing: the first entry is not the authority (Q58).
 */
export function acceptancesOf(model: WorkingModel, propositionId: string): readonly Acceptance[] {
  return model.acceptances
    .filter((entry) => entry.proposition === propositionId)
    .sort((a, b) => {
      const left = formatSubjectRef(a.provenance.source);
      const right = formatSubjectRef(b.provenance.source);
      if (left !== right) return left < right ? -1 : 1;
      const when = compareInstants(a.provenance.capturedAt, b.provenance.capturedAt);
      if (when !== 0) return when;
      const x = a.note ?? "";
      const y = b.note ?? "";
      return x < y ? -1 : x > y ? 1 : 0;
    });
}

/** Each source among some acceptances, once, in the order given (canonical when given `acceptancesOf`). */
function acceptorsOf(acceptances: readonly Acceptance[]): readonly SubjectRef[] {
  const seen = new Set<string>();
  const out: SubjectRef[] = [];
  for (const acceptance of acceptances) {
    const key = formatSubjectRef(acceptance.provenance.source);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(acceptance.provenance.source);
  }
  return out;
}

export function standing(model: WorkingModel, propositionId: string): Standing {
  if (!model.propositions.has(propositionId)) {
    throw new Error(`Unknown proposition "${propositionId}"`);
  }
  const supports: Record<Licence, string[]> = { asserts: [], demonstrates: [], implements: [], suggests: [], claims: [], searched: [], declares: [] };
  const contradicts: string[] = [];
  for (const bearing of model.bearings) {
    if (bearing.proposition !== propositionId) continue;
    const artefact = model.evidence.get(bearing.evidence);
    if (artefact === undefined) continue;
    // A declaration nothing reaches neither supports nor contradicts what the running system
    // does, whatever stance the bearing took; it declares, and the page shows it as such.
    if (isUnreached(artefact)) supports.declares.push(bearing.evidence);
    else if (bearing.stance === "CONTRADICTS") contradicts.push(bearing.evidence);
    // An absence found by a search by name over a naming convention suggests, nothing more.
    else if (artefact.kind === "SEARCH") supports[artefact.enumeration?.by === "NAME" ? "suggests" : "searched"].push(bearing.evidence);
    else supports[LICENSES[artefact.kind]].push(bearing.evidence);
  }
  for (const list of Object.values(supports)) list.sort();
  contradicts.sort();

  // A name is not corroboration: documentation plus a test plus code is 3;
  // a suggestive name plus one handler is 1. Nor is a person's word: a
  // stakeholder repeating the manual is not a second kind of evidence. Nor
  // is a declaration nothing reaches.
  const corroboration = (Object.keys(supports) as Licence[]).filter(
    (licence) => licence !== "suggests" && licence !== "claims" && licence !== "declares" && supports[licence].length > 0,
  ).length;
  const acceptances = acceptancesOf(model, propositionId);

  let summary: StandingSummary;
  if (contradicts.length > 0) summary = "CONTRADICTED";
  else if (supports.demonstrates.length > 0) summary = "DEMONSTRATED";
  else if (supports.asserts.length > 0) summary = "ASSERTED";
  else if (supports.implements.length > 0 || supports.searched.length > 0) summary = "INFERRED";
  else if (supports.claims.length > 0) summary = "CLAIMED";
  else if (supports.suggests.length > 0 || supports.declares.length > 0) summary = "SUSPECTED";
  else summary = "UNSUPPORTED";

  const accepted = contradicts.length === 0 && (ACCEPTED_STANDINGS.has(summary) || acceptances.length > 0);

  let confidence: Confidence;
  if (contradicts.length > 0) confidence = "low";
  else if (corroboration >= 2) confidence = "high";
  else if (summary === "DEMONSTRATED" || summary === "ASSERTED") confidence = "medium";
  else confidence = "low";

  return {
    proposition: propositionId,
    summary,
    supports,
    contradicts,
    corroboration,
    accepted,
    ...(acceptances.length === 0 ? {} : { acceptedBy: acceptorsOf(acceptances) }),
    settled: acceptances.length > 0,
    confidence,
  };
}

/**
 * The licence a bearing from this artefact carries, read by the same rule
 * `standing()` applies to a supporting bearing: a declaration nothing reaches
 * declares, a search by name suggests, any other search is `searched`, and
 * every other kind licenses what `LICENSES` says. `standing()` does not call
 * it; tests/reconnaissance/remediation-2026-09-25.test.ts checks that the two
 * agree for every kind. Read by `isSettledRuleDivergence`.
 */
export function licenceOf(artefact: Evidence): Licence {
  if (isUnreached(artefact)) return "declares";
  if (artefact.kind === "SEARCH") return artefact.enumeration?.by === "NAME" ? "suggests" : "searched";
  return LICENSES[artefact.kind];
}

/**
 * Licences that read the system as it runs or as it was built: a test or an
 * observed behaviour demonstrates, a built artefact implements, and a search
 * by text or by references over what is built is a reading of it. Not
 * documentation, which asserts intended meaning; not a person's word, which
 * claims; not a name or a search by name, which suggests.
 */
const SYSTEM_LICENCES: ReadonlySet<Licence> = new Set<Licence>(["demonstrates", "implements", "searched"]);

/** Concept kinds that make a proposition about them prescriptive. */
const PRESCRIPTIVE_KINDS: ReadonlySet<ConceptKind> = new Set<ConceptKind>(["RULE", "OBLIGATION"]);

/**
 * Whether a settled, contradicted proposition may be presented as a settled
 * rule the implementation diverges from. All three must hold:
 *
 *   - somebody recorded an `Acceptance` for it (`settled`);
 *   - it is about a concept of kind RULE or OBLIGATION, so the proposition is
 *     prescriptive by what it names, not by being accepted;
 *   - at least one contradicting artefact has a licence in `SYSTEM_LICENCES`,
 *     so the contradiction comes from what runs or was built, not from being
 *     a contradiction.
 *
 * Anything else settled and contradicted is a settled proposition with
 * contradicting evidence and nothing more: one account of a past act accepted
 * over an observation, or a classification a second person disputes, is not
 * a rule and its contradiction is not an implementation's. The standing is
 * CONTRADICTED either way; this is a derived reading for presentation and
 * changes no standing. Until 2026-09-25 every settled, contradicted
 * proposition read this way (docs/cross-pack-semantic-review-adversarial-2026-09-25.md,
 * F-2). The narrowing is the owner's decision of that date. Read by the page
 * (document.ts) and the draft check's difference messages (draft.ts).
 */
export function isSettledRuleDivergence(model: WorkingModel, propositionId: string): boolean {
  const proposition = model.propositions.get(propositionId);
  if (proposition === undefined) return false;
  const grade = standing(model, propositionId);
  if (!grade.settled || grade.contradicts.length === 0) return false;
  if (!conceptsOf(proposition).some((id) => PRESCRIPTIVE_KINDS.has(model.concepts.get(id)?.kind ?? "ENTITY"))) return false;
  return grade.contradicts.some((id) => {
    const artefact = model.evidence.get(id);
    return artefact !== undefined && SYSTEM_LICENCES.has(licenceOf(artefact));
  });
}

/**
 * How well the model understands a concept, from the standing of everything
 * it holds about it: its statements and the relationships it takes part in.
 *
 * The best standing sets the ceiling (DEMONSTRATED high; ASSERTED or INFERRED
 * medium; SUSPECTED, UNSUPPORTED or nothing at all low), and a contradiction
 * about the concept caps it at medium: part of what the model believes about
 * it is disputed. This is what a work item that changes the concept itself is
 * allowed to claim. Until 2026-09-13 a changed concept was grounded at high
 * unconditionally, which exempted the thing being changed from the rule that
 * binds everything it reaches; the review caught it (finding 2.2).
 */
export interface Understanding {
  readonly concept: string;
  /** Standing of every proposition about the concept, by proposition id. */
  readonly standings: Readonly<Record<string, StandingSummary>>;
  /** The strongest non-contradicted standing, or UNSUPPORTED when nothing bears. */
  readonly best: StandingSummary;
  readonly contradicted: boolean;
  readonly confidence: Confidence;
}

const UNDERSTANDING_RANK: Readonly<Record<StandingSummary, number>> = {
  DEMONSTRATED: 5,
  ASSERTED: 4,
  INFERRED: 3,
  CLAIMED: 2,
  SUSPECTED: 1,
  UNSUPPORTED: 0,
  CONTRADICTED: -1,
};

export function understandingOf(model: WorkingModel, conceptId: string): Understanding {
  if (!model.concepts.has(conceptId)) throw new Error(`Unknown concept "${conceptId}"`);
  const standings: Record<string, StandingSummary> = {};
  let best: StandingSummary = "UNSUPPORTED";
  let contradicted = false;
  for (const proposition of [...model.propositions.values()].sort((a, b) => a.id.localeCompare(b.id))) {
    if (!conceptsOf(proposition).includes(conceptId)) continue;
    const summary = standing(model, proposition.id).summary;
    standings[proposition.id] = summary;
    if (summary === "CONTRADICTED") contradicted = true;
    else if (UNDERSTANDING_RANK[summary] > UNDERSTANDING_RANK[best]) best = summary;
  }
  let confidence: Confidence;
  switch (best) {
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
  if (contradicted && confidence === "high") confidence = "medium";
  return { concept: conceptId, standings, best, contradicted, confidence };
}

/** Every relationship proposition touching a concept, in either role. */
export function relationshipsOf(model: WorkingModel, conceptId: string): readonly Extract<Proposition, { kind: "RELATIONSHIP" }>[] {
  const out: Extract<Proposition, { kind: "RELATIONSHIP" }>[] = [];
  for (const proposition of model.propositions.values()) {
    if (proposition.kind !== "RELATIONSHIP") continue;
    if (proposition.from === conceptId || proposition.to === conceptId) out.push(proposition);
  }
  return out.sort((a, b) => a.id.localeCompare(b.id));
}

/** Every statement proposition about a concept. */
export function statementsAbout(model: WorkingModel, conceptId: string): readonly Extract<Proposition, { kind: "STATEMENT" }>[] {
  const out: Extract<Proposition, { kind: "STATEMENT" }>[] = [];
  for (const proposition of model.propositions.values()) {
    if (proposition.kind === "STATEMENT" && proposition.about.includes(conceptId)) out.push(proposition);
  }
  return out.sort((a, b) => a.id.localeCompare(b.id));
}

/** Conflicts no resolution has named. Derived, never stored. */
export function openConflicts(model: WorkingModel): readonly Conflict[] {
  const resolved = new Set(model.resolutions.map((entry) => entry.conflict));
  return model.conflicts.filter((conflict) => !resolved.has(conflict.id));
}

// -- staleness ----------------------------------------------------------------

export interface StaleEvidence {
  readonly evidence: string;
  readonly anchor: string;
  readonly readAt: string | undefined;
  readonly now: string;
}

export interface Reevaluation {
  readonly proposition: string;
  readonly summary: StandingSummary;
  readonly changedEvidence: readonly string[];
  /** The supporting or contradicting evidence that did not change. */
  readonly unchangedEvidence: readonly string[];
}

/**
 * Change detection is mechanical; meaning reassessment is not.
 *
 * Given the repository's current revision and the paths (or artefact ids)
 * that changed since the evidence was read, list the evidence that rests on
 * a changed artefact and the propositions that rest on that evidence. The
 * result says REQUIRES_REEVALUATION in effect; it does not say the
 * proposition is now false, because a machine cannot know that.
 *
 * Matching is on the anchor's canonical form (`system/type/id`), on the
 * anchor's id exactly, or on an anchor id that begins with a changed path
 * followed by a segment boundary (`.`, `/` or `:`), so a changed `Order`
 * touches `Order.Approve` and not `OrderValidator`. Evidence already read at
 * the current revision is not stale.
 */
export function staleness(
  model: WorkingModel,
  current: { readonly system: string; readonly revision: string; readonly changed: readonly string[] },
): { readonly stale: readonly StaleEvidence[]; readonly reevaluate: readonly Reevaluation[] } {
  const stale: StaleEvidence[] = [];
  const staleIds = new Set<string>();
  for (const item of [...model.evidence.values()].sort((a, b) => a.id.localeCompare(b.id))) {
    if (item.anchor.system !== current.system) continue;
    if (item.revision === current.revision) continue;
    const canonical = formatSubjectRef(item.anchor);
    const touched = current.changed.some(
      (changed) =>
        canonical === changed ||
        item.anchor.id === changed ||
        [".", "/", ":"].some((boundary) => item.anchor.id.startsWith(`${changed}${boundary}`)),
    );
    if (!touched) continue;
    stale.push({ evidence: item.id, anchor: canonical, readAt: item.revision, now: current.revision });
    staleIds.add(item.id);
  }

  const reevaluate: Reevaluation[] = [];
  for (const proposition of [...model.propositions.values()].sort((a, b) => a.id.localeCompare(b.id))) {
    const bearings = model.bearings.filter((bearing) => bearing.proposition === proposition.id);
    const changed = bearings.map((bearing) => bearing.evidence).filter((id) => staleIds.has(id)).sort();
    if (changed.length === 0) continue;
    const unchanged = bearings.map((bearing) => bearing.evidence).filter((id) => !staleIds.has(id)).sort();
    reevaluate.push({
      proposition: proposition.id,
      summary: standing(model, proposition.id).summary,
      changedEvidence: changed,
      unchangedEvidence: unchanged,
    });
  }
  return { stale, reevaluate };
}
