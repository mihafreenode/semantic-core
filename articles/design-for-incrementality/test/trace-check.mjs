// Independent reading of the article's fixed HTML/SVG vocabulary. Read the
// columns by coordinates, not by the order in which the artist drew them.
import assert from "node:assert/strict";
import {machines, walk} from "../witnesses.mjs";

const target = {
  live:"a wrong balance at zero lag", restore:"a wrong balance", gap:"a false reply", attempt:"two calls and one commit",
  replace:"a stale ID", confirm:"a saved reply with no row"
};
const paths = {
  live: [["take17","liveReset","take42"],["take17","restart","take17","take42"]],
  restore: [["receive","partial","receive"], ["receive","intact","receive"]],
  gap: [["second","first"], ["first","second"]],
  replace: [["read","reuse"], ["read","invalidate"]],
  attempt: [["abort","submit"], ["submit","submit"]],
  confirm: [["confirm","clear"], ["confirm","inspect"]],
};
const label = {
  take17:"Read R17", take42:"Read R42", liveReset:"Reset while live", restart:"Stop, reset, start",
  receive:"Read R17", intact:"Keep the IDs", partial:"Lose the IDs",
  first:"Offer 0 · R17", second:"Offer 1 · R42",
  read:"Read offset 0", invalidate:"Switch, clear state", reuse:"Switch, keep state",
  submit:"Submit R17", abort:"Run, then abort",
  confirm:"Commit and confirm", inspect:"Read the view", clear:"Clear the view",
};

function rows(name, actions) {
  const {states} = walk(machines[name], actions);
  return states.slice(1).map((s,i) => {
    const ids = s.ids.length ? s.ids.join(", ") : "no IDs";
    const balance = s.boxes+" boxes";
    const [value,detail] = {
      live: [s.f===2 ? balance : (s.f ? "R17 · "+balance : "Empty"),s.f===2 ? ids : "next "+s.nextRead],
      restore: [balance,ids],
      gap: [s.covered ? "“Covered”" : ids,balance],
      replace: ["Journal "+s.journal,ids],
      attempt: [s.calls===1 ? "1 call" : s.calls+" calls",balance],
      confirm: [s.ack ? "Reply kept" : "No reply",balance],
    }[name];
    return [label[actions[i]],value,name==="live" && s.f===2 ? detail : detail+" · f = "+s.f];
  });
}

