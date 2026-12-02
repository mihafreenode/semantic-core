/** A self-consistent fingerprint must not certify bytes different from the chosen commit. */
import { execFileSync, spawnSync } from "node:child_process";
import { chmodSync, mkdtempSync, mkdirSync, readFileSync, realpathSync, renameSync, rmSync, statSync, symlinkSync, writeFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { deflateSync } from "node:zlib";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const TOOL = path.join(ROOT, "tools/export-pin.mjs");
const temporary = realpathSync(tmpdir());
const scratch = mkdtempSync(path.join(temporary, "pin-export-"));
const repo = path.join(scratch, "source");
const linked = path.join(scratch, "linked");
const sibling = path.join(scratch, "sibling");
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
  return gitAt(repo, args, input);
}
function gitAt(source: string, args: string[], input?: string): string {
  return execFileSync("git", ["-c", "filter.explode.required=false", "-c", "core.protectNTFS=false", "-C", source, ...args], { encoding: "utf8", input, stdio: ["pipe", "pipe", "pipe"] }).trim();
}
function refusesInside(source: string, parent: string) {
  const out = path.join(parent, `pin-output-${sequence++}`);
  const result = invoke(source, commit, ["--out", out]);
  expect(result.code, result.out).toBe(1);
  expect(result.out).toContain("outside the source repository");
  expect(existsSync(out)).toBe(false);
}
function moveFixture(from: string, to: string) {
  // Both are direct children of the fresh, owned scratch directory.
  if (path.dirname(path.resolve(from)) !== scratch || path.dirname(path.resolve(to)) !== scratch) throw new Error("Unexpected fixture move");
  renameSync(from, to);
}
function invoke(source: string, selected: string, args: string[], env = process.env) {
  try {
    return { code: 0, out: execFileSync(process.execPath, [TOOL, "--repo", source, "--ref", selected, ...args], { encoding: "utf8", stdio: "pipe", env, timeout: 20_000 }) };
  } catch (error) {
    const failure = error as { status?: number; stdout?: string; stderr?: string };
    if (typeof failure.status !== "number") throw error; // A killed/timed-out process is not a refusal.
    if (failure.status !== 1 || !String(failure.stderr).startsWith("export-pin: Refusal:")) {
      throw new Error(`Exporter execution failure: ${failure.stderr ?? failure.stdout ?? failure.status}`);
    }
    return { code: failure.status, out: String(failure.stdout ?? "") + String(failure.stderr ?? "") };
  }
}
const run = (args: string[]) => invoke(repo, commit, args);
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
function commitWithPaths(names: string[]) {
  const oid = git(["hash-object", "-w", "--stdin"], "portable path witness\n");
  const tree = git(["mktree", "-z"], names.map(name => "100644 blob " + oid + "\t" + name + "\0").join(""));
  return git(["commit-tree", tree, "-m", "paths without filesystem conversion"]);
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
  git(["worktree", "add", "--detach", linked, commit]);
  git(["worktree", "add", "--detach", sibling, commit]);
}, 30_000);
afterAll(() => {
  // Only remove the fresh fixture directory owned by this test, never a derived repo path.
  if (path.dirname(scratch) !== temporary || !path.basename(scratch).startsWith("pin-export-")) throw new Error("Unexpected cleanup path");
  rmSync(scratch, { recursive: true, force: true });
}, 30_000);

