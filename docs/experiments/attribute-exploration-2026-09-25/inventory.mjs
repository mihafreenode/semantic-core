import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url));
const file=path.resolve(here,'../../standards-corpus-attribute-exploration-2026-09-25.md');
const tables=[];
for(const name of ['source','witness']){
 const context=JSON.parse(fs.readFileSync(path.join(here,`${name}-context.reviewed.json`),'utf8'));
 tables.push(`### ${context.context} context\n\n| Object / held entry | Scope | Family bucket | PRESENT | ABSENT |\n| --- | --- | --- | --- | --- |`);
 for(const r of context.objects){
  const states=s=>Object.entries(r.cells).filter(([,c])=>c.state===s).map(([a])=>a).join(', ')||'—';
  tables.push(`| [${r.id}](../${r.path}) | ${r.scope.replaceAll('|','/')} | ${r.family} | ${states('PRESENT')} | ${states('ABSENT')} |`);
 }
 tables.push('');
}
const before=fs.readFileSync(file,'utf8').split('<!-- CONTEXT-INVENTORY -->')[0];
fs.writeFileSync(file,before+'<!-- CONTEXT-INVENTORY -->\n\n'+tables.join('\n')+'\n');
