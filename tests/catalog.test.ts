/**
 * Invariants of the standards catalog.
 *
 * `npm run catalog` already refuses a malformed entry, an undefined condition
 * token, a quotation past the limit or a stale generated page. These tests
 * cover the properties that the validator cannot state as a per-file rule:
 * that the router stays small, deterministic and non-conclusive, that the
 * catalog never leaks into the precedent corpus, and that the separation
 * between a source and our reading of it is carried by structure rather than
 * by good intentions.
 */

import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

// The catalog tooling is plain ESM JavaScript, like the corpus tooling.
// @ts-expect-error untyped local module
import { ROUTER_LIMIT, derive, loadCatalog, parsePackMap, parseQueries, route } from "../tools/catalog.mjs";
// @ts-expect-error untyped local module
import { loadCorpus } from "../tools/corpus.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const catalog = loadCatalog(ROOT);
const derived = derive(catalog);

describe("the catalog loads", () => {
  it("has no validation problems", () => {
    expect(catalog.problems).toEqual([]);
  });

  it("holds at least one entry", () => {
    expect(catalog.entries.length).toBeGreaterThan(0);
  });
});

describe("the router", () => {
  const queries = parseQueries(ROOT);
  const packMap = parsePackMap(ROOT);
  const answers = queries.map((query: any) => ({
    query,
    result: route(catalog, query.tokens, { packMap }),
  }));

  it("has enough worked project descriptions to be demonstrated", () => {
    expect(queries.length).toBeGreaterThanOrEqual(8);
    for (const query of queries) {
      expect(String(query.description ?? ""), query.question).not.toEqual("");
      expect(String(query.note ?? ""), query.question).not.toEqual("");
    }
  });

  it("returns a small candidate set for every worked query", () => {
    for (const { query, result } of answers) {
      // The limit plus the coverage additions, which are capped at four.
      expect(result.candidates.length, query.question).toBeLessThanOrEqual(ROUTER_LIMIT + 4);
    }
  });

  it("is deterministic and does not depend on the order conditions are given in", () => {
    for (const { query } of answers) {
      const first = route(catalog, query.tokens, { packMap }).candidates.map((c: any) => c.entry.id);
      const second = route(catalog, [...query.tokens].reverse(), { packMap }).candidates.map(
        (c: any) => c.entry.id,
      );
      expect(new Set(second)).toEqual(new Set(first));
    }
  });

  it("explains every candidate it returns", () => {
    for (const { query, result } of answers) {
      for (const candidate of result.candidates) {
        expect(candidate.matched.length, `${query.question}: ${candidate.entry.id}`).toBeGreaterThan(0);
        for (const line of candidate.matched) {
          expect(line.reason.length).toBeGreaterThan(20);
          expect(line.hits.length).toBeGreaterThan(0);
        }
      }
    }
  });

  it("ends every non-empty route in a question for a person", () => {
    for (const { query, result } of answers) {
      if (result.candidates.length === 0) continue;
      expect(result.specialistQuestion, query.question).not.toEqual("");
    }
  });

  it("tells at least one worked query that a question needs a specialist", () => {
    const withSpecialist = answers.filter(({ result }: any) => result.specialist.length > 0);
    expect(withSpecialist.length).toBeGreaterThan(0);
    for (const { result } of withSpecialist) {
      for (const item of result.specialist) {
        expect(item.line.verdict).toEqual("REQUIRES SPECIALIST DETERMINATION");
      }
    }
  });

  it("says what these facts do not appear to reach, with the fact that would reverse it", () => {
    const withNegative = answers.filter(({ result }: any) => result.notApplicable.length > 0);
    expect(withNegative.length).toBeGreaterThan(0);
    for (const { result } of withNegative) {
      for (const item of result.notApplicable) {
        expect(item.line.verdict).toEqual("DOES NOT APPEAR RELEVANT");
        expect(item.line.reason.length).toBeGreaterThan(20);
      }
    }
  });

  it("never puts one source in both the investigate and the not-reached lists", () => {
    for (const { query, result } of answers) {
      const investigate = new Set(result.candidates.map((c: any) => c.entry.id));
      for (const item of result.notApplicable) {
        expect(investigate.has(item.entry.id), `${query.question}: ${item.entry.id}`).toBe(false);
      }
    }
  });

  it("names the packs worth reading, and how each was reached", () => {
    for (const { result } of answers) {
      for (const pack of result.packs) {
        expect(pack.viaMap.length + pack.viaSources.length).toBeGreaterThan(0);
      }
    }
  });

  it("reports what it suppressed rather than silently truncating", () => {
    const everyToken = [...derived.conditionIndex.keys()];
    const result = route(catalog, everyToken, { packMap });
    expect(result.candidates.length).toBeLessThanOrEqual(ROUTER_LIMIT + 4);
    if (catalog.entries.length > ROUTER_LIMIT) {
      expect(result.suppressed).toBeGreaterThan(0);
    }
  });

  it("answers a condition no entry addresses by naming the gap", () => {
    const unused = catalog.vocab.conditions.filter((token: string) => !derived.conditionIndex.has(token));
    if (unused.length === 0) return;
    const result = route(catalog, [unused[0]], { packMap });
    expect(result.candidates.length).toEqual(0);
    expect(result.uncovered).toContain(unused[0]);
  });
});

