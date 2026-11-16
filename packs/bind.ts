/**
 * Packs as data, bound to a world and read through the frozen normative
 * machinery. Stage 3 of docs/normative-sources-as-semantic-models-2026-09-24.md,
 * first checkpoint: docs/normative-sources-stage-3-checkpoint-2026-09-25.md.
 *
 *   one world (TARGET propositions, evidence, bearings, acceptances)
 *     +
 *   one or more packs (DOMAIN propositions, knowledge evidence, expectation
 *   payloads, condition and requirement templates, relations)
 *     +
 *   a case (which template slot names which world proposition)
 *     ->
 *   evaluations, by `evaluate` of src/normative and by nothing here
 *
 * This file computes nothing semantic. It reads JSON, refuses what is
 * malformed with a sentence, concatenates a world and the packs into one
 * reading (world propositions are TARGET, pack propositions are DOMAIN),
 * turns a pack's expectations into expectation payloads keyed by the pack's
 * catalog source and edition, and turns a case's bindings into evaluation
 * requests by replacing slot names with proposition ids and `{system}` in a
 * settler with the case's system. A relation a pack holds is passed only when
 * every expectation it names is among the composed ones and is named as
 * withheld otherwise, so that a pack stands alone and a relation between two
 * packs is read only when both are read. Every reading, refusal and closure is the
 * frozen module's. No regime is named here; a pack that needed code of its
 * own would be a pack hiding a gap.
 *
 * What a pack may not contain is refused here where it can be: a concept
 * that is not a RULE, a proposition about anything but the pack's own rule
 * concepts, evidence anchored anywhere but under `knowledge/`, and a quote
 * over twenty-five words. What a pack must carry is required: a catalog
 * source, an edition, a retrieval date and method, a standpoint, and for
 * every expectation a provision point, a proposition, a matter, a quote, an
 * interpretation, a classification and at least one condition.
 *
 * Imports the reconnaissance factory and the normative module; nothing in
 * src/ imports this.
 */

import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import type { AcceptanceInput, BearingInput, ConceptInput, EvidenceInput, PropositionInput, WorkingModelInput } from "../src/reconnaissance/model.js";
import { buildWorkingModel } from "../src/reconnaissance/model.js";
import type { ConditionInput, EvaluationRequest, Evaluation, ExpectationInput, NormativeInput, PeriodInput, Reading, RelationInput, Scope, TermInput } from "../src/normative/index.js";
import { evaluate, provisionKey } from "../src/normative/index.js";

export const PACKS_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)));

export const CLASSIFICATIONS = ["CLEAN", "CLEAN_WITH_QUALIFICATION", "KNOWN_LIMITATION", "NEW_GAP"] as const;
export type Classification = (typeof CLASSIFICATIONS)[number];

// -- shapes ---------------------------------------------------------------------------

export interface ConditionTemplate {
  readonly sense?: "IF" | "UNLESS" | undefined;
  /** `system/type/id`, `*` allowed as the id; `{system}` is replaced by the case's system. */
  readonly settlers?: readonly string[] | undefined;
  readonly basis: string;
  readonly shape: string;
}

export interface LeafTemplate {
  readonly shape: string;
  readonly basis: string;
  readonly evidence: string;
}

export interface PackExpectation {
  readonly point: string;
  readonly proposition: string;
  readonly matter: string;
  readonly subject: string;
  readonly quote: { readonly point: string; readonly text: string };
  readonly interpretation: string;
  readonly classification: Classification;
  readonly conditions: readonly string[];
  readonly requirement?: { readonly term: TermInput; readonly leaves: Readonly<Record<string, LeafTemplate>> } | undefined;
  readonly population?:
    | {
        readonly members: string;
        readonly requirement: TermInput;
        readonly leaves: Readonly<Record<string, LeafTemplate>>;
        readonly enumeratedBy: string;
        readonly completeness: string;
        readonly basis: string;
      }
    | undefined;
  readonly time?: { readonly mode: "WITHIN" | "THROUGHOUT"; readonly rule: string; readonly basis: string } | undefined;
  readonly parameters?: readonly { readonly name: string; readonly basis: string; readonly boundBy: string }[] | undefined;
  readonly inForce?: PeriodInput | undefined;
  readonly qualifications?: readonly string[] | undefined;
}

