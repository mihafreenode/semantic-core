/**
 * The stage 1 witness world, reduced to what the stage 2 fixtures read.
 *
 * Synthetic and public by construction: two fictional organisations
 * (Halden Payments, a payment institution; Meridian Grid Services IT, its
 * hosting provider) and one agreement between them, G-2031, as recorded in
 * docs/normative-sources-as-semantic-models-2026-09-24.md, section 8, and
 * encoded under the current model in the stage 1 workspace. Canonical facts
 * are TARGET propositions about instances; what a source expects is a DOMAIN
 * proposition borne on by knowledge. Nothing here is a pack: the fixtures
 * exercise the machinery, not a regime.
 */

import type { AcceptanceInput, BearingInput, ConceptInput, EvidenceInput, PropositionInput, WorkingModelInput } from "../../src/reconnaissance/model.js";
import { buildWorkingModel } from "../../src/reconnaissance/model.js";
import type { Reading, Scope } from "../../src/normative/index.js";

const AT = "2026-09-10T09:00:00Z";
const reviewer = (id: string, kind: EvidenceInput["kind"], anchor: string, excerpt: string, extra: Partial<EvidenceInput> = {}): EvidenceInput => ({
  id,
  kind,
  anchor,
  provenance: { source: "reviewer/Person/reviewer", method: "OBSERVED", capturedAt: AT },
  excerpt,
  ...extra,
});
const supplied = (id: string, kind: EvidenceInput["kind"], anchor: string, source: string, excerpt: string): EvidenceInput => ({
  id,
  kind,
  anchor,
  provenance: { source, method: "SUPPLIED", capturedAt: AT },
  excerpt,
});
const knowledge = (id: string, anchor: string, excerpt: string): EvidenceInput => ({
  id,
  kind: "DOCUMENTATION",
  anchor,
  revision: "OJ text, retrieved 2026-09-24",
  provenance: { source: "knowledge/Repository/semantic-core", method: "EXTRACTED", capturedAt: "2026-09-24T12:00:00Z" },
  excerpt,
});
const statement = (id: string, text: string, about: string[]): PropositionInput => ({ id, kind: "STATEMENT", statement: text, about });

export const ARRANGEMENTS = ["w.G2031", ...Array.from({ length: 11 }, (_, i) => `w.Arr${String(i + 2).padStart(2, "0")}`)];

const TARGET: PropositionInput[] = [
  statement("T01", "Halden Payments is authorised as a payment institution by its home competent authority.", ["w.Halden"]),
  statement("T04", "G-2031 grants Halden unrestricted rights of access, inspection and audit over Meridian IT.", ["w.G2031"]),
  statement("T05", "G-2031 contains an exit strategy with a transition period.", ["w.G2031"]),
  statement("T07A", "G-2031 requires Meridian IT to obtain Halden's written authorisation before engaging another processor.", ["w.G2031"]),
  statement("T-OTHER-ACT", "Another legal act binding Meridian IT requires Halden's written authorisation before another processor is engaged under G-2031.", ["w.MeridianIT", "w.G2031"]),
  statement("T08", "Halden's function register classifies payment initiation, which the customer app supports, as a critical or important function.", ["w.Halden", "w.CustomerApp"]),
  statement("T15", "Halden tested the resilience of the customer app's hosting.", ["w.CustomerApp"]),
  statement("T16", "The fraud model's logs are kept for ninety days.", ["w.FraudLogs"]),
  statement("T-LOGS-WRITTEN", "The fraud model writes a log entry for every scoring decision.", ["w.FraudLogs"]),
  statement("T-LOGS-1Y", "The fraud model's logs are kept for at least one year.", ["w.FraudLogs"]),
  statement("T17", "Halden's register of ICT contractual arrangements lists twelve arrangements.", ["w.Register", "w.Halden"]),
  statement("T-REGISTER-COMPLETE", "Halden's register lists every ICT contractual arrangement Halden has.", ["w.Register", "w.Halden"]),
  statement("T-REGISTER-MAINTAINED", "Halden's register of ICT contractual arrangements is maintained and up to date.", ["w.Register", "w.Halden"]),
  statement("T26", "Halden is not a payment institution exempted under Directive (EU) 2015/2366.", ["w.Halden"]),
  statement("T-NOT-EXCLUDED", "No exclusion in DORA Article 2(3) or 2(4) applies to Halden.", ["w.Halden"]),
  statement("T-IDENTIFIED", "Halden is identified as an essential or important entity under national rules transposing NIS 2.", ["w.Halden"]),
  statement("T-RETENTION-POLICY", "Halden's security logging policy sets a retention period of one year.", ["w.Halden"]),
  statement("T-RETENTION-STANDARD", "Halden's 2025 logging standard sets a retention period of six months.", ["w.Halden"]),
  statement("T-MANUFACTURES", "Halden places a product with digital elements on the Union market.", ["w.Halden"]),
  statement("T-EXEMPT-30-5", "The conditions of GDPR Article 30(5) all hold for Halden.", ["w.Halden"]),
  /** A relationship between two things a population may list: G-2031 governs the hosting of the customer app. */
  { id: "T-G2031-GOVERNS-APP", kind: "RELATIONSHIP", from: "w.G2031", relation: "GOVERNS", to: "w.CustomerApp" },
];

