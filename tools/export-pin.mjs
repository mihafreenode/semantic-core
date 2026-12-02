/**
 * Export or verify a pin against local Git objects, never checkout/archive filters.
 * node tools/export-pin.mjs --repo <clone> --ref <tag-or-commit> --out <new-directory>
 * node tools/export-pin.mjs --repo <clone> --ref <tag-or-commit> --verify <directory>
 *
 * No fetch, overwrite, deletion, record update or permission-guard installation.
 * Supports portable UTF-8 paths and regular files only; see docs/adoption.md.
 */
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { lstatSync, mkdirSync, readFileSync, readdirSync, realpathSync, writeFileSync } from "node:fs";
import path from "node:path";
import { treeHash } from "./check-pin.mjs";

const EXCLUDED = new Set([".git", "node_modules", "site"]);
const decoder = new TextDecoder("utf-8", { fatal: true });

function options(args) {
  const result = {};
  for (let i = 0; i < args.length; i += 2) {
    const key = args[i];
    if (!["--repo", "--ref", "--out", "--verify"].includes(key) || key in result || !args[i + 1] || args[i + 1].startsWith("--")) {
      throw new Error("Usage: export-pin.mjs --repo <clone> --ref <tag-or-commit> (--out <new-directory> | --verify <directory>)");
    }
    result[key] = args[i + 1];
  }
  if (!result["--repo"] || !result["--ref"] || Boolean(result["--out"]) === Boolean(result["--verify"])) {
    throw new Error("Require --repo, --ref and exactly one of --out or --verify");
  }
  return result;
}

function git(repo, args, input) {
  const env = { ...process.env, GIT_NO_LAZY_FETCH: "1", GIT_TERMINAL_PROMPT: "0" };
  // An inherited shell/hook environment must not select a different object store.
  for (const key of ["GIT_DIR", "GIT_WORK_TREE", "GIT_COMMON_DIR", "GIT_INDEX_FILE", "GIT_OBJECT_DIRECTORY", "GIT_ALTERNATE_OBJECT_DIRECTORIES"]) delete env[key];
  return execFileSync("git", ["--no-replace-objects", "-C", repo, ...args], {
    input, env, maxBuffer: 256 * 1024 * 1024, stdio: ["pipe", "pipe", "pipe"],
  });
}

