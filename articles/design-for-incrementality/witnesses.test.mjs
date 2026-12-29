import test from "node:test";
import assert from "node:assert/strict";
import {init, current, commitOne, full, valid} from "./receipts.mjs";
import {machines, indicators, shortest, walk, pair, prefixes} from "./witnesses.mjs";
import {read, render} from "./build.mjs";
import {checkDiagrams} from "./test/trace-check.mjs";
import {createHash} from "node:crypto";

// A separate implementation. The usual transaction still guards the next
// position. Two deliberately different transactions test weaker contracts.
function replay(name,actions) {
  const db = init(":memory:");
  let nextRead=0, halted=false;
  let calls=0, journal="A", ack=false, covered=false;
  db.function("reduce_boxes",balance => { calls++; return balance+12; });
  const snapshot = () => {
    const {balance,f,seen} = current(db);
    const state={f,boxes:balance,ids:[...seen].sort(),calls,journal,ack,covered};
    return name==="live" ? {...state,nextRead,halted} : state;
  };
  const reset = () => db.exec("BEGIN; DELETE FROM receipt; UPDATE state SET balance=0,f=0; COMMIT");
  const observed = [snapshot()];
  try {
    for (const action of actions) {
      const {f} = current(db);
      switch(action) {
        case "liveReset": reset(); break; // intentionally bypass the running reader
        case "restart": reset(); nextRead=current(db).f; break;
        case "take17": case "take42": {
          // Same writer in both runs. Publish the offered offset plus one,
          // without comparing it to the old durable cursor.
          const id=["R17","R42"][nextRead];
          assert.equal(action,"take"+id.slice(1));
          db.exec("BEGIN");
          db.prepare("INSERT INTO receipt VALUES (?)").run(id);
          db.prepare("UPDATE state SET balance=balance+12,f=?").run(nextRead+1);
          db.exec("COMMIT");
          nextRead++;
          break;
        }
        case "guard":
          assert.throws(()=>commitOne(db,nextRead,["R17","R42"][nextRead]),/Unexpected offset/);
          halted=true;
          break;
        case "receive": commitOne(db,f,"R17"); break;
        case "partial": db.exec("DELETE FROM receipt"); break;
        case "intact": case "inspect": break;
        case "first": case "second": {
          const offset = Number(action==="second");
          if (offset < f) { covered=true; break; }
          db.exec("BEGIN");
          db.prepare("INSERT INTO receipt VALUES (?)").run(["R17","R42"][offset]);
          db.prepare("UPDATE state SET balance=balance+12,f=?").run(offset+1);
          db.exec("COMMIT");
          break;
        }
        case "abort": case "submit":
          if (f>0) { covered=true; break; }
          db.exec("BEGIN; INSERT INTO receipt VALUES ('R17'); UPDATE state SET balance=reduce_boxes(balance),f=1");
          assert.equal(current(db).balance,12);
          db.exec(action==="abort" ? "ROLLBACK" : "COMMIT");
          break;
        case "read":
          if (f>0) covered=true;
          else commitOne(db,0,journal==="A"?"R17":"R42");
          break;
        case "reuse": case "invalidate":
          journal="B";
          if (action==="invalidate") { reset(); covered=false; }
          break;
        case "confirm": case "replay":
          commitOne(db,0,"R17");
          if (action==="confirm") ack=true;
          break;
        case "clear": reset(); break;
        default: assert.fail(name+" unknown event "+action);
      }
      observed.push(snapshot());
    }
    return observed;
  } finally { db.close(); }
}

test("SQLite agrees on every enabled prefix within the comparison bounds",()=>{
  const records = [];
  for (const {name,actions,state} of prefixes()) {
    assert.deepEqual(replay(name,actions).at(-1),state,[name,...actions].join("/"));
    const fields = [state.f,state.boxes,state.ids.includes("R17"),state.ids.includes("R42"),
      state.calls,state.journal==="B",state.ack,state.covered,machines[name].fails(state)];
    if(name==="live") fields.push(state.nextRead,state.halted,indicators(state).lag);
    records.push([name,...actions].join("/")+" "+JSON.stringify(fields.map(Number)));
  }
  assert.equal(records.length,110);
  // Pin independently emitted Lean rows for the Node-only checks. At
  // release time the complete tree is also compared directly with Lean.
  assert.equal(createHash("sha256").update(records.sort().join("\n")).digest("hex"),
    read("evidence/prefixes.sha256").trim());
});

const cases = {
  restore:["receive","partial","receive"],
  gap:["second","first"],
  attempt:["abort","submit"],
  replace:["read","reuse"],
  confirm:["confirm","clear"],
  live:["take17","liveReset","take42"],
};

