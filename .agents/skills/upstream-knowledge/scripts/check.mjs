// Read-only triage. No input text, filenames or child diagnostics in findings.
import { execFileSync } from "node:child_process";
import { lstatSync, readFileSync } from "node:fs";
import { basename } from "node:path";

const limit = 2 * 1024 * 1024;
const decoder = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true });
const fields = ["question", "target", "standing", "claim", "applies", "limits",
  "evidence", "check", "uncertainty", "resolver", "rights"];
const findings = new Set();
const flag = reason => findings.add(reason);
const requireInput = ok => { if (!ok) throw new Error("unsupported"); };
const fold = text => text.normalize("NFKC").toLowerCase();
let terms = [];

function file(path) {
  const stat = lstatSync(path);
  requireInput(stat.isFile() && stat.size > 0 && stat.size <= limit);
  return decoder.decode(readFileSync(path));
}

function inspect(text) {
  if (/[\p{Cf}\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f-\u009f]/u.test(text)) flag("hidden");
  const value = fold(text);
  if (terms.some(term => value.includes(term))) flag("local-match");
  if (/(?:\b[a-z]:[\\/]|\/(?:home|users|private|var|tmp)\/|file:\/\/|\\\\[a-z0-9])/i.test(value)) flag("path");
  if (/(?:\.(?:internal|local|intranet)\b|:\/\/[^/\s]*@|\b(?:10|192\.168|172\.(?:1[6-9]|2\d|3[01]))(?:\.\d{1,3}){2,3}\b)/.test(value)) flag("network");
  if (/(?:-----begin [\w ]*(?:key|certificate)-----|\bbearer\s+\S+|\b(?:password|secret|api[_-]?key|token)\s*[:=]\s*\S+|\b(?:ghp_|github_pat_|akia)[a-z0-9_]{12})/.test(value)) flag("credential");
}

function candidate(text) {
  requireInput(text.length <= 8192);
  const lines = text.replace(/\r\n/g, "\n").replace(/\n$/, "").split("\n");
  if (lines.length !== fields.length || /[\r\t\u2028\u2029]/.test(lines.join(""))) flag("shape");
  const values = fields.map((key, i) => {
    const prefix = key + ": ";
    const line = lines[i] ?? "";
    const value = line.slice(prefix.length);
    if (!line.startsWith(prefix) || !value || value.trim() !== value) flag("shape");
    return value;
  });
  const standing = values[2];
  if (!["public", "proposal", "question", "synthetic"].includes(standing)) flag("standing");
  if (standing === "public" && !/https:\/\/[^\s/]+\/\S+/.test(values[6])) flag("locator");
  if (/\b[a-f0-9]{40,64}\b|[\w.+-]+@[\w.-]+\.\w+/i.test(text) || /\b[A-Z]{2,}-\d+\b/.test(text)) flag("identifier");
}

// Use Git objects, never the possibly different working copies. Reject merges,
// unmerged entries, submodules and links. Review every outgoing commit in turn.
function git(...args) {
  return decoder.decode(execFileSync("git", ["--no-lazy-fetch", "--no-replace-objects", ...args], {
    maxBuffer: limit, stdio: ["ignore", "pipe", "pipe"], timeout: 10000
  }));
}

function snapshot(staged) {
  requireInput(git("rev-parse", "--show-prefix").trim() === "");
  inspect(git("symbolic-ref", "--short", "HEAD"));
  if (!staged) {
    const commit = git("cat-file", "commit", "HEAD");
    requireInput(commit.split("\n\n")[0].split("\n").filter(l => l.startsWith("parent ")).length === 1);
    inspect(commit);
  }
  const opts = ["--raw", "-z", "--no-abbrev", "--no-renames", "--no-ext-diff", "--no-textconv"];
  const diff = staged ? git("diff", "--cached", ...opts, "HEAD")
    : git("diff-tree", "-r", "--no-commit-id", ...opts, "HEAD^", "HEAD");
  const parts = diff.split("\0");
  requireInput(parts.pop() === "" && parts.length > 0 && parts.length <= 256 && parts.length % 2 === 0);
  for (let i = 0; i < parts.length; i += 2) {
    const [, mode, , hash, status] = parts[i].split(" ");
    requireInput(["A", "M", "D", "T"].includes(status));
    inspect(parts[i + 1]);
    if (status === "D") continue;
    requireInput(["100644", "100755"].includes(mode) && /^[a-f0-9]{40,64}$/.test(hash));
    inspect(git("cat-file", "blob", hash));
  }
}

function run([mode, ...args]) {
  if (args.at(-2) === "--deny") {
    requireInput(mode === "candidate" || mode === "scan");
    terms = file(args.pop()).split(/\r?\n/).map(line => fold(line.trim())).filter(Boolean);
    requireInput(terms.length > 0 && terms.length <= 256);
    args.pop();
  }
  if (mode === "staged" || mode === "commit") {
    requireInput(args.length === 0);
    snapshot(mode === "staged");
  } else {
    requireInput(mode === "candidate" ? args.length === 1 : mode === "scan" && args.length > 0 && args.length <= 128);
    for (const path of args) {
      inspect(basename(path));
      const text = file(path);
      inspect(text);
      if (mode === "candidate") candidate(text);
    }
  }
}

try {
  run(process.argv.slice(2));
} catch {
  flag("unreadable-or-unsupported");
}
if (findings.size) {
  console.error("Hold for local review:", [...findings].join(", "));
  process.exitCode = 1;
} else {
  console.log("No listed signal. Independent review required.");
}
