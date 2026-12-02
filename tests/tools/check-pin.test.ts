/**
 * The pin integrity check hashes the tree it lives in, deterministically,
 * and reads the record beside the tree. Run as a process, the way a
 * workspace runs it.
 */

import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const TOOL = path.join(ROOT, "tools", "check-pin.mjs");

function run(args: readonly string[]): { readonly code: number; readonly out: string } {
  try {
    return { code: 0, out: execFileSync(process.execPath, [TOOL, ...args], { cwd: ROOT, encoding: "utf8", stdio: "pipe" }) };
  } catch (error) {
    const failure = error as { status?: number; stdout?: string; stderr?: string };
    return { code: failure.status ?? 1, out: `${failure.stdout ?? ""}${failure.stderr ?? ""}` };
  }
}

// Multiple subprocesses hash the complete tree; disk contention can exceed 5 s.
describe("check-pin", { timeout: 30_000 }, () => {
  it("prints the same hash twice", () => {
    const first = run(["--print"]);
    const second = run(["--print"]);
    expect(first.code).toBe(0);
    expect(first.out.trim()).toMatch(/^sha256:[0-9a-f]{64}$/);
    expect(second.out).toBe(first.out);
  });

  it("passes against a record that carries the tree's hash, and fails against one that does not", () => {
    const hash = run(["--print"]).out.trim();
    const dir = mkdtempSync(path.join(tmpdir(), "pin-"));
    const good = path.join(dir, "good.pin.md");
    writeFileSync(good, `# Pinned semantic-core\n\n| | |\n| --- | --- |\n| release tag | v0 |\n| tree hash | ${hash} |\n`, "utf8");
    expect(run(["--record", good])).toMatchObject({ code: 0 });
    const stale = path.join(dir, "stale.pin.md");
    writeFileSync(stale, `| tree hash | sha256:${"0".repeat(64)} |\n`, "utf8");
    const failed = run(["--record", stale]);
    expect(failed.code).toBe(1);
    expect(failed.out).toContain("differs from its record");
    const empty = path.join(dir, "empty.pin.md");
    writeFileSync(empty, "# no hash here\n", "utf8");
    expect(run(["--record", empty])).toMatchObject({ code: 2 });
  });
});
