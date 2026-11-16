/**
 * Validate the precedent corpus and keep its derived index honest.
 *
 *   node tools/validate-corpus.mjs           check frontmatter, links, sections; fail if INDEX.md is stale
 *   node tools/validate-corpus.mjs --write   regenerate corpus/INDEX.md
 *
 * Deterministic validation replaces agent guidance wherever an invariant can
 * be enforced mechanically: every witness must name a scenario a source
 * corpus registers, every precedent must carry the sections that make its
 * evidence inspectable, and the index may never drift from the files.
 */

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { derive, loadCorpus, renderIndex } from "./corpus.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const INDEX = path.join(ROOT, "corpus", "INDEX.md");
const write = process.argv.includes("--write");

const corpus = loadCorpus(ROOT);
if (corpus.problems.length > 0) {
  console.error(`corpus: ${corpus.problems.length} problem(s)`);
  for (const problem of corpus.problems) console.error(`  - ${problem}`);
  process.exit(1);
}

const derived = derive(corpus);
const index = renderIndex(corpus, derived);

if (write) {
  writeFileSync(INDEX, index, "utf8");
  console.log(`corpus: wrote corpus/INDEX.md`);
} else if (!existsSync(INDEX) || readFileSync(INDEX, "utf8").replace(/\r\n/g, "\n") !== index) {
  console.error("corpus: corpus/INDEX.md is stale. Run `npm run corpus:write`.");
  process.exit(1);
}

console.log(
  `corpus: ${corpus.precedents.length} precedents over ${corpus.sources.size} source corpora; ` +
    `${derived.singleWitness.length} single-witness, ${derived.singleFamily.length} single-family, ` +
    `${derived.singleCorpus.length} single-corpus, ${derived.unclear.length} unclear, ` +
    `${derived.unwitnessedScenarios.length} scenario(s) witnessing nothing; ` +
    `${derived.totalCitations} citations over ${derived.familyLoad.length} families, ` +
    `${Math.round(derived.designedShare * 100)}% from designed scenarios.`,
);
