import {readFileSync,writeFileSync,readdirSync} from "node:fs"
import {fileURLToPath} from "node:url"
import {dirname,join,resolve} from "node:path"
import {render as previousArticle} from "../../design-for-incrementality/build.mjs"
import {figure,pilotSummary} from "./figures.mjs"
import assert from "node:assert/strict"

const home=dirname(fileURLToPath(import.meta.url))
const read=path=>readFileSync(join(home,path),"utf8").replaceAll("\r\n","\n")
const prior="../../design-for-incrementality/src/"
const titles=["The dispatcher’s question","Mutation testing","A loading witness","Assumptions","Changing the rule","Information loss","Following an order","Reviewing the review"]

function comparison(){
  const scores=read("../evidence/b8/observations/scores.txt").split("\n")
  const inputs=read("../evidence/draft-review-02/inputs.txt").trim().split("\n")
  const names=inputs.slice(1,6).map(line=>{
    const [a,b,c]=line.match(/\d+/g)
    return a+'+'+b+'+'+c
  })
  const rows=[["examples","Five examples"],["early","With design review"],["post","With code review"]].map(([key,title])=>{
    const fields=scores.find(x=>x.startsWith(key+" ")).split(" ")
    return {title,original:fields[5].length,review:fields[2]==="-"?"":fields[2]}
  })
  const choices=inputs.slice(10).map(line=>{
    const [positions,...cases]=line.split(" | ")
    const keep=positions.match(/\d/g).join("")
    const removed=names.filter((_,i)=>!keep.includes(String(i+1))).join(" and ")
    const totals=cases.map(ids=>rows.map(r=>new Set(ids+r.review).size))
    const retained=names.filter((_,i)=>keep.includes(String(i+1))).join(" · ")
    return {keep,removed,retained,totals}
  })
  assert.equal(choices.length,10)
  const initial=choices.find(c=>c.keep==="235")
  const options=choices.map(c=>'<option value="'+c.keep+'" data-retained="'+c.retained+'" data-totals="'+c.totals.flat().join(",")+'"'+
    (c===initial?' selected':'')+'>'+c.removed+'</option>').join("")
  const cell=n=>'<td><span>'+n+' of 6</span><i aria-hidden="true" style="--n:'+n+'"></i></td>'
  const body=rows.map((r,i)=>'<tr><th scope="row">'+r.title+'</th>'+cell(r.original)+cell(initial.totals[0][i])+'</tr>').join("")
  return '<figure id="pilot"><div class="case">'+
    '<div class="pilot-options"><label>Remove two originals<select id="discard">'+options+'</select></label>'+
    '<label>Held shipment<select id="held"><option>5+5+6 at 10</option><option>3+4+7 at 7</option></select></label></div>'+
    '<div class="printin">Removed '+initial.removed+' · Held 5+5+6 at 10</div>'+
    '<div class="retained">Kept · '+initial.retained+'</div>'+
    '<table class="results" aria-label="Faulty tasks detected"><thead><tr><th>Checks</th><th>Original five</th><th>Revised five</th></tr></thead><tbody>'+body+'</tbody></table>'+
    '<div role="status" class="answer">'+pilotSummary(initial.totals[0])+'</div></div>'+
    '<figcaption>The revised five include the three originals kept above, the released 5+6+6 and the held shipment. Each truck has ten spaces except for 2+3+5 (five spaces) and 3+4+7 (seven). Each review row adds its own saved findings to the tests in that column.</figcaption></figure>'
}

export function render(){
  const files=readdirSync(join(home,"sections")).filter(f=>f.endsWith(".html")).sort()
  assert.equal(files.length,titles.length)
  const sections=files.map((f,i)=>{
    const id=f.slice(3,-5)
    return '<section id="'+id+'">\n<header><span><b>02</b>Formal methods</span><span>'+(i?titles[i]:'Third draft · Unpublished')+'</span></header>\n'+read("sections/"+f).trim()+'\n</section>'
  }).join("\n").replace(/\{\{(\w+)\}\}/g,(_,name)=>name==="comparison"?comparison():figure(name))
  const style=read(prior+"style.css").replace(/\{\{(fonts\/\w+\.ttf)\}\}/g,(_,f)=>readFileSync(join(home,prior,f)).toString("base64"))
  const js=read("figures.mjs").split("// Module exports")[0]
  const page='<!doctype html>\n<html lang="en"><head><meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,nofollow">\n<title>Formal methods for the rest of us · Third draft</title>\n<style>'+style+'\n'+read("style.css")+'</style></head>\n<body><main>\n'+sections+'\n</main>\n<script>\n'+js+'\nactivate()\n</script></body></html>\n'
  assert(!page.includes("{{"))
  return page
}
if(process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  // The local companion has no site root. Link back to this preview.
  writeFileSync(join(home,"../incrementality.html"),previousArticle().replace(
    '<a href="../../index.html">← semantic-core</a>', '<a href="draft.html#summary">← Formal methods for the rest of us</a>'))
  writeFileSync(join(home,"../draft.html"),render())
}
