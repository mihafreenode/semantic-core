/**
 * Does the pinned tree still match its recorded byte fingerprint?
 *
 *   node semantic-core/tools/check-pin.mjs            # compare this tree's hash with the pin record beside it
 *   node semantic-core/tools/check-pin.mjs --print    # print the hash, to record it
 *   node semantic-core/tools/check-pin.mjs --record <path-to-pin-record>
 *
 * docs/adoption.md calls "semantic-core/ is the tree of the released tag,
 * exactly, no exceptions" the invariant that pays for itself four times, and
 * says guidance cannot enforce it. This check detects local drift. It hashes
 * every file in the tree this script lives in (sorted relative paths and
 * contents; `node_modules`, `site` and `.git` excluded, because they are not
 * the tag's tree), and compares the result with the `tree hash` row of the
 * pin record, which lives beside the directory, never inside it. A workspace
 * runs it in its own check so that a file written into the pin, by a person
 * or by an agent probing something, is noticed the same day rather than at
 * the next upgrade, when a replacement turns into a merge.
 * This is a local integrity check, not proof of correspondence to a Git commit.
 * At import/update time use tools/export-pin.mjs to verify against Git blobs
 * independently; --print alone also hashes a converted or otherwise wrong tree.
 *
 * Deterministic and dependency-free. Runs from inside the pin, on the pin.
 * `tools/recon.mjs` imports `treeHash` and `pinRecord` from here to stamp
 * every rendered document with the snapshot that rendered it, so the
 * command-line behaviour runs only when this file is the script invoked.
 */

import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const EXCLUDED = new Set(["node_modules", "site", ".git"]);

/** Where the pin record lives when this tree is a pin: beside the directory, never inside it. */
export function pinRecord(root = ROOT) {
  return path.join(root, "..", "semantic-core.pin.md");
}

function files(dir, out = []) {
  for (const entry of readdirSync(dir).sort()) {
    if (EXCLUDED.has(entry)) continue;
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) files(full, out);
    else out.push(full);
  }
  return out;
}

export function treeHash(root = ROOT) {
  const hash = createHash("sha256");
  for (const file of files(root)) {
    const relative = path.relative(root, file).split(path.sep).join("/");
    const contents = readFileSync(file);
    hash.update(`${relative}\n${contents.length}\n`);
    hash.update(contents);
  }
  return `sha256:${hash.digest("hex")}`;
}

const invoked = process.argv[1] !== undefined && path.relative(path.resolve(process.argv[1]), fileURLToPath(import.meta.url)) === "";
const args = process.argv.slice(2);
if (invoked) {
  const actual = treeHash();
  if (args.includes("--print")) {
    console.log(actual);
    process.exit(0);
  }
  const recordIndex = args.indexOf("--record");
  const record = recordIndex === -1 ? pinRecord() : path.resolve(args[recordIndex + 1] ?? "");
  if (!existsSync(record)) {
    console.error(`check-pin: no pin record at ${record}. This tree is not a pin, or pass --record <path>. The tree's hash is ${actual}.`);
    process.exit(2);
  }
  const text = readFileSync(record, "utf8");
  const match = text.match(/\|\s*tree hash\s*\|\s*(sha256:[0-9a-f]{64})\s*\|/i);
  if (match === null) {
    console.error(`check-pin: ${path.relative(process.cwd(), record)} has no "tree hash" row. Record the hash: | tree hash | ${actual} |`);
    process.exit(2);
  }
  const expected = match[1];
  if (expected !== actual) {
    console.error(`check-pin: the pinned tree differs from its record.\n  recorded ${expected}\n  actual   ${actual}\nSomething was written into the pin, or the record is stale. Replace the tree from the tag, or record the new tag deliberately; never patch either to agree.`);
    process.exit(1);
  }
  console.log(`check-pin: the pinned tree is the recorded tree (${actual}).`);
}
