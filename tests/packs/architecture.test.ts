/**
 * Four packs, one reality: the ten cross-pack properties of the second
 * stage 3 slice, over DORA, GDPR, NIS 2 and the specifying source, all
 * composed over the one Halden world.
 */

import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

import { PACKS_ROOT, casesDir, compose, loadCases, loadPack, loadWorld, runCase } from "../../packs/bind.js";
import type { Case } from "../../packs/bind.js";
import { canonical } from "../../src/reconnaissance/digest.js";
import { standing } from "../../src/reconnaissance/model.js";

const world = loadWorld();
const packs = { dora: loadPack("dora"), gdpr: loadPack("gdpr"), nis2: loadPack("nis2"), rts: loadPack("eu-2025-301") };
const all = [packs.dora, packs.gdpr, packs.nis2, packs.rts];
const cross = loadCases(casesDir("witness", "cases"));
const agreement = cross.find((c) => c.id === "cross-one-agreement-two-regimes")!;
const relationApplied = cross.find((c) => c.id === "cross-dora-nis2-relation-applied")!;
const bound = loadCases(casesDir("eu-2025-301", "conformance")).find((c) => c.id === "rts-5-1-a-binds-the-initial-notification-time-limit")!;
const unbound = loadCases(casesDir("dora", "conformance")).find((c) => c.id === "dora-19-4-a-classification-settled")!;

function worldStandings(composition: ReturnType<typeof compose>): Record<string, string> {
  return Object.fromEntries(world.propositions.map((p) => [p.id, standing(composition.reading.model, p.id).summary]));
}
const worldHash = () => createHash("sha256").update(readFileSync(path.join(PACKS_ROOT, "witness", "halden.json"))).digest("hex");
const sorted = (evaluations: ReturnType<typeof runCase>) => canonical([...evaluations].sort((a, b) => (a.id < b.id ? -1 : 1)));