/**
 * A relation as a pack holds it: its ends are provision keys, which may be
 * another pack's, and a PREVAILS relation's conditions are names of the
 * pack's condition templates, bound by the case as an expectation's are.
 */
export type RelationTemplate =
  | {
      readonly id: string;
      readonly kind: "PREVAILS";
      readonly prevails: string;
      readonly over: string;
      readonly proposition: string;
      readonly source: { readonly ref: string; readonly edition: string };
      readonly conditions?: readonly string[] | undefined;
      readonly settlers?: readonly string[] | undefined;
      readonly inForce?: PeriodInput | undefined;
      readonly basis: string;
      readonly interpretation: string;
    }
  | {
      readonly id: string;
      readonly kind: "SPECIFIES";
      readonly expectation: string;
      readonly parameter: string;
      readonly value: string;
      readonly proposition: string;
      readonly source: { readonly ref: string; readonly edition: string };
      readonly inForce?: PeriodInput | undefined;
      readonly basis: string;
      readonly interpretation: string;
    };

export interface Pack {
  readonly id: string;
  readonly title: string;
  /** `catalog` is the source id the provision keys carry; `catalogNote` says, where no catalog entry exists under it, which entry records the act. */
  readonly source: { readonly catalog: string; readonly catalogNote?: string | undefined; readonly edition: string; readonly instrument: string; readonly identifier: string; readonly url: string; readonly licence: string };
  readonly retrieval: { readonly date: string; readonly method: string; readonly notRead?: string | undefined };
  readonly standpoint: string;
  readonly concepts: readonly ConceptInput[];
  readonly propositions: readonly PropositionInput[];
  readonly evidence: readonly EvidenceInput[];
  readonly bearings: readonly BearingInput[];
  readonly conditionTemplates: Readonly<Record<string, ConditionTemplate>>;
  readonly expectations: readonly PackExpectation[];
  readonly relations: readonly RelationTemplate[];
  readonly translations?: readonly unknown[] | undefined;
  readonly observations?: readonly string[] | undefined;
  /** The period of force every expectation of the pack shares unless it names its own. */
  readonly inForce?: PeriodInput | undefined;
}

export interface World {
  readonly about: string;
  readonly family: string;
  readonly concepts: readonly ConceptInput[];
  readonly propositions: readonly PropositionInput[];
  readonly evidence: readonly EvidenceInput[];
  readonly bearings: readonly BearingInput[];
  readonly acceptances?: readonly AcceptanceInput[] | undefined;
}

export interface WorldChanges {
  readonly acceptances?: readonly AcceptanceInput[] | undefined;
  readonly bearings?: readonly BearingInput[] | undefined;
  readonly evidence?: readonly EvidenceInput[] | undefined;
  readonly propositions?: readonly PropositionInput[] | undefined;
}

export interface CaseRequest {
  readonly id: string;
  readonly pack: string;
  /** The expectation's provision point in the pack. */
  readonly expectation: string;
  readonly subject: string;
  readonly at?: string | undefined;
  readonly bind: {
    readonly conditions: Readonly<Record<string, string>>;
    readonly requirement?: Readonly<Record<string, string>> | undefined;
    readonly population?:
      | { readonly members: readonly { readonly member: string; readonly bind?: Readonly<Record<string, string>> | undefined }[]; readonly enumeratedBy: string; readonly completeness: string }
      | undefined;
    readonly time?:
      | { readonly window: { readonly period: PeriodInput; readonly computedBy: string }; readonly observations: readonly { readonly leaf: string; readonly evidence: string; readonly covers: PeriodInput }[] }
      | undefined;
  };
}

