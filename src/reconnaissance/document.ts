/**
 * Product documentation over the working model alone: the page perspective.
 *
 * The two briefs (`brief.ts`) are written around a proposed change. This
 * perspective is written around an area of the product: what the system
 * means there, which rules and permissions the evidence shows, what people
 * see, where the evidence disagrees, what is not known, and what every line
 * rests on. It is the deliverable of a reconstruction the way the brief is
 * the deliverable of an analysis, and it is what gets posted to a wiki, first
 * as reconstructed understanding and later, once people with standing have
 * settled the rules, as the authoritative version. Same perspective, same
 * model, more acceptances.
 *
 * The page covers an area named by root concepts: every proposition about a
 * root, the concepts those propositions reach, and the statements about
 * those neighbours. The model has no notion of an area or a page; roots are
 * a parameter of the perspective, not a fact in the model.
 *
 * A perspective, not a format. `productDocument` builds a technology-neutral
 * `Document` (`src/presentation/document.ts`): sections for purpose,
 * concepts, relationships, rules, permissions with the enforcement-layer
 * matrix, workflows, screens, discrepancies, unknowns and evidence. It writes
 * no tag, no hard line break and no table syntax. `renderProductDocumentation`
 * is that document delivered as Markdown (`src/presentation/markdown.ts`),
 * byte for byte what the page was before the boundary existed; the same
 * document delivered as HTML is the product-model portal.
 *
 * Every sentence here is a rendering of a record something else made:
 * standing, understanding and settledness are derived when asked and never
 * stored (core.md, 5). The enforcement-layer matrix under Permissions is the
 * anchor's system segment read back: `ui`, `app`, `db`, `tests`, `docs`,
 * `stakeholder` are whatever the model's evidence anchors say, so a layer
 * that is silent about a permission shows as a dash on its row. Silence is
 * the case a contradiction check cannot catch, and the reason the matrix
 * exists (docs/reconnaissance-reconstruction-assessment-2026-09-15.md, 7).
 *
 * Deterministic: sorted, no clock, byte-identical across runs, so a committed
 * page can be checked for staleness like the briefs.
 *
 * Classification: MACHINERY (a perspective). Disposable; regenerate it.
 */

import { formatSubjectRef } from "../kernel/refs.js";
import type { Block, Document, EvidenceItem, Grade, Inline, ListItem, Rule, Section } from "../presentation/document.js";
import { gap, item, list, paragraph, section, standing as standingInline, table, text } from "../presentation/document.js";
import { deliverMarkdown } from "../presentation/markdown.js";
import type { SemanticDeltaInput } from "./change.js";
import { modelDigest } from "./digest.js";
import { acceptancesOf, conceptsOf, isSettledRuleDivergence, isUnreached, phrase, relationshipsOf, standing, statementsAbout, understandingOf } from "./model.js";
import type { Enumeration, Evidence, Proposition, Standing, WorkingModel } from "./model.js";

export interface DocumentationInput {
  /** The page title: the area's name as people use it. */
  readonly title: string;
  /** The concepts the page is about. Every proposition about one of these is in scope. */
  readonly roots: readonly string[];
  /**
   * Requested changes to record under "Known discrepancies and requested
   * changes": each the delta of a change analysis, walked or not. A request
   * is what somebody wants; it is never evidence about the current system,
   * which is why it arrives here and not as a proposition.
   */
  readonly requests?: readonly SemanticDeltaInput[] | undefined;
}

const DISCLAIMER =
  "Reconstructed understanding of an existing system, rendered from a working model with its evidence beside every statement. Not a specification. A statement marked settled was decided by a person with standing; every other statement stands on the evidence listed, and the executable system wins any disagreement with this page.";

const LEGEND =
  "Standing: DEMONSTRATED (a test or an observation shows it), ASSERTED (documentation says so), INFERRED (implementation, schema or contract alone), CLAIMED (a person's word alone), SUSPECTED (a name alone, a search by name, or a declaration nothing reaches), UNSUPPORTED (nothing bears on it), CONTRADICTED (evidence disagrees). Accepted means the model treats it as current meaning; candidate means it does not yet.";