const DOMAIN: PropositionInput[] = [
  statement("D-30-3-E", "An arrangement supporting a critical or important function grants unrestricted rights of access, inspection and audit.", ["dora.Regulation"]),
  statement("D-30-3-F", "An arrangement supporting a critical or important function contains an exit strategy with a transition period.", ["dora.Regulation"]),
  statement("D-24-6", "A financial entity ensures at least yearly that systems supporting critical or important functions are tested.", ["dora.Regulation"]),
  statement("D-28-3", "A financial entity maintains and updates a register of information on all its ICT contractual arrangements.", ["dora.Regulation"]),
  statement("D-19", "A financial entity reports major ICT-related incidents to the competent authority.", ["dora.Regulation"]),
  statement("N-23", "An essential or important entity reports significant incidents to its CSIRT or competent authority.", ["nis2.Directive"]),
  statement("D-SECTOR-ACT", "For entities identified under NIS 2, DORA is a sector-specific act for the purposes of NIS 2 Article 4.", ["dora.Regulation", "nis2.Directive"]),
  statement("G-28-3-D", "Processing by a processor is governed by a contract or other legal act requiring authorisation before another processor is engaged.", ["gdpr.Regulation"]),
  statement("G-30-1", "A controller maintains a record of processing activities.", ["gdpr.Regulation"]),
  statement("S-AU-11", "Audit records are retained for an organisation-defined period.", ["sp80053.Catalog"]),
  statement("CR-13-3", "A manufacturer keeps the product's cybersecurity risk assessment updated during the support period.", ["cra.Regulation"]),
];

const EVIDENCE: EvidenceInput[] = [
  reviewer("E-AUTH-REG", "OBSERVATION", "authority/Register/payment-institutions", "Halden Payments, payment institution, licence PI-0417."),
  reviewer("E-CL14", "OBSERVATION", "halden/Contract/G-2031.cl14", "The Customer, its auditors and any competent authority have unrestricted rights of access, inspection and audit."),
  reviewer("E-SEARCH-EXIT", "SEARCH", "halden/Search/G-2031-exit", "No clause on exit, transition or migration.", { enumeration: { set: "the 22 clauses and 3 schedules of G-2031", by: "TEXT" } }),
  reviewer("E-SEARCH-DPA", "SEARCH", "halden/Search/G-2031-processor", "No term on engaging another processor.", { enumeration: { set: "the 22 clauses and 3 schedules of G-2031", by: "TEXT" } }),
  supplied("E-FUNC-REG", "DOCUMENTATION", "halden/Register/functions", "halden/Person/cro", "Critical or important: payment initiation (customer app)."),
  reviewer("E-TEST-REPORT", "OBSERVATION", "halden/TestReport/hosting-2025-10-02", "Failover test executed 2 October 2025 by an external tester.", { revision: "2025-10-02" }),
  reviewer("E-LOG-SAMPLE", "OBSERVATION", "halden/LogSample/fraud-scoring-2026-09-10", "One entry per scoring decision in a sample of 200 decisions."),
  reviewer("E-LOGCFG", "SCHEMA", "halden/Config/fraud-log-retention", "retention_days: 90"),
  reviewer("E-RI-REG", "OBSERVATION", "halden/Register/ict-arrangements", "Entity-level register, 12 rows; G-2031 is row 4.", { revision: "2026-06" }),
  reviewer("E-RI-REG-JAN", "OBSERVATION", "halden/Register/ict-arrangements-extract-2026-01", "Register extract dated 15 January 2026, 11 rows.", { revision: "2026-01-15" }),
  reviewer("E-RI-REG-JUN", "OBSERVATION", "halden/Register/ict-arrangements-extract-2026-06", "Register extract dated 20 June 2026, 12 rows.", { revision: "2026-06-20" }),
  supplied("E-CRO-STATEMENT", "DOCUMENTATION", "halden/Memo/register-completeness", "halden/Person/cro", "The register covers every ICT arrangement of the entity."),
  supplied("E-CO", "TESTIMONY", "halden/Interview/compliance-officer", "halden/Person/compliance-officer", "We are a fully authorised payment institution, not an exempted one."),
  supplied("E-POLICY", "DOCUMENTATION", "halden/Policy/security-logging-v3", "halden/Person/ciso", "Security logs are retained for one year."),
  supplied("E-STD-2025", "DOCUMENTATION", "halden/Standard/logging-2025", "halden/Person/ciso", "Logs are retained for six months."),
  reviewer("E-SEARCH-PRODUCTS", "SEARCH", "halden/Search/product-catalogue", "No hardware or software product offered for sale.", { enumeration: { set: "Halden's published product and service catalogue, 2026", by: "TEXT" } }),
  knowledge("K-30-3", "knowledge/Provision/dora-30-3", "The contractual arrangements on the use of ICT services supporting critical or important functions shall include"),
  knowledge("K-24-6", "knowledge/Provision/dora-24-6", "shall ensure, at least yearly, that appropriate tests are conducted"),
  knowledge("K-28-3", "knowledge/Provision/dora-28-3", "maintain and update ... a register of information"),
  knowledge("K-19-1", "knowledge/Provision/dora-19-1", "Financial entities shall report major ICT-related incidents"),
  knowledge("K-N-23", "knowledge/Section/nis2-directive-2022-2555-source-summary-23", "an early warning ... within 24 hours of becoming aware"),
  knowledge("K-1-2", "knowledge/Provision/dora-1-2", "this Regulation shall be considered a sector-specific Union legal act"),
  knowledge("K-G-28-3", "knowledge/Provision/gdpr-28-3", "governed by a contract or other legal act"),
  knowledge("K-G-30-1", "knowledge/Provision/gdpr-30-1", "shall maintain a record of processing activities"),
  knowledge("K-AU-11", "knowledge/Control/sp800-53r5-au-11", "a time period to retain audit records ... is defined"),
  knowledge("K-CR-13", "knowledge/Section/cyber-resilience-act-2024-2847-source-summary", "kept updated during the support period"),
];

