/**
 * Composition: several documents published as one.
 *
 * A portal for an area is the page perspective and the wireframe perspective
 * delivered together. Neither perspective knows about the other, and the
 * portal says nothing either does not: composition concatenates sections,
 * takes the front matter it is given, and refuses two sections with one id,
 * because links and anchors resolve by id and a silent collision would send
 * a reader to the wrong place. What to leave out of a part (a section both
 * parts derive identically) is the caller's decision, made before composing.
 *
 * Classification: MACHINERY. No meaning is computed here.
 */

import type { Block, Document, Provenance, Section } from "./document.js";

export interface Composition {
  readonly title: string;
  readonly kicker?: string;
  /** Front matter of the whole; the parts' own front matter is not carried, so a caller that wants it places it. */
  readonly front: readonly Block[];
  readonly parts: readonly Document[];
  readonly colophon?: string;
  /** The provenance of the whole; the parts' own is not carried, since one publication speaks for one model. */
  readonly provenance?: Provenance;
}

function ids(sections: readonly Section[], out: string[] = []): string[] {
  for (const entry of sections) {
    out.push(entry.id);
    ids(entry.sections, out);
  }
  return out;
}

export function compose(input: Composition): Document {
  if (input.title.trim() === "") throw new Error("A composed document needs a title");
  const sections = input.parts.flatMap((part) => part.sections);
  const seen = new Set<string>();
  for (const id of ids(sections)) {
    if (seen.has(id)) {
      throw new Error(`Composed document has two sections with id "${id}"; links and anchors resolve by id, so one of the parts must drop or rename it before composing.`);
    }
    seen.add(id);
  }
  return {
    title: input.title,
    ...(input.kicker === undefined ? {} : { kicker: input.kicker }),
    front: input.front,
    sections,
    ...(input.colophon === undefined ? {} : { colophon: input.colophon }),
    ...(input.provenance === undefined ? {} : { provenance: input.provenance }),
  };
}