export interface Case {
  readonly id: string;
  readonly title: string;
  readonly shows: string;
  readonly packs: readonly string[];
  readonly system: string;
  readonly at: string;
  readonly world?: WorldChanges | undefined;
  readonly requests: readonly CaseRequest[];
  /** relation id -> condition slot -> world proposition, for every composed relation that has conditions. */
  readonly relations?: Readonly<Record<string, Readonly<Record<string, string>>>> | undefined;
  readonly expected?: Readonly<Record<string, unknown>> | undefined;
  readonly refused?: string | undefined;
}

export interface Composition {
  readonly reading: Reading;
  readonly packs: readonly Pack[];
  readonly expectations: readonly ExpectationInput[];
  /** The relations whose every end is among the composed expectations, each with the pack that holds it. */
  readonly relations: readonly { readonly pack: Pack; readonly relation: RelationTemplate }[];
  /** Relations a composed pack holds whose other end is not composed: named, not passed, so that a pack stands alone and a relation between packs is read only when both are read. */
  readonly withheld: readonly { readonly pack: string; readonly relation: string; readonly reason: string }[];
}

// -- loading ----------------------------------------------------------------------------

const SOURCE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;

export function readJson(file: string): unknown {
  return JSON.parse(readFileSync(file, "utf8")) as unknown;
}

function requireString(what: string, value: unknown): string {
  if (typeof value !== "string" || value.trim() === "") throw new Error(`${what} must be a non-empty string`);
  return value;
}

function words(text: string): number {
  return text.trim().split(/\s+/).filter((w) => w !== "").length;
}

function termSlots(term: TermInput): string[] {
  if (typeof term === "string") return [term];
  const node = term as { joint?: readonly TermInput[]; alternative?: readonly TermInput[] };
  return (node.joint ?? node.alternative ?? []).flatMap(termSlots);
}

/** The only way to obtain a checked pack: every field the packs guide requires, and nothing a pack may not hold. */
export function loadPack(id: string): Pack {
  return checkPack(readJson(path.join(PACKS_ROOT, id, "pack.json")), id);
}

