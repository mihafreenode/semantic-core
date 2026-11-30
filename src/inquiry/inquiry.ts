/**
 * Semantic inquiry: a question, asked about a target that Semantic Core has
 * never seen, answered from evidence with its provenance kept apart.
 *
 * Two purposes share this module and add nothing to it: retrieval over an
 * independent corpus (the `rag` entry point) and the examination of supplied
 * material against an applicable body of expectations (the `audit` entry
 * point). Both run the same loop:
 *
 *   question / scope
 *     -> working model      (what was stated, what was inferred, what is unknown)
 *     -> knowledge          (what Semantic Core can say about the domain)
 *     -> procedures         (queries or verification steps, each with a purpose)
 *     -> evidence           (what a procedure found, or found absent)
 *     -> claims             (an answer, each sentence grounded)
 *     -> trace              (claim -> proposition -> evidence -> procedure -> question)
 *
 * Nothing here is a new epistemics. The working model, its evidence records,
 * propositions, bearings, conflicts, resolutions and acceptances are the
 * reconnaissance model's (`src/reconnaissance/model.ts`), built by its
 * factory and graded by its `standing`, so every refusal it carries (an
 * inferred artefact is not evidence; a contradiction is never weighed away;
 * one artefact bears once on one sentence) holds here unchanged. The states
 * the two purposes were first drafted with map onto what that model already
 * derives, and the mapping is the method's, in
 * `.agents/skills/inquiry/method.md`, not a third vocabulary here.
 *
 * What an inquiry adds, because the reconnaissance model cannot say it:
 *
 *   parties     every evidence anchor's system role is placed with one of
 *               three parties: the ASKER (the person or turn that supplied
 *               facts and the question), KNOWLEDGE (Semantic Core: the
 *               catalog, the packs, a glossary) and the TARGET (the corpus
 *               or the supplied material the question is about). Evidence
 *               from a role nobody placed is refused.
 *   scope       every proposition is either about the DOMAIN (what a term
 *               means, what a source expects) or about the TARGET (what the
 *               corpus says, what the reviewed organisation does). A
 *               reconnaissance has one system and needs no such line; an
 *               inquiry has two worlds, and the line between them is the
 *               rule that matters most (docs/inquiry-slice-2026-09-19.md;
 *               corpus/open-questions.md, Q47).
 *
 * And the refusals that carry the two purposes' epistemics:
 *
 *   - **the evidence boundary**: KNOWLEDGE evidence never bears on a TARGET
 *     proposition, in either stance. A source saying that organisations do
 *     X is evidence that the source says so, and evidence of nothing about
 *     the target; that the target does X is established by the target's own
 *     material or by the asker, or it is an inference;
 *   - **a procedure has a purpose, and the purpose names its referent**: a
 *     query or a verification step is for a question, a concept, a
 *     proposition or a conflict, and which of those depends on the purpose.
 *     A query nobody can say the purpose of is keyword expansion;
 *   - **a procedure over the target yields target evidence**: knowledge is
 *     consulted, never retrieved as a fact about the target;
 *   - **a question is answered by evidence**: a question closed by a
 *     proposition nothing bears on has been closed by fiat;
 *   - **an answer claim is grounded, and a weak grounding is said aloud**:
 *     each claim cites one proposition; its grounding is derived (the
 *     asker's word, knowledge, target evidence, an inference nothing bears
 *     on, or unresolved) and never written; a claim whose grounding is an
 *     inference or unresolved, or whose standing is only a person's word or
 *     a name, must qualify its sentence. Explicit language policies use controlled
 *     speech acts; omitted policies retain the legacy English draft vocabulary.
 *
 * Classification: MACHINERY over the reconnaissance model, plus the stance
 * that an inquiry has two worlds and a boundary between them. Single
 * witness, synthetic: docs/inquiry/example. Nothing here is CORE. The
 * reconnaissance stance that documentation is accepted meaning for
 * propagation (`accepted`) is not consumed here: an inquiry propagates
 * nothing, and for a reviewed organisation its own documentation is what it
 * says of itself, which the standing already keeps apart as ASSERTED from
 * what a record or an observation DEMONSTRATED.
 */

import { formatSubjectRef } from "../kernel/refs.js";
import { message } from "./messages.js";
import type { LanguageCode } from "./language.js";
import { inquiryPhrase, inquiryLanguage, qualifiedClaimText } from "./language.js";
import type { InquiryLanguage, Qualification } from "./language.js";
import { QUALIFIERS } from "../reconnaissance/draft.js";
import { canonical, sha256Hex } from "../reconnaissance/digest.js";
import type { Evidence, Standing, StandingSummary, WorkingModel, WorkingModelInput } from "../reconnaissance/model.js";
import { buildWorkingModel, mergeModelInputs, openConflicts, phrase, standing } from "../reconnaissance/model.js";