describe("every entry", () => {
  it("carries at least one applicability line and one specialist question", () => {
    for (const entry of catalog.entries) {
      expect(entry.applicability.length, entry.id).toBeGreaterThan(0);
      expect(entry.counts.specialist, entry.id).toBeGreaterThan(0);
    }
  });

  it("names a source the packs can be traced to, or says no pack cites it", () => {
    for (const entry of catalog.entries) {
      const relationships = entry.sections.get("## Pack relationships") ?? "";
      if (entry.packs.length === 0) {
        expect(relationships.length, `${entry.id}: uncited entry must explain itself`).toBeGreaterThan(80);
      }
    }
  });

  it("keeps normative wording out of our own sections", () => {
    for (const entry of catalog.entries) {
      for (const heading of ["## Semantic reading", "## Assurance questions", "## Specialist questions"]) {
        const text = entry.sections.get(heading) ?? "";
        expect(/\bshall\b/i.test(text), `${entry.id} ${heading}`).toBe(false);
      }
    }
  });

  it("dates both the reading and the status check", () => {
    for (const entry of catalog.entries) {
      expect(entry.data.researched, entry.id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(entry.data.status_checked, entry.id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });
});

describe("the catalog does not leak into the corpus", () => {
  const corpus = loadCorpus(ROOT);

  it("has no precedent citing a catalog entry as a witness", () => {
    const ids = new Set(catalog.entries.map((entry: any) => entry.id));
    for (const precedent of corpus.precedents) {
      for (const witness of precedent.witnesses ?? []) {
        expect(ids.has(witness), `${precedent.id} cites ${witness}`).toBe(false);
      }
    }
  });

  it("keeps the two bodies of knowledge in separate directories", () => {
    for (const entry of catalog.entries) {
      expect(entry.file.startsWith("catalog/sources/")).toBe(true);
    }
  });
});

describe("routes for records, incidents and editions", () => {
  const candidates = (...tokens: string[]) =>
    route(catalog, tokens).candidates.map((item: any) => item.entry.id);

  it("distinguishes three questions in one jurisdiction", () => {
    expect(candidates("slovenia", "employee-monitoring", "rights-request")[0]).toBe("si-zvop-2");
    expect(candidates("slovenia", "security-logging")[0]).toBe("si-zinfv-1");
    expect(candidates("slovenia", "archival-preservation", "original-equivalence")[0]).toBe("si-zvdaga");
  });

  it("retrieves both legal layers for the worked Slovenian rights request", () => {
    const query = parseQueries(ROOT).find((q: any) => q.tokens.includes("slovenia") && q.tokens.includes("rights-request"));
    expect(query).toBeDefined();
    expect(candidates(...query.tokens)).toEqual(
      expect.arrayContaining(["si-zvop-2", "gdpr-2016-679", "edpb-guidelines-07-2020-controller-processor"]),
    );
  });

  it("keeps sector exclusions available to a specialist alongside candidate sources", () => {
    const result = route(catalog, ["slovenia", "financial-entity", "national-law-dependent"]);
    expect(result.specialist.some((item: any) =>
      item.entry.id === "si-zinfv-1" && item.line.verdict === "REQUIRES SPECIALIST DETERMINATION"
    )).toBe(true);
  });

  it("routes recurrence by role and connects the corrected reference to its target", () => {
    expect(candidates("eu-eea", "managed-services", "incident-recurrence", "security-logging")[0])
      .toBe("nis2-implementing-2024-2690");
    const financial = candidates("financial-entity", "incident-recurrence", "operational-resilience");
    expect(financial[0]).toBe("dora-classification-2024-1772");
    const risk = catalog.byId.get("dora-ict-risk-2024-1774");
    expect(risk.related).toContain(financial[0]);
    expect(risk.versions).toContainEqual(expect.objectContaining({
      identifier: "32024R1774R(02)", status: "corrigendum", date: "2025-05-15",
    }));
  });

  it.each([
    ["qualified-ledger", "eidas-ledgers-2025-2531"],
    ["qualified-archiving", "eidas-archiving-2025-2532"],
    ["qualified-signature-preservation", "eidas-preservation-2025-1946"],
  ])("keeps the %s service distinguishable from its neighbours", (token, source) => {
    expect(candidates(token)[0]).toBe(source);
    expect(catalog.byId.get("eidas-regulation-910-2014").related).toContain(source);
    expect(catalog.byId.get(source).related).toContain("eidas-regulation-910-2014");
  });

  it("preserves the historical quality edition and limits the new readings to public metadata", () => {
    const previous = catalog.byId.get("iso-9001-2015");
    const current = catalog.byId.get("iso-9001-2026");
    expect(previous.data.superseded_by).toBe(current.id);
    expect(current.data.supersedes).toBe(previous.id);
    expect(previous.data.status).toBe("superseded");
    expect(current.data.lineage).toBe(previous.data.lineage);
    expect(candidates("quality-management", "certification-sought", "edition-transition"))
      .toEqual(expect.arrayContaining([previous.id, current.id]));
    const cloud = candidates("cloud-services", "network-and-information-security")[0];
    expect(cloud).toBe("iso-iec-27017-2026");
    for (const id of [current.id, cloud]) {
      expect(catalog.byId.get(id).data).toMatchObject({
        research_depth: "partial", text_availability: "paywalled",
      });
    }
  });
});

describe("applicability", () => {
  it("never rests a positive verdict on who the reader is alone", () => {
    const carrying = new Set(catalog.vocab.carrying);
    for (const entry of catalog.entries) {
      for (const line of entry.applicability) {
        if (!["LIKELY RELEVANT", "MAY APPLY"].includes(line.verdict)) continue;
        const carries = line.conditions.some((token: string) => carrying.has(token));
        expect(carries, `${entry.id}: ${line.verdict} | ${line.conditions.join(", ")}`).toBe(true);
      }
    }
  });

  it("gives a reason long enough to name the source's own trigger", () => {
    for (const entry of catalog.entries) {
      for (const line of entry.applicability) {
        expect(line.reason.length, `${entry.id}: ${line.conditions.join(", ")}`).toBeGreaterThan(30);
      }
    }
  });

  it("never states a conclusion about a reader", () => {
    const forbidden = /\byou (?:must|are required|have to)\b|\bthis applies to you\b/i;
    for (const entry of catalog.entries) {
      for (const line of entry.applicability) {
        expect(forbidden.test(line.reason), `${entry.id}`).toBe(false);
      }
    }
  });
});

describe("versioned evidence", () => {
  it("keeps a superseded or withdrawn entry only with a reason to keep it", () => {
    for (const entry of catalog.entries) {
      if (!["superseded", "withdrawn"].includes(entry.data.status)) continue;
      expect(String(entry.data.still_relevant_for ?? "").length, entry.id).toBeGreaterThan(10);
    }
  });

  it("groups every entry under a lineage", () => {
    for (const entry of catalog.entries) {
      expect(String(entry.data.lineage ?? ""), entry.id).not.toEqual("");
    }
  });
});