function portablePath(name, prefixes) {
  const parts = name.split("/");
  for (const part of parts) {
    if (!part || part === "." || part === ".." || /[<>:"\\|?*\x00-\x1f]/u.test(part) || /[. ]$/u.test(part) ||
        /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/iu.test(part) || EXCLUDED.has(part.toLowerCase())) {
      throw new Error(`Unsupported pin path: ${JSON.stringify(name)}`);
    }
  }
  for (let i = 1; i <= parts.length; i++) {
    const prefix = parts.slice(0, i).join("/");
    const folded = prefix.normalize("NFC").toLowerCase();
    if (prefixes.has(folded) && prefixes.get(folded) !== prefix) throw new Error(`Case/Unicode-colliding pin path: ${JSON.stringify(name)}`);
    prefixes.set(folded, prefix);
  }
}

function snapshot(repo, ref) {
  const commit = git(repo, ["rev-parse", "--verify", "--end-of-options", `${ref}^{commit}`]).toString("ascii").trim();
  if (!/^(?:[a-f0-9]{40}|[a-f0-9]{64})$/u.test(commit)) throw new Error("Reference did not resolve to a full commit ID");
  const tree = git(repo, ["rev-parse", `${commit}^{tree}`]).toString("ascii").trim();
  const prefixes = new Map();
  const entries = decoder.decode(git(repo, ["ls-tree", "-r", "-z", "--full-tree", commit])).split("\0").filter(Boolean).map(line => {
    const tab = line.indexOf("\t");
    const [mode, type, oid] = line.slice(0, tab).split(" ");
    const name = line.slice(tab + 1);
    if (tab < 0 || !["100644", "100755"].includes(mode) || type !== "blob") throw new Error(`Unsupported Git entry (regular files only): ${JSON.stringify(name)}`);
    portablePath(name, prefixes);
    return { name, mode, oid };
  });
  const batch = entries.length === 0 ? Buffer.alloc(0) : git(repo, ["cat-file", "--batch"], entries.map(entry => entry.oid).join("\n") + "\n");
  let offset = 0;
  for (const entry of entries) {
    const end = batch.indexOf(10, offset);
    const header = batch.subarray(offset, end).toString("ascii");
    const match = header.match(/^([a-f0-9]+) blob (\d+)$/u);
    if (end < 0 || !match || match[1] !== entry.oid) throw new Error("Git returned an unexpected blob header");
    const size = Number(match[2]);
    offset = end + 1;
    if (!Number.isSafeInteger(size) || offset + size >= batch.length || batch[offset + size] !== 10) throw new Error("Git returned an incomplete blob");
    entry.bytes = batch.subarray(offset, offset + size);
    const algorithm = entry.oid.length === 40 ? "sha1" : "sha256";
    const actual = createHash(algorithm).update(`blob ${size}\0`).update(entry.bytes).digest("hex");
    if (actual !== entry.oid) throw new Error(`Git blob content mismatch: ${JSON.stringify(entry.name)}`);
    offset += size + 1;
  }
  if (offset !== batch.length) throw new Error("Unexpected trailing Git output");
  return { commit, tree, entries };
}

function verify(root, entries) {
  if (!lstatSync(root).isDirectory() || lstatSync(root).isSymbolicLink()) throw new Error("Pin root must be a real directory, not a link");
  const expected = new Map(entries.map(entry => [entry.name, entry]));
  const seen = new Set();
  function walk(dir, relative = "") {
    for (const name of readdirSync(dir).sort()) {
      const file = path.join(dir, name);
      const member = relative ? `${relative}/${name}` : name;
      const stat = lstatSync(file);
      if (stat.isSymbolicLink()) throw new Error(`Links are not supported in a pin: ${JSON.stringify(member)}`);
      // Same local build/checkout exclusions as check-pin, never source entries.
      if (EXCLUDED.has(name)) continue;
      if (stat.isDirectory()) walk(file, member);
      else if (stat.isFile()) {
        const entry = expected.get(member);
        if (!entry) throw new Error(`Unexpected pin file: ${JSON.stringify(member)}`);
        if (!readFileSync(file).equals(entry.bytes)) throw new Error(`Bytes differ from commit: ${JSON.stringify(member)} (check line endings/filters; do not normalize the fingerprint)`);
        seen.add(member);
      } else throw new Error(`Unsupported filesystem entry: ${JSON.stringify(member)}`);
    }
  }
  walk(root);
  for (const entry of entries) if (!seen.has(entry.name)) throw new Error(`Missing pin file: ${JSON.stringify(entry.name)}`);
  return treeHash(root);
}

function registeredWorktree(name) {
  try { return realpathSync(name); }
  catch (error) {
    throw new Error(`Cannot resolve registered worktree ${JSON.stringify(name)} (${error.code ?? "unknown error"}); repair its path or inspect git worktree prune --dry-run before deliberately pruning stale registrations`);
  }
}

try {
  const args = options(process.argv.slice(2));
  const repo = realpathSync(args["--repo"]);
  const selected = snapshot(repo, args["--ref"]);
  const root = path.resolve(args["--out"] ?? args["--verify"]);
  if (args["--out"]) {
    // Resolve the existing parent before creating anything; never export into the source clone.
    const destination = path.join(realpathSync(path.dirname(root)), path.basename(root));
    const gitDir = realpathSync(git(repo, ["rev-parse", "--absolute-git-dir"]).toString("utf8").trim());
    const commonDir = realpathSync(git(repo, ["rev-parse", "--path-format=absolute", "--git-common-dir"]).toString("utf8").trim());
    // Worktree listings can omit the checkout for separate Git dirs and submodules.
    const bare = git(repo, ["rev-parse", "--is-bare-repository"]).toString("ascii").trim() === "true";
    const current = bare ? [] : [realpathSync(git(repo, ["rev-parse", "--show-toplevel"]).toString("utf8").trim())];
    // NUL framing preserves spaces and newlines in registered worktree paths.
    // Fail closed on missing registrations: the owner must repair/prune them.
    const worktrees = decoder.decode(git(repo, ["worktree", "list", "--porcelain", "-z"])).split("\0")
      .filter(field => field.startsWith("worktree ")).map(field => registeredWorktree(field.slice(9)));
    for (const boundary of [gitDir, commonDir, ...current, ...worktrees]) {
      const relative = path.relative(boundary, destination);
      if (relative === "" || (!relative.startsWith(".." + path.sep) && relative !== ".." && !path.isAbsolute(relative))) throw new Error("Export destination must be outside the source repository");
    }
    mkdirSync(root); // Existing directories (even empty) and links are refused.
    for (const entry of selected.entries) {
      const file = path.join(root, ...entry.name.split("/"));
      mkdirSync(path.dirname(file), { recursive: true });
      writeFileSync(file, entry.bytes, { flag: "wx", mode: entry.mode === "100755" ? 0o755 : 0o644 });
    }
  }
  const hash = verify(root, selected.entries);
  console.log(JSON.stringify({ commit: selected.commit, tree: selected.tree, files: selected.entries.length, treeHash: hash, verifiedAgainstCommit: true }, null, 2));
} catch (error) {
  console.error(`export-pin: ${error.message}`);
  process.exitCode = 1;
}
