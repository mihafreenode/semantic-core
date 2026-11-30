// Same synthetic input on the pre-PR baseline, initial PR and corrected PR.
import { register } from 'node:module';
register(new URL('./ts-resolve-hook.mjs', import.meta.url));
const { buildInquiry, inquiryDocument } = await import('../src/inquiry/index.ts');
const { deliverMarkdown } = await import('../src/presentation/index.ts');
const input = {
  question: 'What does the archive establish?', parties: { TARGET: ['archive'] },
  model: {
    concepts: [{ id: 'Archive', name: 'Archive', kind: 'ENTITY' }, { id: 'Retention', name: 'Retention', kind: 'ACTION' }],
    propositions: [
      { id: 'P', kind: 'STATEMENT', statement: 'The record contains attachment A.', about: ['Archive'] },
      { id: 'U', kind: 'STATEMENT', statement: 'All attachments are retained.', about: ['Archive'] },
      { id: 'D', kind: 'STATEMENT', statement: 'The archive retains attachments.', about: ['Archive'] },
      { id: 'I', kind: 'RELATIONSHIP', from: 'Archive', relation: 'TRIGGERS', to: 'Retention' },
    ],
    evidence: ['OBSERVATION', 'DOCUMENTATION', 'SEARCH'].map((kind, i) => ({ id: `E${i}`, kind, anchor: `archive/Record/${i}`, provenance: { source: `archive/Record/${i}`, method: 'OBSERVED', capturedAt: '2026-11-30T09:00:00Z' }, ...(kind === 'SEARCH' ? { enumeration: { set: 'archive references', by: 'REFERENCES' } } : {}) })),
    bearings: ['P', 'D', 'I'].map((proposition, i) => ({ evidence: `E${i}`, proposition, stance: 'SUPPORTS' })),
  }, scopes: { P: 'TARGET', U: 'TARGET', D: 'TARGET', I: 'TARGET' },
};
const cases = [
  ['established plus extra assertion', 'P', 'The record contains attachment A. All attachments are retained.'],
  ['qualified plus unqualified', 'U', 'It is not established that all attachments are retained. The archive is fully compliant.'],
  ['assertion promoted to fact', 'D', 'It is independently verified that the archive retains attachments.'],
  ['search promoted to causal verification', 'I', 'It is verified that Archive causes Retention.'],
  ['conjunction', 'U', 'It is not established that all attachments are retained, but they certainly are.'],
  ['negated qualification', 'U', 'It is false that retention is not established.'],
];
for (const [policy, language] of [['legacy', undefined], ['explicit', { canonical: 'en', presentation: 'en' }]]) {
  for (const [name, proposition, text] of cases) {
    try { buildInquiry({ ...input, ...(language ? { language } : {}), answer: [{ proposition, text }] }); console.log(`${policy}: ${name}: ACCEPTED`); }
    catch { console.log(`${policy}: ${name}: REFUSED`); }
  }
  try {
    buildInquiry({ ...input, ...(language ? { language } : {}), model: { ...input.model, acceptances: [{ proposition: 'U', provenance: { source: 'archive/Visitor/1', method: 'CONFIRMED', capturedAt: '2026-11-30T09:01:00Z' } }] }, answer: [{ proposition: 'U', text: 'All attachments are retained.' }] });
    console.log(`${policy}: unsupported with acceptance: ACCEPTED`);
  } catch { console.log(`${policy}: unsupported with acceptance: REFUSED`); }
}
const unsafe = { ...input, language: { canonical: 'en', presentation: 'en' }, question: 'Archive <!--', answer: [] };
console.log(`explicit: Markdown contains active HTML comment opener: ${deliverMarkdown(inquiryDocument(buildInquiry(unsafe))).includes('<!--')}`);
