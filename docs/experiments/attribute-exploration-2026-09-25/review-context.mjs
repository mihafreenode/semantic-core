import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url));
const read=n=>JSON.parse(fs.readFileSync(path.join(here,n),'utf8'));
const context=read('source-context.initial.json');
const review=read('coding-review.json');
for(const change of review.changes){const cell=context.objects.find(r=>r.id===change.object).cells[change.attribute];if(cell.state!==change.from)throw Error('review mismatch');cell.state=change.to;cell.reason=change.reason;if(change.lines)cell.evidence.lines=change.lines;cell.review='coding-review.json';}
context.review='coding-review.json';
fs.writeFileSync(path.join(here,'source-context.reviewed.json'),JSON.stringify(context,null,2)+'\n');
const witnesses=read('witness-context.initial.json');
witnesses.objects.find(r=>r.id==='w-credit').designed='NOT_REVERIFIED';
witnesses.review='The initial designed=false metadata for w-credit was not established by the precedent. Its construction history is not reverified; no count depends on that flag.';
fs.writeFileSync(path.join(here,'witness-context.reviewed.json'),JSON.stringify(witnesses,null,2)+'\n');