// -- parties and scope ----------------------------------------------------------

/** Who an evidence anchor's system role belongs to. */
export const PARTIES = [
  /** The person, turn or scope statement that supplied the question and any facts with it. A person's word: TESTIMONY. */
  "ASKER",
  /** Semantic Core: the catalog, the packs, a glossary, a precedent. Establishes domain meaning and nothing about the target. */
  "KNOWLEDGE",
  /** The corpus or the supplied material the question is about. The only party whose evidence establishes a fact about the target. */
  "TARGET",
] as const;

export type Party = (typeof PARTIES)[number];

/** For each party, the system roles its evidence is anchored under. Every anchor's system must appear in exactly one list. */
export type Parties = Readonly<Record<Party, readonly string[]>>;

/** What a proposition is about: the domain in general, or this target in particular. */
export const SCOPES = ["DOMAIN", "TARGET"] as const;
export type Scope = (typeof SCOPES)[number];

// -- questions --------------------------------------------------------------------

/**
 * Something materially relevant that is not established. Recorded with what
 * exposed it, what it is about, and who or what could settle it (core.md,
 * 3): an unknown without a settler is a chore or a shrug, and the record
 * cannot tell which.
 */
export interface Question {
  readonly id: string;
  readonly text: string;
  /** Concept, proposition or conflict ids the question is about. At least one. */
  readonly about: readonly string[];
  /** Who or what could settle it: a role, a corpus section, a person with standing, a record kind. */
  readonly settledBy: string;
  /** Evidence ids that exposed the question, where any did. */
  readonly exposedBy: readonly string[];
  /** The proposition whose evidence answers it, once one does. Standing is checked: nothing answers a question by fiat. */
  readonly answeredBy?: string;
}

export interface QuestionInput {
  readonly id: string;
  readonly text: string;
  readonly about: readonly string[];
  readonly settledBy: string;
  readonly exposedBy?: readonly string[] | undefined;
  readonly answeredBy?: string | undefined;
}

// -- procedures -------------------------------------------------------------------

/**
 * Why a procedure (a retrieval query, a verification step) is run. The
 * purpose decides what the procedure must be for; the table is `REFERENTS`.
 */
export const PURPOSES = [
  /** Find the directly requested information. For a question. */
  "LOCATE",
  /** Learn what the target calls a concept the asker named. For a concept. */
  "TRANSLATE",
  /** Resolve an ambiguity or a recorded disagreement. For a conflict or a question. */
  "DISAMBIGUATE",
  /** Find evidence bearing on a proposition: a claim, a capability, a process. For a proposition. */
  "EVIDENCE",
  /** Test an interpretation the agent proposed and nothing yet bears out. For a proposition. */
  "TEST",
  /** Find what is needed to answer an open question. For a question. */
  "SETTLE",
] as const;

export type Purpose = (typeof PURPOSES)[number];

export const REFERENT_KINDS = ["question", "concept", "proposition", "conflict"] as const;
export type ReferentKind = (typeof REFERENT_KINDS)[number];

/** Which kinds of referent each purpose may name. A table so it can be read and disagreed with. */
export const REFERENTS: Readonly<Record<Purpose, readonly ReferentKind[]>> = {
  LOCATE: ["question"],
  TRANSLATE: ["concept"],
  DISAMBIGUATE: ["conflict", "question"],
  EVIDENCE: ["proposition"],
  TEST: ["proposition"],
  SETTLE: ["question"],
};

export interface Procedure {
  readonly id: string;
  readonly purpose: Purpose;
  /** The id of the question, concept, proposition or conflict this is for. */
  readonly for: string;
  readonly referent: ReferentKind;
  /** The query as issued, or the verification step as it would be carried out. Words, not a plan. */
  readonly text: string;
}

export interface ProcedureInput {
  readonly id: string;
  readonly purpose: Purpose;
  readonly for: string;
  readonly text: string;
}

/** What a procedure found: one evidence record from the target. A procedure that found nothing yields a SEARCH record with its enumeration. */
export interface Yield {
  readonly procedure: string;
  readonly evidence: string;
}

export interface YieldInput {
  readonly procedure: string;
  readonly evidence: string;
}

// -- the answer -------------------------------------------------------------------

/** An answer entry citing its canonical proposition; no semantic entailment is inferred. */
export interface Claim {
  readonly qualification?: Qualification;
  readonly proposition: string;
  readonly text: string;
}

export interface ClaimInput {
  readonly proposition: string;
  /** Explicit policy: exact canonical text or controlled qualification only. Omit with a qualification, or for a supported canonical answer, to generate text. */
  readonly text?: string;
  readonly qualification?: Qualification;
}

