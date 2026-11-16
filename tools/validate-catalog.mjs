/**
 * Validate the standards, frameworks and literature catalog, and keep its
 * three generated pages honest.
 *
 *   node tools/validate-catalog.mjs           check; fail if a generated page is stale
 *   node tools/validate-catalog.mjs --write   regenerate INDEX.md, ROUTER.md and QUESTIONS.md
 *
 * Deterministic validation replaces agent guidance wherever an invariant can
 * be enforced mechanically. The three that matter most here are not about
 * tidiness: normative wording may appear only in the sections that quote a
 * source, no quotation may run past twenty five words, and every entry must
 * end a route in a question for a person rather than in a conclusion.
 */

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { derive, loadCatalog, parsePackMap, parseQueries, renderConditions, renderIndex, renderQuestions, renderRouter } from "./catalog.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const write = process.argv.includes("--write");

const catalog = loadCatalog(ROOT);
const derived = derive(catalog);
const queries = parseQueries(ROOT);
const packMap = parsePackMap(ROOT);

const pages = [
  ["catalog/INDEX.md", renderIndex(catalog, derived)],
  ["catalog/ROUTER.md", renderRouter(catalog, derived, queries, packMap)],
  ["catalog/QUESTIONS.md", renderQuestions(catalog, derived, queries, packMap)],
  ["catalog/CONDITIONS.md", renderConditions(catalog, derived)],
];

// `--write` regenerates first and reports afterwards. A generated page that
// cannot be written until every problem is fixed is a page that cannot help
// fix them, and the link checker needs the three pages to exist at all.
if (write) {
  for (const [rel, content] of pages) {
    writeFileSync(path.join(ROOT, rel), content, "utf8");
    console.log(`catalog: wrote ${rel}`);
  }
}

if (catalog.problems.length > 0) {
  console.error(`catalog: ${catalog.problems.length} problem(s)`);
  for (const problem of catalog.problems) console.error(`  - ${problem}`);
  process.exit(1);
}

let stale = 0;
for (const [rel, content] of pages) {
  if (write) continue;
  const file = path.join(ROOT, rel);
  if (!existsSync(file) || readFileSync(file, "utf8").replace(/\r\n/g, "\n") !== content) {
    console.error(`catalog: ${rel} is stale. Run \`npm run catalog:write\`.`);
    stale += 1;
  }
}
if (stale > 0) process.exit(1);

const packs = derived.packUse.size;
console.log(
  `catalog: ${catalog.entries.length} entries over ${derived.lineages.size} lineages, ` +
    `${derived.byType.size} types, ${derived.conditionIndex.size} condition tokens in use; ` +
    `${derived.unread.length} whose normative text we could not read, ` +
    `${derived.notCurrent.length} not current, ${derived.ambiguousType.length} ambiguous in type, ` +
    `${derived.unusedByPacks.length} cited by no pack; ${packs} pack(s) rest on catalogued sources.`,
);
