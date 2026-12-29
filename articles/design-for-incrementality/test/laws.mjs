// Run: node test/laws.mjs (Node.js 24, no dependencies).
// Independent, finite witnesses for the article. This does not read the HTML
// or execute the SQLite harness. Compare its JSON output to those separately.
// Each bit denotes one immutable, twelve-box receipt. Logs use dense offsets.
import assert from "node:assert/strict";

const ids = ["R17", "R42", "R89"];
const [A, B, C] = ids.map((_, i) => 1 << i);
const name = bit => ids[Math.log2(bit)];
const bits = n => n.toString(2).replaceAll("0", "").length;
const mask = log => log.reduce((m, x) => m | x, 0);
const amount = m => 12 * bits(m);
const empty = { balance: 0, seen: 0, f: 0 };
const reference = log => ({ balance: amount(mask(log)), seen: mask(log), f: log.length });

function step({balance, seen, f}, x) {
  return {balance: balance + ((seen & x) ? 0 : 12), seen: seen | x, f: f + 1};
}

// A batch computes one union and one count of new IDs. It never calls step.
function batch({balance, seen, f}, log) {
  const incoming = mask(log);
  return {balance: balance + amount(incoming & ~seen), seen: seen | incoming, f: f + log.length};
}

function distinguish() {
  const subsets = 2 ** ids.length;
  let emptyWitnesses = 0, retryWitnesses = 0;
  for (let x = 0; x < subsets; x++) for (let y = x + 1; y < subsets; y++) {
    // Unequal sizes differ already. Otherwise append one ID in the symmetric difference.
    const extra = amount(x) === amount(y) ? (x ^ y) & -(x ^ y) : 0;
    assert.notEqual(amount(x | extra), amount(y | extra));
    if (extra) retryWitnesses++;
    else emptyWitnesses++;
  }
  assert.equal(emptyWitnesses + retryWitnesses, subsets * (subsets - 1) / 2);
  assert.equal(amount(A), amount(B));                 // Same screen at restore.
  const nextR17 = [amount(A | A), amount(B | A)];   // One possible continuation.
  assert.deepEqual(nextR17, [12, 24]);
  const totals = new Set(Array.from({length: subsets}, (_, m) => amount(m))).size;
  assert.equal(totals, ids.length + 1);
  return {subsets, totals, emptyWitnesses, retryWitnesses, nextR17};
}

function enumerate() {
  const rows = ["all", "last", "none"].map(mode =>
    ({mode, cases: 0, wrongAtRestore: 0, invalid: 0, wrongAtEnd: 0, first: null}));
  let count = 0, cuts = 0, runs = 0;
  for (let n = 0; n <= 6; n++) for (let v = 0; v < 3 ** n; v++) {
    // Base-3 digits, left-padded to the requested length. n = 0 is the empty log.
    const log = Array.from({length: n}, (_, i) => 1 << (Math.floor(v / 3 ** (n - 1 - i)) % 3));
    const expected = reference(log);
    assert.deepEqual(log.reduce(step, empty), expected);
    count++;
    for (let k = 0; k <= n; k++) {
      const prefix = log.slice(0, k), suffix = log.slice(k);
      const old = batch(empty, prefix);
      assert.deepEqual(old, reference(prefix));
      assert.deepEqual(batch(old, suffix), expected);
      cuts++;
      for (const row of rows) {
        const saved = row.mode === "all" ? old.seen : row.mode === "last" ? (prefix.at(-1) ?? 0) : 0;
        const restored = {...old, seen: saved};
        const final = suffix.reduce(step, restored);
        assert.deepEqual(final, batch(restored, suffix));
        assert.equal(final.balance - expected.balance, amount((old.seen & ~saved) & mask(suffix)));
        row.cases++;
        if (restored.balance !== amount(mask(prefix))) row.wrongAtRestore++;
        if (restored.seen !== mask(prefix) || restored.balance !== amount(mask(prefix)) || restored.f !== k)
          row.invalid++;
        if (final.balance !== expected.balance) {
          row.wrongAtEnd++;
          row.first ??= {before: prefix.map(name), after: suffix.map(name),
            got: final.balance, expected: expected.balance};
        }
        runs++;
      }
    }
  }
  assert.deepEqual([count, cuts, runs], [1093, 7108, 21324]);
  assert.deepEqual(rows.map(r => [r.cases, r.wrongAtRestore, r.invalid, r.wrongAtEnd]),
    [[7108, 0, 0, 0], [7108, 0, 4386, 2208], [7108, 0, 6015, 4329]]);
  assert.deepEqual(rows.map(r => r.first), [null,
    {before: ["R17", "R42"], after: ["R17"], got: 36, expected: 24},
    {before: ["R17"], after: ["R17"], got: 24, expected: 12}]);
  // Last-only with R89 returning instead of R17 hides the broken state.
  const hidden = step({balance: 24, seen: B, f: 2}, C);
  assert.equal(hidden.balance, reference([A, B, C]).balance);
  assert.notEqual(hidden.seen, reference([A, B, C]).seen);
  return {count, rows, runs, batching: {cuts, overcountChecks: runs}};
}

const precedes = (a, b) => a.length === b.length && a.every((v, i) => v <= b[i]);