/** Authored reasoning about separately evidenced premises, never an evidence record.
 * This first slice is one-level: an analysis cannot be another analysis's premise.
 */
export interface Analysis {
  readonly proposition: string;
  readonly premises: readonly string[];
  readonly rationale: string;
}

/**
 * Where a claim's support comes from, derived from the standing of its
 * proposition and the parties of the evidence that bears on it. Never
 * written by the agent. The five the purposes were drafted with, in the
 * order a reader should trust them least to most is not defined: they are
 * kinds, not ranks.
 */
export const GROUNDINGS = [
  /** Only the asker's word bears on it. */
  "ASKER",
  /** Knowledge bears on it and nothing from the target does. Domain meaning. */
  "KNOWLEDGE",
  /** Evidence from the target bears on it, whatever else does. */
  "TARGET",
  /** Nothing bears on it: the agent proposed it. */
  "INFERENCE",
  /** Citable evidence contradicts it, or it is one side of an open conflict. */
  "UNRESOLVED",
] as const;

export type Grounding = (typeof GROUNDINGS)[number];

/** Wording that attributes a sentence to the asker, accepted in place of a qualifier when the grounding is the asker's word. */
export const ATTRIBUTIONS: readonly string[] = ["you said", "you stated", "you told", "as you", "according to you", "as supplied", "as stated in the question", "the asker"];

// -- the inquiry ------------------------------------------------------------------

export interface InquiryInput {
  /** Explicit policy uses controlled qualification; omission preserves legacy English. */
  readonly language?: { readonly canonical: string; readonly presentation: string };
  /** The question or the scope of the review, verbatim. */
  readonly question: string;
  readonly parties: Readonly<Partial<Record<Party, readonly string[]>>>;
  /** The working model, in the reconnaissance shape. Several may be merged first with `mergeModelInputs`. */
  readonly model: Partial<WorkingModelInput>;
  /** Scope of every proposition, by id. Every proposition has one; every entry names a proposition. */
  readonly scopes: Readonly<Record<string, Scope>>;
  readonly questions?: readonly QuestionInput[] | undefined;
  readonly procedures?: readonly ProcedureInput[] | undefined;
  readonly yields?: readonly YieldInput[] | undefined;
  readonly answer?: readonly ClaimInput[] | undefined;
  readonly analyses?: readonly Analysis[];
}

export interface Inquiry {
  readonly language?: InquiryLanguage;
  readonly question: string;
  readonly parties: Parties;
  readonly model: WorkingModel;
  readonly scopes: ReadonlyMap<string, Scope>;
  readonly questions: readonly Question[];
  readonly procedures: readonly Procedure[];
  readonly yields: readonly Yield[];
  readonly answer: readonly Claim[];
  readonly analyses?: readonly Analysis[];
}

const ID = /^[\p{L}\p{N}][\p{L}\p{N}_.:+@-]*$/u;

function requireId(what: string, id: string): string {
  if (typeof id !== "string" || !ID.test(id)) {
    throw new Error(`${what} id must be letters or digits followed by letters, digits or "_ . : + @ -": received "${String(id)}"`);
  }
  return id;
}

function requireSentence(what: string, value: string): string {
  if (typeof value !== "string" || value.trim() === "") throw new Error(`${what} must not be empty`);
  return value;
}

/** The party an evidence record's anchor belongs to. */
export function partyOf(inquiry: Inquiry, evidenceId: string): Party {
  const artefact = inquiry.model.evidence.get(evidenceId);
  if (artefact === undefined) throw new Error(`Unknown evidence "${evidenceId}"`);
  return partyOfRole(inquiry.parties, artefact.anchor.system) ?? raise(`Evidence "${evidenceId}" is anchored under role "${artefact.anchor.system}", which no party places`);
}

function partyOfRole(parties: Parties, role: string): Party | undefined {
  for (const party of PARTIES) if (parties[party].includes(role)) return party;
  return undefined;
}

function raise(message: string): never {
  throw new Error(message);
}

/**
 * The only way to obtain an `Inquiry`. The working model is built by the
 * reconnaissance factory first, so everything it refuses is refused here
 * with its own sentence; then the parties, the scopes, the boundary, the
 * questions, the procedures, the yields and the answer are checked, in
 * that order, each against what the model derives.
 */
