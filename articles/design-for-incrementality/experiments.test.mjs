import assert from "node:assert/strict";
import {execFileSync} from "node:child_process";
import {readFileSync, readdirSync} from "node:fs";
import test from "node:test";
import {
  apply, commitOne, current, cuts, explore, full, histories, history, ids,
  init, restore, trace, valid
} from "./receipts.mjs";

const alphabet = ["R17", "R42", "R89"];
const values = [0, 12, 12, 24, 12, 24, 24, 36]; // Bit masks 000 through 111.
const bit = id => 1 << alphabet.indexOf(id);
const mask = messages => messages.reduce((bits, id) => bits | bit(id), 0);

test("independent ternary histories and bit masks, at every depth the page offers", () => {
  assert.deepEqual(ids, alphabet);
  const rows = ["all", "last", "none"].map(mode => ({
    mode, cases: 0, wrongAtRestore: 0, invalid: 0, wrongAtEnd: 0, first: null
  }));
  let count = 0;
  for (let n = 0; n <= 8; n++) {
    const words = histories(n);
    for (let i = 0; i < 3 ** n; i++) {
      count++;
      const h = n ? [...i.toString(3).padStart(n, "0")].map(d => alphabet[d]) : [];
      assert.deepEqual(words.next().value, h);
      const expected = values[mask(h)];
      assert.equal(full(h), expected);
      for (let cut = 0; cut <= n; cut++) {
        const before = h.slice(0, cut), after = h.slice(cut);
        const prefix = mask(before), suffix = mask(after);
        for (const row of rows) {
          const retained = row.mode === "all" ? prefix :
            row.mode === "last" && cut ? bit(h[cut - 1]) : 0;
          const s = restore(before, row.mode);
          assert.equal(mask([...s.seen]), retained);
          assert.equal(s.f, cut);
          assert.equal(s.balance, values[prefix]);
          assert.equal(valid(s, before), prefix === retained);
          row.cases++;
          if (prefix !== retained) row.invalid++;
          // Count unique new suffix IDs directly, without running a second updater.
          const got = values[prefix] + values[suffix & ~retained];
          for (const id of after) apply(s, id);
          assert.equal(s.f, n);
          assert.equal(s.balance, got);
          assert.equal(mask([...s.seen]), retained | suffix);
          if (got !== expected) {
            row.wrongAtEnd++;
            row.first ??= {before, after, got, expected};
          }
        }
      }
    }
    assert.equal(words.next().done, true);
    assert.deepEqual(explore(n), {count, rows});
  }
});

test("reject contamination and observe an undercount outside the subset hypothesis", () => {
  const s = restore(["R17"], "all");
  assert.throws(() => full(["foreign"]), /Unknown receipt/);
  assert.throws(() => apply(s, "foreign"), /Unknown receipt/);
  s.seen.add("foreign");
  assert.equal(valid(s, ["R17"]), false);
  s.seen.delete("foreign");
  s.seen.add("R42");
  apply(s, "R42");
  assert.equal(s.balance - full(["R17", "R42"]), -12);
});

// Intercept only the statements sent to the real engine. The caller, its
// row-count check and SQLite's transaction handling run unchanged.
function fixture(t, transform = sql => sql) {
  const db = init(":memory:");
  t.after(() => db.close());
  return {
    get isTransaction() { return db.isTransaction; },
    prepare: sql => db.prepare(transform(sql)),
    exec: sql => db.exec(transform(sql))
  };
}

test("the SQL in the article is the transaction we ran", t => {
  const sections = new URL("./src/sections/", import.meta.url);
  const file = readdirSync(sections).find(name => /^06-.*\.html$/.test(name));
  const section = readFileSync(new URL(file, sections), "utf8");
  const shown = section.match(/<pre>([\s\S]*?)<\/pre>/)[1]
    .replace(/--[^\n]*/g, "").replace(":id", "?").replace(":o", "?");
  const statements = [];
  const db = fixture(t, sql => { statements.push(sql); return sql; });
  commitOne(db, 0, "R17");
  const normalize = sql => sql.replace(/\s+/g, " ").trim();
  assert.equal(normalize(shown), normalize(statements.join("; ") + ";"));
  assert.deepEqual(trace(), [
    [0, "R17", 1, 12, 1], [1, "R42", 1, 24, 2],
    [2, "R17", 0, 24, 3], [3, "R89", 1, 36, 4]
  ]);
});

