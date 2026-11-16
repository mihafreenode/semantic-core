import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url));
const read=n=>JSON.parse(fs.readFileSync(path.join(here,n),'utf8'));
const initial=read('results.initial.json'),reviewed=read('results.reviewed.json');
const rows=read('source-context.reviewed.json').objects;
const questions=[
 ['R -> E','DEFINITION_DOMINATED','R explicitly separates record/content from world truth; E is an inference boundary. No new empirical dependency. FRE 801/901 and archival-bond identity answer different questions.','catalog/sources/us-federal-rules-of-evidence.md:142-181; catalog/sources/duranti-guercio-1997-archival-bond.md:64-100'],
 ['U -> E','SOURCE_FAMILY_ONLY','Two source rows and two Morey worked cases do not supply four discoveries. No cross-family procedure rule follows. ILAC global/specific risk is a useful comparison, not automatic U coding.','catalog/sources/morey-et-al-2016.md:51-93; catalog/sources/greenland-et-al-2016.md:98-102; catalog/sources/ilac-g8-2019.md:111-115'],
 ['F&B -> W','CODING_WITHDRAWAL','After distinguishing retained aim from retained original, and permission from observed act, the apparent two-family implication has no complete premise/conclusion support. This is a coding correction, not a discovered semantic law.','catalog/sources/isa-230.md:77-86; catalog/sources/mil-hdbk-61a-se-2001.md:54-60'],
 ['C -> S','UNRESOLVED','JCGM, certification definitions and Marx do not establish a separate setter in the coded passages. ISO 22095 distinguishes functions, not necessarily organizations; it does not refute S. Unknown is not counterexample.','catalog/sources/iso-22095-2020.md:103-110; catalog/sources/ilac-g8-2019.md:95-99'],
 ['R -> I','UNRESOLVED','Authentication of an identity claim and constitution of identity are different questions. FRE 901 does not state that constitutive relations are absent; no negative cell is earned.','catalog/sources/us-federal-rules-of-evidence.md:172-181; catalog/sources/duranti-guercio-1997-archival-bond.md:64-100'],
 ['T -> L','UNRESOLVED','EPCIS separates timestamps and retains erroneous assertions without giving a decision-review rule. ISA 560 reallocates duties across time; IAS 8 separately defines prior error. No general preservation rule follows.','catalog/sources/gs1-epcis-2-0.md:103-115; catalog/sources/isa-560.md:65-80; catalog/sources/ias-8.md:81-104'],
 ['E&S -> H','NEGATIVE_CODING_WITHDRAWAL','Identity-preserved is a positive physical-continuity contrast but not an explicit prohibition of all administrative separation. Initial counterexample is downgraded to UNKNOWN; scheme-specific rules would be needed.','catalog/sources/iso-22095-2020.md:82-110'],
 ['G -> W','SEPARATING_CASE_ALREADY_KNOWN','Solove workload adds quantities; information aggregation changes identifiability. Neither establishes a prescription/practice distinction. Cumulative burden refutes the stronger, human-proposed claim that every aggregate failure requires pairwise interactions, not G -> W itself.','catalog/sources/solove-2013-privacy-self-management.md:73-92; catalog/sources/isa-705.md:64-68']
];
const families=[...new Set(rows.map(r=>r.family))].sort();
const results=questions.map(([key,verdict,interpretation,evidence])=>{
 const first=initial.source.rules.find(r=>r.key===key);
 let last=reviewed.source.rules.find(r=>r.key===key);
 // A formerly nonvacuous premise can disappear entirely after coding review.
 if(!last)last={...first,rawSupport:0,familySupport:0,support:[],supportFamilies:[],violations:[],unknownConclusion:[],positiveProjectionValid:false};
 const leaveOneFamilyOut=families.map(f=>{const left=last.support.filter(id=>rows.find(r=>r.id===id).family!==f);const n=new Set(left.map(id=>rows.find(r=>r.id===id).family)).size;return {removed:f,rawSupport:left.length,familySupport:n,status:last.rawSupport===0?'CANNOT_TELL':n===0?'DISAPPEARS':n>=2?'SURVIVES':n<last.familySupport?'WEAKENS_MATERIALLY':'CANNOT_TELL',qualification:n===1&&last.familySupport===1?'Unchanged single-family support cannot establish cross-family recurrence.':undefined};});
 return {key,initial:first,reviewed:last,verdict,interpretation,evidence,leaveOneFamilyOut,novelSemanticFinding:false};
});
fs.writeFileSync(path.join(here,'exploration.json'),JSON.stringify({scope:'Eight frozen questions; no source expansion; support survival is not truth. Interpretation is authored, calculations are mechanical.',results},null,2)+'\n');
console.log(results.map(r=>`${r.key}: ${r.initial.rawSupport}/${r.initial.familySupport} -> ${r.reviewed.rawSupport}/${r.reviewed.familySupport}; ${r.verdict}`).join('\n'));