type Relationship = Extract<Proposition, { kind: "RELATIONSHIP" }>;
type Statement = Extract<Proposition, { kind: "STATEMENT" }>;

/** What the page covers, derived from the roots. */
export interface DocumentationScope {
  readonly roots: readonly string[];
  /** Roots first, in the order given, then neighbours by name. */
  readonly concepts: readonly string[];
  /** Relationships touching a root. */
  readonly relationships: readonly Relationship[];
  /** Statements about a root or a neighbour. */
  readonly statements: readonly Statement[];
  /** Evidence bearing on anything in scope. */
  readonly evidence: ReadonlySet<string>;
}

function byId<T extends { readonly id: string }>(a: T, b: T): number {
  return a.id.localeCompare(b.id);
}

function name(model: WorkingModel, concept: string): string {
  return model.concepts.get(concept)?.name ?? concept;
}

export function documentationScope(model: WorkingModel, roots: readonly string[]): DocumentationScope {
  if (roots.length === 0) throw new Error("A documentation page needs at least one root concept");
  const seen = new Set<string>();
  for (const root of roots) {
    if (!model.concepts.has(root)) throw new Error(`Documentation root "${root}" is not a concept in the model`);
    if (seen.has(root)) throw new Error(`Documentation root "${root}" is named twice`);
    seen.add(root);
  }
  const rootSet = new Set(roots);
  const relationships: Relationship[] = [];
  const statements = new Map<string, Statement>();
  const neighbours = new Set<string>();
  for (const proposition of [...model.propositions.values()].sort(byId)) {
    if (!conceptsOf(proposition).some((concept) => rootSet.has(concept))) continue;
    if (proposition.kind === "RELATIONSHIP") relationships.push(proposition);
    else statements.set(proposition.id, proposition);
    for (const concept of conceptsOf(proposition)) if (!rootSet.has(concept)) neighbours.add(concept);
  }
  for (const neighbour of neighbours) {
    for (const statement of statementsAbout(model, neighbour)) statements.set(statement.id, statement);
  }
  const concepts = [...roots, ...[...neighbours].sort((a, b) => name(model, a).localeCompare(name(model, b)) || a.localeCompare(b))];
  const inScope = new Set<string>([...relationships.map((entry) => entry.id), ...statements.keys()]);
  const evidence = new Set<string>();
  for (const bearing of model.bearings) if (inScope.has(bearing.proposition)) evidence.add(bearing.evidence);
  return {
    roots: [...roots],
    concepts,
    relationships,
    statements: [...statements.values()].sort(byId),
    evidence,
  };
}

/**
 * What an action's recorded relationships say about it, each as the clause a
 * reader sees: enabled by, requires, triggers, triggered by, recorded in,
 * forbidden when, enables, shown by. Shared with the wireframe
 * (`wireframe.ts`), so both perspectives phrase a consequence the same way.
 */
export function actionClauses(model: WorkingModel, action: string): readonly { readonly clause: string; readonly relationship: Relationship }[] {
  const out: { clause: string; relationship: Relationship }[] = [];
  for (const relationship of relationshipsOf(model, action)) {
    const other = relationship.from === action ? relationship.to : relationship.from;
    const clause =
      relationship.relation === "ENABLES" && relationship.to === action ? `enabled by ${name(model, other)}`
      : relationship.relation === "REQUIRES" && relationship.from === action ? `requires ${name(model, other)}`
      : relationship.relation === "TRIGGERS" && relationship.from === action ? `triggers ${name(model, other)}`
      : relationship.relation === "TRIGGERS" && relationship.to === action ? `triggered by ${name(model, other)}`
      : relationship.relation === "RECORDS_IN" && relationship.from === action ? `recorded in ${name(model, other)}`
      : relationship.relation === "FORBIDS" && relationship.to === action ? `forbidden when ${name(model, other)}`
      : relationship.relation === "ENABLES" && relationship.from === action ? `enables ${name(model, other)}`
      : relationship.relation === "READS" && relationship.to === action ? `shown by ${name(model, other)}`
      : undefined;
    if (clause !== undefined) out.push({ clause, relationship });
  }
  return out;
}

/**
 * A standing flattened for display, shared with the wireframe. Supports are
 * grouped by licence in the order the machinery reports them (asserts,
 * demonstrates, implements, suggests, claims), empty groups dropped.
 */
