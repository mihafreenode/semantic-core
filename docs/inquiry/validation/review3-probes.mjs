// Derive a public, path-free verification summary from the completed mutation run.
// Run after run-mutations.mjs, from any directory.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { register } from 'node:module';
import { fileURLToPath } from 'node:url';

const root = new URL('../../../', import.meta.url);
register(new URL('tools/ts-resolve-hook.mjs', root));
const { buildInquiry, inquiryDocument, inquiryDigest } = await import(new URL('src/inquiry/index.ts', root));
const { deliverMarkdown, deliverHtml } = await import(new URL('src/presentation/index.ts', root));
const read = file => readFileSync(new URL(file, root), 'utf8');
const sha = value => createHash('sha256').update(value).digest('hex');
const record = process.argv[2] ?? 'review3';
assert(['review3', 'review4'].includes(record), 'Choose review3 or review4');
const previous = record === 'review4' ? '4fb81ba9b8b62524b68b18058baac6c0f7b27491' : '5b72964083f525493ca28d9d36ca48675c6f6d4f';
const report = JSON.parse(read('node_modules/.cache/inquiry-analysis-mutations.json'));
assert.equal(report.success, true, 'Run the full mutation runner to completion first');
const records = read('docs/inquiry/validation/' + record + '-mutations.txt').split(/\r?\n/).filter(line => line.startsWith('{')).map(line => JSON.parse(line));
const manifest = JSON.parse(read('mutations/inquiry.json'));
assert.deepEqual(records.filter(row => row.detected === true).map(row => row.id), manifest.map(row => row.id));
assert.equal(records.at(-1).phase, 'restored');
assert.equal(records.at(-1).passed, report.numPassedTests);
const tests = report.testResults.flatMap(file => file.assertionResults).filter(test => test.fullName.includes('review 3:') || test.fullName.includes('LIMITATION:'));
assert(tests.length > 0 && tests.every(test => test.status === 'passed'));

const legacy = [];
for (const name of ['rag', 'audit', 'slovenian']) {
  for (const extension of name === 'slovenian' ? ['json', 'md', 'html'] : ['json', 'md']) {
    const file = 'docs/inquiry/example/' + name + '.' + extension;
    const before = execFileSync('git', ['show', previous + ':' + file], { cwd: fileURLToPath(root) });
    const after = Buffer.from(read(file).replaceAll('\r\n', '\n'));
    assert.deepEqual(after, before, file + ' changed');
    legacy.push({ file, sha256: sha(after), unchangedGitBytes: true });
  }
  const input = JSON.parse(read('docs/inquiry/example/' + name + '.json'));
  assert.equal(inquiryDigest(buildInquiry(input)), inquiryDigest(buildInquiry({ ...input, analyses: [] })));
}
const input = JSON.parse(read('docs/inquiry/example/analysis.json'));
const generated = {};
for (const [extension, deliver] of [['md', deliverMarkdown], ['html', deliverHtml]]) {
  const first = deliver(inquiryDocument(buildInquiry(input)));
  const second = deliver(inquiryDocument(buildInquiry(input)));
  assert.equal(first, second);
  assert.equal(first, read('docs/inquiry/example/analysis.' + extension).replaceAll('\r\n', '\n'));
  generated[extension] = { deterministic: true, sha256: sha(first) };
}
const regression = read('docs/inquiry/validation/' + record + '-regression.txt');
assert.match(regression, /Exit code: 0/);
const output = {
  baseline: previous,
  candidate: 'Containing commit; implementer verification, not independent acceptance',
  command: 'node docs/inquiry/validation/review3-probes.mjs' + (record === 'review3' ? '' : ' ' + record),
  node: process.version,
  typescript: JSON.parse(read('node_modules/typescript/package.json')).version,
  vitest: JSON.parse(read('node_modules/vitest/package.json')).version,
  regression: { testFiles: Number(regression.match(/Test Files\s+(\d+) passed/)[1]), tests: Number(regression.match(/Tests\s+(\d+) passed/)[1]), defaults: true },
  mutationVerification: { before: records[0], after: records.at(-1), allDetectedByAssertions: true },
  focusedAssertions: tests.map(test => ({ name: test.fullName, status: test.status })),
  legacy,
  emptyAnalysisPreservesLegacyDigests: true,
  generated,
  limits: ['No entailment or authority verification', 'No question-answer relevance check', 'No downstream migration or independent reacceptance'],
};
writeFileSync(new URL(record + '-probes.json', import.meta.url), JSON.stringify(output, null, 2) + '\n');
console.log(JSON.stringify({ tests: output.regression.tests, detected: records.at(-1).detected, legacyFilesUnchanged: legacy.length, focusedAssertions: tests.length }));