// These tests launch several Git/Node processes. The default 5 s was timing-marginal
// under full-suite disk contention; keep the allowance local to the subprocess suites.
describe("commit-verified pin exports", { timeout: 30_000 }, () => {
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
  it("refuses an existing empty destination without populating it", () => {
    const out = destination();
    mkdirSync(out);
    expect(run(["--out", out]).code).toBe(1);
    expect(existsSync(path.join(out, "ordinary.txt"))).toBe(false);
  });
  it.each([
    ["main to linked", repo, linked],
    ["linked to main", linked, repo],
    ["linked to sibling", linked, sibling],
    ["sibling to linked", sibling, linked],
    ["linked to common metadata", linked, path.join(repo, ".git", "objects")],
  ])("refuses output across registered worktrees: %s", (_label, source, target) => {
    const out = path.join(target!, `pin-output-${sequence++}`);
    const result = invoke(source!, commit, ["--out", out]);
    expect(result.code, result.out).toBe(1);
    expect(result.out).toContain("outside the source repository");
    expect(existsSync(out)).toBe(false);
  });
  it("keeps a bare clone's Git directory outside the allowed destination", () => {
    const bare = path.join(scratch, "bare.git");
    execFileSync("git", ["clone", "--bare", "--no-hardlinks", repo, bare], { stdio: "pipe" });
    const inside = path.join(bare, "pin-output");
    expect(invoke(bare, commit, ["--out", inside]).code).toBe(1);
    expect(existsSync(inside)).toBe(false);
    expect(invoke(bare, commit, ["--out", destination()]).code).toBe(0);
  });
  it.each(["separate-git-dir", "core.worktree", "submodule"])("protects the current checkout with external metadata: %s", layout => {
    let checkout = path.join(scratch, `external-${layout}`);
    let source = checkout;
    if (layout === "separate-git-dir") {
      const metadata = path.join(scratch, "separate-metadata");
      mkdirSync(checkout);
      gitAt(checkout, ["init", "--separate-git-dir", metadata]);
      gitAt(checkout, ["fetch", repo, commit]);
      gitAt(checkout, ["update-ref", "HEAD", commit]);
    } else if (layout === "core.worktree") {
      source = path.join(scratch, "configured-source");
      git(["clone", "--no-hardlinks", "--no-checkout", repo, source]);
      mkdirSync(checkout);
      gitAt(source, ["config", "core.worktree", checkout]);
    } else {
      const parent = path.join(scratch, "superproject");
      checkout = path.join(parent, "module");
      source = checkout;
      mkdirSync(parent);
      gitAt(parent, ["init"]);
      gitAt(parent, ["-c", "protocol.file.allow=always", "submodule", "add", repo, "module"]);
    }
    expect(realpathSync(gitAt(source, ["rev-parse", "--show-toplevel"]))).toBe(realpathSync(checkout));
    const nested = path.join(checkout, "nested-repository");
    mkdirSync(nested);
    gitAt(nested, ["init"]);
    refusesInside(source, nested);
    refusesInside(source, checkout);
    const metadata = gitAt(source, ["rev-parse", "--absolute-git-dir"]);
    refusesInside(source, metadata);
    const outside = invoke(source, commit, ["--out", destination()]);
    expect(outside.code, outside.out).toBe(0);
    const fromMetadata = invoke(metadata, commit, ["--out", destination()]);
    expect(fromMetadata.code, fromMetadata.out).toBe(0);
    if (layout !== "core.worktree") {
      const other = path.join(scratch, `external-linked-${layout}`);
      gitAt(source, ["worktree", "add", "--detach", "--no-checkout", other, commit]);
      refusesInside(other, nested);
      refusesInside(other, checkout);
      expect(invoke(other, commit, ["--out", destination()]).code).toBe(0);
    }
  });
  it("exports from a normal non-bare Git directory", () => {
    const result = invoke(path.join(repo, ".git"), commit, ["--out", destination()]);
    expect(result.code, result.out).toBe(0);
    refusesInside(path.join(repo, ".git"), repo);
  });
  it("permits export into an unrelated project's checkout", () => {
    const other = path.join(scratch, "consumer-project");
    mkdirSync(other);
    gitAt(other, ["init"]);
    expect(run(["--out", path.join(other, "semantic-core")]).code).toBe(0);
  });
  it("resolves Windows short names before checking boundaries", ({ skip }) => {
    if (process.platform !== "win32") skip("Requires Windows 8.3 aliases");
    const source = path.join(scratch, "short-name-source");
    const checkout = path.join(scratch, "short-name-worktree");
    git(["clone", "--no-hardlinks", "--no-checkout", repo, source]);
    mkdirSync(checkout);
    gitAt(source, ["config", "core.worktree", checkout]);
    const long = path.join(checkout, "a long directory name");
    mkdirSync(long);
    gitAt(long, ["init"]); // The lexical source boundary must survive nested Git discovery.
    const shortResult = spawnSync("cmd.exe", ["/d", "/c", 'for %I in ("%PIN_TEST_PATH%") do @echo %~sI'], { encoding: "utf8", windowsVerbatimArguments: true, env: { ...process.env, PIN_TEST_PATH: long } });
    if (shortResult.error) throw shortResult.error;
    expect(shortResult.status, shortResult.stderr).toBe(0);
    const short = shortResult.stdout.trim();
    if (short.toLowerCase() === long.toLowerCase()) skip("This volume does not generate 8.3 aliases");
    expect(realpathSync.native(short)).toBe(realpathSync.native(long));
    refusesInside(source, short);
  });
  it("resolves configured checkout junctions even around a nested repository", () => {
    const source = path.join(scratch, "configured-alias-source");
    const actual = path.join(scratch, "configured-actual");
    const alias = path.join(scratch, "configured-alias");
    git(["clone", "--no-hardlinks", "--no-checkout", repo, source]);
    mkdirSync(actual);
    symlinkSync(actual, alias, "junction");
    gitAt(source, ["config", "core.worktree", alias]);
    gitAt(actual, ["init"]);
    refusesInside(source, actual);
  });
  it("explains a missing configured checkout", () => {
    const source = path.join(scratch, "missing-configured-source");
    git(["clone", "--no-hardlinks", "--no-checkout", repo, source]);
    gitAt(source, ["config", "core.worktree", path.join(scratch, "missing-configured-worktree")]);
    const result = invoke(path.join(source, ".git"), commit, ["--out", destination()]);
    expect(result.code).toBe(1);
    expect(result.out).toContain("Cannot resolve configured worktree");
    expect(result.out).toContain("ENOENT");
  });
  it.skipIf(process.platform !== "win32")("refuses UNC destinations before filesystem access", () => {
    const result = run(["--out", "\\\\unsupported.invalid\\share\\pin"]);
    expect(result.code).toBe(1);
    expect(result.out).toContain("UNC/device paths are not supported");
  });
  it("refuses a missing registered worktree with repair guidance before writing", () => {
    const registered = path.join(scratch, "missing-registered");
    const moved = path.join(scratch, "temporarily-moved");
    git(["worktree", "add", "--detach", "--no-checkout", registered, commit]);
    moveFixture(registered, moved);
    try {
      const out = destination();
      const result = run(["--out", out]);
      expect(result.code, result.out).toBe(1);
      expect(result.out).toContain("registered worktree");
      expect(result.out).toContain("ENOENT");
      expect(result.out).toContain("git worktree prune");
      expect(existsSync(out)).toBe(false);
    } finally { moveFixture(moved, registered); }
    expect(run(["--out", destination()]).code).toBe(0);
  });
  it("resolves a junction in the destination parent before checking boundaries", () => {
    const alias = path.join(scratch, "destination-alias");
    const nested = path.join(repo, "nested-destination-repository");
    mkdirSync(nested);
    gitAt(nested, ["init"]);
    symlinkSync(nested, alias, "junction");
    refusesInside(repo, alias);
  });
  it("resolves registered worktree junctions before checking boundaries", () => {
    const registered = path.join(scratch, "registered-alias");
    const actual = path.join(scratch, "actual-worktree");
    git(["worktree", "add", "--detach", "--no-checkout", registered, commit]);
    moveFixture(registered, actual);
    symlinkSync(actual, registered, "junction");
    const nested = path.join(actual, "nested-repository");
    mkdirSync(nested);
    gitAt(nested, ["init"]);
    const link = path.join(actual, ".git");
    const saved = path.join(actual, "git-link.saved");
    renameSync(link, saved);
    try { refusesInside(repo, nested); }
    finally { renameSync(saved, link); }
  });
  it("protects registered worktrees even around nested repositories", () => {
    const nested = path.join(linked, "nested-repository");
    mkdirSync(nested);
    gitAt(nested, ["init"]);
    const link = path.join(linked, ".git");
    const saved = path.join(linked, "git-link.saved");
    renameSync(link, saved);
    try { refusesInside(repo, nested); }
    finally { renameSync(saved, link); }
  });
  it("ignores inherited GIT_DIR rather than selecting a different repository", () => {
    const foreign = path.join(scratch, "foreign.git");
    git(["clone", "--bare", "--no-hardlinks", repo, foreign]);
    const consumer = path.join(scratch, "environment-consumer");
    mkdirSync(consumer);
    gitAt(consumer, ["init"]);
    const result = invoke(repo, commit, ["--out", path.join(consumer, "pin")], { ...process.env, GIT_DIR: foreign });
    expect(result.code, result.out).toBe(0);
    expect(JSON.parse(result.out).commit).toBe(commit);
  });
  it("rehashes blob bytes even when Git reads a loose object stored under the wrong id", () => {
    const oid = git(["rev-parse", commit + ":ordinary.txt"]);
    const object = path.join(repo, ".git", "objects", oid.slice(0, 2), oid.slice(2));
    const original = readFileSync(object);
    const mode = statSync(object).mode;
    const wrong = Buffer.from("ALPHA\nbeta\n");
    const out = destination();
    try {
      chmodSync(object, 0o600); // Git makes loose fixture objects read-only on Windows.
      writeFileSync(object, deflateSync(Buffer.concat([Buffer.from("blob " + wrong.length + "\0"), wrong])));
      const result = run(["--out", out]);
      expect(result.code, result.out).toBe(1);
      expect(result.out).toContain("Git blob content mismatch");
      expect(existsSync(out)).toBe(false);
    } finally {
      writeFileSync(object, original);
      chmodSync(object, mode);
    }
  });
  it.each(["trailing.", "trailing ", "colon:name", "question?mark"])("refuses nonportable path %s before output exists", name => {
    const out = destination();
    const result = invoke(repo, commitWithPaths([name]), ["--out", out]);
    expect(result.code, result.out).toBe(1);
    expect(result.out).toContain("Unsupported pin path");
    expect(existsSync(out)).toBe(false);
  });
  it("refuses Unicode-normalisation collisions before output exists", () => {
    const out = destination();
    const result = invoke(repo, commitWithPaths(["caf\u00e9.txt", "cafe\u0301.txt"]), ["--out", out]);
    expect(result.code, result.out).toBe(1);
    expect(result.out).toContain("Case/Unicode-colliding");
    expect(existsSync(out)).toBe(false);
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