export function grade(value: Standing): Grade {
  return {
    summary: value.summary,
    confidence: value.confidence,
    accepted: value.accepted,
    settled: value.settled,
    supports: Object.entries(value.supports)
      .filter(([, ids]) => ids.length > 0)
      .map(([licence, ids]) => ({ licence, evidence: [...ids] })),
    contradicts: [...value.contradicts],
  };
}

/**
 * The layers that bear on a proposition, from the anchor systems of its
 * evidence, with the stances each took. Rendered beside every rule and
 * relationship, not only in the permissions matrix, since 2026-09-17: two
 * statements about one thing read at two different layers ("the database
 * keeps no history"; "the application keeps a history elsewhere") never
 * contradict each other in the machinery's sense, and a reader can only
 * notice the collision if each line says which layer it was read at.
 */
export function layersOf(model: WorkingModel, propositionId: string): ReadonlyMap<string, readonly string[]> {
  const layers = new Map<string, Set<string>>();
  for (const bearing of model.bearings) {
    if (bearing.proposition !== propositionId) continue;
    const artefact = model.evidence.get(bearing.evidence);
    if (artefact === undefined) continue;
    const stances = layers.get(artefact.anchor.system) ?? new Set<string>();
    // A declaration nothing reaches is neither support nor contradiction at its layer; it is a
    // column the matrix must not render as a first-class stance, which is how an orphan routine
    // once became an area's sharpest disagreement.
    stances.add(isUnreached(artefact) ? "declares (unreached)" : bearing.stance === "SUPPORTS" ? "supports" : "contradicts");
    layers.set(artefact.anchor.system, stances);
  }
  return new Map([...layers.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([layer, stances]) => [layer, [...stances].sort()]));
}

/** "settled by whom, when", from the standing's derived `settled` and the acceptance that carries the decision. */
function settledLine(model: WorkingModel, propositionId: string): string | undefined {
  if (!standing(model, propositionId).settled) return undefined;
  // Every acceptance, in canonical order: input order never picks the person named (F-13 of
  // docs/cross-pack-semantic-review-adversarial-2026-09-25.md). Who accepted, not who had standing (Q58).
  const acceptances = acceptancesOf(model, propositionId);
  if (acceptances.length === 0) return undefined;
  const parts = acceptances.map((acceptance) => {
    const who = `${acceptance.provenance.source.system}/${acceptance.provenance.source.type}/${acceptance.provenance.source.id}`;
    const note = acceptance.note === undefined ? "" : ` ${acceptance.note}`;
    return `${who} on ${acceptance.provenance.capturedAt}.${note}`;
  });
  return `settled by ${parts.join(" And by ")}`;
}

/** A proposition as a rule block: its id, its sentence with cardinality, its standing, what was decided, its note. */
function rule(model: WorkingModel, proposition: Proposition): Rule {
  const value = standing(model, proposition.id);
  const cardinality = proposition.kind === "RELATIONSHIP" && proposition.cardinality !== undefined ? ` (${proposition.cardinality})` : "";
  const settled = settledLine(model, proposition.id);
  // "Implementation diverges" only where the model can say both halves (`isSettledRuleDivergence`);
  // any other settled contradiction is named as a contradiction and nothing more.
  const settlement =
    settled === undefined
      ? undefined
      : value.contradicts.length === 0
        ? settled
        : isSettledRuleDivergence(model, proposition.id)
          ? `${settled} Implementation diverges: ${value.contradicts.join(", ")}; see Known discrepancies.`
          : `${settled} Contradicted by ${value.contradicts.join(", ")}; see Known discrepancies.`;
  return {
    kind: "rule",
    label: proposition.id,
    text: `${proposition.subject === "CONSTRUCTION" ? "[construction] " : ""}${phrase(model, proposition)}${cardinality}`,
    grade: grade(value),
    layers: [...layersOf(model, proposition.id).keys()],
    ...(settlement === undefined ? {} : { settlement }),
    ...(proposition.note === undefined ? {} : { note: proposition.note }),
    observations: [],
  };
}

function isAuthority(model: WorkingModel, concept: string): boolean {
  return model.concepts.get(concept)?.kind === "AUTHORITY";
}

