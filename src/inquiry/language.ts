import { phrase } from "../reconnaissance/model.js";
import type { Proposition, Relation, WorkingModel } from "../reconnaissance/model.js";
/** Language is policy, not evidence. These closed configurations cannot grant standing. */
export const LANGUAGE_CODES = ["en", "sl"] as const;
export type LanguageCode = (typeof LANGUAGE_CODES)[number];
export interface InquiryLanguage {
  readonly canonical: LanguageCode;
  readonly presentation: LanguageCode;
}
export const QUALIFICATIONS = ["NOT_ESTABLISHED", "DISPUTED", "REPORTED", "TENTATIVE", "INFERRED_FROM_SEARCH", "INFERRED_FROM_EVIDENCE", "ANALYST_INFERENCE"] as const;
export type Qualification = (typeof QUALIFICATIONS)[number];

// A qualification is an answer speech act, never an authored standing.
// The complete sentence encloses the exact proposition; neither a substring
// nor an arbitrary user-supplied dictionary can make a sentence qualify.
const EN = Object.freeze({
  ANALYST_INFERENCE: (p: string) => `The analyst infers the proposition “${p}” from the recorded premises; the reasoning is not mechanically verified.`,
  INFERRED_FROM_EVIDENCE: (p: string) => `The proposition “${p}” is inferred from the recorded evidence, not independently verified.`,
  INFERRED_FROM_SEARCH: (p: string) => `The proposition “${p}” is inferred from a bounded search, not independently verified.`,
  NOT_ESTABLISHED: (p: string) => `It is not established that the proposition “${p}” holds.`,
  DISPUTED: (p: string) => `The proposition “${p}” is disputed; the evidence does not settle it.`,
  REPORTED: (p: string) => `The proposition “${p}” is reported, not independently established.`,
  TENTATIVE: (p: string) => `The proposition “${p}” is only suggested, not established.`,
});
const SL: typeof EN = Object.freeze({
  ANALYST_INFERENCE: (p: string) => `Analitik iz zabeleženih premis sklepa, da trditev »${p}« drži; sklepanje ni strojno preverjeno.`,
  INFERRED_FROM_EVIDENCE: (p: string) => `Trditev »${p}« je izpeljana iz zabeleženih dokazov, ne neodvisno preverjena.`,
  INFERRED_FROM_SEARCH: (p: string) => `Trditev »${p}« je izpeljana iz omejenega pregleda, ne neodvisno preverjena.`,
  NOT_ESTABLISHED: (p: string) => `Za trditev »${p}« ni ugotovljeno, da drži.`,
  DISPUTED: (p: string) => `Trditev »${p}« je sporna; dokazi je ne razrešijo.`,
  REPORTED: (p: string) => `Trditev »${p}« je navedena, ni pa neodvisno ugotovljena.`,
  TENTATIVE: (p: string) => `Trditev »${p}« je zgolj nakazana, ni pa ugotovljena.`,
});
const CONFIGURATIONS = Object.freeze({ en: EN, sl: SL });

/** Separate presentation: the proposition is never grammatically rewritten. */
export function qualificationLabel(language: LanguageCode, qualification: Qualification): string {
  if (!QUALIFICATIONS.includes(qualification)) throw new Error(`Unknown answer qualification "${String(qualification)}"`);
  const labels = {
    en: { NOT_ESTABLISHED: "It is not established that the proposition holds.", DISPUTED: "The proposition is disputed; the evidence does not settle it.", REPORTED: "The proposition is reported, not independently established.", TENTATIVE: "The proposition is only suggested, not established." },
    sl: { NOT_ESTABLISHED: "Ni ugotovljeno, da trditev drži.", DISPUTED: "Trditev je sporna; dokazi je ne razrešijo.", REPORTED: "Trditev je navedena, ni pa neodvisno ugotovljena.", TENTATIVE: "Trditev je zgolj nakazana, ni pa ugotovljena." },
  };
  if (qualification === "ANALYST_INFERENCE") return languageCode(language) === "sl" ? "Analitični sklep iz zabeleženih premis; sklepanje ni strojno preverjeno." : "Analyst inference from recorded premises; the reasoning is not mechanically verified.";
  if (qualification === "INFERRED_FROM_SEARCH") return languageCode(language) === "sl" ? "Izpeljano iz omejenega pregleda, ne neodvisno preverjeno." : "Inferred from a bounded search, not independently verified.";
  if (qualification === "INFERRED_FROM_EVIDENCE") return languageCode(language) === "sl" ? "Izpeljano iz zabeleženih dokazov, ne neodvisno preverjeno." : "Inferred from the recorded evidence, not independently verified.";
  return labels[languageCode(language)][qualification];
}

export function languageCode(value: unknown): LanguageCode {
  if (value === "en" || value === "sl") return value;
  throw new Error(`Unsupported inquiry language "${String(value)}"; supported: ${LANGUAGE_CODES.join(", ")}. No language fallback is performed.`);
}

export function inquiryLanguage(value: unknown): InquiryLanguage | undefined {
  if (value === undefined) return undefined; // historical English contract
  if (value === null || typeof value !== "object" || Array.isArray(value)) throw new Error("Inquiry language must name canonical and presentation languages");
  if (Object.keys(value).some(key => key !== "canonical" && key !== "presentation")) throw new Error("Inquiry language accepts only canonical and presentation codes; custom qualifier words are not supported");
  if (!("canonical" in value) || !("presentation" in value)) throw new Error("Inquiry language must name both canonical and presentation languages");
  return Object.freeze({ canonical: languageCode(value.canonical), presentation: languageCode(value.presentation) });
}

export function qualifiedClaimText(language: LanguageCode, qualification: Qualification, proposition: string): string {
  const configuration = CONFIGURATIONS[languageCode(language)];
  if (!QUALIFICATIONS.includes(qualification)) throw new Error(`Unknown answer qualification "${String(qualification)}"`);
  return configuration[qualification](proposition);
}

const SLOVENIAN_RELATIONS: Readonly<Record<Relation, string>> = Object.freeze({
  ENABLES: "omogoča", TRIGGERS: "sproži", REQUIRES: "zahteva", GOVERNS: "ureja",
  RECORDS_IN: "se zabeleži v", READS: "bere", TRANSITIONS_TO: "lahko preide v", FORBIDS: "prepoveduje", HAS: "ima",
});
/** Explicit policies preserve relationship cardinality; omitted policy keeps legacy phrasing. */
export function inquiryPhrase(model: WorkingModel, proposition: Proposition, language?: LanguageCode): string {
  if (language === undefined || proposition.kind === "STATEMENT") return phrase(model, proposition);
  const wording = language === "en" ? phrase(model, proposition)
    : `»${model.concepts.get(proposition.from)?.name ?? proposition.from}« — ${SLOVENIAN_RELATIONS[proposition.relation]} — »${model.concepts.get(proposition.to)?.name ?? proposition.to}«`;
  if (proposition.cardinality === undefined) return wording;
  const countLabel = language === "en" ? "target instances per source instance" : "število ciljnih primerkov na izvorni primerek";
  return `${wording} [${countLabel}: ${proposition.cardinality}]`;
}
