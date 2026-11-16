/**
 * `check-artefacts` reads the provenance line back from committed documents
 * and says which rest on a model that has since changed. Run as a process,
 * over the worked example, the way a workspace runs it over its pages.
 */

import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const TOOL = path.join(ROOT, "tools", "recon.mjs");
const EXAMPLE = "docs/reconnaissance/example";

function run(args: readonly string[]): { readonly code: number; readonly out: string } {
  try {
    return { code: 0, out: execFileSync(process.execPath, [TOOL, ...args], { cwd: ROOT, encoding: "utf8", stdio: "pipe" }) };
  } catch (error) {
    const failure = error as { status?: number; stdout?: string; stderr?: string };
    return { code: failure.status ?? 1, out: `${failure.stdout ?? ""}${failure.stderr ?? ""}` };
  }
}

describe("check-artefacts", () => {
  it("finds every rendered example document current against the model it was rendered from, and lists the authored files as unstamped", () => {
    const result = run(["check-artefacts", `${EXAMPLE}/working-model.json`, `${EXAMPLE}/investigation-findings.json`, "--in", EXAMPLE]);
    expect(result.code, result.out).toBe(0);
    expect(result.out).toContain("5 current, 0 stale, 3 unstamped");
    expect(result.out).toMatch(/current\s+docs\/reconnaissance\/example\/product-model\.html/);
    expect(result.out).toMatch(/unstamped\s+docs\/reconnaissance\/example\/investigation-brief\.md/);
  });

  it("reports every rendered document stale when the model it is checked against differs, and exits 1", () => {
    const result = run(["check-artefacts", `${EXAMPLE}/working-model.json`, "--in", EXAMPLE]);
    expect(result.code).toBe(1);
    expect(result.out).toContain("0 current, 5 stale, 3 unstamped");
    expect(result.out).toContain("rendered from model sha256:");
    expect(result.out).toContain("Regenerate it; never edit it.");
  });

  it("refuses to run without a target", () => {
    const result = run(["check-artefacts", `${EXAMPLE}/working-model.json`]);
    expect(result.code).toBe(1);
    expect(result.out).toContain("--in");
  });
});