test("SQL matches the prefix at every step of all 81 four-message logs", t => {
  const db = fixture(t);
  for (const h of histories(4)) {
    db.exec("DELETE FROM receipt; UPDATE state SET balance = 0, f = 0");
    let bits = 0;
    for (const [i, id] of h.entries()) {
      assert.equal(commitOne(db, i, id), bits & bit(id) ? 0 : 1);
      bits |= bit(id);
      assert.deepEqual(current(db), {
        balance: values[bits], f: i + 1, seen: new Set(h.slice(0, i + 1))
      });
    }
  }
});

test("the cursor checks position only, so the trusted log matters", t => {
  const db = fixture(t);
  commitOne(db, 0, "R42"); // R17 belongs here in the illustrated log.
  assert.equal(valid(current(db), history.slice(0, 1)), false);
});

test("SQL mutations break balance, continuation, ordering or rollback", t => {
  const double = fixture(t, sql => sql.replace("changes()", "1"));
  commitOne(double, 0, "R17");
  commitOne(double, 1, "R17");
  assert.equal(current(double).balance, 24);

  const stalled = fixture(t, sql => sql.replace("f + 1", "f + changes()"));
  commitOne(stalled, 0, "R17");
  commitOne(stalled, 1, "R17");
  assert.equal(current(stalled).f, 1);
  assert.throws(() => commitOne(stalled, 2, "R42"), /Unexpected offset/);

  const skip = fixture(t, sql => sql.replace(" AND f = ?", " AND ? >= 0"));
  commitOne(skip, 1, "R42");
  assert.deepEqual(current(skip).seen, new Set(["R42"]));

  const leak = fixture(t, sql => sql.replace("ROLLBACK", "COMMIT"));
  assert.throws(() => commitOne(leak, 1, "R42"), /Unexpected offset/);
  assert.deepEqual(current(leak), {balance: 0, f: 0, seen: new Set(["R42"])});
  commitOne(leak, 0, "R42");
  assert.equal(current(leak).balance, 0);
});

function run(script) {
  return execFileSync(process.execPath, [script], {
    cwd: import.meta.dirname, encoding: "utf8", windowsHide: true
  });
}

test("the reader's receipts download reopens and replays all 16 process exits", () => {
  assert.deepEqual(cuts, ["begin", "insert", "advance", "commit"]);
  const output = run("receipts.mjs");
  assert.match(output, /SQLite process exits passed: 16 of 16/);
  assert.match(output, /Out-of-order and stale offsets rolled back. Final replay balance: 36/);
});

test("the seven runnable analogies include the unsafe outcomes", () => {
  assert.deepEqual(JSON.parse(run("seven.mjs")), {
    computation: {afterWhitespaceEdit: 0, afterIdEdit: 1, updated: "Receipt R42", stale: "Receipt R17"},
    verification: {extensionAccepted: true, replacedContainsEntry: true, replacedAccepted: false, absentAccepted: false},
    persistence: {newFiles: ["c"], afterCompaction: ["merged"], deltaAloneRestores: false},
    synchronisation: {latestMatches: true, olderMatchOnly: false, missing: false},
    recovery: {fromRedo: {A: 24, B: 12}, fromCheckpointRecord: {A: 24, B: 0}},
    migration: {byId: {delivery: "R17", receipt: null}, byName: {delivery: null, receipt: "R17"}},
    testing: {staticSelection: ["stock.test"], withRuntimeEdge: ["plugin.test", "stock.test"],
      failuresBefore: [], failuresAfter: ["plugin.test"]}
  });
});
