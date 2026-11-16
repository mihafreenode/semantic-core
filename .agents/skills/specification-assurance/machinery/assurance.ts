/**
 * Specification assurance: what an implementer may rely on before building to a specification.
 *
 * An assurance record is an inquiry record (src/inquiry, unchanged) plus an overlay that holds what the
 * inquiry model cannot: each source's role, edition and authority claims; each clause's modality, scope,
 * condition and the concern it is about; the discrepancies the agent recorded; the decisions awaiting
 * someone with standing; and, optionally, conformance observations of one implementation. The inquiry
 * carries the evidence, the bearings, the standings, the conflicts and the questions. The overlay never
 * carries a standing, an authority verdict, a blocking verdict or a decision status: those are derived here.
 *
 * Why an overlay: the inquiry model has no claim classes, no conditions, no relation between propositions
 * and no partial bearings (recorded as limitations of the model in the method). The overlay holds those
 * attributes beside the record instead of extending the model.
 *
 * Deterministic: no clock, no randomness, no I/O. Every refusal is a sentence that says what to do.
 */

import { createHash } from "node:crypto";

import { buildInquiry, groundingOf, openQuestions, partyOf } from "../../../../src/inquiry/index.js";
import type { Inquiry, InquiryInput } from "../../../../src/inquiry/index.js";

// -- the frozen contract ----------------------------------------------------------------------------

/**
 * What this skill claims, frozen 2026-10-10 after three blind evaluation rounds (evaluation/README.md). The
 * claim was narrowed after the results were seen. Every document and the derived data carry it. Blocks,
 * waiting cases and the clause lists derived from them are advisory candidates: an independent reviewer
 * confirms each against the source before it holds any work, and none of them prevents implementation.
 */
export const CONTRACT = {
  frozen: "2026-10-10",
  format: "specification-assurance/1",
  claims: [
    "authority and provenance structure: which sources are designated or granted, which only claim, and the anchor of every statement",
    "decision ownership: open decisions with who settles them, recommendations kept apart from decisions",
    "evidence limitations: what was read, run, not obtained and not assessed",
    "do-not-copy classification: where an SDK, example, reference, design or report disagrees with or goes beyond the normative text",
  ],
  advisory: "Candidate waits (blocked clauses and waiting cases) are advisory and need an independent reviewer's confirmation; they never prevent implementation by themselves. This is not a conformance oracle and not an implementation gate.",
} as const;

// -- vocabulary ----------------------------------------------------------------------------------

/** What a supplied source is. A role says what kind of artefact it is, never how much authority it has. */
export const SOURCE_ROLES = [
  "NORMATIVE_TEXT", // a specification, RFC, standard or contract text that is offered as normative
  "SCHEMA", // a machine-readable definition: JSON Schema, OpenAPI, protocol types
  "SDK", // a library implementing the specification
  "REFERENCE_IMPLEMENTATION", // an implementation called a reference by someone
  "EXAMPLE", // a sample application, tutorial or example host
  "TEST_SUITE", // conformance, interoperability or project tests
  "VENDOR_DOCUMENTATION", // a vendor's description of its own implementation
  "ISSUE_REPORT", // an issue, a pull request, a forum report
  "DESIGN", // a design kit, mock-up, screen catalogue, handoff note
  "DECISION_RECORD", // an architecture decision record or equivalent
  "APPLICATION_CODE", // the implementer's own code
  "INTEGRATION_REQUIREMENT", // the implementer's own requirement or constraint
] as const;
export type SourceRole = (typeof SOURCE_ROLES)[number];

/** How a source may be granted authority by an asker designation or by a granted source. */
export const GRANTS = ["NORMATIVE", "REFERENCE", "INFORMATIVE"] as const;
export type GrantKind = (typeof GRANTS)[number];

/** What a source says about its own authority. A claim is recorded and checked; it never grants anything. */
export const CLAIMS = ["NORMATIVE", "SOURCE_OF_TRUTH", "REFERENCE", "ILLUSTRATIVE", "PROPOSED", "NONE"] as const;
export type ClaimKind = (typeof CLAIMS)[number];

/** How a clause is written. EXAMPLE is never a requirement unless its source declares examples normative. */
export const FORMS = ["PROSE", "SCHEMA", "EXAMPLE", "CODE", "TEST", "DESIGN", "DECISION"] as const;
export type Form = (typeof FORMS)[number];

/**
 * The modality as written. SHALL and SHALL_NOT are recorded as written and read as MUST and MUST_NOT.
 * INDICATIVE is a binding statement without a keyword ("the header is 16 bytes", "we use contract v5"),
 * the way decision records, file formats and design specifications state what they fix; it is read as a
 * requirement and the reading is reported. DESCRIPTIVE describes without binding (an overview, a name).
 * SILENT records that the text says nothing on a matter, and must be anchored on a SEARCH evidence record;
 * UNSTATED is prose whose obligation cannot be read from its words.
 */
export const MODALITIES = ["MUST", "MUST_NOT", "SHALL", "SHALL_NOT", "SHOULD", "SHOULD_NOT", "MAY", "INDICATIVE", "DESCRIPTIVE", "UNSTATED", "SILENT"] as const;
export const KEYWORD_MODALITIES: readonly Modality[] = ["MUST", "MUST_NOT", "SHALL", "SHALL_NOT", "SHOULD", "SHOULD_NOT", "MAY"];
export type Modality = (typeof MODALITIES)[number];

/** What a clause constrains: one execution, a relation between executions, eventual behaviour, or structure. */
export const SCOPES = ["SINGLE_RUN", "ACROSS_RUNS", "EVENTUAL", "STATIC", "UNCLEAR"] as const;
export type ClauseScope = (typeof SCOPES)[number];

/** Discrepancies the agent records. Derived kinds are listed in DERIVED_KINDS and may not be recorded. */
export const RECORDED_KINDS = [
  "CONTRADICTION", // two normative clauses cannot both hold
  "EXAMPLE_CONTRADICTS", // an example disagrees with normative prose
  "DEVIATES", // a non-normative source (implementation, design, reference) disagrees with a normative clause
  "INCONSISTENT", // one non-normative source says two things that cannot both hold
  "RELIES_ON_UNREQUIRED", // a non-normative source depends on behaviour a normative clause leaves optional or open
  "PERMITTED_VARIATION", // conforming implementations may differ here, and that matters to someone
  "STRENGTH_INFLATED", // a source treats as mandatory what normative text leaves optional, proposed or excluded
  "UNSUPPORTED_REFERENCE", // a source names something (route, component, contract) that a search did not find
  "UNVERIFIED_CLAIM", // a claim of behaviour or status that no test or observation bears on
  "AMBIGUITY", // the normative text admits more than one reading that matters
] as const;
export type RecordedKind = (typeof RECORDED_KINDS)[number];

export const DERIVED_KINDS = [
  "AUTHORITY_CLAIM_NOT_GRANTED",
  "UNDECLARED_KEYWORDS",
  "UNMARKED_EXAMPLES",
  "INDICATIVE_READ_AS_BINDING",
  "EDITION_CHANGE",
  "MISSING_PRECEDENCE",
  "NO_NORMATIVE_SOURCE",
  "NO_TEST_COVERAGE",
  "UNSUPPORTED_CONFORMANCE_CLAIM",
  "CONTRADICTED_BY_EVIDENCE",
  "UNCLASSIFIED_CONFLICT",
] as const;
export type DerivedKind = (typeof DERIVED_KINDS)[number];
export type FindingKind = RecordedKind | DerivedKind;

/** The classification of a clause, derived. Only REQUIREMENT, RECOMMENDATION and OPTION come from authority. */
export type Classification =
  | "REQUIREMENT"
  | "RECOMMENDATION"
  | "OPTION"
  | "DESCRIPTIVE"
  | "SILENCE"
  | "AMBIGUOUS"
  | "ILLUSTRATIVE"
  | "NOT_NORMATIVE";

// -- input ---------------------------------------------------------------------------------------

