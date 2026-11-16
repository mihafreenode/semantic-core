// Dependency-free, bounded FCA over the PRESENT projection; UNKNOWN remains in every rule report.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url));
const phase=process.argv.includes('--reviewed')?'reviewed':'initial';
const read=n=>JSON.parse(fs.readFileSync(path.join(here,n),'utf8'));
const ancestry=read('ancestry.json');
const ids=read('attributes.json').map(a=>a.id);
const uniq=a=>[...new Set(a)].sort();
const family=rows=>uniq(rows.map(r=>r.family));
function rule(rows,premise,conclusion) {
 const certain=rows.filter(r=>premise.every(a=>r.cells[a].state==='PRESENT'));
 const support=certain.filter(r=>r.cells[conclusion].state==='PRESENT');
 const violations=certain.filter(r=>r.cells[conclusion].state==='ABSENT');
 const unknown=certain.filter(r=>r.cells[conclusion].state==='UNKNOWN');
 const possible=rows.filter(r=>premise.every(a=>r.cells[a].state!=='ABSENT')&&premise.some(a=>r.cells[a].state==='UNKNOWN')&&r.cells[conclusion].state!=='PRESENT');
 return {premise,conclusion,key:`${premise.join('&')} -> ${conclusion}`,positiveProjectionValid:certain.length>0&&support.length===certain.length,rawSupport:support.length,familySupport:family(support).length,support:support.map(r=>r.id),supportFamilies:family(support),violations:violations.map(r=>r.id),unknownConclusion:unknown.map(r=>r.id),unresolvedPremise:possible.map(r=>r.id),sensitivityFamilies:uniq(support.map(r=>ancestry.sensitivityCollapse[r.family]??r.family))};
}
function intents(rows) {
 const full=(1<<ids.length)-1;
 const masks=rows.map(r=>ids.reduce((m,a,i)=>r.cells[a].state==='PRESENT'?m|(1<<i):m,0));
 const closed=new Set([full]);
 for(const m of masks) for(const x of [...closed]) closed.add(x&m);
 return [...closed].sort((a,b)=>a-b).map(m=>({intent:ids.filter((_,i)=>m&(1<<i)),extent:rows.filter((_,i)=>(masks[i]&m)===m).map(r=>r.id)}));
}
const closure=(premise,rules)=>{const s=new Set(premise);let changed=true;while(changed){changed=false;for(const r of rules) if(r.premise.every(a=>s.has(a))&&!s.has(r.conclusion)){s.add(r.conclusion);changed=true;}}return s;};
function analyse(context) {
 const rows=context.objects;
 const premises=ids.map(a=>[a]);for(let i=0;i<ids.length;i++)for(let j=i+1;j<ids.length;j++)premises.push([ids[i],ids[j]]);
 const rules=premises.flatMap(p=>ids.filter(c=>!p.includes(c)).map(c=>rule(rows,p,c))).filter(r=>r.support.length+r.violations.length+r.unknownConclusion.length>0);
 const valid=rules.filter(r=>r.positiveProjectionValid);
 let reduced=[...valid];for(const r of valid){const without=reduced.filter(x=>x!==r);if(closure(r.premise,without).has(r.conclusion))reduced=without;}
 assert(valid.every(r=>closure(r.premise,reduced).has(r.conclusion)));
 const stateCounts={PRESENT:0,ABSENT:0,UNKNOWN:0};for(const r of rows)for(const c of Object.values(r.cells))stateCounts[c.state]++;
 const attributes=ids.map(a=>({id:a,present:rows.filter(r=>r.cells[a].state==='PRESENT').map(r=>r.id),absent:rows.filter(r=>r.cells[a].state==='ABSENT').map(r=>r.id),unknown:rows.filter(r=>r.cells[a].state==='UNKNOWN').map(r=>r.id),families:family(rows.filter(r=>r.cells[a].state==='PRESENT'))}));
 const leaveOneFamilyOut=valid.filter(r=>r.familySupport>=2).map(r=>({key:r.key,runs:family(rows).map(f=>{const x=rule(rows.filter(o=>o.family!==f),r.premise,r.conclusion);return {removed:f,support:x.rawSupport,families:x.familySupport,status:x.familySupport>=2?'SURVIVES':x.familySupport===1?'WEAKENS_MATERIALLY':'DISAPPEARS'};})}));
 return {context:context.context,objects:rows.length,families:family(rows).length,attributes:attributes,stateCounts,projection:'PRESENT edges only. Missing edge means not documented PRESENT, not ABSENT. These are finite observed-positive implications, not established semantic rules.',formalConcepts:intents(rows),rules,boundedReducedBasis:reduced.map(r=>r.key),basisCaveat:'Greedy irredundant equivalent of the nonvacuous singleton/pair-premise positive implications; NOT a Duquenne–Guigues basis of the complete context.',leaveOneFamilyOut};
}
// Research-algorithm checks, not Semantic Core tests.
const fake=(id,f,s)=>({id,family:f,cells:Object.fromEntries(ids.map(a=>[a,{state:s[a]??'UNKNOWN'}]))});
const tiny=[fake('p','x',{F:'PRESENT',E:'PRESENT'}),fake('u','x',{F:'PRESENT'}),fake('a','y',{F:'PRESENT',E:'ABSENT'})];
const check=rule(tiny,['F'],'E');assert.deepEqual(check.violations,['a']);assert.deepEqual(check.unknownConclusion,['u']);assert.equal(check.positiveProjectionValid,false);assert.equal(check.familySupport,1);
assert.deepEqual(intents(tiny).map(x=>x.intent),intents([...tiny,tiny[0]]).map(x=>x.intent));
assert.equal(rule([fake('a','x',{F:'PRESENT'}),fake('b','x',{E:'PRESENT'})],['F'],'E').familySupport,0);
const result={source:analyse(read(`source-context.${phase}.json`)),witness:analyse(read(`witness-context.${phase}.json`))};
fs.writeFileSync(path.join(here,`results.${phase}.json`),JSON.stringify(result,null,2)+'\n');
for(const name of ['source','witness']) {const c=read(`${name}-context.${phase}.json`);fs.writeFileSync(path.join(here,`${name}-context.${phase}.csv`),['object,family,'+ids.join(','),...c.objects.map(r=>[r.id,r.family,...ids.map(a=>r.cells[a].state)].join(','))].join('\n')+'\n');}
console.log(JSON.stringify(Object.fromEntries(Object.entries(result).map(([k,v])=>[k,{objects:v.objects,families:v.families,states:v.stateCounts,concepts:v.formalConcepts.length,valid:v.rules.filter(r=>r.positiveProjectionValid).length,reduced:v.boundedReducedBasis.length,crossFamily:v.rules.filter(r=>r.positiveProjectionValid&&r.familySupport>=2).map(r=>({rule:r.key,support:r.rawSupport,families:r.familySupport}))}]))));
