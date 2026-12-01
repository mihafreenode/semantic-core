/** A self-consistent fingerprint must not certify bytes different from the chosen commit. */
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, realpathSync, rmSync, symlinkSync, writeFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const TOOL = path.join(ROOT, "tools/export-pin.mjs");
const temporary = realpathSync(tmpdir());
const scratch = mkdtempSync(path.join(temporary, "pin-export-"));
const repo = path.join(scratch, "source");
const files: Record<string, Buffer> = {
  ".gitattributes": Buffer.from("keep-crlf.txt -text\nbinary.bin -text\nforced.txt text eol=crlf\nignored.txt export-ignore\nsubst.txt export-subst\nfiltered.txt filter=explode\n"),
  "ordinary.txt": Buffer.from("alpha\nbeta\n"),
  "forced.txt": Buffer.from("explicit checkout conversion\n"),
  "keep-crlf.txt": Buffer.from("intentional\r\nCRLF\r\n"),
  "binary.bin": Buffer.from([0, 255, 13, 10, 128, 42]),
  "ignored.txt": Buffer.from("Still part of the commit.\n"),
  "subst.txt": Buffer.from("$Format:%H$\n"),
  "filtered.txt": Buffer.from("Must not run a smudge filter.\n"),
  "nested/č.txt": Buffer.from("Nested UTF-8 path and content: č.\n"),
  "tools/check-pin.mjs": readFileSync(path.join(ROOT, "tools/check-pin.mjs")),
};
let commit: string;
let sequence = 0;
const destination = () => path.join(scratch, "output-" + sequence++);

function git(args: string[], input?: string): string {
  return execFileSync("git", ["-c", "filter.explode.required=false", "-c", "core.protectNTFS=false", "-C", repo, ...args], { encoding: "utf8", input, stdio: ["pipe", "pipe", "pipe"] }).trim();
}
function run(args: string[]) {
  try {
    return { code: 0, out: execFileSync(process.execPath, [TOOL, "--repo", repo, "--ref", commit, ...args], { encoding: "utf8", stdio: "pipe" }) };
  } catch (error) {
    const failure = error as { status?: number; stdout?: string; stderr?: string };
    return { code: failure.status ?? 1, out: String(failure.stdout ?? "") + String(failure.stderr ?? "") };
  }
}
function exported() {
  const out = destination();
  const result = run(["--out", out]);
  expect(result.code, result.out).toBe(0);
  return out;
}
function commitWithEntry(mode: string, name: string) {
  const oid = git(["hash-object", "-w", "--stdin"], "link target\n");
  try {
    git(["update-index", "--add", "--cacheinfo", mode + "," + oid + "," + name]);
    return git(["commit-tree", git(["write-tree"]), "-p", commit, "-m", "unsupported entry"]);
  } finally { git(["read-tree", commit]); }
}

beforeAll(() => {
  mkdirSync(repo);
  git(["init", "--quiet"]);
  git(["config", "user.name", "Pin test"]);
  git(["config", "user.email", "pin-test@example.invalid"]);
  git(["config", "commit.gpgsign", "false"]);
  git(["config", "core.autocrlf", "false"]);
  for (const [name, bytes] of Object.entries(files)) {
    mkdirSync(path.dirname(path.join(repo, name)), { recursive: true });
    writeFileSync(path.join(repo, name), bytes);
  }
  git(["add", "."]);
  git(["commit", "--quiet", "-m", "fixture"]);
  commit = git(["rev-parse", "HEAD"]);
  git(["tag", "pin-fixture"]);
  git(["config", "filter.explode.smudge", "missing-pin-test-command"]);
  git(["config", "filter.explode.required", "true"]);
});
afterAll(() => {
  // Only remove the fresh fixture directory owned by this test, never a derived repo path.
  if (path.dirname(scratch) !== temporary || !path.basename(scratch).startsWith("pin-export-")) throw new Error("Unexpected cleanup path");
  rmSync(scratch, { recursive: true, force: true });
});