export function buildInquiry(input: InquiryInput): Inquiry {
  const language = inquiryLanguage(input.language);
  const question = requireSentence("An inquiry's question", input.question);

  if (input.parties === undefined || typeof input.parties !== "object") {
    throw new Error(`An inquiry names its parties: for each of ${PARTIES.join(", ")}, the system roles its evidence is anchored under (a list, empty where a party supplied nothing).`);
  }
  const roles = new Map<string, Party>();
  const parties = Object.fromEntries(
    PARTIES.map((party) => {
      const list = input.parties[party] ?? [];
      if (!Array.isArray(list)) throw new Error(`Party ${party} must list system roles`);
      for (const role of list) {
        requireSentence(`A role under party ${party}`, role);
        const twin = roles.get(role);
        if (twin !== undefined) {
          throw new Error(`Role "${role}" is placed with both ${twin} and ${party}. A role belongs to one party; if one system speaks for two, it is two roles.`);
        }
        roles.set(role, party);
      }
      return [party, [...list]] as const;
    }),
  ) as Record<Party, readonly string[]>;

  const model = buildWorkingModel(mergeModelInputs(input.model));

  for (const artefact of model.evidence.values()) {
    if (!roles.has(artefact.anchor.system)) {
      throw new Error(
        `Evidence "${artefact.id}" (${formatSubjectRef(artefact.anchor)}) is anchored under role "${artefact.anchor.system}", which no party places. ` +
          `Place the role with ${PARTIES.join(", ")} so that the boundary between what the target says and what knowledge says can be kept.`,
      );
    }
  }

  if (input.scopes === undefined || typeof input.scopes !== "object") {
    throw new Error(`An inquiry scopes every proposition: "scopes" maps each proposition id to ${SCOPES.join(" or ")}.`);
  }
  const scopes = new Map<string, Scope>();
  for (const [id, scope] of Object.entries(input.scopes)) {
    if (!model.propositions.has(id)) throw new Error(`Scope names unknown proposition "${id}"`);
    if (!SCOPES.includes(scope)) throw new Error(`Proposition "${id}" has scope "${String(scope)}"; one of ${SCOPES.join(", ")}`);
    scopes.set(id, scope);
  }
  for (const id of model.propositions.keys()) {
    if (!scopes.has(id)) {
      throw new Error(
        `Proposition "${id}" has no scope. Say whether it is about the DOMAIN (what a term means, what a source expects) or about the TARGET (what this corpus says, what this organisation does).`,
      );
    }
  }

  // The evidence boundary.
  for (const bearing of model.bearings) {
    const artefact = model.evidence.get(bearing.evidence);
    if (artefact === undefined) continue;
    if (roles.get(artefact.anchor.system) === "KNOWLEDGE" && scopes.get(bearing.proposition) === "TARGET") {
      const target = model.propositions.get(bearing.proposition);
      throw new Error(
        `Evidence "${artefact.id}" (${formatSubjectRef(artefact.anchor)}) is knowledge and bears on "${bearing.proposition}", a proposition about the target` +
          `${target === undefined ? "" : ` ("${phrase(model, target)}")`}. ` +
          `Knowledge establishes what a term means or what a source expects; that the target contains, implements, supports, requires or follows it is established by the target's own material or by the asker, or it is an inference. ` +
          `Record the domain proposition apart, scoped DOMAIN, and let the target's evidence bear on this one.`,
      );
    }
  }

  const conflictIds = new Set(model.conflicts.map((conflict) => conflict.id));
  const referentKind = (id: string): ReferentKind | undefined => {
    if (model.concepts.has(id)) return "concept";
    if (model.propositions.has(id)) return "proposition";
    if (conflictIds.has(id)) return "conflict";
    return undefined;
  };

  const questions: Question[] = [];
  const questionIds = new Set<string>();
  for (const entry of input.questions ?? []) {
    requireId("Question", entry.id);
    if (questionIds.has(entry.id) || referentKind(entry.id) !== undefined) throw new Error(`Question id "${entry.id}" collides with another record`);
    questionIds.add(entry.id);
    requireSentence(`Question "${entry.id}" text`, entry.text);
    requireSentence(`Question "${entry.id}" settledBy`, entry.settledBy);
    if (!Array.isArray(entry.about) || entry.about.length === 0) {
      throw new Error(`Question "${entry.id}" is about nothing. Name the concepts, propositions or conflicts it concerns, or it cannot be told apart from a general worry.`);
    }
    for (const id of entry.about) {
      if (referentKind(id) === undefined) throw new Error(`Question "${entry.id}" is about unknown "${id}"; a question is about a concept, a proposition or a conflict`);
    }
    for (const id of entry.exposedBy ?? []) {
      if (!model.evidence.has(id)) throw new Error(`Question "${entry.id}" says it was exposed by unknown evidence "${id}"`);
    }
    if (entry.answeredBy !== undefined) {
      if (!model.propositions.has(entry.answeredBy)) throw new Error(`Question "${entry.id}" is answered by unknown proposition "${entry.answeredBy}"`);
      const grade = standing(model, entry.answeredBy);
      if (grade.summary === "UNSUPPORTED") {
        throw new Error(
          `Question "${entry.id}" is answered by "${entry.answeredBy}", on which nothing bears. A question is answered by evidence, not by a proposition; record what bears on the proposition, or leave the question open.`,
        );
      }
    }
    questions.push({
      id: entry.id,
      text: entry.text,
      about: [...entry.about],
      settledBy: entry.settledBy,
      exposedBy: [...(entry.exposedBy ?? [])],
      ...(entry.answeredBy === undefined ? {} : { answeredBy: entry.answeredBy }),
    });
  }

  const procedures: Procedure[] = [];
  const procedureIds = new Set<string>();
  for (const entry of input.procedures ?? []) {
    requireId("Procedure", entry.id);
    if (procedureIds.has(entry.id) || questionIds.has(entry.id) || referentKind(entry.id) !== undefined) throw new Error(`Procedure id "${entry.id}" collides with another record`);
    procedureIds.add(entry.id);
    if (!PURPOSES.includes(entry.purpose)) {
      throw new Error(
        `Procedure "${entry.id}" has purpose "${String(entry.purpose)}"; one of ${PURPOSES.join(", ")}. A query or a verification step nobody can state the purpose of is expansion, not a plan.`,
      );
    }
    requireSentence(`Procedure "${entry.id}" text`, entry.text);
    if (typeof entry.for !== "string") throw new Error(`Procedure "${entry.id}" says nothing about what it is for`);
    const kind: ReferentKind | undefined = questionIds.has(entry.for) ? "question" : referentKind(entry.for);
    if (kind === undefined) throw new Error(`Procedure "${entry.id}" is for unknown "${entry.for}"; a procedure is for a question, a concept, a proposition or a conflict`);
    if (!REFERENTS[entry.purpose].includes(kind)) {
      throw new Error(
        `Procedure "${entry.id}" has purpose ${entry.purpose} and is for "${entry.for}", a ${kind}; ${entry.purpose} is for a ${REFERENTS[entry.purpose].join(" or a ")}. ` +
          `Say what the procedure is actually for, or change its purpose.`,
      );
    }
    procedures.push({ id: entry.id, purpose: entry.purpose, for: entry.for, referent: kind, text: entry.text });
  }

  const yields: Yield[] = [];
  const seenYields = new Set<string>();
  for (const entry of input.yields ?? []) {
    if (!procedureIds.has(entry.procedure)) throw new Error(`Yield names unknown procedure "${entry.procedure}"`);
    if (!model.evidence.has(entry.evidence)) throw new Error(`Yield of "${entry.procedure}" names unknown evidence "${entry.evidence}"`);
    const key = `${entry.procedure}|${entry.evidence}`;
    if (seenYields.has(key)) throw new Error(`Procedure "${entry.procedure}" yields "${entry.evidence}" twice`);
    seenYields.add(key);
    const artefact = model.evidence.get(entry.evidence);
    const party = artefact === undefined ? undefined : roles.get(artefact.anchor.system);
    if (party !== "TARGET") {
      throw new Error(
        `Procedure "${entry.procedure}" yields "${entry.evidence}", which is ${party === undefined ? "unplaced" : party.toLowerCase()} evidence. ` +
          `A procedure over the target yields evidence from the target; knowledge and the asker's word are consulted, not retrieved. A procedure that found nothing yields a SEARCH record with what it searched.`,
      );
    }
    yields.push({ procedure: entry.procedure, evidence: entry.evidence });
  }

  const analyses: Analysis[] = [];
  if (input.analyses !== undefined && !Array.isArray(input.analyses)) throw new Error("Analyses must be a list");
  const conclusions = new Set<string>();
  for (const entry of input.analyses ?? []) {
    if (language === undefined) throw new Error("Analyses require an explicit inquiry language policy");
    if (entry === null || typeof entry !== "object" || Object.keys(entry).some(key => !["proposition", "premises", "rationale"].includes(key))) throw new Error("An analysis names only its proposition, premises and rationale; it cannot author standing");
    if (!model.propositions.has(entry.proposition)) throw new Error(`Analysis names unknown proposition "${entry.proposition}"`);
    if (conclusions.has(entry.proposition)) throw new Error(`Duplicate analysis for "${entry.proposition}"`);
    conclusions.add(entry.proposition);
    requireSentence(`Analysis rationale for "${entry.proposition}"`, entry.rationale);
    if (!Array.isArray(entry.premises) || entry.premises.length === 0 || new Set(entry.premises).size !== entry.premises.length) throw new Error("An analysis requires a nonempty list of distinct premises");
    for (const id of entry.premises) {
      if (!model.propositions.has(id)) throw new Error(`Analysis names unknown premise "${id}"`);
      if (scopes.get(id) !== scopes.get(entry.proposition)) throw new Error("Analysis premises and conclusion must have the same scope; domain knowledge cannot establish a target conclusion");
    }
    if (model.bearings.some(bearing => bearing.proposition === entry.proposition && bearing.stance === "SUPPORTS")) throw new Error(`Analyst conclusion "${entry.proposition}" cannot have direct SUPPORTS bearings; bear the evidence on its premises instead`);
    analyses.push({ proposition: entry.proposition, premises: [...entry.premises], rationale: entry.rationale });
  }
  for (const entry of analyses) {
    if (entry.premises.some(id => conclusions.has(id))) throw new Error("An analysis cannot use itself or another analytical conclusion as a premise; chained analyses are not supported");
    if (questions.some(question => question.answeredBy === entry.proposition)) throw new Error("An analytical conclusion cannot close a question, including when contradicted or accepted");
  }
  const built: Inquiry = { ...(language === undefined ? {} : { language }), question, parties, model, scopes, questions, procedures, yields, answer: [], ...(analyses.length === 0 ? {} : { analyses }) };

  const answer: Claim[] = [];
  for (const entry of input.answer ?? []) {
    if (!model.propositions.has(entry.proposition)) {
      throw new Error(`Answer claim cites unknown proposition "${entry.proposition}". Every sentence of the answer states a proposition the working model holds.`);
    }
    const ground = groundingOf(built, entry.proposition);
    const proposition = model.propositions.get(entry.proposition)!;
    const wording = inquiryPhrase(model, proposition, language?.canonical);
    const required = requiredQualification(ground);
    const supplied = entry.qualification;
    if (supplied !== undefined && supplied !== required) {
      throw new Error(`Answer qualification on "${entry.proposition}" must be ${required}; it cannot change the derived grounding`);
    }
    const controlled = qualifiedClaimText(language?.canonical ?? "en", required, wording);
    const qualificationRequired = needsQualifier(ground, language === undefined);
    const claimText = entry.text ?? (supplied !== undefined ? controlled : language !== undefined && !qualificationRequired ? wording : "");
    requireSentence(`Answer claim on "${entry.proposition}"`, claimText);
    if (supplied !== undefined && claimText !== controlled) {
      throw new Error(`Qualified answer on "${entry.proposition}" must use the complete canonical sentence: ${controlled}`);
    }
    if (qualificationRequired && !(claimText === controlled || (language === undefined && hasQualifier(claimText, ground.grounding)))) {
      throw new Error(
        `Answer claim "${claimText}" states "${entry.proposition}" as a fact, and its grounding is ${describeGrounding(ground)}. ` +
        `Use qualification ${required} with no text, or the complete canonical sentence: ${controlled}`,
      );
    }
    if (language !== undefined && claimText !== controlled && claimText !== wording) {
      throw new Error(`Answer on "${entry.proposition}" must use its exact canonical proposition or controlled qualification. Free prose is not checked for entailment; record additional propositions separately.`);
    }
    answer.push({ proposition: entry.proposition, text: claimText, ...(supplied === undefined ? {} : { qualification: supplied }) });
  }

  return { ...built, answer };
}

