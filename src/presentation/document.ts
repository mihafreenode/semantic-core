/**
 * A technology-neutral document: what a perspective says, before any
 * delivery format decides how it looks.
 *
 * Two things are kept apart on purpose. A **perspective** is a reading of the
 * semantic model for an audience: the product page for the people who own an
 * area, the wireframe for the people who use its screens, the briefs for the
 * agent and the estimator. A **delivery format** is how a document reaches
 * that audience: one self-contained HTML page, Markdown for a wiki or a
 * repository, an issue comment, a printable file. A perspective builds a
 * `Document`; a deliverer renders one. Neither knows the other's decisions:
 * the perspective never writes a tag, a class, a hard line break or a page
 * break, and the deliverer never asks the model anything. Adding a format is
 * one deliverer; adding a perspective is one builder; there is never one
 * renderer per perspective and format.
 *
 * The vocabulary is semantic presentation, not layout: sections with a
 * stable id and a role, prose, callouts, an absence in words (a gap), a
 * table, a list, a field a screen shows, an action it offers, a clause about
 * an action, a rule with its standing and what was decided about it, an
 * evidence list, and inline text, code, terms, standings and links between
 * sections. It holds what the perspectives built on it need (the product
 * page and the wireframe); an image reference or an ordered workflow enters
 * when a perspective needs one, not before.
 *
 * A standing here (`Grade`) is a copy of what the reconnaissance machinery
 * derived, flattened for display: the word, the confidence, whether the model
 * accepts it, whether a person settled it, and the evidence ids on each side
 * grouped by what they license, in the order the machinery reports them.
 * This module imports nothing from the semantic modules, so a deliverer can
 * be written without knowing what a working model is, and the architecture
 * test holds it to that.
 *
 * Classification: MACHINERY. No meaning is computed here; every value was
 * derived by the perspective's source and is carried for presentation.
 */

/** Evidence ids that support a proposition, grouped by what they license ("asserts", "demonstrates", ...). */
export interface Support {
  readonly licence: string;
  readonly evidence: readonly string[];
}

/** A proposition's standing, flattened for display. Words, never colour. */
export interface Grade {
  readonly summary: string;
  readonly confidence: string;
  /** Whether the model treats the proposition as current meaning. */
  readonly accepted: boolean;
  /** Whether a person with standing recorded a decision about it. */
  readonly settled: boolean;
  /** Supporting evidence by licence, in the order the source reports; only non-empty groups. */
  readonly supports: readonly Support[];
  /** Evidence ids that contradict it, sorted. */
  readonly contradicts: readonly string[];
}

export type Inline =
  | { readonly kind: "text"; readonly text: string }
  | { readonly kind: "code"; readonly text: string }
  /** A concept's name, with its kind where the reader should see it. */
  | { readonly kind: "term"; readonly text: string; readonly category?: string }
  /** A standing mentioned in passing; a deliverer may abbreviate it to its word. */
  | { readonly kind: "standing"; readonly grade: Grade }
  /** A reference to a section of the same document, by its id. */
  | { readonly kind: "link"; readonly to: string; readonly text: string; readonly role?: "navigation" | "action" };

/** A phrased relationship or condition with what says so: "requires Manager authority". */
export interface Clause {
  readonly kind: "clause";
  readonly text: string;
  readonly grade: Grade;
}

/** An absence, in words. The one block a deliverer must never drop. */
export interface Gap {
  readonly kind: "gap";
  readonly text: string;
}

export interface ListItem {
  readonly content: readonly Inline[];
  /** One level of nested items. */
  readonly children?: readonly (readonly Inline[])[];
}

export interface EvidenceItem {
  /** Presentation-ready provenance lines; deliverers never interpret the source model. */
  readonly details?: readonly string[];
  readonly id: string;
  readonly category: string;
  readonly anchor: string;
  readonly revision?: string;
  readonly excerpt?: string;
  /** What reaches the artefact, or that nothing was found, in words. */
  readonly reached?: string;
  /** For a search: what set was searched and how, in words. */
  readonly searched?: string;
}

/**
 * A statement or relationship with its standing: the unit of the product
 * page. `label` is the proposition's id where the reader should be able to
 * cite it; `layers` are the layers of the system whose evidence bears on it
 * (the anchor systems, sorted), so that a statement read at one layer alone
 * shows as such beside one read at another; `settlement` is the sentence
 * about who decided it and whether the implementation diverges; `note` is
 * the proposition's own note; the observations are what a running system
 * showed, for a screen.
 */
export interface Rule {
  readonly kind: "rule";
  readonly label?: string;
  readonly text: string;
  readonly grade: Grade;
  readonly layers: readonly string[];
  readonly settlement?: string;
  readonly note?: string;
  readonly observations: readonly { readonly id: string; readonly excerpt?: string }[];
}