/** Permission propositions: REQUIRES edges to an authority, and statements about an authority. Keyed by the authority. */
function permissionsByAuthority(model: WorkingModel, scope: DocumentationScope): ReadonlyMap<string, readonly Proposition[]> {
  const out = new Map<string, Proposition[]>();
  const add = (authority: string, proposition: Proposition) => {
    const entries = out.get(authority) ?? [];
    if (!entries.some((entry) => entry.id === proposition.id)) entries.push(proposition);
    out.set(authority, entries);
  };
  for (const relationship of scope.relationships) {
    if (relationship.relation === "REQUIRES" && isAuthority(model, relationship.to)) add(relationship.to, relationship);
    if (relationship.relation === "GOVERNS" && isAuthority(model, relationship.from)) add(relationship.from, relationship);
  }
  for (const statement of scope.statements) {
    for (const concept of statement.about) if (isAuthority(model, concept)) add(concept, statement);
  }
  return new Map(
    [...out.entries()]
      .sort(([a], [b]) => name(model, a).localeCompare(name(model, b)) || a.localeCompare(b))
      .map(([authority, entries]) => [authority, entries.sort(byId)]),
  );
}

/** A clause followed by its standing, mentioned in passing: "requires Manager authority [DEMONSTRATED]". */
function mention(clause: string, value: Standing): Inline[] {
  return [text(`${clause} `), standingInline(grade(value))];
}

/** Several mentions joined by a separator. */
function joined(parts: readonly Inline[][], separator: string): Inline[] {
  return parts.flatMap((part, index) => (index === 0 ? part : [text(separator), ...part]));
}

function purposeSection(model: WorkingModel, scope: DocumentationScope): Section {
  const items: ListItem[] = [];
  for (const root of scope.roots) {
    const concept = model.concepts.get(root);
    if (concept === undefined) continue;
    items.push(item(`${concept.name} (${concept.kind}): ${concept.description ?? "no description recorded; known by its relationships and the statements below"}`));
  }
  return section("purpose", "Purpose", [list(items)]);
}

function conceptsSection(model: WorkingModel, scope: DocumentationScope): Section {
  const rows: Inline[][][] = [];
  for (const id of scope.concepts) {
    const concept = model.concepts.get(id);
    if (concept === undefined) continue;
    const understanding = understandingOf(model, id);
    const understood =
      understanding.best === "UNSUPPORTED" && Object.keys(understanding.standings).length === 0
        ? "nothing recorded"
        : `${understanding.best}${understanding.contradicted ? " (part contradicted)" : ""}, ${understanding.confidence}`;
    rows.push([[text(concept.name)], [text(concept.kind)], [text(understood)], [text(concept.description ?? "")]]);
  }
  return section("concepts", "Concepts and terminology", [
    paragraph("How well each concept is understood is the best standing among everything the model holds about it, capped at medium when part of it is contradicted."),
    table(["Concept", "Kind", "Understood", "Description"], rows),
  ]);
}

function relationshipsSection(model: WorkingModel, scope: DocumentationScope): Section {
  const blocks: Block[] = [paragraph("Cardinality, where the evidence states one, is how many of the second one of the first has; the reverse count is its own relationship.")];
  if (scope.relationships.length === 0) blocks.push(gap("none recorded about these concepts"));
  for (const relationship of scope.relationships) blocks.push(rule(model, relationship));
  return section("relationships", "Relationships", blocks);
}

function rulesSection(model: WorkingModel, scope: DocumentationScope): Section {
  const blocks: Block[] = [paragraph("Statements the model holds about these concepts, each with what says so.")];
  if (scope.statements.length === 0) blocks.push(gap("none recorded; the concepts are known by name and relationships only"));
  for (const statement of scope.statements) blocks.push(rule(model, statement));
  return section("rules", "Rules", blocks);
}