// -- derivations ------------------------------------------------------------------

export interface PropositionGrounding {
  readonly proposition: string;
  readonly scope: Scope;
  readonly grounding: Grounding;
  readonly standing: Standing;
  /** The parties whose evidence supports the proposition, sorted. */
  readonly supportedBy: readonly Party[];
  /** Whether the proposition is one side of an open conflict. */
  readonly inOpenConflict: boolean;
  /** Premise readings are disclosed, never promoted into this proposition's standing. */
  readonly analysis?: {
    readonly rationale: string;
    readonly premises: readonly PropositionGrounding[];
    readonly basisSupported: boolean;
  };
}

/**
 * Where a proposition's support comes from. Derived from the standing and
 * from the parties of the supporting evidence; contradiction and open
 * conflict override everything, and a declaration nothing reaches counts
 * for nobody.
 */
export function groundingOf(inquiry: Inquiry, propositionId: string): PropositionGrounding {
  const scope = inquiry.scopes.get(propositionId);
  if (scope === undefined) throw new Error(`Unknown proposition "${propositionId}"`);
  const grade = standing(inquiry.model, propositionId);
  const inOpenConflict = openConflicts(inquiry.model).some((conflict) => conflict.between.includes(propositionId));
  const parties = new Set<Party>();
  for (const [licence, ids] of Object.entries(grade.supports)) {
    if (licence === "declares") continue;
    for (const id of ids) parties.add(partyOf(inquiry, id));
  }
  const supportedBy = PARTIES.filter((party) => parties.has(party));
  let grounding: Grounding;
  if (grade.summary === "CONTRADICTED" || inOpenConflict) grounding = "UNRESOLVED";
  else if (supportedBy.length === 0) grounding = "INFERENCE";
  else if (supportedBy.includes("TARGET")) grounding = "TARGET";
  else if (supportedBy.includes("KNOWLEDGE")) grounding = "KNOWLEDGE";
  else grounding = "ASKER";
  const authored = inquiry.analyses?.find(entry => entry.proposition === propositionId);
  const premises = authored?.premises.map(id => groundingOf(inquiry, id));
  const analysis = authored === undefined || premises === undefined ? undefined : {
    rationale: authored.rationale,
    premises,
    basisSupported: premises.every(premise => premise.grounding !== "UNRESOLVED" && ["DEMONSTRATED", "ASSERTED", "INFERRED"].includes(premise.standing.summary)),
  };
  return { proposition: propositionId, scope, grounding, standing: grade, supportedBy, inOpenConflict, ...(analysis === undefined ? {} : { analysis }) };
}

