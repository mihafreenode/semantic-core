/**
 * What a pack may and may not be, enforced: the loader's refusals, the
 * source discipline, the classification rule, the vocabulary discipline and
 * the import seam. A pack that needed code of its own would be hiding a gap;
 * this file is where that would first show.
 */

import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

import { CLASSIFICATIONS, PACKS_ROOT, checkPack, loadPack, readJson } from "../../packs/bind.js";
import type { Pack } from "../../packs/bind.js";
import { sourceFiles } from "../helpers/files.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const PACKS = ["dora", "gdpr", "nis2", "eu-2025-301"] as const;
const COMPLIANCE = /\bcomplian(t|ce)\b|\bcomplies\b|\bviolat(es|ion|ed)\b|\bnon-?conform/i;

function raw(id: string): Pack {
  return readJson(path.join(PACKS_ROOT, id, "pack.json")) as Pack;
}

describe("a pack is data with provenance, and nothing else", () => {
  for (const id of PACKS) {
    it(`${id}: every expectation is traceable to a catalog source, an edition, a provision point, a short quotation, an interpretation, a classification and its conditions`, () => {
      const pack = loadPack(id);
      expect(pack.source.catalog).toMatch(/^[a-z0-9-]+$/);
      if (pack.source.catalogNote === undefined) {
        expect(readFileSync(path.join(ROOT, "catalog", "sources", `${pack.source.catalog}.md`), "utf8")).toContain(`id: ${pack.source.catalog}`);
      } else {
        // No entry under the pack's source id: the note names the entry that records the act, and that entry exists and mentions it.
        const named = pack.source.catalogNote.match(/entry ([a-z0-9-]+) records/);
        expect(named, `${id} catalogNote names the recording entry`).not.toBeNull();
        expect(readFileSync(path.join(ROOT, "catalog", "sources", `${named![1]}.md`), "utf8")).toContain(pack.source.identifier.split(";")[0]!.replace("CELEX ", "").replace(/^3(\d{4})R0*(\d+)$/, "$1/$2"));
      }
      expect(pack.retrieval.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      for (const e of pack.expectations) {
        expect(e.quote.text.split(/\s+/).length).toBeLessThanOrEqual(25);
        expect(CLASSIFICATIONS).toContain(e.classification);
        expect(e.conditions.length).toBeGreaterThan(0);
        // Only CLEAN and CLEAN_WITH_QUALIFICATION enter a pack outright; a KNOWN_LIMITATION says which limitation, and a NEW_GAP never enters.
        expect(e.classification).not.toBe("NEW_GAP");
        if (e.classification === "KNOWN_LIMITATION") expect((e.qualifications ?? []).join(" ")).toMatch(/Q5\d|2\.\d{1,2}|D\d/);
      }
    });

    it(`${id}: no compliance word in the pack's own words (its standpoint, interpretations, shapes, qualifications and observations)`, () => {
      const pack = loadPack(id);
      const ours = JSON.stringify({
        standpoint: pack.standpoint,
        templates: pack.conditionTemplates,
        observations: pack.observations,
        expectations: pack.expectations.map((e) => ({ interpretation: e.interpretation, leaves: e.requirement?.leaves ?? e.population?.leaves, qualifications: e.qualifications, time: e.time, population: e.population?.members })),
      });
      expect(ours).not.toMatch(COMPLIANCE);
    });
  }

  it("refuses a pack whose concept is not a RULE, whose proposition is about the world, whose evidence is anchored outside knowledge/, or whose provenance is missing", () => {
    const pack = raw("dora");
    expect(() => checkPack({ ...pack, concepts: [{ id: "dora.Regulation", name: "x", kind: "ENTITY" }] }, "dora")).toThrow(/never a party, an agreement or a system/);
    expect(() => checkPack({ ...pack, propositions: [...pack.propositions, { id: "dora.X", kind: "STATEMENT", statement: "Halden is authorised.", about: ["w.Halden"] }] }, "dora")).toThrow(/holds no fact about any organisation/);
    expect(() => checkPack({ ...pack, evidence: [{ ...pack.evidence[0]!, anchor: "halden/Register/functions" }] }, "dora")).toThrow(/anchored under knowledge\//);
    expect(() => checkPack({ ...pack, retrieval: { ...pack.retrieval, date: "" } }, "dora")).toThrow(/not an ISO date/);
    expect(() => checkPack({ ...pack, expectations: [{ ...pack.expectations[0]!, quote: { point: "1", text: "one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty one two three four five six" } }] }, "dora")).toThrow(/under twenty-five/);
    expect(() => checkPack({ ...pack, expectations: [{ ...pack.expectations[0]!, classification: "WORKAROUND" }] }, "dora")).toThrow(/one of CLEAN/);
    expect(() => checkPack({ ...pack, expectations: [{ ...pack.expectations[0]!, conditions: [] }] }, "dora")).toThrow(/names no condition template/);
    expect(() => checkPack({ ...pack, expectations: [{ ...pack.expectations[0]!, requirement: { term: "nowhere", leaves: {} } }] }, "dora")).toThrow(/leaves do not describe/);
  });
});

describe("the vocabulary is shared and documentary", () => {
  it("every expectation's subject kind and every population's member kind names a concept of the organisational vocabulary, and the vocabulary is read by no code", () => {
    const vocabulary = readJson(path.join(PACKS_ROOT, "organisation", "vocabulary.json")) as { concepts: { id: string }[]; matters: { id: string; packs: string[] }[] };
    const ids = new Set(vocabulary.concepts.map((c) => c.id));
    for (const id of PACKS) {
      for (const e of loadPack(id).expectations) {
        expect(ids.has(e.subject), `${id} ${e.point} subject ${e.subject}`).toBe(true);
        if (e.population !== undefined) expect([...ids].some((v) => e.population!.members.includes(v)), `${id} ${e.point} member kind`).toBe(true);
        // A matter is an identifier two packs must agree on and neither owns: every one is listed with the packs that use it.
        const matter = vocabulary.matters.find((m) => m.id === e.matter);
        expect(matter, `${id} ${e.point} matter ${e.matter} is listed`).toBeDefined();
        expect(matter?.packs, `${id} ${e.point} matter ${e.matter} lists ${id}`).toContain(id);
      }
    }
    const code = readFileSync(path.join(PACKS_ROOT, "bind.ts"), "utf8");
    expect(code).not.toMatch(/vocabulary|org\./);
  });
});

describe("the seams", () => {
  it("nothing in src/ or tools/ imports packs/, and packs/ imports only the reconnaissance factory and the frozen normative module", () => {
    const src = [...sourceFiles(path.join(ROOT, "src"))];
    expect(src.filter((file) => /packs\//.test(readFileSync(file, "utf8")))).toEqual([]);
    const code = readFileSync(path.join(PACKS_ROOT, "bind.ts"), "utf8");
    const imports = [...new Set([...code.matchAll(/from\s+"([^"]+)"/g)].map((m) => m[1]!).filter((m) => m.startsWith(".")))];
    expect(imports.sort()).toEqual(["../src/normative/index.js", "../src/reconnaissance/model.js"]);
    // No regime name and no derivation in the binder: it binds names to ids and concatenates.
    expect(code).not.toMatch(/\b(dora|gdpr|nis2|DORA|GDPR)\b|2025\/301|eu-2025-301/);
    expect(code).not.toMatch(/standing\(|readTerm|readApplicability|weakest|strongest/);
  });

  it("the frozen module's version is the one stage 2 froze", () => {
    expect(readFileSync(path.join(ROOT, "src", "normative", "normative.ts"), "utf8")).toContain('export const CALCULATION_VERSION = "normative-evaluation/4";');
  });
});
