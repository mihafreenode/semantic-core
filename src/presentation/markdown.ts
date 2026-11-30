/**
 * Delivery of a `Document` as Markdown.
 *
 * Markdown is what a repository, a wiki that accepts it, or a reader with a
 * text editor gets. This module owns what Markdown is entitled to decide:
 * heading levels from section depth, a hard line break after a rule's
 * sentence so its standing sits beneath it, blockquotes for callouts, pipe
 * tables, and the continuity of a list: consecutive line-shaped blocks (a
 * rule, a gap, a list, an evidence index) run on without a blank line
 * between them, so an entries-then-absence sequence reads as one list, and
 * a blank line closes the run. An inline standing is abbreviated to its
 * word, because a sentence that mentions a standing in passing does not
 * carry the whole profile; a rule does.
 *
 * The product page was delivered this way before the boundary existed, and
 * this deliverer reproduces its output byte for byte over the page's
 * document, which is how the migration was checked.
 *
 * Deterministic: a function of the document and nothing else.
 *
 * Classification: MACHINERY (a delivery format). Disposable; regenerate it.
 */

import type { Block, Document, Grade, Inline, Section } from "./document.js";
import { provenanceSentence } from "./document.js";

/** The standing as a line: the word, the confidence, accepted or candidate, settled, and what says so by licence. */
export function standingLine(value: Grade): string {
  const parts: string[] = [];
  for (const support of value.supports) {
    if (support.evidence.length > 0) parts.push(`${support.licence}: ${support.evidence.join(", ")}`);
  }
  if (value.contradicts.length > 0) parts.push(`contradicted by: ${value.contradicts.join(", ")}`);
  return `${value.summary}, confidence ${value.confidence}${value.accepted ? ", accepted" : ", candidate"}${value.settled ? ", settled" : ""}${parts.length === 0 ? "" : ` (${parts.join("; ")})`}`;
}

function inline(content: readonly Inline[]): string {
  return content
    .map((entry) => {
      switch (entry.kind) {
        case "text":
        case "term":
          return entry.text;
        case "code":
          return `\`${entry.text}\``;
        case "standing":
          return `[${entry.grade.summary}]`;
        case "link":
          return `[${entry.text}](#${entry.to})`;
      }
    })
    .join("");
}

/** Blocks that render as list lines and run on without a blank line between them. */
function isLine(entry: Block): boolean {
  return (
    entry.kind === "gap" ||
    entry.kind === "list" ||
    entry.kind === "rule" ||
    entry.kind === "evidence" ||
    entry.kind === "field" ||
    entry.kind === "action" ||
    entry.kind === "clause" ||
    entry.kind === "value" ||
    entry.kind === "availability"
  );
}