export type Block =
  | { readonly kind: "paragraph"; readonly content: readonly Inline[]; readonly role?: "lead" | "meta" }
  | { readonly kind: "callout"; readonly role: "disclaimer" | "legend" | "note"; readonly text: string }
  | Gap
  | { readonly kind: "list"; readonly items: readonly ListItem[] }
  | { readonly kind: "table"; readonly columns: readonly string[]; readonly rows: readonly (readonly (readonly Inline[])[])[] }
  /** Something a screen shows, with one level of structure beneath it. */
  | { readonly kind: "field"; readonly label: string; readonly category: string; readonly grade: Grade; readonly parts: readonly Clause[] }
  /** Something a screen offers, its conditions, and where its consequences are described. */
  | { readonly kind: "action"; readonly label: string; readonly target: string; readonly grade: Grade; readonly conditions: readonly (Clause | Gap)[] }
  | Clause
  | Rule
  | { readonly kind: "evidence"; readonly items: readonly EvidenceItem[] }
  /**
   * A value a perspective shows at a moment, with what it licenses: the
   * forward counterpart of a rule's standing. `authority` is the authority
   * class as a word; `because` is the explanation a derived value carries.
   */
  | { readonly kind: "value"; readonly label: string; readonly text: string; readonly authority: string; readonly because?: string }
  /**
   * A label a perspective declared and the model could not resolve at this
   * moment: not yet (the model can say it, nobody knew it yet), missing
   * (nothing in the model ever says it), withheld (a presentation judgement
   * for this viewer that the model does not enforce). Never collapsed.
   */
  | { readonly kind: "availability"; readonly label: string; readonly availability: "NOT_YET" | "MISSING" | "WITHHELD"; readonly note: string };

export interface Section {
  /** Stable within the document; links and anchors use it. */
  readonly id: string;
  readonly heading: string;
  /** What the section is, for a deliverer that wants to treat it specially. Absent means an ordinary section. */
  readonly role?: "navigation" | "screen" | "region" | "consequences";
  readonly blocks: readonly Block[];
  readonly sections: readonly Section[];
}

/**
 * What a rendered document was rendered from. `model` is the digest of the
 * model the perspective read, and the perspective sets it; `machinery` is
 * the digest of the tree the machinery ran from (a pinned tree's hash), and
 * the command that knows the file system sets it. A deliverer renders both
 * as the document's last line, so that a reader who opens a committed page
 * can see which model and which snapshot it speaks for, and a check can read
 * the line back and compare it with the model and the tree as they stand.
 */
export interface Provenance {
  readonly model: string;
  readonly machinery?: string;
}

export interface Document {
  /** Delivery language; omitted for historical English documents. */
  readonly language?: "en" | "sl";
  readonly title: string;
  /** One line above the title saying what kind of document this is. */
  readonly kicker?: string;
  /** Blocks before the first section: disclaimers and legends. */
  readonly front: readonly Block[];
  readonly sections: readonly Section[];
  /** The closing sentence: how the document was produced and what wins a disagreement with it. */
  readonly colophon?: string;
  /** What the document was rendered from; a perspective that reads a model sets it. */
  readonly provenance?: Provenance;
}

// -- small constructors, so a perspective reads as prose ----------------------

export function text(value: string): Inline {
  return { kind: "text", text: value };
}

export function term(value: string, category?: string): Inline {
  return category === undefined ? { kind: "term", text: value } : { kind: "term", text: value, category };
}

export function standing(grade: Grade): Inline {
  return { kind: "standing", grade };
}

export function link(to: string, value: string, role?: "navigation" | "action"): Inline {
  return role === undefined ? { kind: "link", to, text: value } : { kind: "link", to, text: value, role };
}

export function paragraph(content: readonly Inline[] | string, role?: "lead" | "meta"): Block {
  const inlines = typeof content === "string" ? [text(content)] : content;
  return role === undefined ? { kind: "paragraph", content: inlines } : { kind: "paragraph", content: inlines, role };
}

export function gap(value: string): Gap {
  return { kind: "gap", text: value };
}

export function clause(value: string, grade: Grade): Clause {
  return { kind: "clause", text: value, grade };
}

export function item(content: readonly Inline[] | string, children?: readonly (readonly Inline[])[]): ListItem {
  const inlines = typeof content === "string" ? [text(content)] : content;
  return children === undefined ? { content: inlines } : { content: inlines, children };
}

export function list(items: readonly ListItem[]): Block {
  return { kind: "list", items };
}

export function table(columns: readonly string[], rows: readonly (readonly (readonly Inline[])[])[]): Block {
  return { kind: "table", columns, rows };
}

export function section(id: string, heading: string, blocks: readonly Block[], sections: readonly Section[] = [], role?: Section["role"]): Section {
  return role === undefined ? { id, heading, blocks, sections } : { id, heading, role, blocks, sections };
}

// -- provenance ---------------------------------------------------------------

/** The document with the machinery it is being rendered by named beside the model it was built from. Only a document that names a model can name machinery. */
export function withMachinery(document: Document, machinery: string | undefined): Document {
  if (document.provenance === undefined || machinery === undefined) return document;
  return { ...document, provenance: { model: document.provenance.model, machinery } };
}

/**
 * The sentence every deliverer renders for a provenance, with each digest
 * wrapped by the format's code marker: "Rendered from model X by
 * semantic-core Y." or, when no snapshot is named, "... by an unpinned
 * semantic-core tree." One wording across formats, so that the same reader
 * finds it in each and one regular expression reads it back.
 */
