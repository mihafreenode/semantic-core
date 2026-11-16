import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url));
const root=path.resolve(here,'../../..');
const read=n=>JSON.parse(fs.readFileSync(path.join(here,n),'utf8').replace(/^\uFEFF/,''));
const hash=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const attrs=read('attributes.json');
let cells=0,evidenceChecks=0;
for(const name of ['source','witness'])for(const phase of ['initial','reviewed']){
 const c=read(`${name}-context.${phase}.json`);
 assert.equal(new Set(c.objects.map(r=>r.id)).size,c.objects.length);
 for(const r of c.objects){assert.equal(hash(path.join(root,r.path)),r.sha256);evidenceChecks++;
  assert.deepEqual(Object.keys(r.cells),attrs.map(a=>a.id));
  for(const v of Object.values(r.cells)){cells++;assert(['PRESENT','ABSENT','UNKNOWN'].includes(v.state));assert(v.reason.length>0);assert(fs.existsSync(path.join(root,v.evidence.path)));if(v.state!=='UNKNOWN'){assert(v.evidence.lines?.length===2);const n=fs.readFileSync(path.join(root,v.evidence.path),'utf8').split(/\r?\n/).length;assert(v.evidence.lines[0]>0&&v.evidence.lines[1]<=n);}}
 }
}
for(const item of read('initial-manifest.json')){const name=item.Path.split(/[\\/]/).at(-1);assert.equal(hash(path.join(here,name)).toUpperCase(),item.Hash);}
const generated=['results.initial.json','results.reviewed.json','exploration.json'];
const before=Object.fromEntries(generated.map(n=>[n,hash(path.join(here,n))]));
for(const [script,args] of [['analyse.mjs',[]],['analyse.mjs',['--reviewed']],['explore.mjs',[]]])execFileSync(process.execPath,[path.join(here,script),...args],{stdio:'pipe'});
for(const n of generated)assert.equal(hash(path.join(here,n)),before[n],`nondeterminism: ${n}`);
let links=0;
for(const file of [path.resolve(here,'../../standards-corpus-attribute-exploration-2026-09-25.md'),path.join(here,'README.md')]){
 const text=fs.readFileSync(file,'utf8');
 for(const m of text.matchAll(/\]\(([^)]+)\)/g)){if(/^(https?:|#)/.test(m[1]))continue;const target=m[1].split('#')[0];assert(fs.existsSync(path.resolve(path.dirname(file),target)),`missing link ${target}`);links++;}
}
console.log(JSON.stringify({status:'PASS',cellsCheckedAcrossVersions:cells,evidenceFileHashChecks:evidenceChecks,frozenFiles:6,deterministicOutputs:generated.length,localLinks:links}));