function partitions() {
  const inputs = [[A, B, A, C], [A, A, C]];
  const complete = [[true, false, true, true], [true, true, false]];
  const frontier = () => complete.map(flags => flags.indexOf(false) < 0 ? flags.length : flags.indexOf(false));
  const balance = f => reference(inputs.flatMap((log, p) => log.slice(0, f[p]))).balance;
  const before = frontier();
  assert.deepEqual(before, [1, 2]);
  assert.equal(balance(before), 12);
  // Negative control: counting all completed work would leak the buffered R89.
  const leaking = reference(inputs.flatMap((log, p) => log.filter((_, i) => complete[p][i]))).balance;
  assert.equal(leaking, 24);
  assert.notEqual(leaking, balance(before));
  complete[0][1] = true;
  const after = frontier(), other = [1, 3];
  assert.deepEqual(after, [4, 2]);
  assert.equal(balance(after), 36);
  assert(precedes(before, after) && !precedes(after, other) && !precedes(other, after));
  const trace = inputs[0].map((id, i, log) => {
    const s = reference(log.slice(0, i + 1));
    return [i, name(id), bits(s.seen) - bits(mask(log.slice(0, i))), s.balance, s.f];
  });
  assert.deepEqual(trace, [[0, "R17", 1, 12, 1], [1, "R42", 1, 24, 2],
    [2, "R17", 0, 24, 3], [3, "R89", 1, 36, 4]]);
  return {before, after, other, balances: [balance(before), balance(after), balance(other)], leaking, trace};
}

// Exact prefix comparison models the evidence a checkpoint would need.
// It is a test oracle, not a proposal to scan the entire log on every probe.
function ready(cp, source, target, targetSource=source.identity, targetRule=source.rule) {
  if (targetSource !== source.identity || targetRule !== source.rule) return false;
  const {f, seen, balance, prefix} = cp;
  if (source.identity !== cp.identity || source.rule !== cp.rule ||
      !Number.isSafeInteger(f) || f < 0 || f > source.log.length ||
      prefix.length !== f || !prefix.every((id, i) => source.log[i] === id)) return false;
  const required = reference(source.log.slice(0, f));
  return seen === required.seen && balance === required.balance && precedes([target], [f]);
}

function recovery() {
  const prefix = [A, B, A], current = [A, C, A, B];
  const cp = {...reference(prefix), prefix, identity: "log-1", rule: 1};
  const source = {log: [...prefix, C], identity: cp.identity, rule: cp.rule};
  const stale = batch(cp, current.slice(cp.f)).balance;
  const correct = reference(current).balance;
  assert(current.length > cp.f && current[cp.f - 1] === prefix.at(-1));
  assert.equal(reference(current.slice(0, cp.f)).balance, cp.balance);
  assert.deepEqual([stale, correct], [24, 36]);
  const shuffled = [B, A, A, C];
  assert.deepEqual(reference(shuffled.slice(0, cp.f)), reference(prefix));
  assert(ready(cp, source, cp.f)); // Target met, although the live stream has advanced.
  const rejected = {
    replaced: ready(cp, {...source, log: current}, 3),
    reorderedSameSet: ready(cp, {...source, log: shuffled}, 3),
    truncated: ready(cp, {...source, log: [A]}, 3),
    identity: ready(cp, {...source, identity: "log-2"}, 3),
    rule: ready(cp, {...source, rule: 2}, 3),
    index: ready({...cp, seen: A}, source, 3),
    balance: ready({...cp, balance: 36}, source, 3),
    frontier: ready({...cp, f: 4}, source, 3),
    targetAhead: ready(cp, source, 4),
    oldTargetSource: ready(cp, source, 3, "log-0"),
    oldTargetRule: ready(cp, source, 3, source.identity, 0),
  };
  assert(Object.values(rejected).every(v => v === false));
  return {continuity: {f: cp.f, stale, correct}, readiness: {targetMetBehindLive: true,
    rejected: Object.keys(rejected)}};
}

function costs() {
  const messages = 80000;
  let visits = 0, lookups = 0;
  for (let i = 1; i <= messages; i++) { visits += i; lookups++; }
  assert.equal(visits, messages * (messages + 1) / 2);
  assert.deepEqual([visits, lookups], [3200040000, 80000]);

  const atFiveMinutes = {};
  for (let rate = 60; rate <= 160; rate++) {
    let waiting = 6000;
    for (let seconds = 1; seconds <= 300; seconds++) {
      waiting = Math.max(0, waiting + rate - 120);
      assert.equal(waiting, Math.max(0, 6000 + (rate - 120) * seconds));
    }
    if ([100, 120, 130].includes(rate)) atFiveMinutes[rate] = waiting;
  }
  assert.deepEqual(atFiveMinutes, {100: 0, 120: 6000, 130: 9000});
  const catchSecondsAt100 = 6000 / (120 - 100);
  assert.equal(catchSecondsAt100, 300);
  return {work: {messages, visits, lookups}, backlog: {atFiveMinutes, catchSecondsAt100}};
}

console.log(JSON.stringify({...enumerate(), lowerBound: distinguish(), frontier: partitions(),
  ...recovery(), ...costs()}));
