// A neutral comparison, runnable against a separate baseline without editing it.
// Usage: node tools/reproduce-inquiry-analysis.mjs [path-to-semantic-core]
import { readFileSync } from 'node:fs';
import { register } from 'node:module';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const root = process.argv[2] ? pathToFileURL(resolve(process.argv[2]) + '/') : new URL('../', import.meta.url);
register(new URL('tools/ts-resolve-hook.mjs', root));
const { buildInquiry, groundingOf, inquiryDocument } = await import(new URL('src/inquiry/index.ts', root));
const { deliverMarkdown } = await import(new URL('src/presentation/index.ts', root));
const input = JSON.parse(readFileSync(new URL('../docs/inquiry/example/analysis.json', import.meta.url), 'utf8'));
const misplaced = structuredClone(input);
delete misplaced.analyses;
misplaced.model.bearings.push({ evidence: 'E-OLD', proposition: 'SHORTER', stance: 'SUPPORTS' }, { evidence: 'E-NEW', proposition: 'SHORTER', stance: 'SUPPORTS' });
misplaced.answer = [{ proposition: 'SHORTER' }];
const wrong = buildInquiry(misplaced);
console.log('Direct observation bearings on comparison (unenforced semantic misuse):', groundingOf(wrong, 'SHORTER').standing.summary);
misplaced.answer[0].qualification = 'INFERRED_FROM_EVIDENCE';
try { buildInquiry(misplaced); console.log('Qualifier override: ACCEPTED'); }
catch (error) { console.log('Qualifier override: REFUSED:', error.message); }
try {
  const built = buildInquiry(input);
  const ground = groundingOf(built, 'SHORTER');
  console.log('Recorded analysis: ACCEPTED');
  console.log('Conclusion standing:', ground.standing.summary);
  console.log('Premise standings:', ground.analysis?.premises.map(p => p.standing.summary).join(', '));
  console.log('Answer:', built.answer[0].text);
  console.log('Analyst attribution rendered:', deliverMarkdown(inquiryDocument(built)).includes('Analyst conclusion SHORTER'));
} catch (error) { console.log('Recorded analysis: REFUSED:', error.message); }