export function checkPack(value: unknown, id: string): Pack {
  const raw = value as Pack;
  const what = `Pack "${id}"`;
  if (raw.id !== id) throw new Error(`${what} says its id is "${String(raw.id)}"; a pack's id is its directory`);
  requireString(`${what} title`, raw.title);
  if (raw.source === undefined || typeof raw.source !== "object") throw new Error(`${what} names no source`);
  if (!SOURCE.test(String(raw.source.catalog))) throw new Error(`${what} source.catalog "${String(raw.source.catalog)}" is not a catalog entry id`);
  if (raw.source.catalogNote !== undefined) requireString(`${what} source.catalogNote`, raw.source.catalogNote);
  for (const key of ["edition", "instrument", "identifier", "url", "licence"] as const) requireString(`${what} source.${key}`, raw.source[key]);
  if (raw.retrieval === undefined || typeof raw.retrieval !== "object") throw new Error(`${what} records no retrieval; a pack says what was read, from where, when and how`);
  if (!DATE.test(String(raw.retrieval.date))) throw new Error(`${what} retrieval.date "${String(raw.retrieval.date)}" is not an ISO date`);
  requireString(`${what} retrieval.method`, raw.retrieval.method);
  requireString(`${what} standpoint`, raw.standpoint);
  for (const list of ["concepts", "propositions", "evidence", "bearings", "expectations", "relations"] as const) {
    if (!Array.isArray(raw[list])) throw new Error(`${what} has no ${list} list`);
  }
  if (raw.conditionTemplates === undefined || typeof raw.conditionTemplates !== "object") throw new Error(`${what} has no conditionTemplates`);
  const conceptIds = new Set<string>();
  for (const concept of raw.concepts) {
    if (concept.kind !== "RULE") throw new Error(`${what} concept "${concept.id}" has kind ${concept.kind}; a pack's concepts are the instruments it reads, RULE, and never a party, an agreement or a system`);
    conceptIds.add(concept.id);
  }
  for (const proposition of raw.propositions) {
    const about = proposition.kind === "STATEMENT" ? proposition.about : [proposition.from, proposition.to];
    for (const concept of about) {
      if (!conceptIds.has(concept)) {
        throw new Error(`${what} proposition "${proposition.id}" is about "${concept}", which is not one of the pack's rule concepts; a pack states what a source expects and holds no fact about any organisation`);
      }
    }
  }
  for (const item of raw.evidence) {
    const anchor = typeof item.anchor === "string" ? item.anchor : `${item.anchor.system}/${item.anchor.type}/${item.anchor.id}`;
    if (!anchor.startsWith("knowledge/")) throw new Error(`${what} evidence "${item.id}" is anchored at "${anchor}"; a pack's evidence is knowledge, anchored under knowledge/, never a record about a target`);
    if (item.excerpt !== undefined && words(item.excerpt) > 25) throw new Error(`${what} evidence "${item.id}" quotes ${words(item.excerpt)} words; a quotation stays under twenty-five (catalog/fetch-policy.md, rule 4)`);
  }
  const propositionIds = new Set(raw.propositions.map((p) => p.id));
  const points = new Set<string>();
  for (const e of raw.expectations) {
    const label = `${what} expectation ${String(e.point)}`;
    requireString(`${label} point`, e.point);
    if (points.has(e.point)) throw new Error(`${label} is listed twice`);
    points.add(e.point);
    if (!propositionIds.has(e.proposition)) throw new Error(`${label} reads proposition "${String(e.proposition)}", which the pack does not hold`);
    requireString(`${label} matter`, e.matter);
    requireString(`${label} subject`, e.subject);
    requireString(`${label} interpretation`, e.interpretation);
    if (e.quote === undefined || typeof e.quote !== "object") throw new Error(`${label} carries no quote; a short quotation lets a reader audit the interpretation`);
    requireString(`${label} quote.point`, e.quote.point);
    requireString(`${label} quote.text`, e.quote.text);
    if (words(e.quote.text) > 25) throw new Error(`${label} quotes ${words(e.quote.text)} words; a quotation stays under twenty-five (catalog/fetch-policy.md, rule 4)`);
    if (!CLASSIFICATIONS.includes(e.classification)) throw new Error(`${label} classification "${String(e.classification)}"; one of ${CLASSIFICATIONS.join(", ")}`);
    if (!Array.isArray(e.conditions) || e.conditions.length === 0) throw new Error(`${label} names no condition template; every expectation says under which conditions it applies`);
    for (const slot of e.conditions) if (raw.conditionTemplates[slot] === undefined) throw new Error(`${label} names condition template "${slot}", which the pack does not define`);
    if ((e.requirement === undefined) === (e.population === undefined)) throw new Error(`${label} has ${e.requirement === undefined ? "neither" : "both"} a requirement and a population; exactly one`);
    const leaves = e.requirement?.leaves ?? e.population?.leaves ?? {};
    const term: TermInput | undefined = e.requirement?.term ?? e.population?.requirement;
    for (const slot of term === undefined ? [] : termSlots(term)) {
      if (leaves[slot] === undefined) throw new Error(`${label} term names leaf "${slot}", which its leaves do not describe`);
    }
    if (e.time !== undefined && e.time.mode !== "WITHIN" && e.time.mode !== "THROUGHOUT") throw new Error(`${label} time mode "${String(e.time.mode)}"; WITHIN or THROUGHOUT`);
  }
  const relationIds = new Set<string>();
  for (const r of raw.relations) {
    const label = `${what} relation ${String(r.id)}`;
    requireString(`${label} id`, r.id);
    if (relationIds.has(r.id)) throw new Error(`${label} is listed twice`);
    relationIds.add(r.id);
    if (r.kind !== "PREVAILS" && r.kind !== "SPECIFIES") throw new Error(`${label} has kind "${String((r as { kind: unknown }).kind)}"; PREVAILS or SPECIFIES`);
    if (!propositionIds.has(r.proposition)) throw new Error(`${label} is sourced by proposition "${String(r.proposition)}", which the pack does not hold; a relation is a claim with a source and a standing`);
    if (r.source === undefined || typeof r.source !== "object") throw new Error(`${label} names no source`);
    requireString(`${label} source.ref`, r.source.ref);
    requireString(`${label} source.edition`, r.source.edition);
    requireString(`${label} basis`, r.basis);
    requireString(`${label} interpretation`, r.interpretation);
    if (r.kind === "PREVAILS") {
      for (const slot of r.conditions ?? []) if (raw.conditionTemplates[slot] === undefined) throw new Error(`${label} names condition template "${slot}", which the pack does not define`);
    } else {
      requireString(`${label} parameter`, r.parameter);
      requireString(`${label} value`, r.value);
    }
  }
  return raw;
}

