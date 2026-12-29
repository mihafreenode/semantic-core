// Both SVG layouts and the text alternative consume the same checked paths.
import {pair,indicators} from "./witnesses.mjs";

const actions = {
  take17:"Read R17", take42:"Read R42", liveReset:"Reset while live", restart:"Stop, reset, start",
  receive:"Read R17", partial:"Lose the IDs", intact:"Keep the IDs",
  first:"Offer 0 · R17", second:"Offer 1 · R42",
  abort:"Run, then abort", submit:"Submit R17",
  read:"Read offset 0", reuse:"Switch, keep state", invalidate:"Switch, clear state",
  confirm:"Commit and confirm", clear:"Clear the view", inspect:"Read the view",
};

function show(name,s) {
  const end = "f = "+s.f;
  const stock = s.boxes+" boxes";
  const ids = s.ids.join(", ") || "no IDs";
  switch(name) {
    case "live": return s.f===2 ? [stock,ids] :
      [s.f===0 ? "Empty" : "R17 · "+stock, "next "+s.nextRead+" · "+end];
    case "restore": return [stock, ids+" · "+end];
    case "gap": return [s.covered ? "“Covered”" : ids, stock+" · "+end];
    case "attempt": return [s.calls+(s.calls===1?" call":" calls"), stock+" · "+end];
    case "replace": return ["Journal "+s.journal, ids+" · "+end];
    case "confirm": return [s.ack ? "Reply kept" : "No reply", stock+" · "+end];
  }
}

function graph(name,paths,narrow) {
  const [fault,control] = paths;
  const width = narrow ? 340 : 570;
  const box = width/2 - (narrow ? 12 : 28);
  const mid = width/2;
  const gap = 54, height = 58, stride = gap+height;
  const common = fault.actions[0]===control.actions[0] ? 1 : 0;
  const levels = Math.max(fault.actions.length,control.actions.length);
  const tall = 38 + stride*levels + 24;
  const line = (d,colour) => '<path d="'+d+'" stroke="'+colour+'" stroke-width="1.5" fill="none"/>';
  const text = (x,y,cls,t) => '<text x="'+x+'" y="'+y+'" class="'+cls+'">'+t+'</text>';
  const svg = ['<svg aria-hidden="true" class="route '+(narrow?"narrow":"wide")+
    '" viewBox="0 0 '+width+' '+tall+'" xmlns="http://www.w3.org/2000/svg" text-anchor="middle">'];
  svg.push('<rect x="'+(mid-box/2)+'" y="2" width="'+box+'" height="34" rx="17" fill="#183348"/>',
    text(mid,24,"origin","Empty · f = 0"));
  function transition(path,i,x,split,tone,fill) {
    const y = 36 + stride*i;
    // Align final snapshots without inventing a waiting step on the short branch.
    const extra = i===path.actions.length-1 ? stride*(levels-i-1) : 0;
    const base = y+gap+extra;
    const labelY = y+extra/2;
    const branch = split ? 'M'+mid+' '+y+' v10 H'+x : 'M'+x+' '+y;
    const [main,detail] = show(name,path.states[i+1]);
    svg.push(line(branch+' V'+(labelY+17),tone),line('M'+x+' '+(labelY+37)+' V'+(base-4),tone),
      '<path d="M'+(x-4)+' '+(base-8)+' l4 8 4 -8Z" fill="'+tone+'"/>',
      text(x,labelY+32,"verb",actions[path.actions[i]]),
      '<rect x="'+(x-box/2)+'" y="'+base+'" width="'+box+'" height="'+height+'" rx="8" fill="'+fill+'" stroke="'+tone+'"/>',
      text(x,base+23,"value",main),text(x,base+44,"detail",detail));
  }
  if(common) transition(fault,0,mid,false,"#305d88","#e9f2f9");
  for(let i=common;i<levels;i++){
    if(i<fault.actions.length) transition(fault,i,mid/2,i===common,"#aa4322","#fff0e4");
    if(i<control.actions.length) transition(control,i,mid*1.5,i===common,"#126b66","#e5f4ed");
  }
  svg.push(text(mid/2,tall-6,"fault","Counterexample"),text(mid*1.5,tall-6,"safe","Control"),"</svg>");
  return svg.join("");
}

const target = {
  live:"a wrong balance at zero lag", restore:"a wrong balance", gap:"a false reply", attempt:"two calls and one commit",
  replace:"a stale ID", confirm:"a saved reply with no row"
};

function finalReadout(paths) {
  const [a,b]=paths.map(p=>indicators(p.states.at(-1)));
  if(Object.keys(a).some(k=>a[k]!==b[k])) throw Error("Different final readings");
  return '<div class="readout"><b>Both report</b><span>f = '+a.frontier+
    '</span><span>Lag '+a.lag+'</span><span>'+(a.running?"Running":"Stopped")+
    '</span><span>'+a.errors+' errors</span></div>';
}

export function diagram(name) {
  const {witness,control} = pair(name);
  const paths = [witness,control];
  const describe = ({actions:steps,states}) => steps.map((step,i)=>
    actions[step]+". "+show(name,states[i+1]).join(", ")+".").join(" ");
  return '<figure class="witness" id="trace-'+name+'">'+
    graph(name,paths,false)+graph(name,paths,true)+
    (name==="live" ? finalReadout(paths) : "")+
    '<div class="transcript">Start empty at offset zero. Counterexample. '+describe(witness)+
    ' Control. '+describe(control)+'</div>'+
    '<figcaption><b>Shortest trace to '+target[name]+' · '+witness.actions.length+' steps</b> '+
    witness.actions.map(a=>actions[a]).join(" → ")+'.</figcaption></figure>';
}