function block(entry: Block, language: "en" | "sl" = "en"): string[] {
  switch (entry.kind) {
    case "paragraph":
      return [inline(entry.content)];
    case "callout":
      return [`> ${entry.text}`];
    case "gap":
      return [`- ${entry.text}`];
    case "list":
      return entry.items.flatMap((listItem) => [`- ${inline(listItem.content)}`, ...(listItem.children ?? []).map((child) => `  - ${inline(child)}`)]);
    case "table":
      return [
        `| ${entry.columns.join(" | ")} |`,
        `| ${entry.columns.map(() => "---").join(" | ")} |`,
        ...entry.rows.map((row) => `| ${row.map((cell) => inline(cell)).join(" | ")} |`),
      ];
    case "field":
      return [`- ${entry.label} (${entry.category}) [${entry.grade.summary}]`, ...entry.parts.map((part) => `  - ${part.text} [${part.grade.summary}]`)];
    case "action":
      return [
        `- ${entry.label} [${entry.grade.summary}]`,
        ...entry.conditions.map((condition) => (condition.kind === "gap" ? `  - ${condition.text}` : `  - ${condition.text} [${condition.grade.summary}]`)),
      ];
    case "clause":
      return [`- ${entry.text} [${entry.grade.summary}]`];
    case "rule": {
      const layers = entry.layers.length === 0 ? "" : ` [read at ${entry.layers.join(", ")}]`;
      const lines = [`- ${entry.label === undefined ? "" : `${entry.label}: `}${entry.text}  `, `  ${standingLine(entry.grade)}${layers}`];
      if (entry.settlement !== undefined) lines.push(`  ${entry.settlement}`);
      if (entry.note !== undefined) lines.push(`  Note: ${entry.note}`);
      if (entry.observations.length > 0) {
        lines.push(`  Observed: ${entry.observations.map((observation) => `${observation.id}${observation.excerpt === undefined ? "" : `: ${observation.excerpt}`}`).join(" | ")}`);
      }
      return lines;
    }
    case "value":
      return [`- ${entry.label}: ${entry.text} [${entry.authority}]`, ...(entry.because === undefined ? [] : [`  because ${entry.because}`])];
    case "availability":
      return [`- ${entry.label}: ${entry.availability}; ${entry.note}`];
    case "evidence":
      if (entry.items.length === 0) return ["- none cited"];
      return entry.items.map((evidence) => {
        const revision = evidence.revision === undefined ? "" : ` @ ${evidence.revision}`;
        const searched = evidence.searched === undefined ? "" : ` [${language === "sl" ? "pregledano" : "searched"}: ${evidence.searched}]`;
        const reached = evidence.reached === undefined ? "" : ` [${evidence.reached}]`;
        const excerpt = evidence.excerpt === undefined ? "" : ` -- ${evidence.excerpt}`;
        return `- \`${evidence.id}\` ${evidence.category} ${evidence.anchor}${revision}${searched}${reached}${excerpt}${(evidence.details ?? []).map(detail => `\n  - ${detail}`).join("")}`;
      });
  }
}

/** Blocks in order, each run of line-shaped blocks closed by one blank line, every other block followed by one. */
function blocks(entries: readonly Block[], language: "en" | "sl" = "en"): string[] {
  const lines: string[] = [];
  let inRun = false;
  for (const entry of entries) {
    if (inRun && !isLine(entry)) lines.push("");
    lines.push(...block(entry, language));
    if (isLine(entry)) inRun = true;
    else {
      lines.push("");
      inRun = false;
    }
  }
  if (inRun) lines.push("");
  return lines;
}

function section(entry: Section, depth: number, language: "en" | "sl" = "en"): string[] {
  const lines: string[] = [`${"#".repeat(Math.min(2 + depth, 6))} ${entry.heading}`, ""];
  lines.push(...blocks(entry.blocks, language));
  for (const child of entry.sections) lines.push(...section(child, depth + 1, language));
  return lines;
}

export function deliverMarkdown(document: Document): string {
  // Explicit-language documents contain literal authored prose, not Markdown.
  // A comment opener or table separator must not hide a qualification or
  // move text into a different structural block. Legacy bytes stay unchanged.
  if (document.language !== undefined) document = literalDocument(document);
  const language = document.language ?? "en";
  const lines: string[] = [`# ${document.title}`, ""];
  if (document.kicker !== undefined) lines.push(`*${document.kicker}*`, "");
  lines.push(...blocks(document.front, language));
  for (const entry of document.sections) lines.push(...section(entry, 0, language));
  if (document.colophon !== undefined || document.provenance !== undefined) lines.push("---", "");
  if (document.colophon !== undefined) lines.push(document.colophon, "");
  if (document.provenance !== undefined) lines.push(provenanceSentence(document.provenance, (digest) => `\`${digest}\``, language), "");
  return lines.join("\n");
}

function literalDocument(document: Document): Document {
  const literal = (value: unknown): unknown => {
    if (typeof value === "string") return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/[\\`*_\[\]|#~\r\n]/g, c => `&#${c.charCodeAt(0)};`);
    if (Array.isArray(value)) return value.map(literal);
    if (value !== null && typeof value === "object") {
      // Code items in an inquiry are validated identifiers; structural fields
      // and provenance are generated by the perspective, never prose.
      if ("kind" in value && value.kind === "code") return value;
      return Object.fromEntries(Object.entries(value).map(([key, child]) => [key, ["kind", "role", "id", "to", "language", "provenance"].includes(key) ? child : literal(child)]));
    }
    return value;
  };
  return literal(document) as Document;
}
