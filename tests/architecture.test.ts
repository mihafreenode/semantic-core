/**
 * Architectural seams, extracted from Situation Room.
 *
 * Casting to a branded or factory-guarded type recreates it without its
 * invariants. The type system stops the accident; these tests stop the
 * deliberate bypass. Situation Room adds a persistence boundary (JSON.parse
 * only in its store); this repository has no store yet, so that half is not
 * here. Add it with the first persistence perspective.
 */

import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

import { sourceFiles } from "./helpers/files.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const REVIVAL_BYPASS: ReadonlyArray<{ pattern: RegExp; why: string }> = [
  { pattern: /\bas\s+Attributed\s*</, why: "cast to Attributed<T>" },
  { pattern: /\bas\s+Link\b(?!Row|Target|Relation|Input)/, why: "cast to Link" },
  { pattern: /\bas\s+Provenance\b(?!Input|Method)/, why: "cast to Provenance" },
  { pattern: /\bas\s+SubjectRef\b/, why: "cast to SubjectRef" },
  { pattern: /\bas\s+Instant\b/, why: "cast to Instant" },
  { pattern: /\bas\s+Duration\b/, why: "cast to Duration" },
];

/** Where the branded types are defined and the factories live. */
const REVIVAL_EXEMPT = new Set(["src/kernel/time.ts"]);

describe("revival seam: values are constructed through factories, never asserted", () => {
  it("finds no cast that bypasses an invariant-enforcing factory", () => {
    const files = sourceFiles(path.join(ROOT, "src"))
      .map((file) => path.relative(ROOT, file).split(path.sep).join("/"))
      .filter((file) => !REVIVAL_EXEMPT.has(file));
    expect(files.length).toBeGreaterThan(0);

    const offences: string[] = [];
    for (const file of files) {
      const contents = readFileSync(path.join(ROOT, file), "utf8");
      for (const { pattern, why } of REVIVAL_BYPASS) {
        if (pattern.test(contents)) offences.push(`${file}: ${why}`);
      }
    }
    expect(offences).toEqual([]);
  });

  it("would catch a bypass", () => {
    const bypass = "const amount = row.value as Attributed<number>;";
    expect(REVIVAL_BYPASS.some(({ pattern }) => pattern.test(bypass))).toBe(true);
  });

  it("does not flag legitimate row and input types", () => {
    const legitimate = [
      "const rows = result as unknown as LinkRow[];",
      "const input = value as ProvenanceInput;",
      "const target = value as LinkTarget;",
    ].join("\n");
    expect(REVIVAL_BYPASS.filter(({ pattern }) => pattern.test(legitimate))).toEqual([]);
  });
});

