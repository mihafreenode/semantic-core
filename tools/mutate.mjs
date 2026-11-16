/**
 * The mutation harness, extracted from ledger-lab.
 *
 * Every guarantee this repository claims must fail a deliberate mutation. A
 * test that passes against broken code is not evidence, and the tempting
 * breakages are the ones that read as reassurance: a timezone check dropped,
 * a strength order flattened, a refusal turned into a default.
 *
 *   node tools/mutate.mjs mutations/kernel.json
 */

import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const manifest = process.argv[2] ?? "mutations/kernel.json";
const mutations = JSON.parse(readFileSync(path.join(ROOT, manifest), "utf8"));
const survivors = [];
const noops = [];

for (const mutation of mutations) {
  const file = path.join(ROOT, mutation.file);
  const original = readFileSync(file, "utf8");
  if (!original.includes(mutation.find)) {
    noops.push(`${mutation.id}: pattern not found in ${mutation.file}`);
    continue;
  }
  const mutated = original.replace(mutation.find, mutation.replace);
  if (mutated === original) {
    noops.push(`${mutation.id}: replacement was a no-op`);
    continue;
  }

  writeFileSync(file, mutated, "utf8");
  let killed = false;
  let how = "";
  try {
    execFileSync("npx", ["vitest", "run", "--reporter=dot"], {
      cwd: ROOT,
      encoding: "utf8",
      stdio: "pipe",
      shell: true,
    });
  } catch (error) {
    killed = true;
    const out = String(error.stdout ?? "") + String(error.stderr ?? "");
    const match = out.match(/FAIL\s+(\S+)\s+>\s+([^\n]+)/);
    how = match ? match[2] : "tests failed";
  } finally {
    writeFileSync(file, original, "utf8");
  }

  if (killed) {
    console.log(`  dead      ${mutation.id}  ${mutation.why}`);
    console.log(`            killed by ${how}`);
  } else {
    console.log(`  SURVIVED  ${mutation.id}  ${mutation.why}`);
    survivors.push(mutation);
  }
}

for (const entry of noops) console.log(`  NO-OP     ${entry}`);
console.log(
  `\n${mutations.length} mutations, ${survivors.length} survived, ${noops.length} no-ops.`,
);
process.exit(survivors.length === 0 && noops.length === 0 ? 0 : 1);