export function provenanceSentence(provenance: Provenance, code: (digest: string) => string, language: "en" | "sl" = "en"): string {
  if (language === "sl") {
    const by = provenance.machinery === undefined ? "nepripeto drevo semantic-core" : `semantic-core ${code(provenance.machinery)}`;
    return `Ustvarjeno iz modela ${code(provenance.model)} z orodjem ${by}.`;
  }
  const by = provenance.machinery === undefined ? "an unpinned semantic-core tree" : `semantic-core ${code(provenance.machinery)}`;
  return `Rendered from model ${code(provenance.model)} by ${by}.`;
}

const PROVENANCE_LINE = /Rendered from model (?:`|<code>)(sha256:[0-9a-f]{64})(?:`|<\/code>) by (?:semantic-core (?:`|<code>)(sha256:[0-9a-f]{64})(?:`|<\/code>)|an unpinned semantic-core tree)\./;

/** The provenance a delivered document carries, read back from its text in either format; undefined when it carries none. */
export function readProvenance(delivered: string): Provenance | undefined {
  const match = PROVENANCE_LINE.exec(delivered) ?? /Ustvarjeno iz modela (?:`|<code>)(sha256:[0-9a-f]{64})(?:`|<\/code>) z orodjem (?:semantic-core (?:`|<code>)(sha256:[0-9a-f]{64})(?:`|<\/code>)|nepripeto drevo semantic-core)\./.exec(delivered);
  if (match === null || match[1] === undefined) return undefined;
  return match[2] === undefined ? { model: match[1] } : { model: match[1], machinery: match[2] };
}

// -- reading a document back ------------------------------------------------

/**
 * Every human-readable string in a document, in reading order. What a test
 * scans to prove a perspective encoded no markup, and what a search index
 * over a delivered document would be built from.
 */
export function texts(document: Document): readonly string[] {
  const out: string[] = [document.title];
  if (document.kicker !== undefined) out.push(document.kicker);
  const grade = (value: Grade) => {
    out.push(value.summary, value.confidence);
    for (const support of value.supports) out.push(support.licence, ...support.evidence);
    out.push(...value.contradicts);
  };
  const inline = (content: readonly Inline[]) => {
    for (const entry of content) {
      if (entry.kind === "standing") grade(entry.grade);
      else out.push(entry.text);
      if (entry.kind === "term" && entry.category !== undefined) out.push(entry.category);
      if (entry.kind === "link") out.push(entry.to);
    }
  };
  const block = (entry: Block) => {
    switch (entry.kind) {
      case "paragraph":
        inline(entry.content);
        break;
      case "callout":
      case "gap":
        out.push(entry.text);
        break;
      case "list":
        for (const listItem of entry.items) {
          inline(listItem.content);
          for (const child of listItem.children ?? []) inline(child);
        }
        break;
      case "table":
        out.push(...entry.columns);
        for (const row of entry.rows) for (const cell of row) inline(cell);
        break;
      case "field":
        out.push(entry.label, entry.category);
        grade(entry.grade);
        for (const part of entry.parts) {
          out.push(part.text);
          grade(part.grade);
        }
        break;
      case "action":
        out.push(entry.label, entry.target);
        grade(entry.grade);
        for (const condition of entry.conditions) {
          out.push(condition.text);
          if (condition.kind === "clause") grade(condition.grade);
        }
        break;
      case "clause":
        out.push(entry.text);
        grade(entry.grade);
        break;
      case "rule":
        if (entry.label !== undefined) out.push(entry.label);
        out.push(entry.text);
        grade(entry.grade);
        out.push(...entry.layers);
        if (entry.settlement !== undefined) out.push(entry.settlement);
        if (entry.note !== undefined) out.push(entry.note);
        for (const observation of entry.observations) {
          out.push(observation.id);
          if (observation.excerpt !== undefined) out.push(observation.excerpt);
        }
        break;
      case "evidence":
        for (const evidence of entry.items) {
          out.push(evidence.id, evidence.category, evidence.anchor, ...(evidence.details ?? []));
          if (evidence.revision !== undefined) out.push(evidence.revision);
          if (evidence.excerpt !== undefined) out.push(evidence.excerpt);
          if (evidence.reached !== undefined) out.push(evidence.reached);
          if (evidence.searched !== undefined) out.push(evidence.searched);
        }
        break;
      case "value":
        out.push(entry.label, entry.text, entry.authority);
        if (entry.because !== undefined) out.push(entry.because);
        break;
      case "availability":
        out.push(entry.label, entry.availability, entry.note);
        break;
    }
  };
  const walk = (entry: Section) => {
    out.push(entry.id, entry.heading);
    for (const child of entry.blocks) block(child);
    for (const child of entry.sections) walk(child);
  };
  for (const entry of document.front) block(entry);
  for (const entry of document.sections) walk(entry);
  if (document.colophon !== undefined) out.push(document.colophon);
  if (document.provenance !== undefined) {
    out.push(document.provenance.model);
    if (document.provenance.machinery !== undefined) out.push(document.provenance.machinery);
  }
  return out;
}