function permissionsSection(model: WorkingModel, scope: DocumentationScope): Section {
  const permissions = permissionsByAuthority(model, scope);
  if (permissions.size === 0) {
    return section("permissions", "Permissions", [gap("no permission recorded: no action in this area requires an authority the model knows, and no statement is about one")]);
  }
  const sections: Section[] = [];
  for (const [authority, propositions] of permissions) {
    sections.push(section(`permissions-${authority}`, name(model, authority), propositions.map((proposition) => rule(model, proposition))));
  }
  const all = [...permissions.values()].flat().filter((proposition, index, entries) => entries.findIndex((entry) => entry.id === proposition.id) === index).sort(byId);
  const layers = [...new Set(all.flatMap((proposition) => [...layersOf(model, proposition.id).keys()]))].sort();
  sections.push(
    section("enforcement", "Enforcement by layer", [
      paragraph(
        "Which layer of the system bears on each permission, read from the evidence anchors. A dash is silence: nothing read at that layer bears on the permission, which may mean it is not enforced there or that it was not read.",
      ),
      table(
        ["Permission", ...layers],
        all.map((proposition) => {
          const perLayer = layersOf(model, proposition.id);
          return [[text(`${proposition.id}: ${phrase(model, proposition)}`)], ...layers.map((layer) => [text(perLayer.get(layer)?.join(", ") ?? "-")])];
        }),
      ),
    ]),
  );
  return section("permissions", "Permissions", [], sections);
}

function workflowsSection(model: WorkingModel, scope: DocumentationScope): Section {
  const blocks: Block[] = [
    paragraph("Each action in this area with what enables it, what it requires, what it triggers, where it leaves a record, and what forbids it, as far as the recorded relationships say."),
  ];
  const actions = scope.concepts.filter((id) => model.concepts.get(id)?.kind === "ACTION");
  if (actions.length === 0) blocks.push(gap("no action recorded in this area"));
  else {
    blocks.push(
      list(
        actions.map((action) => {
          const clauses = actionClauses(model, action);
          if (clauses.length === 0) return item(`${name(model, action)}: no relationship recorded`);
          return item([text(`${name(model, action)}: `), ...joined(clauses.map(({ clause, relationship }) => mention(clause, standing(model, relationship.id))), "; ")]);
        }),
      ),
    );
  }
  return section("workflows", "User-visible workflows", blocks);
}

function uiSection(model: WorkingModel, scope: DocumentationScope): Section {
  const blocks: Block[] = [paragraph("What screens show, from VIEW concepts and their reads, and what was observed on a running system.")];
  const items: ListItem[] = [];
  const views = scope.concepts.filter((id) => model.concepts.get(id)?.kind === "VIEW");
  for (const view of views) {
    const reads = relationshipsOf(model, view).filter((relationship) => relationship.relation === "READS" && relationship.from === view);
    if (reads.length === 0) items.push(item(`${name(model, view)} shows nothing recorded`));
    else items.push(item([text(`${name(model, view)} shows `), ...joined(reads.map((relationship) => mention(name(model, relationship.to), standing(model, relationship.id))), ", ")]));
  }
  const observed = scope.statements.filter((statement) => standing(model, statement.id).supports.demonstrates.some((id) => model.evidence.get(id)?.kind === "OBSERVATION"));
  for (const statement of observed) {
    const observations = standing(model, statement.id).supports.demonstrates.filter((id) => model.evidence.get(id)?.kind === "OBSERVATION");
    items.push(item(`Observed: ${statement.statement} (${observations.join(", ")})`));
  }
  if (items.length > 0) blocks.push(list(items));
  else blocks.push(gap("nothing recorded: no screen in this area and no observation of a running system"));
  return section("ui", "Current UI behaviour", blocks);
}