export interface SourceInput {
  readonly id: string;
  readonly title: string;
  readonly role: SourceRole;
  /** The edition or revision this source is read at: a spec version, a commit, a document date. */
  readonly edition?: string;
  /** stable, draft, proposed, superseded, ... as the source states it. */
  readonly status?: string;
  /** The evidence anchor system role this source's records use in the inquiry (e.g. `spec-stable`). */
  readonly anchorSystem: string;
  /** What the source says about its own authority, and where it says it. */
  readonly claims?: { readonly authority: ClaimKind; readonly evidence: string };
  /** Whether the source declares how its keywords are to be read (e.g. BCP 14), and the evidence: a passage or a SEARCH. */
  readonly keywordConvention?: { readonly declared: boolean; readonly evidence: string };
  /** Whether the source marks its examples: NON_NORMATIVE, NORMATIVE, or UNMARKED (with the SEARCH that found no marking). */
  readonly examples?: { readonly marked: "NON_NORMATIVE" | "NORMATIVE" | "UNMARKED"; readonly evidence: string };
  /** False when the source was named but could not be read. */
  readonly obtained?: boolean;
}

/** The asker designates which source governs. The evidence must be the asker's own (an ASKER-party record). */
export interface DesignationInput {
  readonly source: string;
  readonly as: GrantKind;
  readonly evidence: string;
}

/** A granted source grants another (a standard naming its schema normative; a spec naming a reference). */
export interface GrantInput {
  readonly grantor: string;
  readonly grantee: string;
  readonly as: GrantKind;
  readonly evidence: string;
}

export interface PrecedenceInput {
  readonly concern: string;
  /** Highest first. */
  readonly order: readonly string[];
  readonly evidence: string;
}

export interface ClauseInput {
  /** The inquiry proposition that states what the source says; TARGET scope. */
  readonly id: string;
  readonly source: string;
  readonly edition?: string;
  /** The evidence record that anchors the clause in its source (file:line in its anchor). */
  readonly evidence: string;
  /** A stable key for what the clause is about, shared across editions and sources. */
  readonly concern: string;
  readonly form: Form;
  readonly modality: Modality;
  readonly scope: ClauseScope;
  /** Who the clause binds: host, client, server, component, ... */
  readonly party?: string;
  readonly condition?: string;
  /** What the clause leaves open, in the source's terms. */
  readonly variation?: string;
  /**
   * The TARGET proposition the clause asserts about the world, when it asserts one ("the archive screen is
   * new"). The clause records that the source says it, which its own passage establishes; whether what it says
   * is so is read from the asserted proposition's standing.
   */
  readonly asserts?: string;
}

export interface DiscrepancyInput {
  readonly id: string;
  readonly kind: RecordedKind;
  readonly clauses: readonly string[];
  readonly note: string;
  /** Whether a difference here can break an implementation that interoperates with another. */
  readonly interoperability?: boolean;
  /** The inquiry conflict recording the incompatibility (required for CONTRADICTION and DEVIATES). */
  readonly conflict?: string;
  /** The inquiry question that would settle it (required for AMBIGUITY). */
  readonly question?: string;
  /** The SEARCH evidence behind an absence (required for UNSUPPORTED_REFERENCE). */
  readonly search?: string;
  /**
   * AMBIGUITY only: a way of implementing the clause that satisfies every reading in question. The clause
   * proceeds with this reading; the question stays open.
   */
  readonly safeReading?: string;
  /**
   * AMBIGUITY only: the case in which the readings part ("when the request carries no body").
   * The clause proceeds outside that case; the case alone waits.
   */
  readonly onlyWhen?: string;
}

export interface DecisionInput {
  readonly id: string;
  /** The inquiry question the decision answers. */
  readonly question: string;
  /** The proposition that would record the decision once someone with standing accepts it. */
  readonly proposition: string;
  /** Clauses that cannot proceed until the decision is made. */
  readonly blocks?: readonly string[];
  /** Clauses the decision bears on without holding them; they carry it as a warning. */
  readonly concerns?: readonly string[];
  /** Blocking findings that this decision, once accepted, releases. Nothing else is released by it. */
  readonly settles?: readonly string[];
  /** What the assessor recommends. A recommendation is never a decision. */
  readonly recommendation?: string;
}

export interface ObservationInput {
  readonly clause: string;
  readonly evidence: string;
  readonly result: "PASS" | "FAIL";
  /** How many executions the evidence covers; an ACROSS_RUNS clause needs at least two. */
  readonly runs?: number;
}

export interface ConformanceClaimInput {
  readonly statement: string;
  readonly clauses: readonly string[] | "ALL";
  /** The assumption under which the evidence would be complete for the claim; required for "ALL" and EVENTUAL clauses. */
  readonly completeness?: string;
}

export interface ConformanceInput {
  readonly implementation: string;
  readonly version: string;
  readonly environment: string;
  /** Test-suite sources whose runs exercise this implementation; their TEST and OBSERVATION records count. */
  readonly suites?: readonly string[];
  readonly observations: readonly ObservationInput[];
  readonly claims?: readonly ConformanceClaimInput[];
}

export interface AssuranceInput {
  readonly format: "specification-assurance/1";
  readonly subject: string;
  readonly targetEdition: string;
  readonly inquiry: InquiryInput;
  readonly sources: readonly SourceInput[];
  readonly designations: readonly DesignationInput[];
  readonly grants?: readonly GrantInput[];
  readonly precedence?: readonly PrecedenceInput[];
  readonly clauses: readonly ClauseInput[];
  readonly discrepancies?: readonly DiscrepancyInput[];
  readonly decisions?: readonly DecisionInput[];
  readonly conformance?: ConformanceInput;
  /** Parts of the supplied material that were not extracted into clauses; the preflight lists them as limits. */
  readonly notAssessed?: readonly string[];
}

// -- derived -------------------------------------------------------------------------------------

export interface SourceView {
  readonly input: SourceInput;
  /** The strongest grant this source holds, or NONE. */
  readonly authority: GrantKind | "NONE";
  /** Evidence ids of the designations and grants that give it. */
  readonly grantedBy: readonly string[];
}

export interface ClauseView {
  readonly input: ClauseInput;
  readonly classification: Classification;
  readonly keywordMeaningDeclared: boolean;
  readonly inTargetEdition: boolean;
  readonly standing: string;
  readonly grounding: string;
}

export interface Finding {
  readonly id: string;
  readonly kind: FindingKind;
  readonly origin: "recorded" | "derived";
  readonly clauses: readonly string[];
  readonly sources: readonly string[];
  readonly note: string;
  readonly interoperability: boolean;
  /** Clauses this finding names as candidate waits (advisory; see CONTRACT). Empty for a warning. */
  readonly blocks: readonly string[];
  readonly conflict?: string;
  readonly question?: string;
  /** Where the defect lies: in the normative text itself, or in another source (an SDK, example, design, report, the code). */
  readonly defectIn?: "specification" | "other source";
}

export interface DecisionView {
  readonly input: DecisionInput;
  readonly status: "DECIDED" | "AWAITING_DECISION";
  readonly acceptedBy: readonly string[];
}

export type ConformanceOutcome =
  | "OBSERVED_CONFORMANCE"
  | "OBSERVED_VIOLATION"
  | "IMPLEMENTED_NOT_OBSERVED"
  | "CLAIMED_ONLY"
  | "INSUFFICIENT_RUNS"
  | "UNTESTED"
  | "AMBIGUOUS_REQUIREMENT"
  | "EDITION_DEPENDENT";

export interface ConformanceRow {
  readonly clause: string;
  readonly outcome: ConformanceOutcome;
  readonly evidence: readonly string[];
}

export interface ClaimVerdict {
  readonly statement: string;
  readonly supported: boolean;
  readonly because: string;
}

export interface Preflight {
  /** Findings where an SDK, example, reference, design or report disagrees with or goes beyond the normative text. */
  readonly doNotCopy: readonly Finding[];
  readonly safe: readonly { readonly clause: string; readonly warnings: readonly string[] }[];
  readonly clarify: readonly { readonly clause: string; readonly because: readonly string[] }[];
  /** Clauses that proceed except in a stated case, which waits for the finding named. */
  readonly undecided: readonly { readonly clause: string; readonly when: string; readonly because: string }[];
  /** What the target edition's normative sources are recorded as silent on, and what, if anything, holds it. */
  readonly silences: readonly { readonly clause: string; readonly heldBy: readonly string[] }[];
  readonly decisions: readonly DecisionView[];
  readonly risks: readonly Finding[];
  readonly warnings: readonly Finding[];
  readonly checks: readonly { readonly clause: string; readonly check: string; readonly establishes: string }[];
  readonly limits: readonly string[];
}