describe("commit-verified pin exports", () => {
  it("exports the same raw bytes under autocrlf=true/false, preserving intentional CRLF, binary and archive attributes", () => {
    const hashes = [];
    for (const setting of ["true", "false"]) {
      git(["config", "core.autocrlf", setting]);
      const out = exported();
      for (const [name, bytes] of Object.entries(files)) expect(readFileSync(path.join(out, name))).toEqual(bytes);
      const checked = run(["--verify", out]);
      expect(checked.code, checked.out).toBe(0);
      const report = JSON.parse(checked.out);
      expect(report).toMatchObject({ commit, files: Object.keys(files).length, verifiedAgainstCommit: true });
      hashes.push(report.treeHash);
    }
    expect(hashes[0]).toBe(hashes[1]);
  });
  it("ignores dirty working files and untracked files without modifying the source", () => {
    writeFileSync(path.join(repo, "ordinary.txt"), "a local edit\r\n");
    writeFileSync(path.join(repo, "untracked.txt"), "private scratch");
    const before = git(["status", "--porcelain"]);
    const out = exported();
    expect(readFileSync(path.join(out, "ordinary.txt"))).toEqual(files["ordinary.txt"]);
    expect(existsSync(path.join(out, "untracked.txt"))).toBe(false);
    expect(git(["status", "--porcelain"])).toBe(before);
  });
  it("resolves the selected tag without honoring local commit replacements", () => {
    const replacement = commitWithEntry("100644", "replacement.txt");
    git(["replace", commit, replacement]);
    try {
      const out = destination();
      const report = JSON.parse(execFileSync(process.execPath, [TOOL, "--repo", repo, "--ref", "pin-fixture", "--out", out], { encoding: "utf8", stdio: "pipe" }));
      expect(report.commit).toBe(commit);
      expect(report.files).toBe(Object.keys(files).length);
      expect(existsSync(path.join(out, "replacement.txt"))).toBe(false);
    } finally { git(["replace", "-d", commit]); }
  });
  it("rejects converted bytes even when check-pin accepts their newly recorded fingerprint", () => {
    const out = exported();
    const file = path.join(out, "ordinary.txt");
    writeFileSync(file, readFileSync(file, "utf8").replaceAll("\n", "\r\n"));
    const checker = path.join(out, "tools/check-pin.mjs");
    const hash = execFileSync(process.execPath, [checker, "--print"], { encoding: "utf8" }).trim();
    expect(hash).toMatch(/^sha256:[0-9a-f]{64}$/);
    const record = path.join(scratch, "converted.pin.md");
    writeFileSync(record, "| tree hash | " + hash + " |\n");
    expect(() => execFileSync(process.execPath, [checker, "--record", record], { stdio: "pipe" })).not.toThrow();
    const result = run(["--verify", out]);
    expect(result.code).toBe(1);
    expect(result.out).toContain("Bytes differ from commit");
    expect(result.out).toContain("ordinary.txt");
    expect(readFileSync(file, "utf8")).toContain("\r\n"); // Verification is read-only.
  });
  it.each(["changed", "missing", "extra"] as const)("refuses a %s file", kind => {
    const out = exported();
    if (kind === "changed") writeFileSync(path.join(out, "binary.bin"), Buffer.from([0, 254, 13, 10, 128, 42]));
    if (kind === "missing") rmSync(path.join(out, "ordinary.txt"));
    if (kind === "extra") writeFileSync(path.join(out, "extra.txt"), "untracked");
    expect(run(["--verify", out]).code).toBe(1);
  });
  it("excludes only the same local build directories as check-pin", () => {
    const out = exported();
    for (const name of ["node_modules", "site", ".git"]) {
      mkdirSync(path.join(out, name));
      writeFileSync(path.join(out, name, "local"), "local-only");
    }
    expect(run(["--verify", out]).code).toBe(0);
  });
  it("never overwrites an existing destination or writes inside the source clone", () => {
    const out = exported();
    writeFileSync(path.join(out, "ordinary.txt"), "keep this edit");
    expect(run(["--out", out]).code).toBe(1);
    expect(readFileSync(path.join(out, "ordinary.txt"), "utf8")).toBe("keep this edit");
    const inside = path.join(repo, "new-pin");
    expect(run(["--out", inside]).out).toContain("outside the source repository");
    expect(existsSync(inside)).toBe(false);
    // --repo may name a subdirectory; its parent worktree is still the source.
    expect(() => execFileSync(process.execPath, [TOOL, "--repo", path.join(repo, "nested"), "--ref", commit, "--out", inside], { stdio: "pipe" })).toThrow();
    expect(existsSync(inside)).toBe(false);
  });
  it.each([["120000", "link"], ["100644", "node_modules/tracked.txt"], ["100644", "CON.txt"], ["100644", "NESTED/other.txt"]])("refuses unsupported source entry %s %s before creating output", (mode, name) => {
    const other = commitWithEntry(mode!, name!);
    const out = destination();
    // Do not pass duplicate --ref through the normal helper.
    expect(() => execFileSync(process.execPath, [TOOL, "--repo", repo, "--ref", other, "--out", out], { stdio: "pipe" })).toThrow();
    expect(existsSync(out)).toBe(false);
  });
  it("refuses links in the destination and a linked root", () => {
    const out = exported();
    const link = destination();
    symlinkSync(out, link, "junction");
    expect(run(["--verify", link]).out).toContain("real directory");
    symlinkSync(repo, path.join(out, "unexpected-link"), "junction");
    expect(run(["--verify", out]).out).toContain("Links are not supported");
  });
  it("rejects ambiguous/unknown CLI options before creating output", () => {
    const out = destination();
    expect(run(["--out", out, "--verify", out]).code).toBe(1);
    expect(run(["--out", out, "--ref", commit]).code).toBe(1);
    expect(run(["--out", out, "--unknown", "value"]).code).toBe(1);
    expect(existsSync(out)).toBe(false);
  });
});