/** Standings that are somebody's word or a name, and so must be said aloud in a claim even when the grounding is a party. */
const WEAK: ReadonlySet<StandingSummary> = new Set(["CLAIMED", "SUSPECTED"]);

/** Whether a claim on this proposition must carry a qualifier or an attribution in its own sentence. */
export function needsQualifier(ground: PropositionGrounding, allowAcceptanceExemption = true): boolean {
  if (ground.analysis !== undefined) return true;
  if (allowAcceptanceExemption && ground.standing.settled) return false;
  return ground.grounding === "INFERENCE" || ground.grounding === "UNRESOLVED" || WEAK.has(ground.standing.summary);
}

export function requiredQualification(ground: PropositionGrounding): Qualification {
  if (ground.grounding === "UNRESOLVED") return "DISPUTED";
  if (ground.analysis !== undefined) return ground.analysis.basisSupported ? "INFERRED_FROM_EVIDENCE" : "NOT_ESTABLISHED";
  if (ground.grounding === "INFERENCE") return "NOT_ESTABLISHED";
  if (ground.standing.summary === "SUSPECTED") return "TENTATIVE";
  if (ground.standing.summary === "INFERRED") {
    // INFERRED can arise from implementation/schema/contract as well as search.
    // Only describe a search when it is the inferred basis, not merely the status.
    return ground.standing.supports.searched.length > 0 && ground.standing.supports.implements.length === 0
      ? "INFERRED_FROM_SEARCH" : "INFERRED_FROM_EVIDENCE";
  }
  return "REPORTED";
}