export interface Assurance {
  readonly input: AssuranceInput;
  readonly inquiry: Inquiry;
  readonly sources: ReadonlyMap<string, SourceView>;
  readonly clauses: ReadonlyMap<string, ClauseView>;
  readonly findings: readonly Finding[];
  readonly decisions: readonly DecisionView[];
  readonly preflight: Preflight;
  readonly conformance?: { readonly rows: readonly ConformanceRow[]; readonly claims: readonly ClaimVerdict[] };
  readonly digest: string;
}

// -- helpers -------------------------------------------------------------------------------------

function refuse(message: string): never {
  throw new Error(message);
}

function oneOf<T extends string>(what: string, value: string, allowed: readonly T[]): T {
  if (!(allowed as readonly string[]).includes(value)) refuse(`${what} is "${value}"; one of ${allowed.join(", ")}`);
  return value as T;
}

const sortById = <T extends { readonly id: string }>(xs: readonly T[]): T[] => [...xs].sort((a, b) => a.id.localeCompare(b.id));

function canonical(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(canonical);
  if (value !== null && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([k, v]) => [k, canonical(v)]),
    );
  }
  return value;
}

const OBSERVED_KINDS = new Set(["TEST", "OBSERVATION"]);
const BUILT_KINDS = new Set(["IMPLEMENTATION", "CONTRACT", "SCHEMA"]);

// -- build ---------------------------------------------------------------------------------------

