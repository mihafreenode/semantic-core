import {readFileSync,writeFileSync,readdirSync} from "node:fs"
import {fileURLToPath} from "node:url"
import {dirname,join,resolve} from "node:path"
import {render as previousArticle} from "../../design-for-incrementality/build.mjs"
import {figure} from "./figures.mjs"
import assert from "node:assert/strict"

const home=dirname(fileURLToPath(import.meta.url))
const read=path=>readFileSync(join(home,path),"utf8").replaceAll("\r\n","\n")
const prior="../../design-for-incrementality/src/"
const titles=["The dispatcher’s question","Mutation testing","A loading witness","Assumptions","Changing the rule","Information loss","Following an order","Reviewing the review"]

function comparison(){
  const scores=read("../evidence/b8/observations/scores.txt")
  const controls=read("../evidence/review-01/results.txt")
  const ids=s=>s==="-"?[]:s.split("")
  const revised=ids(controls.match(/^replace-two 5 (\w+)/m)[1])
  const entries=[["examples","Five examples"],["early","With design review"],["post","With code review"]]
  const cell=n=>'<td>'+n+' of 6<i aria-hidden="true" style="--n:'+n+'"></i></td>'
  const rows=entries.map(([key,title])=>{
    const cols=scores.split("\n").find(x=>x.startsWith(key+" ")).split(" ")
    const updated=new Set([...revised,...ids(cols[2])])
    return '<tr><th scope="row">'+title+'</th>'+cell(ids(cols[5]).length)+cell(updated.size)+'</tr>'
  })
  return '<figure><table class="results" aria-label="Faulty tasks detected"><thead><tr><th>Checks</th><th>Original five</th><th>Revised five</th></tr></thead><tbody>'+rows.join("")+'</tbody></table><figcaption>Each row starts with the examples in that column. The second and third rows add separate sets of review findings. We chose the replacements after seeing the mistakes.</figcaption></figure>'
}
export function render(){
  const files=readdirSync(join(home,"sections")).filter(f=>f.endsWith(".html")).sort()
  assert.equal(files.length,titles.length)
  const sections=files.map((f,i)=>{
    const id=f.slice(3,-5)
    return '<section id="'+id+'">\n<header><span><b>02</b>Formal methods</span><span>'+(i?titles[i]:'Second draft · Unpublished')+'</span></header>\n'+read("sections/"+f).trim()+'\n</section>'
  }).join("\n").replace(/\{\{(\w+)\}\}/g,(_,name)=>name==="comparison"?comparison():figure(name))
  const style=read(prior+"style.css").replace(/\{\{(fonts\/\w+\.ttf)\}\}/g,(_,f)=>readFileSync(join(home,prior,f)).toString("base64"))
  const js=read("figures.mjs").split("// Module exports")[0]
  const page='<!doctype html>\n<html lang="en"><head><meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,nofollow">\n<title>Formal methods for the rest of us · Second draft</title>\n<style>'+style+'\n'+read("style.css")+'</style></head>\n<body><main>\n'+sections+'\n</main>\n<script>\n'+js+'\nactivate()\n</script></body></html>\n'
  assert(!page.includes("{{"))
  return page
}
if(process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  // The local companion has no site root. Link back to this preview.
  writeFileSync(join(home,"../incrementality.html"),previousArticle().replace(
    '<a href="../../index.html">← semantic-core</a>', '<a href="draft.html#summary">← Formal methods for the rest of us</a>'))
  writeFileSync(join(home,"../draft.html"),render())
}