for (const [name,actions] of Object.entries(cases)) {
  test(name+" · first violating depth and both SQLite paths",()=>{
    const m=machines[name], {witness,control}=pair(name);
    assert.deepEqual(witness.actions,actions);
    assert.equal(shortest(m,actions.length-1),null);
    assert.equal(shortest({...m,fails:()=>false}),null);
    for(const path of [witness,control]) {
      assert.deepEqual(replay(name,path.actions),path.states);
      assert(!path.states.slice(0,-1).some(m.fails));
    }
    assert(m.fails(witness.states.at(-1)));
    assert(!m.fails(control.states.at(-1)));
  });
}

test("same final readings, unequal stock and a separate guarded rejection",()=>{
  const {witness,control}=pair("live");
  const [lost,kept]=[witness,control].map(p=>replay("live",p.actions).at(-1));
  assert.deepEqual(indicators(lost),{frontier:2,lag:0,running:true,errors:0});
  assert.deepEqual(indicators(lost),indicators(kept));
  assert.deepEqual([lost.ids,lost.boxes],[["R42"],12]);
  assert.deepEqual([kept.ids,kept.boxes],[["R17","R42"],full(["R17","R42"])]);
  const matches = s => valid({balance:s.boxes,seen:new Set(s.ids),f:s.f},["R17","R42"]);
  assert(!matches(lost) && matches(kept));
  const guard = replay("live",["take17","liveReset","guard"]).at(-1);
  assert.deepEqual(indicators(guard),{frontier:0,lag:2,running:false,errors:1});
  assert.deepEqual([guard.ids,guard.boxes],[[],0]);
  assert.equal(shortest({...machines.live,moves:{...machines.live.moves,liveReset:()=>false}},4),null);
});

test("a matching position admits a stale write from the previous journal",()=>{
  const oldJournal=["R17","R42"], replacement=["R17","R89"];
  const db=init(":memory:");
  try {
    commitOne(db,0,replacement[0]);
    assert(valid(current(db),replacement.slice(0,1)));
    assert.equal(commitOne(db,1,oldJournal[1]),1);
    const saved=current(db);
    assert.equal(saved.f,2);
    assert.equal(saved.balance,full(replacement));
    assert(valid(saved,oldJournal) && !valid(saved,replacement));
  } finally { db.close(); }
});

test("a later symptom, a repair and a guard are different observations",()=>{
  const after = (name,actions) => {
    const observed = replay(name,actions);
    assert.deepEqual(observed,walk(machines[name],actions).states);
    return observed.at(-1);
  };
  const lost=after("restore",cases.restore.slice(0,2));
  assert.equal(lost.boxes,full(["R17"]));
  assert.equal(valid({balance:lost.boxes,f:lost.f,seen:new Set(lost.ids)},["R17"]),false);
  assert.equal(after("restore",cases.restore).boxes-full(["R17","R17"]),12);
  const gap = after("gap",["second"]);
  assert(!gap.covered && gap.boxes===12 && gap.f===2 && full(["R17","R42"])===24);
  const db=init(":memory:");
  try {
    assert.throws(()=>commitOne(db,1,"R42"),/Unexpected offset/);
    assert(valid(current(db),[]));
  } finally { db.close(); }
  const attempt = after("attempt",cases.attempt);
  assert.deepEqual([attempt.calls,attempt.boxes,attempt.f],[2,12,1]);
  const stale=after("replace",["read","reuse","read"]);
  const good=after("replace",["read","invalidate","read"]);
  assert.equal(stale.boxes,good.boxes);
  assert(stale.covered && stale.ids[0]==="R17" && good.ids[0]==="R42");
  assert.deepEqual(after("confirm",["confirm","clear","replay"]),
    after("confirm",["confirm","inspect"]));
});

test("each panel has a checked graph, a readable trace and a control",()=>{
  const html=render();
  checkDiagrams(html);
  assert.throws(()=>checkDiagrams(html.replace(/<path [^>]+>/g,"")),assert.AssertionError);
  for (const [from,to] of [
    [" l4 8 4 -8Z"," l4 -8 4 8Z"],[" v10 H142.5"," v10 H427.5"],
    ['stroke="#aa4322"','stroke="#126b66"'],[' V86"',' V56"'],
    ["Lag 0","Lag 1"],["next 1 · f = 0","next 0 · f = 0"],["Lose the IDs","Keep the IDs"],["24 boxes","36 boxes"],
    ["Counterexample. Read R17","Control. Read R17"],["· 3 steps","· 4 steps"]])
    assert.throws(()=>checkDiagrams(html.replaceAll(from,to)),assert.AssertionError);
  assert.doesNotMatch(read("proofs/Tickets.lean"), /\b(sorry|axiom|admit|unsafe|native_decide)\b/);
});