export function buildAssurance(input: AssuranceInput): Assurance {
  if (input.format !== "specification-assurance/1") refuse(`format is "${String(input.format)}"; expected "specification-assurance/1"`);
  if (!input.targetEdition) refuse("targetEdition is required: name the edition you are implementing against, even if it is the only one");
  if ((input as { status?: unknown }).status !== undefined) refuse("an assurance record does not carry a status; the preflight is derived");

  const inquiry = buildInquiry(input.inquiry);
  const evidence = inquiry.model.evidence;
  const requireEvidence = (what: string, id: string) => evidence.get(id) ?? refuse(`${what} cites evidence "${id}", which the inquiry record does not hold`);
  const systemOf = (id: string) => requireEvidence("a record", id).anchor.system;
  const partyOfEvidence = (id: string) => (requireEvidence("a record", id), partyOf(inquiry, id));
  const partyOfSystem = (system: string) => (Object.entries(inquiry.parties) as [string, readonly string[]][]).find(([, roles]) => roles.includes(system))?.[0];

  // Sources.
  const sourceInputs = new Map<string, SourceInput>();
  for (const s of input.sources) {
    if (sourceInputs.has(s.id)) refuse(`source "${s.id}" is listed twice`);
    oneOf(`source "${s.id}" role`, s.role, SOURCE_ROLES);
    if (s.claims) {
      oneOf(`source "${s.id}" claim`, s.claims.authority, CLAIMS);
      if (systemOf(s.claims.evidence) !== s.anchorSystem) refuse(`source "${s.id}" claims authority in evidence "${s.claims.evidence}", which is not anchored in the source itself (${s.anchorSystem})`);
    }
    if (s.keywordConvention) requireEvidence(`source "${s.id}" keyword convention`, s.keywordConvention.evidence);
    // A declared convention is stated in the source itself or imposed by another source; which one is checked
    // against authority once authority is known (below).
    if (s.keywordConvention && !s.keywordConvention.declared && requireEvidence("", s.keywordConvention.evidence).kind !== "SEARCH")
      refuse(`source "${s.id}" records an undeclared keyword convention on evidence "${s.keywordConvention.evidence}"; an absence must rest on a SEARCH record with its enumeration`);
    if (s.examples) {
      oneOf(`source "${s.id}" examples`, s.examples.marked, ["NON_NORMATIVE", "NORMATIVE", "UNMARKED"] as const);
      if (s.examples.marked === "UNMARKED" && requireEvidence("", s.examples.evidence).kind !== "SEARCH")
        refuse(`source "${s.id}" records unmarked examples on evidence "${s.examples.evidence}"; an absence must rest on a SEARCH record`);
    }
    if (partyOfSystem(s.anchorSystem) !== "TARGET") refuse(`source "${s.id}" uses anchor system "${s.anchorSystem}", which the inquiry does not place with the TARGET; the material under assessment is the target`);
    sourceInputs.set(s.id, s);
  }
  const source = (id: string, what: string) => sourceInputs.get(id) ?? refuse(`${what} names unknown source "${id}"`);

  // Authority: designations by the asker, then grants by granted sources, to a fixed point. Self-claims never count.
  const granted = new Map<string, { kind: GrantKind; by: string[] }>();
  const rank = (k: GrantKind | "NONE") => (k === "NORMATIVE" ? 3 : k === "REFERENCE" ? 2 : k === "INFORMATIVE" ? 1 : 0);
  const give = (id: string, kind: GrantKind, by: string) => {
    const now = granted.get(id);
    if (!now) granted.set(id, { kind, by: [by] });
    else {
      if (!now.by.includes(by)) now.by.push(by);
      if (rank(kind) > rank(now.kind)) now.kind = kind;
    }
  };
  if (input.designations.length === 0) refuse("no designation: say which source governs for this implementation (an asker-party record), or record that none does and stop; authority is never inferred from a title");
  for (const d of input.designations) {
    source(d.source, "a designation");
    oneOf("designation", d.as, GRANTS);
    if (partyOfEvidence(d.evidence) !== "ASKER") refuse(`designation of "${d.source}" rests on "${d.evidence}", which is not the asker's record; only the implementer (or whoever they answer to) designates what governs their work`);
    give(d.source, d.as, d.evidence);
  }
  const grants = input.grants ?? [];
  for (const g of grants) {
    source(g.grantor, "a grant");
    source(g.grantee, "a grant");
    oneOf("grant", g.as, GRANTS);
    if (systemOf(g.evidence) !== source(g.grantor, "a grant").anchorSystem) refuse(`grant from "${g.grantor}" to "${g.grantee}" rests on "${g.evidence}", which is not anchored in the grantor`);
    if (g.grantor === g.grantee) refuse(`source "${g.grantor}" grants itself; a self-claim is recorded as a claim, never as a grant`);
  }
  for (let changed = true; changed; ) {
    changed = false;
    for (const g of grants) {
      const by = granted.get(g.grantor);
      if (!by || by.kind !== "NORMATIVE") continue; // only a normative source can grant
      const grantorEdition = source(g.grantor, "a grant").edition;
      if (grantorEdition !== undefined && grantorEdition !== input.targetEdition) continue; // another edition grants nothing for this one
      const before = JSON.stringify(granted.get(g.grantee) ?? null);
      give(g.grantee, g.as, g.evidence);
      if (JSON.stringify(granted.get(g.grantee) ?? null) !== before) changed = true;
    }
  }
  const sources = new Map<string, SourceView>();
  for (const s of sortById(input.sources)) {
    const g = granted.get(s.id);
    sources.set(s.id, { input: s, authority: g?.kind ?? "NONE", grantedBy: [...(g?.by ?? [])].sort() });
  }
  const isNormative = (id: string) => sources.get(id)?.authority === "NORMATIVE";
  const sourceBySystem = (system: string) => [...sources.values()].find((s) => s.input.anchorSystem === system);
  for (const s of sources.values()) {
    const kc = s.input.keywordConvention;
    if (!kc?.declared) continue;
    const by = sourceBySystem(systemOf(kc.evidence));
    if (!by || (by.input.id !== s.input.id && by.authority !== "NORMATIVE"))
      refuse(`source "${s.input.id}" records a declared keyword convention on "${kc.evidence}", which is neither in the source itself nor in a source holding normative authority; a convention is declared by the text or imposed by a governing text`);
  }

  // Clauses.
  const scopes = inquiry.scopes;
  const clauses = new Map<string, ClauseView>();
  for (const c of input.clauses) {
    if (clauses.has(c.id)) refuse(`clause "${c.id}" is listed twice`);
    const s = source(c.source, `clause "${c.id}"`);
    oneOf(`clause "${c.id}" form`, c.form, FORMS);
    oneOf(`clause "${c.id}" modality`, c.modality, MODALITIES);
    oneOf(`clause "${c.id}" scope`, c.scope, SCOPES);
    if (!inquiry.model.propositions.has(c.id)) refuse(`clause "${c.id}" is not a proposition of the inquiry record; record what the source says as a TARGET proposition with its id`);
    if (scopes.get(c.id) !== "TARGET") refuse(`clause "${c.id}" is scoped ${scopes.get(c.id)}; what a supplied source says is a fact about the target`);
    const ev = requireEvidence(`clause "${c.id}"`, c.evidence);
    if (ev.anchor.system !== s.anchorSystem) refuse(`clause "${c.id}" is anchored on "${c.evidence}" (${ev.anchor.system}), not in its source "${s.id}" (${s.anchorSystem})`);
    if (!inquiry.model.bearings.some((b) => b.evidence === c.evidence && b.proposition === c.id && b.stance === "SUPPORTS"))
      refuse(`clause "${c.id}" has no SUPPORTS bearing from its anchor "${c.evidence}"; the record must say the passage states it`);
    if (s.edition !== undefined && c.edition !== undefined && c.edition !== s.edition) refuse(`clause "${c.id}" is edition "${c.edition}" but its source "${s.id}" is read at "${s.edition}"; one edition per source entry`);
    if (c.modality === "SILENT" && ev.kind !== "SEARCH") refuse(`clause "${c.id}" records silence on "${c.evidence}", which is not a SEARCH; silence rests on what was searched and how`);
    if (c.modality !== "SILENT" && ev.kind === "SEARCH") refuse(`clause "${c.id}" rests on a SEARCH but is not SILENT; a search finds presence or absence, not an obligation`);
    const against = inquiry.model.bearings.find((b) => b.proposition === c.id && b.stance === "CONTRADICTS");
    if (against) refuse(`clause "${c.id}" has a CONTRADICTS bearing from "${against.evidence}"; a clause records what its source says, which its own passage establishes. Record what it asserts as a separate TARGET proposition (field "asserts") and let the evidence bear on that; an implementation that differs from a normative clause is DEVIATES`);
    if (c.asserts !== undefined) {
      if (!inquiry.model.propositions.has(c.asserts)) refuse(`clause "${c.id}" asserts unknown proposition "${c.asserts}"`);
      if (scopes.get(c.asserts) !== "TARGET") refuse(`clause "${c.id}" asserts "${c.asserts}", which is not scoped TARGET`);
      if (input.clauses.some((x) => x.id === c.asserts)) refuse(`clause "${c.id}" asserts "${c.asserts}", which is itself a clause; an asserted proposition is about the world, not about what a source says`);
    }
    // The target edition constrains normative sources; for any other source the edition is the revision read.
    const edition = c.edition ?? s.edition;
    const inTargetEdition = !isNormative(s.id) || edition === undefined || edition === input.targetEdition;
    let classification: Classification;
    if (!isNormative(s.id)) classification = "NOT_NORMATIVE";
    else if (c.form === "EXAMPLE") classification = s.examples?.marked === "NORMATIVE" ? classify(c.modality) : "ILLUSTRATIVE";
    else classification = classify(c.modality);
    const g = groundingOf(inquiry, c.id);
    clauses.set(c.id, {
      input: c,
      classification,
      keywordMeaningDeclared: s.keywordConvention?.declared === true,
      inTargetEdition,
      standing: g.standing.summary,
      grounding: g.grounding,
    });
  }
  const clause = (id: string, what: string) => clauses.get(id) ?? refuse(`${what} cites unknown clause "${id}"`);
  const normativeClause = (c: ClauseView) => ["REQUIREMENT", "RECOMMENDATION", "OPTION", "DESCRIPTIVE", "SILENCE", "AMBIGUOUS"].includes(c.classification);

  // Findings: derived first, then recorded.
  const findings: Finding[] = [];
  const add = (f: Finding) => findings.push(f);
  const conflictIds = new Map(inquiry.model.conflicts.map((k) => [k.id, k]));
  const questions = new Map(inquiry.questions.map((q) => [q.id, q]));
  // Who accepted a proposition. Only the asker (a decision for their own implementation) or the target's side
  // (the specification's owners) accepts anything; Semantic Core's knowledge never does.
  for (const a of inquiry.model.acceptances) {
    const party = partyOfSystem(a.provenance.source.system);
    if (party !== "ASKER" && party !== "TARGET") refuse(`the acceptance of "${a.proposition}" is by ${a.provenance.source.system}, which is neither the asker nor a party to the material under assessment`);
  }
  const acceptorsOf = (prop: string) => inquiry.model.acceptances.filter((a) => a.proposition === prop).map((a) => `${a.provenance.source.system}/${a.provenance.source.type}/${a.provenance.source.id}`).sort();
  // A resolution releases a contradiction only once its refined proposition is accepted: a reading the assessor
  // writes down is a proposal.
  const resolved = new Set(inquiry.model.resolutions.filter((r) => acceptorsOf(r.refined).length > 0).map((r) => r.conflict));
  // A question about the specification is settled by the specification's side: an accepted answer, or an answer
  // borne by a source holding normative authority (an erratum, a revision). The asker's own note settles nothing.
  const settled = (questionId: string) => {
    const q = questions.get(questionId);
    if (!q?.answeredBy) return false;
    if (acceptorsOf(q.answeredBy).length > 0) return true;
    return inquiry.model.bearings.some((b) => b.proposition === q.answeredBy && b.stance === "SUPPORTS" && sourceBySystem(systemOf(b.evidence))?.authority === "NORMATIVE");
  };

  for (const s of sources.values()) {
    const claim = s.input.claims;
    if (claim && ["NORMATIVE", "SOURCE_OF_TRUTH", "REFERENCE"].includes(claim.authority) && rank(s.authority) < rank(claim.authority === "REFERENCE" ? "REFERENCE" : "NORMATIVE")) {
      add({
        id: `D-CLAIM-${s.input.id}`, kind: "AUTHORITY_CLAIM_NOT_GRANTED", origin: "derived", clauses: [], sources: [s.input.id],
        note: `"${s.input.title}" says of itself that it is ${claim.authority.toLowerCase().replaceAll("_", " ")} (${claim.evidence}), but no designation or grant from a normative source gives it that authority (held: ${s.authority}). Treat what it says as ${s.authority === "NONE" ? "an implementation choice" : `${s.authority.toLowerCase()} material`}, not as the specification.`,
        interoperability: false, blocks: [],
      });
    }
    if (s.authority !== "NORMATIVE") continue;
    const own = [...clauses.values()].filter((c) => c.input.source === s.input.id);
    const keyworded = own.filter((c) => KEYWORD_MODALITIES.includes(c.input.modality));
    if (keyworded.length > 0 && !s.input.keywordConvention?.declared) {
      add({
        id: `D-KEYWORDS-${s.input.id}`, kind: "UNDECLARED_KEYWORDS", origin: "derived", clauses: [], sources: [s.input.id],
        note: s.input.keywordConvention
          ? `"${s.input.title}" uses requirement keywords without declaring how they are to be read, and no governing text imposes a convention (${s.input.keywordConvention.evidence}). Strengths below read them in their usual sense; that reading is an assumption, not the text's.`
          : `"${s.input.title}" uses requirement keywords, and the record does not say whether it, or a governing text, declares how they are to be read. Search for the convention and record it; until then the usual sense is an assumption.`,
        interoperability: false, blocks: [],
      });
    }
    const examples = own.filter((c) => c.input.form === "EXAMPLE").map((c) => c.input.id).sort();
    if (examples.length > 0 && s.input.examples?.marked !== "NON_NORMATIVE" && s.input.examples?.marked !== "NORMATIVE") {
      add({
        id: `D-EXAMPLES-${s.input.id}`, kind: "UNMARKED_EXAMPLES", origin: "derived", clauses: examples, sources: [s.input.id],
        note: s.input.examples
          ? `"${s.input.title}" does not mark its examples as normative or not (${s.input.examples.evidence}). Examples are read as illustrations; where one disagrees with the prose, follow the prose and do not copy the example.`
          : `The record does not say whether "${s.input.title}" marks its examples. They are read as illustrations; search for a marking and record it.`,
        interoperability: false, blocks: [],
      });
    }
    const indicative = own.filter((c) => c.input.modality === "INDICATIVE" && c.inTargetEdition).map((c) => c.input.id).sort();
    if (indicative.length > 0) {
      add({
        id: `D-INDICATIVE-${s.input.id}`, kind: "INDICATIVE_READ_AS_BINDING", origin: "derived", clauses: indicative, sources: [s.input.id],
        note: `${indicative.length} statement(s) in "${s.input.title}" carry no requirement keyword and are read as binding because the source is normative and states them as fact (${indicative.join(", ")}). Whether each is mandatory or only a description is the assessor's reading.`,
        interoperability: false, blocks: [],
      });
    }
  }

  // Precedence is stated by the asker or by a governing source, and names the sources it orders.
  for (const p of input.precedence ?? []) {
    for (const id of p.order) source(id, `precedence for "${p.concern}"`);
    const by = partyOfEvidence(p.evidence) === "ASKER" ? "ASKER" : sourceBySystem(systemOf(p.evidence))?.authority;
    if (by !== "ASKER" && by !== "NORMATIVE") refuse(`precedence for "${p.concern}" rests on "${p.evidence}", which is neither the asker's record nor a source holding normative authority; a source cannot rank itself above another`);
  }

  // Edition changes: one concern, one source family read at two editions, different modality.
  const byConcern = new Map<string, ClauseView[]>();
  for (const c of clauses.values()) byConcern.set(c.input.concern, [...(byConcern.get(c.input.concern) ?? []), c]);
  const onlyNonNormative = new Map<string, string[]>();
  for (const [concern, cs] of [...byConcern].sort(([a], [b]) => a.localeCompare(b))) {
    const normative = cs.filter((c) => normativeClause(c));
    const editions = new Map<string, ClauseView[]>();
    // An unversioned source is read at no edition and is compared with none.
    for (const c of normative) {
      const e = c.input.edition ?? sources.get(c.input.source)?.input.edition;
      if (e !== undefined) editions.set(e, [...(editions.get(e) ?? []), c]);
    }
    if (editions.size > 1) {
      const versioned = [...editions.values()].flat();
      const modalities = new Set(versioned.map((c) => c.input.modality));
      if (modalities.size > 1) {
        const target = versioned.filter((c) => c.inTargetEdition);
        add({
          id: `D-EDITION-${concern}`, kind: "EDITION_CHANGE", origin: "derived", clauses: versioned.map((c) => c.input.id).sort(), sources: [...new Set(versioned.map((c) => c.input.source))].sort(),
          note: `"${concern}" is ${[...editions].map(([e, xs]) => `${xs.map((x) => x.input.modality).join("/")} in ${e}`).join(" and ")}. Implement the target edition (${input.targetEdition}); code written to another edition differs here.${target.length === 0 ? " The target edition has no clause on it." : ""}`,
          interoperability: true, blocks: [],
        });
      }
    }
    // Precedence: two sources that hold or claim normative authority both define the concern, and nothing orders them.
    // Only definitional clauses (prose or schema) are rival definitions; code, examples and tests are not.
    const definers = [...new Set(cs.filter((c) => c.inTargetEdition && (c.input.form === "PROSE" || c.input.form === "SCHEMA")).map((c) => c.input.source))].filter((id) => {
      const s = sources.get(id);
      return s !== undefined && (s.authority === "NORMATIVE" || ["NORMATIVE", "SOURCE_OF_TRUTH"].includes(s.input.claims?.authority ?? "NONE"));
    }).sort();
    const ordered = (input.precedence ?? []).some((p) => p.concern === concern && definers.every((d) => p.order.includes(d)));
    if (definers.length > 1 && !ordered) {
      const grantedDefiners = definers.filter((d) => isNormative(d));
      const definerClauses = cs.filter((c) => grantedDefiners.includes(c.input.source) && c.inTargetEdition);
      // Two normative definitions with nothing ordering them matter only where they differ, and difference is
      // recorded, not computed: an open conflict between clauses of two different normative definers.
      const sourceOfClause = (id: string) => clauses.get(id)?.input.source;
      const differ = grantedDefiners.length > 1 && inquiry.model.conflicts.some((k) => !resolved.has(k.id) && k.between.every((id) => definerClauses.some((c) => c.input.id === id)) && sourceOfClause(k.between[0]) !== sourceOfClause(k.between[1]));
      add({
        id: `D-PRECEDENCE-${concern}`, kind: "MISSING_PRECEDENCE", origin: "derived", clauses: cs.filter((c) => definers.includes(c.input.source) && c.inTargetEdition).map((c) => c.input.id).sort(), sources: definers,
        note: grantedDefiners.length > 1
          ? differ
            ? `"${concern}" is defined by ${definers.join(" and ")}, all normative; they differ (a conflict is recorded) and nothing states which prevails.`
            : `"${concern}" is defined by ${definers.join(" and ")}, all normative, and nothing states which prevails. The record holds no conflict between them, so they are read as agreeing; if they differ, record the conflict.`
          : `"${concern}" is defined by ${definers.join(" and ")}; only ${grantedDefiners.join(", ") || "none"} is granted normative authority, and no text states the precedence. Follow the granted source; the other may be what implementers actually copy.`,
        interoperability: true,
        blocks: differ ? definerClauses.map((c) => c.input.id).sort() : [],
      });
    }
    if (!cs.some((c) => normativeClause(c))) for (const c of cs) onlyNonNormative.set(c.input.source, [...(onlyNonNormative.get(c.input.source) ?? []), concern]);
  }
  // A source that claims authority it does not hold, and is the only voice on some concerns: those are its choices.
  for (const [id, concerns] of [...onlyNonNormative].sort(([a], [b]) => a.localeCompare(b))) {
    const s = sources.get(id)!;
    if (!["NORMATIVE", "SOURCE_OF_TRUTH", "REFERENCE"].includes(s.input.claims?.authority ?? "NONE") || s.authority === "NORMATIVE") continue;
    const unique = [...new Set(concerns)].sort();
    add({
      id: `D-NONORM-${id}`, kind: "NO_NORMATIVE_SOURCE", origin: "derived", clauses: input.clauses.filter((c) => c.source === id && unique.includes(c.concern)).map((c) => c.id).sort(), sources: [id],
      note: `"${s.input.title}" is the only source on ${unique.length} concern(s) (${unique.join(", ")}). What it says there is its own choice, not a requirement, until a normative source or a recorded decision adopts it.`,
      interoperability: false, blocks: [],
    });
  }

  // Test coverage: a target-edition requirement is covered when a test-suite clause is on the same concern and
  // exercises the same party. A suite that tests the SDK does not test your host; a SILENT suite clause records
  // that no test was found.
  const suiteClauses = [...clauses.values()].filter((c) => sources.get(c.input.source)?.input.role === "TEST_SUITE" && c.input.modality !== "SILENT");
  const covers = (r: ClauseView) => suiteClauses.some((t) => t.input.concern === r.input.concern && (r.input.party === undefined || t.input.party === r.input.party));
  const suites = [...sources.values()].filter((s) => s.input.role === "TEST_SUITE");
  const untested = [...clauses.values()].filter((c) => c.inTargetEdition && c.classification === "REQUIREMENT" && !covers(c)).map((c) => c.input.id).sort();
  if (untested.length > 0) {
    add({
      id: "D-COVERAGE", kind: "NO_TEST_COVERAGE", origin: "derived", clauses: untested, sources: suites.map((s) => s.input.id),
      note: suites.length === 0
        ? `No source in the record is a test suite, so none of the ${untested.length} mandatory requirements in the target edition is shown covered by a test. Tests read as code or implementation are not counted; record a suite as a TEST_SUITE source to count it.`
        : `${untested.length} mandatory requirement(s) in the target edition have no test in the supplied suites (${suites.map((s) => s.input.id).join(", ")}) on the same concern for the same party. A recorded test says a test exists, not that it passes.`,
      interoperability: false, blocks: [],
    });
  }

  // Recorded discrepancies.
  for (const d of input.discrepancies ?? []) {
    oneOf(`discrepancy "${d.id}" kind`, d.kind, RECORDED_KINDS);
    if ((DERIVED_KINDS as readonly string[]).includes(d.kind)) refuse(`discrepancy "${d.id}" records a derived kind`);
    if (findings.some((f) => f.id === d.id)) refuse(`discrepancy "${d.id}" reuses an id`);
    const cs = d.clauses.map((id) => clause(id, `discrepancy "${d.id}"`));
    if (cs.length === 0) refuse(`discrepancy "${d.id}" cites no clause; a discrepancy is between things the sources say`);
    const norm = cs.filter((c) => normativeClause(c));
    const nonNorm = cs.filter((c) => !normativeClause(c));
    if (d.kind !== "AMBIGUITY" && (d.safeReading !== undefined || d.onlyWhen !== undefined)) refuse(`discrepancy "${d.id}" is ${d.kind} and carries safeReading or onlyWhen; those say how an AMBIGUITY lets its clause proceed`);
    let blocks: string[] = [];
    // The conflict a discrepancy classifies must be between clauses it cites; otherwise it classifies nothing.
    const citedConflict = (what: string) => {
      const k = d.conflict ? conflictIds.get(d.conflict) : undefined;
      if (!k || !k.between.every((id) => d.clauses.includes(id))) refuse(`discrepancy "${d.id}" is ${d.kind} and needs the inquiry conflict between ${what} it cites (field "conflict"); a conflict between other propositions does not classify this one`);
      return k;
    };
    switch (d.kind) {
      case "CONTRADICTION": {
        if (norm.length < 2 || nonNorm.length > 0) refuse(`discrepancy "${d.id}" is a CONTRADICTION but does not cite two normative clauses only; an implementation or example disagreeing with the text is DEVIATES or EXAMPLE_CONTRADICTS`);
        const k = citedConflict("the clauses");
        if (!resolved.has(k.id)) blocks = norm.filter((c) => c.inTargetEdition).map((c) => c.input.id);
        break;
      }
      case "EXAMPLE_CONTRADICTS": {
        // An illustration that disagrees with the prose: follow the prose, do not copy the example. It blocks
        // nothing; where the prose itself cannot be read, record an AMBIGUITY with the question.
        const ex = cs.filter((c) => c.input.form === "EXAMPLE");
        const prose = norm.filter((c) => c.input.form !== "EXAMPLE");
        if (ex.length === 0 || prose.length === 0) refuse(`discrepancy "${d.id}" is EXAMPLE_CONTRADICTS but does not cite an example and the normative clause it disagrees with`);
        for (const e of ex) {
          if (e.classification === "NOT_NORMATIVE") refuse(`discrepancy "${d.id}" cites "${e.input.id}", an example from "${e.input.source}", which holds no normative authority; a third party's example that disagrees with the text is DEVIATES`);
          if (e.classification !== "ILLUSTRATIVE") refuse(`discrepancy "${d.id}" cites "${e.input.id}", an example its source declares normative; two normative statements that disagree are a CONTRADICTION`);
        }
        citedConflict("the example and the clause");
        break;
      }
      case "INCONSISTENT": {
        const ss = new Set(cs.map((c) => c.input.source));
        if (ss.size !== 1 || cs.length < 2) refuse(`discrepancy "${d.id}" is INCONSISTENT but does not cite two clauses of one source`);
        if (norm.length > 0) refuse(`discrepancy "${d.id}" is INCONSISTENT but its source holds normative authority; two normative statements that disagree are a CONTRADICTION`);
        citedConflict("the clauses");
        break;
      }
      case "DEVIATES":
      case "RELIES_ON_UNREQUIRED": {
        if (norm.length === 0 || nonNorm.length === 0) refuse(`discrepancy "${d.id}" is ${d.kind} but does not cite both a normative clause and a non-normative one`);
        if (d.kind === "DEVIATES") citedConflict("the clauses");
        if (d.kind === "RELIES_ON_UNREQUIRED" && norm.some((c) => c.classification === "REQUIREMENT" && !c.input.condition && !c.input.variation))
          refuse(`discrepancy "${d.id}" says a source relies on something unrequired, but cites an unconditional requirement; that is conformance, not reliance`);
        break;
      }
      case "PERMITTED_VARIATION": {
        if (norm.length === 0) refuse(`discrepancy "${d.id}" is PERMITTED_VARIATION but cites no normative clause; variation is permitted by a text, not by an implementation`);
        const permits = norm.some((c) => ["OPTION", "RECOMMENDATION", "SILENCE", "DESCRIPTIVE"].includes(c.classification) || c.input.condition !== undefined || c.input.variation !== undefined);
        if (!permits) refuse(`discrepancy "${d.id}" calls a difference permitted, but every normative clause it cites is an unconditional requirement with no stated variation; a difference there is a deviation`);
        break;
      }
      case "STRENGTH_INFLATED": {
        if (norm.length === 0 || nonNorm.length === 0) refuse(`discrepancy "${d.id}" is STRENGTH_INFLATED but does not cite the normative clause and the source that inflates it`);
        if (norm.some((c) => c.classification === "REQUIREMENT" && c.input.condition === undefined)) refuse(`discrepancy "${d.id}" says a strength was inflated, but the normative clause is already an unconditional requirement`);
        break;
      }
      case "UNSUPPORTED_REFERENCE": {
        if (!d.search || requireEvidence(`discrepancy "${d.id}"`, d.search).kind !== "SEARCH") refuse(`discrepancy "${d.id}" says something named does not exist; record the SEARCH that looked for it (field "search")`);
        break;
      }
      case "UNVERIFIED_CLAIM": {
        const observed = cs.some((c) => inquiry.model.bearings.some((b) => b.proposition === c.input.id && b.stance === "SUPPORTS" && OBSERVED_KINDS.has(evidence.get(b.evidence)?.kind ?? "")));
        if (observed) refuse(`discrepancy "${d.id}" calls a claim unverified, but a test or observation supports it`);
        break;
      }
      case "AMBIGUITY": {
        if (!d.question || !questions.has(d.question)) refuse(`discrepancy "${d.id}" is AMBIGUITY and needs the inquiry question that would settle it (field "question")`);
        // A reading safe under every interpretation, or a case outside which the readings agree, lets the clause
        // proceed; the question stays open and the finding is listed with the clause.
        if (!settled(d.question) && d.safeReading === undefined && d.onlyWhen === undefined) blocks = norm.filter((c) => c.inTargetEdition).map((c) => c.input.id);
        break;
      }
    }
    add({
      id: d.id, kind: d.kind, origin: "recorded", clauses: [...d.clauses].sort(), sources: [...new Set(cs.map((c) => c.input.source))].sort(),
      note: d.note + (d.safeReading !== undefined ? ` Implement it so: ${d.safeReading}` : "") + (d.onlyWhen !== undefined ? ` Undecided only when ${d.onlyWhen}.` : ""),
      interoperability: d.interoperability ?? false, blocks: [...new Set(blocks)].sort(),
      ...(d.conflict ? { conflict: d.conflict } : {}), ...(d.question ? { question: d.question } : {}),
    });
  }
  // A clause asserts something about the world that the record's evidence contradicts. For a normative clause,
  // whether the text is stale or the implementation departs is a question for the text's owners: record it as
  // an AMBIGUITY (stale text) or a DEVIATES (the implementation departs); this finding only warns.
  for (const c of clauses.values()) {
    if (c.input.asserts === undefined || groundingOf(inquiry, c.input.asserts).standing.summary !== "CONTRADICTED") continue;
    const contradicting = inquiry.model.bearings.filter((b) => b.proposition === c.input.asserts && b.stance === "CONTRADICTS").sort((x, y) => x.evidence.localeCompare(y.evidence));
    const against = contradicting.map((b) => b.evidence);
    const differences = contradicting.map((b) => b.note).filter((n): n is string => n !== undefined && n.trim() !== "");
    const assertion = inquiry.model.propositions.get(c.input.asserts!);
    const asserted = assertion?.kind === "STATEMENT" ? `"${assertion.statement}"` : c.input.asserts;
    add({
      id: `D-CONTRADICTED-${c.input.id}`, kind: "CONTRADICTED_BY_EVIDENCE", origin: "derived", clauses: [c.input.id], sources: [c.input.source],
      note: `"${c.input.id}" asserts ${asserted}, which ${against.join(", ")} contradict${against.length === 1 ? "s" : ""}${differences.length > 0 ? `: ${differences.join(" ")}` : "."} ${normativeClause(c) ? "Either the normative text is out of date or the implementation departs from it; ask the text's owners which before building to it." : "Do not rely on this statement."}`,
      interoperability: false, blocks: [],
    });
  }
  // Every open conflict in the record is classified by a discrepancy, or it surfaces here.
  for (const k of inquiry.model.conflicts) {
    if (resolved.has(k.id) || (input.discrepancies ?? []).some((d) => d.conflict === k.id && k.between.every((id) => d.clauses.includes(id)))) continue;
    add({
      id: `D-CONFLICT-${k.id}`, kind: "UNCLASSIFIED_CONFLICT", origin: "derived", clauses: k.between.filter((id) => clauses.has(id)),
      sources: [...new Set(k.between.map((id) => clauses.get(id)?.input.source).filter((x): x is string => x !== undefined))].sort(),
      note: `The record holds an open conflict that no discrepancy classifies: ${k.note}`,
      interoperability: false, blocks: [],
    });
  }
  // AMBIGUOUS clauses block themselves.
  for (const c of clauses.values()) {
    if (c.classification === "AMBIGUOUS" && c.inTargetEdition && !findings.some((f) => f.blocks.includes(c.input.id))) {
      add({ id: `D-AMBIGUOUS-${c.input.id}`, kind: "AMBIGUITY", origin: "derived", clauses: [c.input.id], sources: [c.input.source], note: `The obligation in "${c.input.id}" cannot be read from its words.`, interoperability: false, blocks: [c.input.id] });
    }
  }

  // Decisions: decided only by an acceptance in the record. A recommendation never decides anything.
  const decisions: DecisionView[] = [];
  for (const d of input.decisions ?? []) {
    if ((d as { status?: unknown }).status !== undefined) refuse(`decision "${d.id}" carries a status; a decision is decided only by a recorded Acceptance of "${d.proposition}"`);
    if (!questions.has(d.question)) refuse(`decision "${d.id}" names unknown question "${d.question}"`);
    if (!inquiry.model.propositions.has(d.proposition)) refuse(`decision "${d.id}" names unknown proposition "${d.proposition}"`);
    for (const b of [...(d.blocks ?? []), ...(d.concerns ?? [])]) clause(b, `decision "${d.id}"`);
    for (const f of d.settles ?? []) {
      const found = findings.find((x) => x.id === f);
      if (!found) refuse(`decision "${d.id}" settles unknown finding "${f}"`);
      if (found.blocks.length === 0) refuse(`decision "${d.id}" settles "${f}", which blocks nothing; link the clauses it bears on with "concerns"`);
    }
    const acceptedBy = acceptorsOf(d.proposition);
    decisions.push({ input: d, status: acceptedBy.length > 0 ? "DECIDED" : "AWAITING_DECISION", acceptedBy });
  }
  decisions.sort((a, b) => a.input.id.localeCompare(b.input.id));

  // Conformance follow-up.
  let conformance: Assurance["conformance"];
  if (input.conformance) {
    const ci = input.conformance;
    const impl = source(ci.implementation, "conformance");
    const rows: ConformanceRow[] = [];
    const blockedNow = new Set(findings.flatMap((f) => f.blocks));
    const editionChanged = new Set(findings.filter((f) => f.kind === "EDITION_CHANGE").flatMap((f) => f.clauses));
    // Run and built evidence counts only when it is of this implementation, at this version: its own code, or a
    // run of a suite declared to exercise it. Evidence of another artefact (a vendor's CI, the SDK's own tests)
    // says nothing about this one. Anything else (a report, a document) is a claim.
    const suites = (ci.suites ?? []).map((id) => source(id, "conformance suites"));
    for (const s of suites) if (s.role !== "TEST_SUITE") refuse(`conformance names "${s.id}" as a suite, but its role is ${s.role}`);
    const ownSystems = new Set([impl.anchorSystem, ...suites.map((s) => s.anchorSystem)]);
    for (const o of ci.observations) {
      clause(o.clause, "an observation");
      const ev = requireEvidence(`observation of "${o.clause}"`, o.evidence);
      if (ev.anchor.system === sources.get(clauses.get(o.clause)!.input.source)?.input.anchorSystem) refuse(`observation of "${o.clause}" rests on the specification's own text; conformance is observed in the implementation, not read from the requirement`);
      if (OBSERVED_KINDS.has(ev.kind) || BUILT_KINDS.has(ev.kind)) {
        if (partyOfEvidence(o.evidence) !== "TARGET") refuse(`observation of "${o.clause}" rests on "${o.evidence}", which is not evidence from the material under assessment`);
        if (!ownSystems.has(ev.anchor.system)) refuse(`observation of "${o.clause}" rests on "${o.evidence}" (${ev.anchor.system}), which is neither ${impl.id} nor a suite declared to exercise it (field "suites"); a run of another artefact is not a run of this one`);
        if (ev.revision !== ci.version) refuse(`observation of "${o.clause}" rests on "${o.evidence}" at revision ${ev.revision ?? "(none)"}, but the conformance is about ${impl.id} ${ci.version}`);
      }
    }
    for (const c of [...clauses.values()].filter((x) => x.inTargetEdition && ["REQUIREMENT", "RECOMMENDATION", "OPTION"].includes(x.classification)).sort((a, b) => a.input.id.localeCompare(b.input.id))) {
      const obs = ci.observations.filter((o) => o.clause === c.input.id);
      const kinds = obs.map((o) => evidence.get(o.evidence)!.kind);
      let outcome: ConformanceOutcome;
      if (blockedNow.has(c.input.id)) outcome = "AMBIGUOUS_REQUIREMENT";
      else if (obs.some((o, i) => o.result === "FAIL" && OBSERVED_KINDS.has(kinds[i]!))) outcome = "OBSERVED_VIOLATION";
      else if (obs.some((o, i) => o.result === "PASS" && OBSERVED_KINDS.has(kinds[i]!))) {
        outcome = c.input.scope === "ACROSS_RUNS" && !obs.some((o) => (o.runs ?? 1) >= 2) ? "INSUFFICIENT_RUNS" : "OBSERVED_CONFORMANCE";
      } else if (obs.some((_, i) => BUILT_KINDS.has(kinds[i]!))) outcome = "IMPLEMENTED_NOT_OBSERVED";
      else if (obs.length > 0) outcome = "CLAIMED_ONLY";
      else outcome = "UNTESTED";
      if (editionChanged.has(c.input.id) && outcome === "OBSERVED_CONFORMANCE") outcome = "EDITION_DEPENDENT";
      rows.push({ clause: c.input.id, outcome, evidence: obs.map((o) => o.evidence).sort() });
    }
    const claims: ClaimVerdict[] = [];
    for (const cl of ci.claims ?? []) {
      if (cl.clauses === "ALL" && !cl.completeness) refuse(`conformance claim "${cl.statement}" covers ALL requirements without a completeness assumption; a finite suite does not establish conformance to everything unless you state why it would`);
      const scope = cl.clauses === "ALL" ? rows.map((r) => r.clause) : [...cl.clauses];
      for (const id of scope) clause(id, `conformance claim "${cl.statement}"`);
      const weak = scope.filter((id) => rows.find((r) => r.clause === id)?.outcome !== "OBSERVED_CONFORMANCE");
      const eventual = scope.filter((id) => clauses.get(id)?.input.scope === "EVENTUAL");
      const supported = scope.length > 0 && weak.length === 0 && (eventual.length === 0 || cl.completeness !== undefined);
      const because = scope.length === 0
        ? "no requirement of the target edition is in its scope, so nothing was shown"
        : weak.length > 0
        ? `not observed for ${weak.join(", ")}`
        : eventual.length > 0 && !cl.completeness
          ? `${eventual.join(", ")} concern eventual behaviour; a finite run cannot establish it without a stated bound`
          : `observed for every clause in scope, in ${impl.id} at ${ci.version} (${ci.environment})${cl.completeness ? `, under the stated assumption: ${cl.completeness}` : ""}`;
      claims.push({ statement: cl.statement, supported, because });
      if (!supported) add({ id: `D-CONFORMANCE-CLAIM-${claims.length}`, kind: "UNSUPPORTED_CONFORMANCE_CLAIM", origin: "derived", clauses: weak, sources: [ci.implementation], note: `"${cl.statement}" is not supported: ${because}.`, interoperability: false, blocks: [] });
    }
    conformance = { rows, claims };
  }

  // Preflight.
  findings.sort((a, b) => a.id.localeCompare(b.id));
  for (let i = 0; i < findings.length; i++) {
    const f = findings[i]!;
    const cited = f.clauses.map((id) => clauses.get(id)).filter((c): c is ClauseView => c !== undefined);
    const inSpec = cited.length > 0 ? cited.every((c) => normativeClause(c) || c.classification === "ILLUSTRATIVE") : f.sources.every((s) => isNormative(s));
    findings[i] = { ...f, defectIn: inSpec ? "specification" : "other source" };
  }
  const blockedBy = new Map<string, string[]>();
  // An accepted decision releases its own blocks and the findings it names as settled, nothing else.
  const decided = decisions.filter((d) => d.status === "DECIDED");
  const settledFindings = new Set(decided.flatMap((d) => d.input.settles ?? []));
  for (const f of findings) if (!settledFindings.has(f.id)) for (const b of f.blocks) blockedBy.set(b, [...(blockedBy.get(b) ?? []), f.id]);
  for (const d of decisions) if (d.status === "AWAITING_DECISION") for (const b of d.input.blocks ?? []) blockedBy.set(b, [...(blockedBy.get(b) ?? []), d.input.id]);
  const target = [...clauses.values()].filter((c) => c.inTargetEdition && ["REQUIREMENT", "RECOMMENDATION", "OPTION", "DESCRIPTIVE", "AMBIGUOUS", "SILENCE"].includes(c.classification)).sort((a, b) => a.input.id.localeCompare(b.input.id));
  // A clause carries the non-blocking findings about it or about its concern, and the decisions that concern it;
  // document-wide warnings are listed once, apart.
  const concernOf = (id: string) => clauses.get(id)?.input.concern;
  const warningsFor = (id: string) => [
    ...findings.filter((f) => f.blocks.length === 0 && f.clauses.some((c) => c === id || concernOf(c) === concernOf(id))).map((f) => f.id),
    ...decisions.filter((d) => (d.input.concerns ?? []).includes(id)).map((d) => d.input.id),
  ];
  // A silence is nothing to build; it is listed only when a decision or a finding holds work on it.
  const safe = target.filter((c) => !blockedBy.has(c.input.id) && c.classification !== "SILENCE").map((c) => ({ clause: c.input.id, warnings: warningsFor(c.input.id) }));
  const clarify = target.filter((c) => blockedBy.has(c.input.id)).map((c) => ({ clause: c.input.id, because: [...new Set(blockedBy.get(c.input.id) ?? [])].sort() }));
  const undecided = (input.discrepancies ?? []).filter((d) => d.kind === "AMBIGUITY" && d.onlyWhen !== undefined && d.question !== undefined && !settled(d.question))
    .flatMap((d) => d.clauses.filter((id) => target.some((c) => c.input.id === id)).map((clause) => ({ clause, when: d.onlyWhen!, because: d.id })))
    .sort((a, b) => a.clause.localeCompare(b.clause) || a.because.localeCompare(b.because));
  const silences = target.filter((c) => c.classification === "SILENCE").map((c) => ({ clause: c.input.id, heldBy: [...new Set(blockedBy.get(c.input.id) ?? [])].sort() }));
  const COPY = new Set(["EXAMPLE_CONTRADICTS", "DEVIATES", "INCONSISTENT", "RELIES_ON_UNREQUIRED", "STRENGTH_INFLATED", "UNSUPPORTED_REFERENCE", "UNVERIFIED_CLAIM", "AUTHORITY_CLAIM_NOT_GRANTED", "CONTRADICTED_BY_EVIDENCE"]);
  const doNotCopy = findings.filter((f) => COPY.has(f.kind));
  // A finding that blocks is already in the waiting list with its reason; the risks and warnings say the rest.
  const risks = findings.filter((f) => f.interoperability && f.blocks.length === 0 && !COPY.has(f.kind));
  const warnings = findings.filter((f) => !f.interoperability && f.blocks.length === 0 && !COPY.has(f.kind));
  // One proposed check per kind of constraint, naming the clauses it applies to.
  const checks = SCOPES.map((scope) => ({ scope, ids: safe.map((s) => clauses.get(s.clause)!).filter((c) => c.input.scope === scope && c.classification !== "DESCRIPTIVE").map((c) => c.input.id) }))
    .filter((g) => g.ids.length > 0)
    .map((g) => ({ clause: g.ids.join(", "), ...checkFor(g.scope) }));
  const limits: string[] = [];
  const normativeConcerns = new Set([...clauses.values()].filter((c) => normativeClause(c) && c.inTargetEdition).map((c) => c.input.concern));
  limits.push(`Coverage: ${[...clauses.values()].filter((c) => normativeClause(c) && c.inTargetEdition).length} clause(s) on ${normativeConcerns.size} concern(s) were extracted from the target edition's normative sources. Anything those sources say that is not in the register was not assessed, and is neither safe nor blocked here.`);
  for (const n of input.notAssessed ?? []) limits.push(`Not assessed: ${n}`);
  if (input.conformance) limits.push("A PASS or FAIL in an observation is the assessor's reading of the evidence it cites; the machinery checks whose evidence it is and at which revision, not what it says.");
  for (const s of sources.values()) if (s.input.obtained === false) limits.push(`${s.input.title} (${s.input.id}) was named but not read.`);
  const byKind = new Map<string, string[]>();
  for (const e of inquiry.model.evidence.values()) byKind.set(e.kind, [...(byKind.get(e.kind) ?? []), e.id]);
  if ((byKind.get("TESTIMONY") ?? []).length > 0) limits.push(`${byKind.get("TESTIMONY")!.length} record(s) are reports or statements (TESTIMONY): they say what someone reported, not what was observed here: ${byKind.get("TESTIMONY")!.sort().join(", ")}.`);
  const notRun = [...inquiry.model.evidence.values()].filter((e) => BUILT_KINDS.has(e.kind)).map((e) => e.id).sort();
  if (notRun.length > 0) limits.push(`${notRun.length} record(s) are code or contracts that were read, not run: what they implement is inferred, not observed: ${notRun.join(", ")}.`);
  if (![...inquiry.model.evidence.values()].some((e) => OBSERVED_KINDS.has(e.kind))) limits.push("No test or observation was run for this assessment; every statement about behaviour rests on reading.");
  for (const q of openQuestions(inquiry)) limits.push(`Open: ${q.text} (settled by: ${q.settledBy}).`);

  const preflight: Preflight = { doNotCopy, safe, clarify, undecided, silences, decisions, risks, warnings, checks, limits };
  const digest = createHash("sha256").update(JSON.stringify(canonical(input))).digest("hex");
  return { input, inquiry, sources, clauses, findings, decisions, preflight, ...(conformance ? { conformance } : {}), digest };
}