describe("dependency direction", () => {
  it("lets the library import the kernel and never the reverse", () => {
    const kernelFiles = sourceFiles(path.join(ROOT, "src", "kernel"));
    const offenders = kernelFiles.filter((file) => /from\s+"\.\.\/library\//.test(readFileSync(file, "utf8")));
    expect(offenders).toEqual([]);
  });

  it("keeps presentation apart from meaning: it imports no semantic module, and no semantic module below reconnaissance imports it", () => {
    // A perspective builds a Document; a deliverer renders one. The document
    // model and the deliverers must not know what a working model is, or a
    // format decision would be a semantic decision; and the kernel and
    // library must not know how anything is displayed.
    const presentation = sourceFiles(path.join(ROOT, "src", "presentation"));
    expect(presentation.length).toBeGreaterThan(0);
    const reachingIn = presentation.filter((file) => /from\s+"\.\.\/(kernel|library|reconnaissance|inquiry)\//.test(readFileSync(file, "utf8")));
    expect(reachingIn).toEqual([]);
    const lower = [...sourceFiles(path.join(ROOT, "src", "kernel")), ...sourceFiles(path.join(ROOT, "src", "library"))];
    const reachingOut = lower.filter((file) => /from\s+"\.\.\/presentation\//.test(readFileSync(file, "utf8")));
    expect(reachingOut).toEqual([]);
  });

  it("keeps the scenario machinery generic: it imports the kernel, the library and presentation, never a domain, and nothing below it imports it", () => {
    // A domain is ordinary TypeScript outside src/ (examples/). The forward
    // machinery runs it and must not know it; and the kernel, the library and
    // presentation must not know that anything runs.
    const scenario = sourceFiles(path.join(ROOT, "src", "scenario"));
    expect(scenario.length).toBeGreaterThan(0);
    const reachingOut = scenario.filter((file) => /from\s+"\.\.\/\.\.\/examples\/|from\s+"\.\.\/(reconnaissance|inquiry)\//.test(readFileSync(file, "utf8")));
    expect(reachingOut).toEqual([]);
    const lower = [
      ...sourceFiles(path.join(ROOT, "src", "kernel")),
      ...sourceFiles(path.join(ROOT, "src", "library")),
      ...sourceFiles(path.join(ROOT, "src", "presentation")),
      ...sourceFiles(path.join(ROOT, "src", "reconnaissance")),
      ...sourceFiles(path.join(ROOT, "src", "inquiry")),
    ];
    const reachingIn = lower.filter((file) => /from\s+"\.\.\/scenario\//.test(readFileSync(file, "utf8")));
    expect(reachingIn).toEqual([]);
    // And nothing in src/ imports a domain.
    const all = sourceFiles(path.join(ROOT, "src"));
    expect(all.filter((file) => /examples\//.test(readFileSync(file, "utf8").replace(/^\s*\*.*$/gm, "")))).toEqual([]);
  });

  it("lets reconnaissance import the kernel and the library, and neither imports it back", () => {
    // The reconnaissance pack is the first opinionated pack carried as code.
    // It consumes the kernel's references, provenance and time; nothing
    // below it may know it exists, or the pack's stances would leak into
    // the core by import.
    const lower = [...sourceFiles(path.join(ROOT, "src", "kernel")), ...sourceFiles(path.join(ROOT, "src", "library"))];
    const offenders = lower.filter((file) => /from\s+"\.\.\/reconnaissance\//.test(readFileSync(file, "utf8")));
    expect(offenders).toEqual([]);
  });

  it("lets normative import the kernel, the library and the reconnaissance model, never the inquiry, and nothing imports it back", () => {
    // Evaluations read canonical facts and normative expectations and write
    // into neither. The module reads any { model, scopes } value, so it needs
    // the inquiry's shape and never the inquiry itself, which nothing may
    // import; it renders nothing, runs no scenario and knows no domain.
    const normative = sourceFiles(path.join(ROOT, "src", "normative"));
    expect(normative.length).toBeGreaterThan(0);
    const reachingOut = normative.filter((file) => /from\s+"\.\.\/(inquiry|scenario|presentation)\/|from\s+"\.\.\/\.\.\/examples\//.test(readFileSync(file, "utf8")));
    expect(reachingOut).toEqual([]);
    const others = [
      ...sourceFiles(path.join(ROOT, "src", "kernel")),
      ...sourceFiles(path.join(ROOT, "src", "library")),
      ...sourceFiles(path.join(ROOT, "src", "presentation")),
      ...sourceFiles(path.join(ROOT, "src", "reconnaissance")),
      ...sourceFiles(path.join(ROOT, "src", "inquiry")),
      ...sourceFiles(path.join(ROOT, "src", "scenario")),
    ];
    const reachingIn = others.filter((file) => /from\s+"\.\.\/normative\//.test(readFileSync(file, "utf8")));
    expect(reachingIn).toEqual([]);
  });

  it("lets inquiry import the kernel, the reconnaissance model and presentation, and nothing imports it back", () => {
    // An inquiry is machinery over the reconnaissance model plus one stance
    // (two worlds and a boundary). It adds nothing the model must know
    // about, so nothing below it may import it; and it needs no domain, no
    // scenario and no library vocabulary of its own.
    const inquiry = sourceFiles(path.join(ROOT, "src", "inquiry"));
    expect(inquiry.length).toBeGreaterThan(0);
    const reachingOut = inquiry.filter((file) => /from\s+"\.\.\/(library|scenario)\/|from\s+"\.\.\/\.\.\/examples\//.test(readFileSync(file, "utf8")));
    expect(reachingOut).toEqual([]);
    const others = [
      ...sourceFiles(path.join(ROOT, "src", "kernel")),
      ...sourceFiles(path.join(ROOT, "src", "library")),
      ...sourceFiles(path.join(ROOT, "src", "presentation")),
      ...sourceFiles(path.join(ROOT, "src", "reconnaissance")),
      ...sourceFiles(path.join(ROOT, "src", "scenario")),
    ];
    const reachingIn = others.filter((file) => /from\s+"\.\.\/inquiry\//.test(readFileSync(file, "utf8")));
    expect(reachingIn).toEqual([]);
  });
});