const BEARINGS: BearingInput[] = [
  { evidence: "E-AUTH-REG", proposition: "T01", stance: "SUPPORTS" },
  { evidence: "E-CL14", proposition: "T04", stance: "SUPPORTS" },
  { evidence: "E-CL14", proposition: "T-G2031-GOVERNS-APP", stance: "SUPPORTS" },
  { evidence: "E-SEARCH-EXIT", proposition: "T05", stance: "CONTRADICTS" },
  { evidence: "E-SEARCH-DPA", proposition: "T07A", stance: "CONTRADICTS" },
  { evidence: "E-FUNC-REG", proposition: "T08", stance: "SUPPORTS" },
  { evidence: "E-TEST-REPORT", proposition: "T15", stance: "SUPPORTS" },
  { evidence: "E-LOG-SAMPLE", proposition: "T-LOGS-WRITTEN", stance: "SUPPORTS" },
  { evidence: "E-LOGCFG", proposition: "T16", stance: "SUPPORTS" },
  { evidence: "E-LOGCFG", proposition: "T-LOGS-1Y", stance: "CONTRADICTS" },
  { evidence: "E-RI-REG", proposition: "T17", stance: "SUPPORTS" },
  { evidence: "E-RI-REG-JAN", proposition: "T-REGISTER-MAINTAINED", stance: "SUPPORTS" },
  { evidence: "E-RI-REG-JUN", proposition: "T-REGISTER-MAINTAINED", stance: "SUPPORTS" },
  { evidence: "E-CRO-STATEMENT", proposition: "T-REGISTER-COMPLETE", stance: "SUPPORTS" },
  { evidence: "E-CO", proposition: "T26", stance: "SUPPORTS" },
  { evidence: "E-POLICY", proposition: "T-RETENTION-POLICY", stance: "SUPPORTS" },
  { evidence: "E-STD-2025", proposition: "T-RETENTION-STANDARD", stance: "SUPPORTS" },
  { evidence: "E-SEARCH-PRODUCTS", proposition: "T-MANUFACTURES", stance: "CONTRADICTS" },
  { evidence: "K-30-3", proposition: "D-30-3-E", stance: "SUPPORTS" },
  { evidence: "K-30-3", proposition: "D-30-3-F", stance: "SUPPORTS" },
  { evidence: "K-24-6", proposition: "D-24-6", stance: "SUPPORTS" },
  { evidence: "K-28-3", proposition: "D-28-3", stance: "SUPPORTS" },
  { evidence: "K-19-1", proposition: "D-19", stance: "SUPPORTS" },
  { evidence: "K-N-23", proposition: "N-23", stance: "SUPPORTS" },
  { evidence: "K-1-2", proposition: "D-SECTOR-ACT", stance: "SUPPORTS" },
  { evidence: "K-G-28-3", proposition: "G-28-3-D", stance: "SUPPORTS" },
  { evidence: "K-G-30-1", proposition: "G-30-1", stance: "SUPPORTS" },
  { evidence: "K-AU-11", proposition: "S-AU-11", stance: "SUPPORTS" },
  { evidence: "K-CR-13", proposition: "CR-13-3", stance: "SUPPORTS" },
];