function hasQualifier(text: string, grounding: Grounding): boolean {
  const lower = text.toLowerCase();
  // Compatibility check, not a proof of meaning. Explicit policies use exact templates.
  if (/\b(?:not|never|isn't|isn’t|no longer)\s+(?:disputed|unresolved|unsupported|unconfirmed|claimed|suspected|contradicted|undecided)\b/u.test(lower)
    || /\b(?:not|never)\s+(?:true|correct)\s+that\b/u.test(lower)
    || /["“”].*(?:not established|disputed|unresolved).*?["“”]/u.test(lower)) return false;
  if (QUALIFIERS.some((word) => lower.includes(word))) return true;
  return grounding === "ASKER" && ATTRIBUTIONS.some((word) => lower.includes(word));
}

/** The grounding in words, for messages and for the rendered answer. */
export function describeGrounding(ground: PropositionGrounding, language: LanguageCode = "en"): string {
  switch (ground.grounding) {
    case "ASKER":
      return message(language, "the asker's word and nothing else");
    case "KNOWLEDGE":
      return message(language, "knowledge about the domain, nothing from the target");
    case "TARGET":
      return message(language, WEAK.has(ground.standing.summary) ? (ground.standing.summary === "CLAIMED" ? "target evidence that only claims (a person's word)" : "target evidence that only suggests (a name)") : "evidence from the target");
    case "INFERENCE":
      if (ground.analysis !== undefined) return message(language, "an analyst conclusion; premises are traced separately and confer no standing");
      return message(language, "an inference nothing bears on");
    case "UNRESOLVED":
      return message(language, ground.inOpenConflict ? "one side of an open conflict" : "contradicted by citable evidence");
  }
}

/** One step of a claim's trace: an evidence record, whose it is, which procedure yielded it and what that procedure was for. */
export interface TraceStep {
  readonly evidence: Evidence;
  readonly party: Party;
  readonly stance: "SUPPORTS" | "CONTRADICTS";
  readonly licence: string;
  readonly procedures: readonly Procedure[];
}

export interface Trace {
  readonly claim: Claim;
  readonly grounding: PropositionGrounding;
  readonly steps: readonly TraceStep[];
  /** Questions the yielding procedures were for, or that the proposition answers. */
  readonly questions: readonly Question[];
  readonly premises?: readonly Trace[];
}

/**
 * The chain from an answer claim back to what it rests on:
 * claim -> proposition -> evidence (with its party and licence) -> the
 * procedure that yielded it -> the question the procedure was for. An
 * engineering artefact, richer than what a reader is shown.
 */
export function traceOf(inquiry: Inquiry, claim: Claim): Trace {
  const grounding = groundingOf(inquiry, claim.proposition);
  const licenceOf = new Map<string, string>();
  for (const [licence, ids] of Object.entries(grounding.standing.supports)) for (const id of ids) licenceOf.set(id, licence);
  const steps: TraceStep[] = [];
  const questionIds = new Set<string>();
  for (const bearing of inquiry.model.bearings) {
    if (bearing.proposition !== claim.proposition) continue;
    const evidence = inquiry.model.evidence.get(bearing.evidence);
    if (evidence === undefined) continue;
    const procedures = inquiry.yields.filter((entry) => entry.evidence === bearing.evidence).map((entry) => inquiry.procedures.find((procedure) => procedure.id === entry.procedure)).filter((procedure): procedure is Procedure => procedure !== undefined);
    for (const procedure of procedures) if (procedure.referent === "question") questionIds.add(procedure.for);
    steps.push({
      evidence,
      party: partyOf(inquiry, bearing.evidence),
      stance: bearing.stance,
      licence: licenceOf.get(bearing.evidence) ?? (bearing.stance === "CONTRADICTS" ? "contradicts" : "declares"),
      procedures,
    });
  }
  for (const question of inquiry.questions) if (question.answeredBy === claim.proposition) questionIds.add(question.id);
  const questions = inquiry.questions.filter((question) => questionIds.has(question.id));
  const analysis = inquiry.analyses?.find(entry => entry.proposition === claim.proposition);
  const premises = analysis?.premises.map(id => traceOf(inquiry, { proposition: id, text: inquiryPhrase(inquiry.model, inquiry.model.propositions.get(id)!, inquiry.language?.canonical) }));
  return { claim, grounding, steps, questions, ...(premises === undefined ? {} : { premises }) };
}

/** Questions no proposition answers yet. Derived, never stored. */
export function openQuestions(inquiry: Inquiry): readonly Question[] {
  return inquiry.questions.filter((question) => question.answeredBy === undefined);
}

/**
 * Procedures whose reason has gone: for a question since answered, or to
 * test a proposition since contradicted. Correction step 4 of the method:
 * a plan is invalidated by what the model now holds, and the machinery
 * says which entries, so nothing is re-run out of habit.
 */
export function supersededProcedures(inquiry: Inquiry, language: LanguageCode = "en"): readonly { readonly procedure: Procedure; readonly because: string }[] {
  const out: { procedure: Procedure; because: string }[] = [];
  for (const procedure of inquiry.procedures) {
    if (procedure.referent === "question") {
      const question = inquiry.questions.find((entry) => entry.id === procedure.for);
      if (question?.answeredBy !== undefined) out.push({ procedure, because: message(language, "question {0} is answered by {1}", question.id, question.answeredBy) });
    } else if (procedure.purpose === "TEST") {
      const grade = standing(inquiry.model, procedure.for);
      if (grade.summary === "CONTRADICTED") out.push({ procedure, because: message(language, "{0} is contradicted by {1}", procedure.for, grade.contradicts.join(", ")) });
    }
  }
  return out;
}

/** The digest of the whole inquiry: model, scopes, questions, procedures, yields and answer. What a rendered document names. */
export function inquiryDigest(inquiry: Inquiry): string {
  return `sha256:${sha256Hex(
    canonical({
      ...(inquiry.language === undefined ? {} : { language: inquiry.language }),
      question: inquiry.question,
      parties: inquiry.parties,
      concepts: inquiry.model.concepts,
      propositions: inquiry.model.propositions,
      evidence: inquiry.model.evidence,
      bearings: inquiry.model.bearings,
      conflicts: inquiry.model.conflicts,
      resolutions: inquiry.model.resolutions,
      acceptances: inquiry.model.acceptances,
      scopes: inquiry.scopes,
      questions: inquiry.questions,
      procedures: inquiry.procedures,
      yields: inquiry.yields,
      answer: inquiry.answer,
      ...(inquiry.analyses === undefined ? {} : { analyses: inquiry.analyses }),
    }),
  )}`;
}
