// Run with Node.js 24: node seven.mjs
// These finite analogies test the article's reasoning. They do not execute
// upstream software or establish any project's implementation guarantees.
import assert from "node:assert/strict";

// rustc red-green tracking. Recheck a changed input's intermediate result.
// An unchanged result can spare the dependent query another evaluation.
function computation() {
  const normalize = text => text.trim().toUpperCase();
  const render = id => "Receipt " + id;
  const old = normalize(" R17 ");
  const cached = render(old);
  let evaluations = 0;
  function update(text) {
    const id = normalize(text);
    if (id === old) return cached;
    evaluations++;
    return render(id);
  }
  assert.equal(update("R17"), render(normalize("R17")));
  const afterWhitespaceEdit = evaluations;
  assert.equal(afterWhitespaceEdit, 0);
  const updated = update("R42");
  assert.equal(updated, render(normalize("R42")));
  assert.equal(evaluations, 1);
  assert.notEqual(cached, updated); // Blind reuse leaves the wrong label.
  return {afterWhitespaceEdit, afterIdEdit: evaluations, updated, stale: cached};
}

// Go checksum database. Literal log entries stand in for observed records.
// Is the requested entry present? Was the earlier prefix also preserved?
function verification() {
  const earlier = ["R17", "R42"];
  const includes = log => log.includes("R89");
  const extendsEarlier = log => earlier.every((x, i) => log[i] === x);
  const accept = log => includes(log) && extendsEarlier(log);
  const extension = [...earlier, "R89"];
  const replaced = ["R11", "R42", "R89"];
  assert(accept(extension));
  assert(includes(replaced) && !accept(replaced));
  assert(extendsEarlier(earlier) && !accept(earlier));
  return {extensionAccepted: accept(extension), replacedContainsEntry: includes(replaced),
    replacedAccepted: accept(replaced), absentAccepted: accept(earlier)};
}

// Flink RocksDB incremental checkpoints. File identities are immutable.
// Compaction may rewrite all records into a replacement file.
function persistence() {
  const files = {a: ["R17"], b: ["R42"], c: ["R89"], merged: ["R17", "R42", "R89"]};
  const previous = ["a", "b"];
  const upload = next => next.filter(id => !previous.includes(id));
  const restore = (manifest, available) => manifest.flatMap(id => {
    if (!available.includes(id)) throw Error("missing file " + id);
    return files[id];
  });
  const append = ["a", "b", "c"], compact = ["merged"];
  const expected = ["R17", "R42", "R89"];
  assert.deepEqual(upload(append), ["c"]);
  assert.deepEqual(upload(compact), ["merged"]);
  assert.deepEqual(restore(append, [...previous, ...upload(append)]), expected);
  assert.deepEqual(restore(compact, upload(compact)), expected);
  let deltaAloneRestores = true;
  try { restore(append, upload(append)); }
  catch (error) {
    assert.match(error.message, /missing file a/);
    deltaAloneRestores = false;
  }
  assert.equal(deltaAloneRestores,false);
  return {newFiles: upload(append), afterCompaction: upload(compact), deltaAloneRestores};
}

// OpenZFS. For a plain incremental receive, the destination's latest
// snapshot must be the base. Here an ID represents exact snapshot identity.
function synchronisation() {
  const stream = {from: "S1", to: "S2"};
  const matches = snapshots => snapshots.at(-1) === stream.from;
  const current = ["S0", "S1"];
  const diverged = [...current, "local"];
  assert(matches(current));
  assert(diverged.includes(stream.from) && !matches(diverged));
  assert(!matches([]));
  return {latestMatches: matches(current), olderMatchOnly: matches(diverged), missing: matches([])};
}

// PostgreSQL redo. Dense indexes and absolute page assignments simplify WAL.
// Work recorded during checkpointing may precede the checkpoint record.
function recovery() {
  const disk = {A: 12, B: 0};
  const log = [{A: 12}, {B: 12}, {}, {A: 24}];
  const redo = 1, checkpointRecord = 2;
  const replay = start => Object.assign({}, disk, ...log.slice(start));
  const full = Object.assign({}, ...log);
  assert.deepEqual(replay(redo), full);
  assert.deepEqual(full, {A: 24, B: 12});
  assert.notDeepEqual(replay(checkpointRecord), full); // B's update is lost.
  return {fromRedo: replay(redo), fromCheckpointRecord: replay(checkpointRecord)};
}

// Iceberg field IDs. Rename an existing field and add an optional field
// that reuses its former name. This old row predates the new field.
function migration() {
  const old = [{id: 7, name: "receipt", value: "R17"}];
  const schema = [{id: 7, name: "delivery"}, {id: 9, name: "receipt"}];
  const read = key => Object.fromEntries(schema.map(field =>
    [field.name, old.find(x => x[key] === field[key])?.value ?? null]));
  const byId = read("id"), byName = read("name");
  assert.deepEqual(byId, {delivery: "R17", receipt: null});
  assert.deepEqual(byName, {delivery: null, receipt: "R17"});
  return {byId, byName};
}

// Jest --onlyChanged. Select tests by transitive reachability in the known
// dependency graph. A runtime edge omitted from the graph can hide a test.
function testing() {
  const known = {"stock.test": ["stock"], stock: ["receipt"],
    "plugin.test": ["loader"], loader: [], "other.test": []};
  function select(graph) {
    const affected = new Set(["receipt"]);
    for (const changed of affected) {
      for (const [module, dependencies] of Object.entries(graph))
        if (dependencies.includes(changed)) affected.add(module);
    }
    return [...affected].filter(name => name.endsWith(".test")).sort();
  }
  const staticSelection = select(known);
  const withRuntimeEdge = select({...known, loader: ["receipt"]});
  assert.deepEqual(staticSelection, ["stock.test"]);
  assert.deepEqual(withRuntimeEdge, ["plugin.test", "stock.test"]);
  // A changed parser now preserves surrounding spaces. Only the plugin
  // example supplies a padded ID and detects this regression.
  const parse = raw => raw.toUpperCase();
  const inputs = {"stock.test":"r17", "plugin.test":" r17 "};
  const failures = tests => tests.filter(t=>parse(inputs[t])!=="R17");
  const missed = failures(staticSelection), detected = failures(withRuntimeEdge);
  assert.deepEqual(missed,[]);
  assert.deepEqual(detected,["plugin.test"]);
  return {staticSelection, withRuntimeEdge, failuresBefore: missed, failuresAfter: detected};
}

console.log(JSON.stringify({computation: computation(), verification: verification(),
  persistence: persistence(), synchronisation: synchronisation(), recovery: recovery(),
  migration: migration(), testing: testing()}));
