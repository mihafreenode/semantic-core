/**
 * Delivery of a `Document` as one self-contained HTML page.
 *
 * This module owns everything HTML is entitled to decide and nothing else:
 * the page shell, the inlined stylesheet, the responsive layout (two regions
 * side by side on a wide screen, stacked on a narrow one), in-page
 * navigation through anchors, and how each semantic element is marked up.
 * It asks the document what to say and never asks a model anything.
 *
 * The page keeps the rules the generated site keeps: self-contained (no
 * script, no external stylesheet, font, image or URL, so it opens from a
 * zip), low fidelity on purpose (a polished surface invites acceptance
 * instead of argument), and every epistemic distinction carried by a word,
 * never by colour alone. A gap is a dashed box with its sentence in it; a
 * standing is its word in brackets with the evidence ids beside it.
 *
 * Deterministic: a function of the document and nothing else. Every section
 * is wrapped in comment markers with its id so a test or a later publication
 * step can cut the page along its sections.
 *
 * Classification: MACHINERY (a delivery format). Disposable; regenerate it.
 */

import type { Block, Document, Grade, Inline, Section } from "./document.js";
import { provenanceSentence } from "./document.js";

export function escape(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/** A standing as its word in brackets, with what says so. The word is the distinction; the class only styles it. */
function grade(value: Grade): string {
  const words = `${value.summary}, ${value.confidence}${value.settled ? ", settled" : ""}`;
  const supports = value.supports.flatMap((support) => support.evidence).sort();
  const says: string[] = [];
  if (supports.length > 0) says.push(supports.join(", "));
  if (value.contradicts.length > 0) says.push(`contradicted by ${value.contradicts.join(", ")}`);
  return `<span class="standing">[${escape(words)}]</span>${says.length === 0 ? "" : ` <small class="says">${escape(says.join("; "))}</small>`}`;
}

function inline(content: readonly Inline[]): string {
  return content
    .map((entry) => {
      switch (entry.kind) {
        case "text":
          return escape(entry.text);
        case "code":
          return `<code>${escape(entry.text)}</code>`;
        case "term":
          return `${escape(entry.text)}${entry.category === undefined ? "" : ` <span class="kind">${escape(entry.category)}</span>`}`;
        case "standing":
          return grade(entry.grade);
        case "link":
          return `<a${entry.role === undefined ? "" : ' class="button"'} href="#${escape(entry.to)}">${escape(entry.text)}</a>`;
      }
    })
    .join("");
}

function block(entry: Block, language: "en" | "sl" = "en"): string[] {
  switch (entry.kind) {
    case "paragraph":
      return [`<p${entry.role === "meta" ? ' class="meta"' : ""}>${inline(entry.content)}</p>`];
    case "callout":
      return [`<p class="${entry.role === "note" ? "callout" : "sub"}">${escape(entry.text)}</p>`];
    case "gap":
      return [`<div class="gap">${escape(entry.text)}</div>`];
    case "list":
      return [
        `<ul class="items">`,
        ...entry.items.map((listItem) => {
          const children = listItem.children === undefined || listItem.children.length === 0 ? "" : `<ul>${listItem.children.map((child) => `<li>${inline(child)}</li>`).join("")}</ul>`;
          return `<li>${inline(listItem.content)}${children}</li>`;
        }),
        `</ul>`,
      ];
    case "table":
      return [
        `<table>`,
        `<thead><tr>${entry.columns.map((column) => `<th>${escape(column)}</th>`).join("")}</tr></thead>`,
        `<tbody>`,
        ...entry.rows.map((row) => `<tr>${row.map((cell) => `<td>${inline(cell)}</td>`).join("")}</tr>`),
        `</tbody>`,
        `</table>`,
      ];
    case "field": {
      const lines = [`<div class="field ${escape(entry.category.toLowerCase())}">`];
      lines.push(`<span class="fieldname">${escape(entry.label)}</span> <span class="kind">${escape(entry.category)}</span> ${grade(entry.grade)}`);
      if (entry.parts.length > 0) {
        lines.push(`<ul class="parts">`);
        for (const part of entry.parts) lines.push(`<li class="part">${escape(part.text)} ${grade(part.grade)}</li>`);
        lines.push(`</ul>`);
      }
      lines.push(`</div>`);
      return lines;
    }
    case "action": {
      const lines = [`<div class="action">`];
      lines.push(`<a class="button" href="#${escape(entry.target)}">${escape(entry.label)}</a> ${grade(entry.grade)}`);
      lines.push(`<ul class="conditions">`);
      for (const condition of entry.conditions) {
        lines.push(condition.kind === "gap" ? `<li class="gap">${escape(condition.text)}</li>` : `<li class="clause">${escape(condition.text)} ${grade(condition.grade)}</li>`);
      }
      lines.push(`</ul>`);
      lines.push(`</div>`);
      return lines;
    }
    case "clause":
      return [`<div class="clause">${escape(entry.text)} ${grade(entry.grade)}</div>`];
    case "rule": {
      const label = entry.label === undefined ? "" : `<code>${escape(entry.label)}</code> `;
      const layers = entry.layers.length === 0 ? "" : ` <small class="layers">read at ${escape(entry.layers.join(", "))}</small>`;
      const notes: string[] = [];
      if (entry.settlement !== undefined) notes.push(escape(entry.settlement));
      if (entry.note !== undefined) notes.push(`Note: ${escape(entry.note)}`);
      if (entry.observations.length > 0) {
        notes.push(escape(entry.observations.map((observation) => `${observation.id}${observation.excerpt === undefined ? "" : `: ${observation.excerpt}`}`).join(" | ")));
      }
      return [`<div class="rule">${label}${escape(entry.text)} ${grade(entry.grade)}${layers}${notes.map((note) => `<br><small>${note}</small>`).join("")}</div>`];
    }
    case "value":
      return [
        `<div class="value"><span class="fieldname">${escape(entry.label)}</span> ${escape(entry.text)} <span class="standing">[${escape(entry.authority)}]</span>${entry.because === undefined ? "" : `<br><small>because ${escape(entry.because)}</small>`}</div>`,
      ];
    case "availability":
      return [
        `<div class="availability ${entry.availability.toLowerCase().replace("_", "-")}"><span class="fieldname">${escape(entry.label)}</span> <span class="standing">[${escape(entry.availability)}]</span> <small>${escape(entry.note)}</small></div>`,
      ];
    case "evidence":
      return [
        `<ul class="evidence">`,
        ...(entry.items.length === 0
          ? [`<li>none cited</li>`]
          : entry.items.map((evidence) => {
              const revision = evidence.revision === undefined ? "" : ` @ ${evidence.revision}`;
              const searched = evidence.searched === undefined ? "" : ` [${language === "sl" ? "pregledano" : "searched"}: ${evidence.searched}]`;
              const reached = evidence.reached === undefined ? "" : ` [${evidence.reached}]`;
              const excerpt = evidence.excerpt === undefined ? "" : ` -- ${evidence.excerpt}`;
              return `<li><code>${escape(evidence.id)}</code> ${escape(evidence.category)} ${escape(evidence.anchor)}${escape(revision)}${escape(searched)}${escape(reached)}${escape(excerpt)}${evidence.details === undefined ? "" : `<ul>${evidence.details.map(detail => `<li>${escape(detail)}</li>`).join("")}</ul>`}</li>`;
            })),
        `</ul>`,
      ];
  }
}

function section(entry: Section, depth: number, language: "en" | "sl" = "en"): string[] {
  const level = Math.min(2 + depth, 6);
  const lines: string[] = [];
  lines.push(`<!-- section ${escape(entry.id)} -->`);
  lines.push(`<section${entry.role === undefined ? "" : ` class="${entry.role}"`} id="${escape(entry.id)}">`);
  lines.push(`<h${level}>${escape(entry.heading)}</h${level}>`);
  for (const child of entry.blocks) lines.push(...block(child, language));
  // Layout is HTML's decision: a screen's regions sit in a grid, two abreast then full width.
  if (entry.role === "screen" && entry.sections.length > 0) lines.push(`<div class="frame">`);
  for (const child of entry.sections) lines.push(...section(child, depth + 1, language));
  if (entry.role === "screen" && entry.sections.length > 0) lines.push(`</div>`);
  lines.push(`</section>`);
  lines.push(`<!-- /section ${escape(entry.id)} -->`);
  return lines;
}

export function deliverHtml(document: Document): string {
  const language = document.language ?? "en";
  const lines: string[] = [];
  lines.push(`<!doctype html>`);
  if (document.language !== undefined) lines.push(`<html lang="${document.language}">`);
  lines.push(`<meta charset="utf-8">`);
  lines.push(`<meta name="viewport" content="width=device-width, initial-scale=1">`);
  lines.push(`<title>${escape(document.title)}</title>`);
  lines.push(`<style>${CSS}</style>`);
  lines.push(`<header>`);
  if (document.kicker !== undefined) lines.push(`<div class="kicker">${escape(document.kicker)}</div>`);
  lines.push(`<h1>${escape(document.title)}</h1>`);
  for (const entry of document.front) lines.push(...block(entry, language));
  lines.push(`</header>`);
  // In-page navigation over the top-level sections is the format's decision, not the perspective's.
  if (document.sections.length > 1) {
    lines.push(`<nav class="contents">${document.sections.map((entry) => `<a href="#${escape(entry.id)}">${escape(entry.heading)}</a>`).join(" ")}</nav>`);
  }
  lines.push(`<main>`);
  for (const entry of document.sections) lines.push(...section(entry, 0, language));
  lines.push(`</main>`);
  if (document.colophon !== undefined || document.provenance !== undefined) {
    const closing: string[] = [];
    if (document.colophon !== undefined) closing.push(escape(document.colophon));
    if (document.provenance !== undefined) closing.push(`<span class="provenance">${provenanceSentence(document.provenance, (digest) => `<code>${escape(digest)}</code>`, language)}</span>`);
    lines.push(`<footer>${closing.join(" ")}</footer>`);
  }
  if (document.language !== undefined) lines.push(`</html>`);
  lines.push("");
  return lines.join("\n");
}

/** One inlined stylesheet: layout, containment and the dashed gap. No import, no font, no image. */
const CSS = `
:root{--ink:#1a1a1a;--dim:#6b6b6b;--paper:#fdfcf7;--bg:#f2efe6;--warn:#8a5a00}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font-family:Georgia,"Times New Roman",serif;font-size:15px;line-height:1.5}
body>header,main,footer,.contents{max-width:1100px;margin:0 auto;padding:0 20px}
body>header{padding-top:22px}
footer{padding:20px;color:var(--dim);font-size:12px;border-top:1px dashed #0004;margin-top:30px}
h1{font-size:26px;margin:4px 0}
h2{font-size:20px;margin:0 0 4px}
h3{font-size:12px;margin:0 0 8px;text-transform:uppercase;letter-spacing:.08em;color:var(--dim)}
h4{font-size:15px;margin:10px 0 4px}
.kicker{font-size:11px;color:var(--dim);text-transform:uppercase;letter-spacing:.12em}
.sub{color:var(--dim);max-width:90ch;font-size:13px}
.callout{border:1px solid #0003;border-radius:6px;padding:6px 10px;font-size:13px}
.contents{display:flex;flex-wrap:wrap;gap:6px 12px;font-size:13px;margin-top:10px}
.contents a{color:inherit}
code{font-family:ui-monospace,Consolas,monospace;font-size:12px;background:#0000000d;padding:1px 4px;border-radius:3px}
ul{list-style:none;margin:0;padding:0}
.items>li{padding:3px 0}
.items ul{margin:2px 0 0 18px;font-size:13px}
.items ul>li{padding:1px 0}
section{margin:18px 0}
.navigation .items li{display:inline-block;margin:0 8px 6px 0}
.screen{background:var(--paper);border:2px solid var(--ink);border-radius:12px 22px 12px 22px;padding:16px 18px;margin:18px 0;box-shadow:2px 3px 0 #0001}
.screen>h2{margin-bottom:4px}
.meta{color:var(--dim);font-size:12px;margin:0}
.frame{display:grid;grid-template-columns:2fr 1fr;gap:14px}
.frame>section{margin:0}
.region{border:1px solid #0003;border-radius:6px;padding:10px 12px;background:#fff;min-width:0}
.frame>section:nth-child(n+3){grid-column:1 / -1}
.consequences{border-top:1px dashed #0004;padding-top:10px}
table{border-collapse:collapse;width:100%;font-size:13px;margin:6px 0;background:var(--paper)}
th,td{border:1px solid #0003;padding:6px 8px;text-align:left;vertical-align:top}
th{background:#0000000d}
.field,.action,.rule,.clause,.value,.availability{padding:6px 0;border-bottom:1px dotted #0003}
.field:last-child,.action:last-child,.rule:last-child,.clause:last-child,.value:last-child,.availability:last-child{border-bottom:none}
.availability.missing{border:2px dashed var(--warn);color:var(--warn);border-radius:6px;padding:6px 10px;margin:6px 0}
.availability.not-yet,.availability.withheld{color:var(--dim)}
.rule small{color:var(--dim)}
.fieldname{display:inline-block;min-width:12ch;border-bottom:1px solid var(--ink);padding:0 2px}
.kind{font-size:10px;text-transform:uppercase;letter-spacing:.06em;color:var(--dim);margin-left:4px}
.parts{margin:4px 0 0 18px}
.part{font-size:13px;padding:2px 0}
.button{display:inline-block;border:2px solid var(--ink);border-radius:6px;padding:3px 10px;text-decoration:none;color:inherit;background:var(--paper)}
.conditions{margin:4px 0 0 12px;font-size:13px}
.standing{font-size:11px;font-family:ui-monospace,Consolas,monospace;white-space:nowrap}
.says,.layers{color:var(--dim);font-size:11px;overflow-wrap:anywhere}
.gap{border:2px dashed var(--warn);color:var(--warn);border-radius:6px;padding:6px 10px;margin:6px 0;font-size:13px}
.evidence li{font-size:13px;padding:3px 0;overflow-wrap:anywhere}
@media (max-width:700px){.frame{grid-template-columns:1fr}.fieldname{min-width:0}.standing{white-space:normal}}
`;