const CONCEPTS: ConceptInput[] = [
  "w.Halden", "w.MeridianIT", "w.CustomerApp", "w.FraudLogs", "w.Register", ...ARRANGEMENTS,
].map((id): ConceptInput => ({ id, name: id.slice(2), kind: "ENTITY" })).concat(
  ["dora.Regulation", "nis2.Directive", "gdpr.Regulation", "sp80053.Catalog", "cra.Regulation"].map((id): ConceptInput => ({ id, name: id, kind: "RULE" })),
);

export interface WorldChanges {
  readonly acceptances?: readonly AcceptanceInput[];
  readonly bearings?: readonly BearingInput[];
  readonly evidence?: readonly EvidenceInput[];
  /** Fields to change on an existing evidence record, by id: the same record read at another revision. */
  readonly revise?: Readonly<Record<string, Partial<EvidenceInput>>>;
}

export function worldInput(changes: WorldChanges = {}): WorkingModelInput {
  return {
    concepts: CONCEPTS,
    propositions: [...TARGET, ...DOMAIN],
    evidence: [...EVIDENCE.map((e) => ({ ...e, ...(changes.revise?.[e.id] ?? {}) })), ...(changes.evidence ?? [])],
    bearings: [...BEARINGS, ...(changes.bearings ?? [])],
    acceptances: [...(changes.acceptances ?? [])],
  };
}

export function reading(changes: WorldChanges = {}): Reading {
  const scopes = new Map<string, Scope>();
  for (const p of TARGET) scopes.set(p.id, "TARGET");
  for (const p of DOMAIN) scopes.set(p.id, "DOMAIN");
  return { model: buildWorkingModel(worldInput(changes)), scopes };
}

export const accept = (proposition: string, source: string): AcceptanceInput => ({
  proposition,
  provenance: { source, method: "CONFIRMED", capturedAt: "2026-09-20T10:00:00Z" },
});

const edition = { dora: "OJ L 333 2022-12-27", nis2: "OJ L 333 2022-12-27", gdpr: "OJ L 119 2016-05-04", sp: "release 5.2.0", cra: "OJ L 2024-11-20" };

export const EXPECTATIONS = {
  dora303e: { proposition: "D-30-3-E", provision: { source: "dora-2022-2554", edition: edition.dora, point: "30(3)(e)" }, matter: "ict-contract-audit-rights" },
  dora303f: { proposition: "D-30-3-F", provision: { source: "dora-2022-2554", edition: edition.dora, point: "30(3)(f)" }, matter: "ict-contract-exit" },
  dora246: { proposition: "D-24-6", provision: { source: "dora-2022-2554", edition: edition.dora, point: "24(6)" }, matter: "resilience-testing" },
  dora283: { proposition: "D-28-3", provision: { source: "dora-2022-2554", edition: edition.dora, point: "28(3)" }, matter: "ict-arrangement-register" },
  dora19: { proposition: "D-19", provision: { source: "dora-2022-2554", edition: edition.dora, point: "19(1)" }, matter: "incident-reporting" },
  nis23: { proposition: "N-23", provision: { source: "nis2-directive-2022-2555", edition: edition.nis2, point: "23(4)" }, matter: "incident-reporting" },
  gdpr283d: { proposition: "G-28-3-D", provision: { source: "gdpr-2016-679", edition: edition.gdpr, point: "28(3)(d)" }, matter: "processor-sub-processing" },
  gdpr301: { proposition: "G-30-1", provision: { source: "gdpr-2016-679", edition: edition.gdpr, point: "30(1)" }, matter: "processing-record" },
  au11: { proposition: "S-AU-11", provision: { source: "nist-sp-800-53-r5", edition: edition.sp, point: "AU-11" }, matter: "audit-record-retention", parameters: ["retention-period"] },
  cra133: { proposition: "CR-13-3", provision: { source: "cyber-resilience-act-2024-2847", edition: edition.cra, point: "13(3)" }, matter: "product-risk-assessment", inForce: { start: "2027-12-11T00:00:00Z" } },
} as const;

export const key = (e: { provision: { source: string; edition: string; point: string } }): string => `${e.provision.source}@${e.provision.edition}#${e.provision.point}`;

/** The DORA conditions of section 8, Example A: authorised, not exempted, not excluded. */
export const DORA_CONDITIONS = [
  { proposition: "T01" },
  { proposition: "T26", settlers: ["counsel/Person/*"] },
  { proposition: "T-NOT-EXCLUDED", settlers: ["counsel/Person/*"] },
] as const;

export const MOMENT = "2026-09-24T12:00:00Z";