function relationEnds(r: RelationTemplate): readonly string[] {
  return r.kind === "PREVAILS" ? [r.prevails, r.over] : [r.expectation];
}

export function loadWorld(name = "halden"): World {
  const raw = readJson(path.join(PACKS_ROOT, "witness", `${name}.json`)) as World;
  for (const list of ["concepts", "propositions", "evidence", "bearings"] as const) {
    if (!Array.isArray(raw[list])) throw new Error(`World "${name}" has no ${list} list`);
  }
  requireString(`World "${name}" about`, raw.about);
  return raw;
}

/** Every case in a directory: a file holds one case or a list of them, in file order. */
export function loadCases(dir: string): Case[] {
  const ids = new Set<string>();
  return readdirSync(dir)
    .filter((entry) => entry.endsWith(".json"))
    .sort()
    .flatMap((entry) => {
      const raw = readJson(path.join(dir, entry));
      const list = (Array.isArray(raw) ? raw : [raw]) as Case[];
      return list.map((c, index) => {
        const what = `Case ${index + 1} of "${entry}"`;
        requireString(`${what} id`, c.id);
        if (ids.has(c.id)) throw new Error(`${what} repeats id "${c.id}"`);
        ids.add(c.id);
        requireString(`${what} shows`, c.shows);
        requireString(`${what} system`, c.system);
        requireString(`${what} at`, c.at);
        if (!Array.isArray(c.packs) || c.packs.length === 0) throw new Error(`${what} names no pack`);
        if (!Array.isArray(c.requests) || c.requests.length === 0) throw new Error(`${what} has no request`);
        if ((c.expected === undefined) === (c.refused === undefined)) throw new Error(`${what} must carry expected readings or a refusal, and not both`);
        return c;
      });
    });
}

// -- composition ------------------------------------------------------------------------

