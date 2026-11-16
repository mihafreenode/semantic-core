/**
 * Presentation: the boundary between a perspective and a delivery format.
 *
 *   perspective (reads the model)  ->  Document  ->  deliverer (renders a format)
 *
 * `document.ts` is the technology-neutral document model a perspective
 * builds. `compose.ts` publishes several documents as one. `html.ts` and
 * `markdown.ts` are the deliverers this repository ships. Nothing here
 * imports a semantic module; the architecture test says so. A new format is
 * a new deliverer beside these two, never a change to a perspective.
 */

export type { Block, Clause, Document, EvidenceItem, Gap, Grade, Inline, ListItem, Provenance, Rule, Section, Support } from "./document.js";
export { clause, gap, item, link, list, paragraph, provenanceSentence, readProvenance, section, standing, table, term, text, texts, withMachinery } from "./document.js";
export type { Composition } from "./compose.js";
export { compose } from "./compose.js";
export { deliverHtml, escape } from "./html.js";
export { deliverMarkdown, standingLine } from "./markdown.js";
