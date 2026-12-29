import test from "node:test";
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {execFileSync} from "node:child_process";
import {readFileSync} from "node:fs";
import {join} from "node:path";
import {root, render, read, bytes, sections, json} from "./build.mjs";
import {explore, trace, cuts, history, full} from "./receipts.mjs";

const sha = data => createHash("sha256").update(data).digest("hex");
const {sources, documents} = json("evidence/sources.json");
const equations = json("evidence/equations.json");

test("reviewed blocks, primary links, and equation-to-proof inventory", () => {
  const coverage = json("evidence/coverage.json");
  const blocks = sections().flatMap(s => s.blocks);
  const links = new Set();
  const math = new Set();
  const lean = read("proofs/Warehouse.lean");
  const names = new Set([...lean.matchAll(/^(?:theorem|def) (\w+)\b/gm)].map(m=>m[1]));
  assert.doesNotMatch(lean, /\b(sorry|axiom|admit|unsafe|native_decide)\b/);
  for (const {key, html} of blocks) {
    const row = coverage[key];
    assert.equal(sha(html), row?.sha256, key);
    delete coverage[key];
    assert(row.basis.length);
    for (const name of row.basis) {
      const entry = name.startsWith("@") ? equations[name.slice(1)] : sources[name];
      assert(entry, name);
      if (entry.path) bytes(entry.path);
    }
    for (const [,url] of html.matchAll(/href="(https:[^"]+)"/g)) {
      assert(row.basis.some(name => sources[name]?.url === url), url);
      links.add(url);
    }
    if (!html.includes('class="eq"')) continue;
    const id = html.match(/data-key="(\w+)"/)[1];
    const e = equations[id];
    assert.equal(e.block, key);
    assert(row.basis.includes("@"+id) && html.includes("{{figures/"+id+".svg}}"));
    assert.equal(sha(bytes("src/figures/"+id+".svg")), e.svgSHA256);
    assert(read("artwork/mathfig.py").includes("'"+id+"': r'"+e.tex+"'"), id);
    assert(Object.keys(e.obligations).length);
    for (const lemma of e.lean ?? []) assert(names.has(lemma),lemma);
    math.add(id);
  }
  assert.deepEqual(coverage, {});
  assert.deepEqual(math, new Set(Object.keys(equations)));
  assert.equal(math.size, 11);
  assert.deepEqual(links, new Set(Object.values(sources).filter(x=>x.kind==="primary reference").map(x=>x.url)));
});

test("observation and source locators still agree with repository evidence", () => {
  const [guide, research] = Object.entries(documents).map(([file, expected]) => {
    const text = readFileSync(join(root,"../..",file),"utf8").replaceAll("\r\n","\n");
    assert.equal(sha(text),expected,file);
    return text.split("\n");
  });
  const measurement = json("evidence/measurement.json");
  const label = v => v === null ? "timeout" : v.toFixed(1)+" s";
  for (const [n,start,ready] of measurement.rows) {
    assert(guide.includes(`| ${n.toLocaleString("en-US")} | ${label(start)} | ${label(ready)} |`));
  }
  assert(guide.some(line => line.includes(measurement.deadline+"-second deadline")));
  for (const [key, source] of Object.entries(sources)) {
    if (key.startsWith("demo-")) assert(guide.some(l=>l.startsWith("| **"+key.slice(5)+"** |")));
    if (source.research) {
      const {line,id,sha256} = source.research;
      assert(research[line-1].startsWith("| "+id+" |"));
      assert.equal(sha(research[line-1]),sha256,id);
    }
  }
});

test("separating retries, batching, replacement, gaps and recovery witnesses", () => {
  const laws = JSON.parse(execFileSync(process.execPath, ["test/laws.mjs"], {cwd:root,windowsHide:true}));
  assert.deepEqual(laws.rows, explore().rows);
  assert.deepEqual(laws.frontier.trace, trace());
  assert.deepEqual(laws.frontier.balances, [12,36,24]);
  assert.equal(laws.runs,21324);
  const html = render(), display=n=>n.toLocaleString("en-US");
  assert(html.includes("all "+display(laws.runs)+" runs"));
  assert(html.includes(display(laws.count)+" histories and "+display(laws.batching.cuts)+" history"));
  assert(html.includes("Each row covers "+display(laws.batching.cuts)+" runs"));
  assert(html.includes(display(laws.work.visits)+" record visits or "+display(laws.work.lookups)+" lookups"));
});

test("standalone page is reproducible and contains only reader-facing material", () => {
  const html = render();
  assert.equal(sha(html),sha(render()));
  assert(html.includes("All "+cuts.length*history.length+" runs reopened at the expected prefix and finished at "+full(history)+"."));
  assert.equal(sha(html),read("evidence/page.sha256").trim());
  assert.equal(html.match(/class="eq"/g).length,11);
  assert.equal(html.match(/<script/g).length,1);
  assert.doesNotMatch(html,/<!--|evidence\/|proofs\/|sha256|\.smt2|\.lean|data-key="(?!frontier)|\{\{|src="https?:/i);
  const downloads = [...html.matchAll(/<a [^>]*download="([\w.]+)"[^>]*>/g)];
  assert.deepEqual(downloads.map(m=>m[1]),["receipts.mjs","seven.mjs"]);
  for (const [tag, name] of downloads) {
    assert.equal(sha(Buffer.from(tag.match(/base64,([^"]+)/)[1],"base64")),sha(bytes(name)));
  }
});