// Check the renderer's small path vocabulary against the actual boxes and
// verbs. Derive each predecessor from the two lanes, including the shared stem.
function checkEdges(svg,columns,width,context) {
  const rects = [...svg.matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"[^>]*\/>/g)]
    .map(([,x,y,w,h])=>({x:+x+w/2,top:+y,bottom:Number(y)+Number(h)}));
  const paths = [...svg.matchAll(/<path d="([^"]+)" (stroke|fill)="(#[a-f0-9]+)"[^>]*\/>/g)]
    .map(([,d,kind,color])=>[d,kind,color]);
  assert.equal(paths.length,svg.match(/<path\b/g)?.length,context);
  assert.equal(rects.length,1+paths.length/3,context);
  function node(x,y) {
    const found = rects.filter(r=>r.x===x && r.top<y && y<r.bottom);
    assert.equal(found.length,1,context);
    return found[0];
  }
  const expected=[];
  function lane(from,index,color) {
    const x=width*(index+1)/4, col=columns[index];
    for(const [i,t] of col.entries()) {
      if(t.role!=="verb") continue;
      const to=node(x,col[i+1].y);
      assert.equal(node(x,col[i+2].y),to,context);
      assert(from.bottom<t.y-15 && t.y+5<to.top-8,context);
      const turn=from.x===x ? "" : " v10 H"+x;
      expected.push(["M"+from.x+" "+from.bottom+turn+" V"+(t.y-15),"stroke",color],
        ["M"+x+" "+(t.y+5)+" V"+(to.top-4),"stroke",color],
        ["M"+(x-4)+" "+(to.top-8)+" l4 8 4 -8Z","fill",color]);
      from=to;
    }
    return from;
  }
  const split=lane(node(width/2,columns[1][0].y),1,"#305d88");
  lane(split,0,"#aa4322");
  lane(split,2,"#126b66");
  assert.deepEqual(paths.sort(),expected.sort(),context);
}

function checkLayout(svg, fault, control, context) {
  const [,width,height] = svg.match(/viewBox="0 0 (\d+) (\d+)"/) ?? [];
  const columns = [[],[],[]];
  const labels = svg.matchAll(/<text x="([\d.]+)" y="([\d.]+)" class="([^"]+)">([^<]+)<\/text>/g);
  for (const [,x,y,role,text] of labels) {
    const column = columns[4*x/width-1];
    assert(column && y>0 && +y<+height,context);
    column.push({y:+y,role,text});
  }
  assert.equal(columns.flat().length,svg.match(/<text\b/g)?.length,context);
  const shared = fault[0][0] === control[0][0] ? 1 : 0;
  const transitions = fault.length+control.length-shared;
  // Each transition has two line segments around its verb and a closed arrowhead.
  assert.equal(svg.match(/<path [^>]+fill="none"\/>/g)?.length,2*transitions,context);
  assert.equal(svg.match(/<path d="[^"]+Z" fill="#[a-f0-9]+"\/>/g)?.length,transitions,context);
  const steps = rows => rows.flatMap(([a,b,c])=>[["verb",a],["value",b],["detail",c]]);
  const expected = [
    [...steps(fault.slice(shared)),["fault","Counterexample"]],
    [["origin","Empty · f = 0"],...steps(fault.slice(0,shared))],
    [...steps(control.slice(shared)),["safe","Control"]],
  ];
  for (const [i,col] of columns.entries()) {
    col.sort((a,b)=>a.y-b.y);
    assert.deepEqual(col.map(t=>[t.role,t.text]),expected[i],context);
  }
  checkEdges(svg,columns,+width,context);
  for (const lane of [columns[0],columns[2]]) {
    const route = [...columns[1],...lane].map(t=>t.y);
    assert(route.every((y,i)=>!i || y>route[i-1]),context);
  }
  // Equal paths align throughout. The live reset skips one replay.
  const aligned = col => (fault.length===control.length ? col : col.slice(-3)).map(t=>t.y);
  assert.deepEqual(aligned(columns[0]),aligned(columns[2]),context);
}

export function checkDiagrams(html) {
  const figures = [...html.matchAll(/<figure class="witness" id="trace-(\w+)">([\s\S]*?)<\/figure>/g)];
  assert.equal(html.match(/<figure class="witness"/g)?.length,6);
  assert.deepEqual(figures.map(m=>m[1]).sort(),Object.keys(paths).sort());
  for (const match of figures) {
    const [,name,body] = match;
    if(name==="live") assert(body.includes('<div class="readout"><b>Both report</b><span>f = 2</span><span>Lag 0</span><span>Running</span><span>0 errors</span></div>'));
    const panel = html.lastIndexOf('id="case-',match.index);
    assert(panel>=0 && html.startsWith('id="case-'+name+'"',panel),name);
    const [fault,control] = paths[name].map(actions=>rows(name,actions));
    const layouts = [...body.matchAll(/<svg aria-hidden="true" class="route (\w+)"[^>]*>[\s\S]*?<\/svg>/g)];
    assert.deepEqual(layouts.map(m=>m[1]),["wide","narrow"],name);
    for (const [svg,layout] of layouts) checkLayout(svg,fault,control,name+" "+layout);
    const read = rows => rows.map(([a,b,c])=>a+". "+b+", "+c+".").join(" ");
    assert.equal(body.match(/<div class="transcript">([^<]*)<\/div>/)?.[1],
      "Start empty at offset zero. Counterexample. "+read(fault)+" Control. "+read(control),name);
    assert.equal(body.match(/<figcaption>(.*?)<\/figcaption>/)?.[1],
      "<b>Shortest trace to "+target[name]+" · "+fault.length+" steps</b> "+fault.map(r=>r[0]).join(" → ")+".",name);
  }
}