function discrepanciesSection(model: WorkingModel, scope: DocumentationScope, requests: readonly SemanticDeltaInput[]): Section {
  const inScope = new Set([...scope.relationships, ...scope.statements].map((proposition) => proposition.id));
  const propositions = [...scope.relationships, ...scope.statements].sort(byId);
  const items: ListItem[] = [];
  for (const proposition of propositions) {
    const value = standing(model, proposition.id);
    const settled = settledLine(model, proposition.id);
    if (settled !== undefined && value.contradicts.length > 0) {
      const supporting = Object.values(value.supports).flat().sort().join(", ") || "nothing";
      items.push(
        item(
          isSettledRuleDivergence(model, proposition.id)
            ? `Settled rule, implementation diverges: ${proposition.id} "${phrase(model, proposition)}" is ${settled} Diverging evidence: ${value.contradicts.join(", ")}. Supporting: ${supporting}.`
            : `Settled proposition, contradicted: ${proposition.id} "${phrase(model, proposition)}" is ${settled} Contradicting evidence: ${value.contradicts.join(", ")}. Supporting: ${supporting}.`,
        ),
      );
    }
  }
  for (const proposition of propositions) {
    const value = standing(model, proposition.id);
    if (value.supports.declares.length === 0) continue;
    const where = value.supports.declares
      .map((id) => {
        const artefact = model.evidence.get(id);
        return artefact === undefined ? id : `${id} (${formatSubjectRef(artefact.anchor)}; ${reachText(artefact) ?? "unreached"})`;
      })
      .join("; ");
    items.push(
      item(
        `Declared, nothing reaches it: ${proposition.id} "${phrase(model, proposition)}" is declared by ${where}. A dead declaration is not the product's behaviour and not a disagreement with it; it is a difference to name.`,
      ),
    );
  }
  const resolved = new Set(model.resolutions.map((entry) => entry.conflict));
  for (const conflict of [...model.conflicts].sort(byId)) {
    if (!conflict.between.some((id) => inScope.has(id))) continue;
    const [a, b] = conflict.between.map((id) => {
      const proposition = model.propositions.get(id);
      return proposition === undefined ? id : `"${phrase(model, proposition)}"`;
    });
    const resolution = model.resolutions.find((entry) => entry.conflict === conflict.id);
    const refined = resolution === undefined ? "" : ` Resolved by ${resolution.refined}: ${resolution.note}`;
    items.push(item(`${resolved.has(conflict.id) ? "Resolved conflict" : "Open conflict"} ${conflict.id}: ${a} versus ${b}. ${conflict.note}${refined}`));
  }
  for (const proposition of propositions) {
    const value = standing(model, proposition.id);
    if (value.summary !== "CONTRADICTED" || settledLine(model, proposition.id) !== undefined) continue;
    if (model.conflicts.some((conflict) => conflict.between.includes(proposition.id))) continue;
    items.push(
      item(
        `Contradicted${proposition.subject === "CONSTRUCTION" ? " (about how the system is built, not a product difference)" : ""}: ${proposition.id} "${phrase(model, proposition)}" is supported by ${Object.values(value.supports).flat().sort().join(", ") || "nothing"} and contradicted by ${value.contradicts.join(", ")}. Nobody with standing has settled it.`,
      ),
    );
  }
  for (const request of requests) {
    const children: Inline[][] = [];
    for (const change of request.changes) children.push([text(`${change.kind} ${name(model, change.concept)}: ${change.statement}`)]);
    for (const relationship of request.relationships ?? []) {
      const cardinality = relationship.cardinality === undefined ? "" : ` (${relationship.cardinality})`;
      children.push([text(`NEW ${name(model, relationship.from)} ${relationship.relation} ${name(model, relationship.to)}${cardinality}: ${relationship.statement}`)]);
    }
    items.push(item(`Requested: ${request.request}`, children));
  }
  if (items.length === 0) items.push(item("none recorded"));
  return section("discrepancies", "Known discrepancies and requested changes", [list(items)]);
}