/** One reading from one world and the packs: world propositions are TARGET, pack propositions DOMAIN. Concatenation, nothing else. */
export function compose(world: World, packs: readonly Pack[], changes: WorldChanges = {}): Composition {
  const seen = new Set<string>();
  for (const pack of packs) {
    if (seen.has(pack.id)) throw new Error(`Pack "${pack.id}" is composed twice`);
    seen.add(pack.id);
  }
  const input: WorkingModelInput = {
    concepts: [...world.concepts, ...packs.flatMap((p) => p.concepts)],
    propositions: [...world.propositions, ...(changes.propositions ?? []), ...packs.flatMap((p) => p.propositions)],
    evidence: [...world.evidence, ...(changes.evidence ?? []), ...packs.flatMap((p) => p.evidence)],
    bearings: [...world.bearings, ...(changes.bearings ?? []), ...packs.flatMap((p) => p.bearings)],
    acceptances: [...(world.acceptances ?? []), ...(changes.acceptances ?? [])],
  };
  const scopes = new Map<string, Scope>();
  for (const p of [...world.propositions, ...(changes.propositions ?? [])]) scopes.set(p.id, "TARGET");
  for (const pack of packs) for (const p of pack.propositions) scopes.set(p.id, "DOMAIN");
  const expectations = packs.flatMap((pack) =>
    pack.expectations.map(
      (e): ExpectationInput => ({
        proposition: e.proposition,
        provision: { source: pack.source.catalog, edition: pack.source.edition, point: e.point },
        matter: e.matter,
        parameters: (e.parameters ?? []).map((p) => p.name),
        inForce: e.inForce ?? pack.inForce,
      }),
    ),
  );
  // A relation is read only where both its ends are read: one whose other end is in a pack not composed is
  // named and withheld, so that a pack stands alone and no pack duplicates a relation another pack holds.
  const keys = new Set(expectations.map((e) => provisionKey(e.provision)));
  const relations: { pack: Pack; relation: RelationTemplate }[] = [];
  const withheld: { pack: string; relation: string; reason: string }[] = [];
  for (const pack of packs) {
    for (const relation of pack.relations) {
      const missing = relationEnds(relation).filter((key) => !keys.has(key));
      if (missing.length === 0) relations.push({ pack, relation });
      else withheld.push({ pack: pack.id, relation: relation.id, reason: `names ${missing.join(" and ")}, which no composed pack reads` });
    }
  }
  return { reading: { model: buildWorkingModel(input), scopes }, packs, expectations, relations, withheld };
}

/** The composed relations as relation inputs: a PREVAILS relation's condition templates bound to the case's world propositions; nothing else changes. */
export function bindRelations(composition: Composition, c: Pick<Case, "id" | "system" | "relations">): RelationInput[] {
  return composition.relations.map(({ pack, relation }): RelationInput => {
    if (relation.kind === "SPECIFIES") {
      return {
        id: relation.id,
        kind: "SPECIFIES",
        expectation: relation.expectation,
        parameter: relation.parameter,
        value: relation.value,
        proposition: relation.proposition,
        source: relation.source,
        inForce: relation.inForce,
      };
    }
    const bound = c.relations?.[relation.id] ?? {};
    const conditions = (relation.conditions ?? []).map((slot): ConditionInput => {
      const template = pack.conditionTemplates[slot]!;
      const proposition = bound[slot];
      if (proposition === undefined) {
        throw new Error(`Case "${c.id}" composes relation "${relation.id}" and leaves its condition "${slot}" unbound; a case names the world proposition every condition of a composed relation reads`);
      }
      return { proposition, sense: template.sense ?? "IF", settlers: settlersFor(template, c.system) };
    });
    return {
      id: relation.id,
      kind: "PREVAILS",
      prevails: relation.prevails,
      over: relation.over,
      proposition: relation.proposition,
      source: relation.source,
      conditions,
      settlers: (relation.settlers ?? []).map((s) => s.replaceAll("{system}", c.system)),
      inForce: relation.inForce,
    };
  });
}

export function expectationKey(pack: Pack, point: string): string {
  const e = pack.expectations.find((x) => x.point === point);
  if (e === undefined) throw new Error(`Pack "${pack.id}" has no expectation at point "${point}"`);
  return provisionKey({ source: pack.source.catalog, edition: pack.source.edition, point });
}

function bindTerm(what: string, term: TermInput, bindings: Readonly<Record<string, string>>): TermInput {
  if (typeof term === "string") {
    const bound = bindings[term];
    if (bound === undefined) throw new Error(`${what} leaves slot "${term}" unbound; a case names the world proposition every slot reads, an unsupported one included`);
    return bound;
  }
  const node = term as { joint?: readonly TermInput[]; alternative?: readonly TermInput[] };
  if (node.joint !== undefined) return { joint: node.joint.map((part) => bindTerm(what, part, bindings)) };
  return { alternative: (node.alternative ?? []).map((part) => bindTerm(what, part, bindings)) };
}