function classify(modality: Modality): Classification {
  switch (modality) {
    case "MUST":
    case "MUST_NOT":
    case "SHALL":
    case "SHALL_NOT":
    case "INDICATIVE":
      return "REQUIREMENT";
    case "SHOULD":
    case "SHOULD_NOT":
      return "RECOMMENDATION";
    case "MAY":
      return "OPTION";
    case "DESCRIPTIVE":
      return "DESCRIPTIVE";
    case "SILENT":
      return "SILENCE";
    case "UNSTATED":
      return "AMBIGUOUS";
  }
}

/** What evidence would establish bounded conformance, by what the clauses constrain; a clause's condition is part of its test case. */
function checkFor(scope: ClauseScope): { check: string; establishes: string } {
  const cond = " (under each clause's condition)";
  switch (scope) {
    case "SINGLE_RUN":
      return { check: `A test that drives one execution${cond} and inspects the observable result.`, establishes: "A failing run shows a violation; passing runs show conformance for the inputs and environment run, nothing wider." };
    case "ACROSS_RUNS":
      return { check: `Paired or repeated executions${cond}, compared with each other.`, establishes: "Needs at least two runs per case; a pair of runs can show a violation, no finite set of runs establishes the property in general." };
    case "EVENTUAL":
      return { check: `A test with an explicit time or step bound${cond}.`, establishes: "A finite run cannot establish eventual behaviour; it shows the behaviour within the bound, which is an assumption you must state." };
    case "STATIC":
      return { check: `Inspect the artefact (schema validation, configuration or code review)${cond}.`, establishes: "Shows the artefact as built at that revision; not its behaviour at run time." };
    case "UNCLEAR":
      return { check: "Decide what the clause constrains before testing it.", establishes: "Nothing yet: the clause's scope is unclear." };
  }
}