function unknownsSection(model: WorkingModel, scope: DocumentationScope): Section {
  const blocks: Block[] = [];
  // Tests are the one kind of evidence that demonstrates rather than implies, and the one a
  // reconstruction most often leaves unread: one held two demonstrated propositions in 671 with
  // three test projects untouched. The page says how many rules a test bears on, and when none
  // does, it says so as a gap, because "no test covers this" is a finding only if somebody looked.
  const all = [...scope.relationships, ...scope.statements];
  const tested = all.filter((proposition) => standing(model, proposition.id).supports.demonstrates.some((id) => model.evidence.get(id)?.kind === "TEST"));
  if (all.length > 0 && tested.length === 0) {
    blocks.push(gap("No test bears on any proposition in this area: either the tests were not inventoried, or none covers these rules. Say which, and which settled rules no test exercises."));
  } else if (all.length > 0) {
    blocks.push(paragraph(`Tests bear on ${tested.length} of ${all.length} propositions in this area; the rest rest on documentation, implementation or a person's word.`, "meta"));
  }
  for (const proposition of [...scope.relationships, ...scope.statements].sort(byId)) {
    const value = standing(model, proposition.id);
    if (value.summary === "UNSUPPORTED") blocks.push(gap(`${proposition.id} "${phrase(model, proposition)}": recorded as important; nothing bears on it.`));
    else if (value.summary === "CLAIMED") {
      blocks.push(gap(`${proposition.id} "${phrase(model, proposition)}": a person's word only (${value.supports.claims.join(", ")}); nothing read or run in the system bears it out yet.`));
    }
  }
  for (const id of scope.concepts) {
    if (statementsAbout(model, id).length === 0) blocks.push(gap(`${name(model, id)}: no statement says what it means; known by name and relationships only.`));
  }
  blocks.push(
    list([
      item(
        blocks.every((block) => block.kind === "paragraph")
          ? "none exposed by the model; questions people raised live in the workspace's open-questions record"
          : "Questions people raised, and who can settle each, live in the workspace's open-questions record and are not rendered here.",
      ),
    ]),
  );
  return section("unknowns", "Unknowns", blocks);
}

/** An enumeration in words: "the routines under db/procedures, by text". */
export function enumerationText(enumeration: Enumeration): string {
  return `${enumeration.set}, by ${enumeration.by.toLowerCase()}`;
}

/** What reaches an artefact, in words, or that nothing was found; undefined when the record does not say. */
export function reachText(artefact: Evidence): string | undefined {
  if (artefact.reached === undefined) return undefined;
  if (artefact.reached.callers.length === 0) return `unreached: no caller found among ${enumerationText(artefact.reached.enumeration)}`;
  return `reached by ${artefact.reached.callers.join(", ")} (${enumerationText(artefact.reached.enumeration)})`;
}

/** An evidence record as the document model carries it. Shared by the page and the sketch so both list an artefact the same way. */
export function evidenceItem(artefact: Evidence): EvidenceItem {
  const reached = reachText(artefact);
  return {
    id: artefact.id,
    category: artefact.kind,
    anchor: formatSubjectRef(artefact.anchor),
    ...(artefact.revision === undefined ? {} : { revision: artefact.revision }),
    ...(artefact.excerpt === undefined ? {} : { excerpt: artefact.excerpt }),
    ...(reached === undefined ? {} : { reached }),
    ...(artefact.enumeration === undefined ? {} : { searched: enumerationText(artefact.enumeration) }),
  };
}

function evidenceSection(model: WorkingModel, scope: DocumentationScope): Section {
  const items: EvidenceItem[] = [];
  for (const id of [...scope.evidence].sort()) {
    const artefact = model.evidence.get(id);
    if (artefact === undefined) continue;
    items.push(evidenceItem(artefact));
  }
  return section("evidence", "Evidence", [{ kind: "evidence", items }]);
}

/** The page perspective as a technology-neutral document. */
export function productDocument(model: WorkingModel, input: DocumentationInput): Document {
  if (input.title.trim() === "") throw new Error("A documentation page needs a title");
  const requests = input.requests ?? [];
  for (const request of requests) {
    if (request.request.trim() === "") throw new Error("A requested change must carry the request in the requester's words");
  }
  const scope = documentationScope(model, input.roots);
  return {
    title: input.title,
    front: [
      { kind: "callout", role: "disclaimer", text: DISCLAIMER },
      { kind: "callout", role: "legend", text: LEGEND },
    ],
    sections: [
      purposeSection(model, scope),
      conceptsSection(model, scope),
      relationshipsSection(model, scope),
      rulesSection(model, scope),
      permissionsSection(model, scope),
      workflowsSection(model, scope),
      uiSection(model, scope),
      discrepanciesSection(model, scope, requests),
      unknownsSection(model, scope),
      evidenceSection(model, scope),
    ],
    provenance: { model: modelDigest(model) },
  };
}

/** The page perspective delivered as Markdown: what a wiki or a repository gets, and what the worked example commits. */
export function renderProductDocumentation(model: WorkingModel, input: DocumentationInput): string {
  return deliverMarkdown(productDocument(model, input));
}
