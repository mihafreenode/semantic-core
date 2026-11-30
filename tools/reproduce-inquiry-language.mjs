// Neutral witness: an unsupported assertion about a synthetic archive.
// Runs on the baseline as well as the candidate; no case-study inputs.
import { register } from 'node:module';
register(new URL('./ts-resolve-hook.mjs', import.meta.url));
const { buildInquiry, inquiryDocument } = await import('../src/inquiry/index.ts');
const { deliverMarkdown } = await import('../src/presentation/index.ts');
const base = {
  question: 'Ali arhiv hrani priloge?',
  parties: { ASKER: [], KNOWLEDGE: [], TARGET: [] },
  model: {
    concepts: [{ id: 'Arhiv', name: 'Arhiv', kind: 'ENTITY' }],
    propositions: [{ id: 'P', kind: 'STATEMENT', statement: 'Arhiv hrani priloge.', about: ['Arhiv'] }],
  },
  scopes: { P: 'TARGET' },
};
for (const [name, text, language] of [
  ['Slovenian wording, legacy input', 'Da arhiv hrani priloge, ni ugotovljeno.', undefined],
  ['English workaround, legacy input', 'Da arhiv hrani priloge, ni ugotovljeno (not established).', undefined],
  ['Slovenian configured qualification', 'Za trditev »Arhiv hrani priloge.« ni ugotovljeno, da drži.', { canonical: 'sl', presentation: 'sl' }],
  ['Negated English qualifier, legacy input', 'It is not disputed that the archive retains attachments.', undefined],
]) {
  try {
    buildInquiry({ ...base, ...(language ? { language } : {}), answer: [{ proposition: 'P', text }] });
    console.log(`${name}: ACCEPTED`);
  } catch (error) { console.log(`${name}: REFUSED: ${error.message}`); }
}
console.log(deliverMarkdown(inquiryDocument(buildInquiry({ ...base, answer: [] }))).split('\n').filter(line => /^#/.test(line)).join('\n'));
