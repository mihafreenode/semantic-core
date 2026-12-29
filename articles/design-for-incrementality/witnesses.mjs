// Small, separate transition systems. An event is one arrow, including a
// failed transaction or a response with no durable change. No time steps.
import assert from "node:assert/strict";

export const initial = {f:0, boxes:0, ids:[], calls:0, journal:"A", ack:false, covered:false};
function add(s, id, offset) {
  const known = s.ids.includes(id);
  return {...s, f:offset+1, boxes:s.boxes+(known ? 0 : 12), ids:known ? s.ids : [...s.ids,id]};
}

// A fixed two-record source. The reader's cursor can outlive the view.
// The caller stops on its first rejected write in this model.
export function indicators(s) {
  return {frontier:s.f, lag:2-s.f, running:!s.halted, errors:Number(s.halted)};
}
const liveStart = {...initial,nextRead:0,halted:false};
function take(s,offset,id) {
  return !s.halted && s.nextRead===offset && {...add(s,id,offset),nextRead:offset+1};
}

export const machines = {
  live: {
    initial:liveStart,
    moves: {
      take17: s => take(s,0,"R17"),
      take42: s => take(s,1,"R42"),
      liveReset: s => !s.halted && s.f>0 && {...liveStart,nextRead:s.nextRead},
      restart: s => !s.halted && s.nextRead>0 && liveStart,
      guard: s => !s.halted && s.nextRead<2 && s.nextRead!==s.f && {...s,halted:true},
    },
    fails: s => {
      const d=indicators(s);
      return d.frontier===2 && d.lag===0 && d.running && d.errors===0 &&
        (s.boxes!==24 || !s.ids.includes("R17") || !s.ids.includes("R42"));
    },
    control:["take17","restart","take17","take42"],
  },
  restore: {
    moves: {
      receive: s => s.f < 2 && add(s,"R17",s.f),
      partial: s => s.f === 1 && {...s,ids:[]},
      intact: s => s.f === 1 && {...s},
    },
    fails: s => s.boxes > 12,
    control:["receive","intact","receive"],
  },
  gap: {
    // Each of the two known records is offered exactly once, in either order.
    moves: {
      first: s => !s.covered && !s.ids.includes("R17") &&
        (s.f > 0 ? {...s,covered:true} : add(s,"R17",0)),
      second: s => s.f < 2 && add(s,"R42",1),
    },
    fails: s => s.covered && s.f === 2 && !s.ids.includes("R17"),
    control:["first","second"],
  },
  attempt: {
    moves: {
      abort: s => s.f === 0 && {...s,calls:s.calls+1},
      submit: s => s.f === 0 ? {...add(s,"R17",0),calls:s.calls+1} : {...s,covered:true},
    },
    fails: s => s.calls > 1 && s.f === 1,
    control:["submit","submit"],
  },
  replace: {
    moves: {
      read: s => s.f === 0 ? add(s,s.journal === "A" ? "R17" : "R42",0) : {...s,covered:true},
      reuse: s => s.journal === "A" && {...s,journal:"B"},
      invalidate: s => s.journal === "A" && {...initial,journal:"B"},
    },
    fails: s => s.f === 1 && !s.ids.includes(s.journal === "A" ? "R17" : "R42"),
    control:["read","invalidate"],
  },
  confirm: {
    moves: {
      confirm: s => s.f === 0 && {...add(s,"R17",0),ack:true},
      clear: s => ({...initial,ack:s.ack}),
      inspect: s => ({...s}),
      replay: s => s.f === 0 && add(s,"R17",0),
    },
    fails: s => s.ack && !s.ids.includes("R17"),
    control:["confirm","inspect"],
  },
};

export function walk(machine, actions) {
  const states = [machine.initial ?? initial];
  for (const action of actions) {
    const next = machine.moves[action](states.at(-1));
    assert(next, "Disabled transition "+action);
    states.push(next);
  }
  return {actions,states};
}

// Explore whole levels including stutters. Keep every prefix, not just
// the last observation, so an earlier failure cannot be hidden by recovery.
export function shortest(machine, bound=3) {
  let level = [walk(machine,[])];
  for (let depth=0; depth<=bound; depth++) {
    const hit = level.find(path=>machine.fails(path.states.at(-1)));
    if (hit) return hit;
    if (depth===bound) break;
    const next = [];
    for (const {actions,states} of level) {
      for (const [action,step] of Object.entries(machine.moves)) {
        const after = step(states.at(-1));
        if (after) next.push({actions:[...actions,action],states:[...states,after]});
      }
    }
    level = next;
  }
  return null;
}

// Same bounded tree for the Lean comparison and every SQLite replay.
export function* prefixes() {
  function* visit(name,actions,state,remaining) {
    yield {name,actions,state};
    if (!remaining) return;
    for (const [label,step] of Object.entries(machines[name].moves)) {
      const next = step(state);
      if (next) yield* visit(name,[...actions,label],next,remaining-1);
    }
  }
  for (const [name,n] of Object.entries({restore:3,gap:2,attempt:2,replace:3,confirm:3,live:4})) {
    yield* visit(name,[],machines[name].initial ?? initial,n);
  }
}

export function pair(name) {
  const machine = machines[name];
  const witness = shortest(machine);
  const control = walk(machine,machine.control);
  assert(witness);
  assert.equal(control.actions.length,witness.actions.length+(name==="live" ? 1 : 0));
  assert(!control.states.some(machine.fails));
  return {witness,control};
}
