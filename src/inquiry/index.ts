/**
 * Semantic inquiry: a question about a target Semantic Core has never seen,
 * answered from evidence with its provenance kept apart.
 *
 *   question / scope + asker's facts
 *     -> working model (the reconnaissance model, scoped DOMAIN or TARGET)  (inquiry.ts)
 *     -> procedures with a purpose -> yields -> evidence from the target
 *     -> answer claims, each grounded; trace from claim to question
 *     -> one document                                                      (document.ts)
 *
 * Two entry points share it: `rag` (retrieval over an independent corpus)
 * and `audit` (examination of supplied material against expectations). The
 * shared method is `.agents/skills/inquiry/method.md`.
 *
 * Imports the kernel, the reconnaissance model and presentation; nothing
 * imports it.
 */

export type {
  Analysis,
  Claim,
  ClaimInput,
  Grounding,
  Inquiry,
  InquiryInput,
  Parties,
  Party,
  Procedure,
  ProcedureInput,
  PropositionGrounding,
  Purpose,
  Question,
  QuestionInput,
  ReferentKind,
  Scope,
  Trace,
  TraceStep,
  Yield,
  YieldInput,
} from "./inquiry.js";
export {
  ATTRIBUTIONS,
  GROUNDINGS,
  PARTIES,
  PURPOSES,
  REFERENTS,
  REFERENT_KINDS,
  SCOPES,
  buildInquiry,
  describeGrounding,
  groundingOf,
  inquiryDigest,
  needsQualifier,
  openQuestions,
  partyOf,
  supersededProcedures,
  traceOf,
} from "./inquiry.js";

export { inquiryDocument } from "./document.js";

export { LANGUAGE_CODES, QUALIFICATIONS, qualifiedClaimText } from "./language.js";
export type { InquiryLanguage, LanguageCode, Qualification } from "./language.js";
