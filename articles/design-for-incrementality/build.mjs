import {readFileSync, readdirSync} from "node:fs";
import {diagram} from "./trace-svg.mjs";
import {explore,trace} from "./receipts.mjs";
import {dirname,join} from "node:path";
import {fileURLToPath} from "node:url";
import assert from "node:assert/strict";
export const root = dirname(fileURLToPath(import.meta.url));
export const bytes = p => readFileSync(join(root,p));
export const read = p => bytes(p).toString("utf8");
export const json = p => JSON.parse(read(p));
export const sections = () => readdirSync(join(root,"src/sections")).sort().map(file=>{
  const id=file.replace(/^\d+-/,"").replace(/\.html$/,"");
  const parts=read("src/sections/"+file).split(/<!-- ([a-z0-9-]+) -->\n/);
  assert(!parts.shift().trim() && parts.length>=2 && !(parts.length%2),file);
  const blocks=[];
  while(parts.length) {
    const key=parts.shift(), html=parts.shift().trim();
    assert(key.startsWith(id+"-") && html && !html.includes("<!--"),key);
    blocks.push({key,html});
  }
  return {id,blocks};
});
const display=n=>n.toLocaleString("en-US");
function tableValues(){
  const m=json("evidence/measurement.json"), l=explore();
  function timing(t) {
    if(t===null)return '<td><div class="bar limit"><span class="rail" aria-hidden="true"></span><b>Timeout</b></div></td>';
    assert(Number.isFinite(t) && t>=0 && t<m.deadline);
    return '<td><div class="bar"><span class="rail" aria-hidden="true"><i style="--seconds:'+t+'"></i></span><b>'+t.toFixed(1)+' s</b></div></td>';
  }
  const row=([label,...xs])=>'<tr><th scope="row">'+label+'</th>'+xs.map(x=>'<td>'+x+'</td>').join('')+'</tr>';
  return {
    wrongTotals:display(l.rows.reduce((sum,r)=>sum+r.wrongAtEnd,0)),
    measurements:m.rows.map(([n,s,r])=>'<tr><th scope="row">'+display(n)+'</th>'+timing(s)+timing(r)+'</tr>').join('\n'),
    traceRows:trace().map(([i,id,...rest])=>row([i+' / '+id,...rest])).join('\n'),
    restoreRows:l.rows.map(r=>row([{all:"All",last:"Last only",none:"None"}[r.mode],...[
      r.wrongAtRestore,r.invalid,r.wrongAtEnd].map(display)])).join('\n')
  };
}
export function render(){
  const tables=tableValues();
  const inline=(_,name)=>{
    if(name.startsWith("trace-"))return diagram(name.slice(6));
    if(Object.hasOwn(tables,name))return tables[name];
    if(name==="seven.mjs" || name==="receipts.mjs")return bytes(name).toString("base64");
    assert(/^(?:figures\/[a-z]+\.(?:png|svg)|fonts\/[\w]+\.ttf)$/.test(name),name);
    return bytes("src/"+name).toString("base64");
  };
  const body=sections().map(({id,blocks})=>'<section id="'+id+'">\n'+
    blocks.map(b=>b.html
      .replace(/(<div class="eq"[^>]*>)(<img [^>]+>)/g,
        '$1<div class="pan" tabindex="0" role="group" aria-label="Equation">$2</div>')
      .replace(/(<figure class="diagram" data-key="machine">)(<img [^>]+>)/,
        '$1<div class="pan" tabindex="0" role="group" aria-label="Recovery diagram">$2</div>')
      .replace(/ data-key="(?!frontier")[a-z]+"/g,"")).join('\n')+'\n</section>').join('\n');
  const js=read("receipts.mjs").split("// End of browser code.");
  assert.equal(js.length,2);
  const full=read("src/head.html")+'<style>'+read("src/style.css")+'</style></head>\n<body><nav aria-label="Site"><a href="../../index.html">← semantic-core</a></nav><main>\n'+body+
    '\n</main>\n<script>\n'+js[0]+read("src/ui.js")+'\n</script>\n</body>\n</html>\n';
  const page=full.replace(/\{\{([\w./-]+)\}\}/g,inline);
  assert(!page.includes("{{") && !page.includes("<!--"));
  return page;
}