function settlersFor(template: ConditionTemplate, system: string): string[] {
  return (template.settlers ?? []).map((s) => s.replaceAll("{system}", system));
}

/** A case request as an evaluation request: slot names become proposition ids; nothing else changes. */
export function bindRequest(composition: Composition, request: CaseRequest, system: string, at: string): EvaluationRequest {
  const pack = composition.packs.find((p) => p.id === request.pack);
  if (pack === undefined) throw new Error(`Request "${request.id}" names pack "${request.pack}", which the case does not compose`);
  const e = pack.expectations.find((x) => x.point === request.expectation);
  if (e === undefined) throw new Error(`Request "${request.id}" reads "${request.expectation}", which pack "${pack.id}" has no expectation at`);
  const what = `Request "${request.id}"`;
  const conditions = e.conditions.map((slot): ConditionInput => {
    const template = pack.conditionTemplates[slot]!;
    const proposition = request.bind.conditions[slot];
    if (proposition === undefined) throw new Error(`${what} leaves condition "${slot}" unbound; every condition of ${e.point} names the world proposition it reads`);
    return { proposition, sense: template.sense ?? "IF", settlers: settlersFor(template, system) };
  });
  for (const slot of Object.keys(request.bind.conditions)) {
    if (!e.conditions.includes(slot)) throw new Error(`${what} binds condition "${slot}", which ${e.point} does not name; a case binds the pack's conditions and adds none`);
  }
  const bound: EvaluationRequest = {
    id: request.id,
    expectation: expectationKey(pack, request.expectation),
    subject: request.subject,
    at: request.at ?? at,
    conditions,
    ...(e.requirement === undefined ? {} : { requirement: bindTerm(what, e.requirement.term, request.bind.requirement ?? {}) }),
    ...(e.population === undefined
      ? {}
      : {
          population: (() => {
            const p = request.bind.population;
            if (p === undefined) throw new Error(`${what} binds no population; ${e.point} ranges over ${e.population.members}`);
            return {
              members: p.members.map((m) => (m.bind === undefined ? { member: m.member } : { member: m.member, requirement: bindTerm(`${what} member "${m.member}"`, e.population!.requirement, m.bind) })),
              enumeratedBy: p.enumeratedBy,
              completeness: p.completeness,
            };
          })(),
        }),
    ...(e.time === undefined
      ? {}
      : {
          time: (() => {
            const t = request.bind.time;
            if (t === undefined) throw new Error(`${what} binds no window; ${e.point} is read ${e.time.mode} a window under rule ${e.time.rule}`);
            const leafBindings: Record<string, string> = { ...(request.bind.requirement ?? {}) };
            for (const m of request.bind.population?.members ?? []) Object.assign(leafBindings, m.bind ?? {});
            return {
              mode: e.time.mode,
              window: { period: t.window.period, rule: e.time.rule, computedBy: t.window.computedBy },
              observations: t.observations.map((o) => {
                const proposition = leafBindings[o.leaf] ?? o.leaf;
                return { proposition, evidence: o.evidence, covers: o.covers };
              }),
            };
          })(),
        }),
  };
  return bound;
}

/** Run one case: compose the world and the packs, bind every request, evaluate. */
export function runCase(c: Case, world: World = loadWorld(), packsById?: ReadonlyMap<string, Pack>): readonly Evaluation[] {
  const packs = c.packs.map((id) => packsById?.get(id) ?? loadPack(id));
  const composition = compose(world, packs, c.world ?? {});
  const requests = c.requests.map((r) => bindRequest(composition, r, c.system, c.at));
  const input: NormativeInput = { expectations: composition.expectations, relations: bindRelations(composition, c), requests };
  return evaluate(composition.reading, input);
}

export function casesDir(...segments: string[]): string {
  return path.join(PACKS_ROOT, ...segments);
}