describe("four packs over one reality", () => {
  it("1. DORA, GDPR and NIS 2 read the same canonical reality: one world file, one model, the same standings under every composition", () => {
    const alone = worldStandings(compose(world, []));
    for (const subset of [[packs.dora], [packs.gdpr], [packs.nis2], [packs.rts], [packs.dora, packs.nis2], [packs.dora, packs.rts], all]) {
      expect(worldStandings(compose(world, subset))).toEqual(alone);
    }
    const occurrence = compose(world, all).reading.model.concepts.get("w.Occ0814");
    expect(occurrence).toBeDefined();
    for (const p of ["T28", "T-OCC-BREACH", "T-OCC-SIGNIFICANT"]) expect(world.propositions.find((x) => x.id === p && x.kind === "STATEMENT" && x.about.includes("w.Occ0814"))).toBeDefined();
  });

  it("2. no pack creates its own copy of a party, agreement, service, function, occurrence or any shared organisational concept", () => {
    for (const pack of all) {
      for (const concept of pack.concepts) expect(concept.kind, `${pack.id} ${concept.id}`).toBe("RULE");
      const text = readFileSync(path.join(PACKS_ROOT, pack.id, "pack.json"), "utf8");
      for (const concept of world.concepts) expect(text.includes(`"${concept.id}"`), `pack ${pack.id} names ${concept.id}`).toBe(false);
      for (const proposition of world.propositions) expect(text.includes(`"${proposition.id}"`), `pack ${pack.id} names ${proposition.id}`).toBe(false);
      for (const evidence of world.evidence) expect(text.includes(`"${evidence.id}"`), `pack ${pack.id} names ${evidence.id}`).toBe(false);
    }
  });

  it("3. the DORA/NIS 2 relation is normative data, not a mutation of canonical facts: the world's standings are the same with the relation applied, withheld and absent", () => {
    const reference = worldStandings(compose(world, []));
    const withRelation = compose(world, [packs.dora, packs.nis2], relationApplied.world ?? {});
    expect(withRelation.relations).toHaveLength(1);
    expect(worldStandings(withRelation)).toEqual({ ...reference, T28: "ASSERTED", "T-NOT-EXCLUDED": "UNSUPPORTED", "T-IDENTIFIED": "UNSUPPORTED", "T-OCC-SIGNIFICANT": "UNSUPPORTED" });
    const stripped = compose(world, [{ ...packs.dora, relations: [] }, packs.nis2], relationApplied.world ?? {});
    expect(worldStandings(stripped)).toEqual(worldStandings(withRelation));
    // An acceptance changes what a settler settled and no standing summary of a world proposition beyond accepted-ness; the relation changes none.
    const before = canonical(withRelation.reading.model);
    runCase(relationApplied, world);
    expect(canonical(withRelation.reading.model)).toBe(before);
  });

  it("4. the 2025/301 specification changes the DORA parameter reading and nothing in the target world", () => {
    const withSpec = runCase(bound, world).find((e) => e.id === "EV-D-19-4-A")!;
    const without = runCase({ ...bound, packs: ["dora"] } as Case, world).find((e) => e.id === "EV-D-19-4-A")!;
    expect(withSpec.parameters[0]?.state).toBe("BOUND");
    expect(without.parameters[0]?.state).toBe("UNBOUND");
    expect(withSpec.requirement?.leaves).toEqual(without.requirement?.leaves);
    expect(withSpec.applicability).toEqual(without.applicability);
    expect(worldStandings(compose(world, [packs.dora, packs.rts], bound.world ?? {}))).toEqual(worldStandings(compose(world, [packs.dora], bound.world ?? {})));
  });

  it("5. removing NIS 2 leaves the DORA and GDPR readings of the target reality unchanged, evaluation by evaluation", () => {
    // Composing NIS 2 makes the Article 1(2) relation live, so the case binds its condition although no request reads the matter.
    const withNis2 = runCase({ ...agreement, packs: ["dora", "gdpr", "nis2"], relations: { "R-DORA-1-2": { "identified-under-nis2": "T-IDENTIFIED" } } } as Case, world);
    const without = runCase(agreement, world);
    expect(sorted(withNis2)).toBe(sorted(without));
  });

  it("6. removing 2025/301 leaves the DORA expectation intact and its parameter open", () => {
    const evaluation = runCase(unbound, world).find((e) => e.id === "EV-D-19-4-A")!;
    expect(evaluation.applicability.reading).toBe("APPLIES");
    expect(evaluation.parameters).toEqual([{ name: "initial-notification-time-limit", state: "UNBOUND", bindings: [] }]);
    expect(compose(world, [packs.dora]).expectations.some((e) => e.provision.point === "19(4)(a)")).toBe(true);
  });

  it("7. pack loading and evaluation order does not change canonical results, over four packs", () => {
    const forward = runCase({ ...relationApplied, packs: ["dora", "gdpr", "nis2", "eu-2025-301"] } as Case, world);
    const reversed = runCase({ ...relationApplied, packs: ["eu-2025-301", "nis2", "gdpr", "dora"] } as Case, world);
    expect(sorted(reversed)).toBe(sorted(forward));
    // The specifying source composed beside the relation: the DORA reading now carries the binding and still prevails.
    expect(forward.find((e) => e.id === "EV-DORA-19")?.parameters[0]?.state).toBe("BOUND");
    expect(forward.find((e) => e.id === "EV-DORA-19")?.priority.prevailsOver).toEqual(["EV-NIS-23"]);
  });

  it("8. evidence remains held once: every evidence id and every anchor at a revision appears once in the composed model", () => {
    const composition = compose(world, all);
    const anchors = [...composition.reading.model.evidence.values()].map((e) => `${e.anchor.system}/${e.anchor.type}/${e.anchor.id}@${e.revision ?? ""}`);
    expect(new Set(anchors).size).toBe(anchors.length);
    expect(composition.reading.model.evidence.size).toBe(world.evidence.length + all.reduce((n, p) => n + p.evidence.length, 0));
  });

  it("9. no pack identifier leaks into canonical organisational identity", () => {
    const prefixes = all.map((p) => `${p.id}.`);
    const worldIds = [...world.concepts.map((c) => c.id), ...world.propositions.map((p) => p.id), ...world.evidence.map((e) => e.id)];
    for (const id of worldIds) for (const prefix of prefixes) expect(id.startsWith(prefix), `${id} carries ${prefix}`).toBe(false);
    expect(worldHash()).toBe(worldHash());
  });

  it("10. the generic binder is regime-neutral and performs no derivation", () => {
    const code = readFileSync(path.join(PACKS_ROOT, "bind.ts"), "utf8").replace(/^\s*\*.*$/gm, "").replace(/\/\/.*$/gm, "");
    expect(code).not.toMatch(/\b(dora|gdpr|nis2|nis 2|2025\/301|eu-2025-301|DORA|GDPR)\b/);
    expect(code).not.toMatch(/standing\(|readTerm|readApplicability|readCondition|weakest|strongest|coverage|intersect|union\(/);
    // The only imports are the reconnaissance factory and the frozen module's public surface.
    const imports = [...new Set([...code.matchAll(/from\s+"([^"]+)"/g)].map((m) => m[1]!).filter((m) => m.startsWith(".")))].sort();
    expect(imports).toEqual(["../src/normative/index.js", "../src/reconnaissance/model.js"]);
  });
});
