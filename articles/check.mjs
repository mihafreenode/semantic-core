// Count real tests, excluding Node's synthetic success for a file with none.
import assert from "node:assert/strict";
import {readdirSync} from "node:fs";
import {basename,dirname,join,resolve} from "node:path";
import {fileURLToPath} from "node:url";
import {run} from "node:test";
import {articles} from "./index.mjs";

const root = dirname(fileURLToPath(import.meta.url));
const required = new Map();
for (const {href} of articles) {
  const dir = resolve(root,"..",dirname(href));
  const suites = readdirSync(dir).filter(f=>f.endsWith(".test.mjs"));
  assert(suites.length,"No tests for "+href);
  for (const f of suites) required.set(join(dir,f),1);
}
for (const [suite,n] of Object.entries({publication:4,experiments:8,witnesses:11,lean:2}))
  required.set(join(root,"design-for-incrementality",suite+".test.mjs"),n);

const passed = new Map();
let failed = false;
for await (const {type,data} of run({files:[...required.keys()]})) {
  if (type==="test:fail") {
    console.error(data.name,data.details.error);
    failed = true;
  }
  if (type!=="test:pass" || data.skip || data.todo || data.details.type!=="test") continue;
  const file=resolve(data.file);
  if (!required.has(file) || (data.line===1 && data.column===1 && basename(data.name)===basename(file))) continue;
  passed.set(file,(passed.get(file)??0)+1);
}
assert(!failed,"Article test failure");
for (const [file,n] of required) {
  const count=passed.get(file)??0;
  assert(count>=n,file+" expected at least "+n+" passing tests, saw "+count);
  console.log(basename(file),count,"passed");
}
