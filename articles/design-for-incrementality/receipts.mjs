// The cost of starting over | Run with Node.js 24: node receipts.mjs
// Each valid ID always denotes the same twelve-box receipt.
// This model uses one dense, zero-based log and an exclusive frontier.
// The browser edition reuses this part verbatim.
const ids = ["R17", "R42", "R89"];

function full(history) {
  // Reconstruct from the test's input, without using the stored set.
  if (history.some(id => !ids.includes(id))) throw Error("Unknown receipt");
  return 12 * ids.filter(id => history.includes(id)).length;
}
function apply(s, id) {
  if (!ids.includes(id)) throw Error("Unknown receipt");
  if (!s.seen.has(id)) s.balance += 12;
  s.seen.add(id);
  s.f++;
}
function valid(s, h) {
  return s.f === h.length && s.balance === full(h)
    && s.seen.size * 12 === s.balance
    && ids.every(id => s.seen.has(id) === h.includes(id));
}
function restore(prefix, mode) {
  if (!["all", "last", "none"].includes(mode)) throw Error("Unknown policy");
  const s = {balance: 0, seen: new Set(), f: 0};
  for (const id of prefix) apply(s, id);
  const saved = mode === "all" ? [...s.seen] :
                mode === "last" ? prefix.slice(-1) : [];
  return {balance: s.balance, seen: new Set(saved), f: s.f};
}
function* histories(n, start = []) {
  if (!n) { yield start; return; }
  for (const id of ids) yield* histories(n-1, [...start, id]);
}
function explore(max = 6) {
  if (!Number.isInteger(max) || max < 0 || max > 8) throw Error("Choose 0 through 8");
  const rows = ["all", "last", "none"].map(mode => ({
    mode, cases: 0, wrongAtRestore: 0, invalid: 0, wrongAtEnd: 0, first: null
  }));
  let count = 0;
  for (let n = 0; n <= max; n++) for (const h of histories(n)) {
    count++;
    for (let k = 0; k <= n; k++) for (const row of rows) {
      const prefix = h.slice(0, k);
      const s = restore(prefix, row.mode);
      row.cases++;
      if (s.balance !== full(prefix)) row.wrongAtRestore++;
      if (!valid(s, prefix)) row.invalid++;
      const suffix = h.slice(k);
      const lostAndRetried = ids.filter(id =>
        prefix.includes(id) && !s.seen.has(id) && suffix.includes(id));
      for (const id of suffix) apply(s, id);
      if (s.balance - full(h) !== 12 * lostAndRetried.length)
        throw Error("Overcount equation failed");
      if (s.balance !== full(h)) {
        row.wrongAtEnd++;
        if (row.first === null) row.first = {before: prefix, after: h.slice(k), got: s.balance, expected: full(h)};
      }
    }
  }
  return {count, rows};
}
// End of browser code.

import { DatabaseSync } from "node:sqlite";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";

const me = fileURLToPath(import.meta.url);
const history = ["R17","R42","R17","R89"];
const cuts = ["begin","insert","advance","commit"];

function current(db) {
  const {balance,f} = db.prepare("SELECT balance, f FROM state WHERE slot = 1").get();
  const seen = new Set(db.prepare("SELECT id FROM receipt").all().map(row => row.id));
  return {balance, f, seen};
}

function commitOne(db, offset, id, cut = "") {
  if (!ids.includes(id)) throw Error("Unknown receipt");
  const stop = point => { if (point === cut) process.exit(42); };
  db.exec("BEGIN IMMEDIATE");
  try {
    stop("begin");
    const inserted = db.prepare(`INSERT INTO receipt(id) VALUES (?)
                ON CONFLICT(id) DO NOTHING`).run(id);
    stop("insert");
    // changes() refers to that INSERT. No intervening DML is allowed.
    const result = db.prepare(`UPDATE state
       SET balance = balance + 12 * changes(), f = f + 1
       WHERE slot = 1 AND f = ?`).run(offset);
    if (result.changes !== 1) throw Error("Unexpected offset");
    stop("advance");
    db.exec("COMMIT");
    stop("commit");
    return inserted.changes;
  } catch (e) {
    if (db.isTransaction) db.exec("ROLLBACK");
    throw e;
  }
}
function init(path) {
  const db = new DatabaseSync(path);
  db.exec(`CREATE TABLE receipt(id TEXT PRIMARY KEY NOT NULL);
           CREATE TABLE state(slot INTEGER PRIMARY KEY CHECK(slot = 1),
                              balance INTEGER NOT NULL, f INTEGER NOT NULL);
           INSERT INTO state VALUES(1,0,0);`);
  return db;
}

function trace() {
  const db = init(":memory:");
  try {
    return history.map((id, offset) => {
      const inserted = commitOne(db, offset, id);
      const {balance, f} = current(db);
      return [offset, id, inserted, balance, f];
    });
  } finally { db.close(); }
}

export {ids, full, apply, valid, restore, histories, explore, commitOne, current, init, history, cuts, trace};

function runWriter() {
  const [, , , path, offset, cut] = process.argv;
  const i = Number(offset);
  assert(cuts.includes(cut) && Number.isInteger(i) && i >= 0 && i < history.length);
  const db = new DatabaseSync(path, {open: true, readOnly: false});
  commitOne(db, i, history[i], cut);
  throw Error("Interruption point missed");
}

function run() {
  const {count,rows} = explore();
  console.log(count, "histories");
  for (const row of rows) console.log(JSON.stringify(row));
  assert.equal(count, 1093);
  assert.deepEqual(rows.map(r => [r.cases,r.wrongAtRestore,r.invalid,r.wrongAtEnd]),
    [[7108,0,0,0], [7108,0,4386,2208], [7108,0,6015,4329]]);
  const folder = mkdtempSync(join(tmpdir(), "receipts-"));
  let trials = 0;
  try {
    for (const cut of cuts) for (let i=0; i<history.length; i++) {
      const path = join(folder, "case-"+trials+".sqlite");
      let db = init(path);
      for (let j=0; j<i; j++) commitOne(db,j,history[j]);
      db.close();
      const worker = spawnSync(process.execPath,[me, "--writer",path,String(i),cut],
        {timeout: 10000, encoding: "utf8", windowsHide: true});
      assert.equal(worker.status, 42, worker.stderr || String(worker.error));
      db = new DatabaseSync(path);
      const saved = current(db);
      assert.equal(saved.f, cut === "commit" ? i+1 : i);
      assert(valid(saved,history.slice(0,saved.f)));
      for (let j=saved.f; j<history.length; j++) commitOne(db,j,history[j]);
      assert(valid(current(db),history));
      db.close();
      trials++;
    }
    const guard = init(join(folder, "guard.sqlite"));
    commitOne(guard,0,"R17");
    assert.throws(() => commitOne(guard,2,"R89"), /Unexpected offset/);
    assert.throws(() => commitOne(guard,0,"R42"), /Unexpected offset/);
    assert(valid(current(guard),["R17"]));
    guard.close();
    console.log("SQLite process exits passed:",trials,"of",cuts.length*history.length);
    console.log("Out-of-order and stale offsets rolled back. Final replay balance:",full(history));
    console.log("Node",process.version,"SQLite",process.versions.sqlite);
  } finally { rmSync(folder,{recursive:true,force:true}); }
}

if (import.meta.main ?? process.argv[1] === me) {
  if (process.argv[2] === "--writer") runWriter();
  else run();
}
