// Verification record runner, not a replacement for the repository mutation tool.
// Run from any directory: node docs/inquiry/validation/run-mutations.mjs
// Uses the tracked inquiry manifest and tests/inquiry; refuses timeout-only kills.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const manifest = JSON.parse(readFileSync(path.join(root, 'mutations/inquiry.json'), 'utf8'));
const selected = new Set(process.argv.slice(2));
const mutations = manifest.filter(mutation => selected.size === 0 || selected.has(mutation.id));
assert(selected.size === 0 || mutations.length === selected.size, 'Unknown or duplicate selected mutation');
const reportFile = path.join(root, 'node_modules/.cache/inquiry-analysis-mutations.json');
mkdirSync(path.dirname(reportFile), { recursive: true });
function run() {
  writeFileSync(reportFile, ''); // A failed invocation cannot reuse the previous report.
  try {
    execFileSync(process.execPath, [path.join(root, 'node_modules/vitest/vitest.mjs'), 'run', 'tests/inquiry', '--maxWorkers=2', '--testTimeout=30000', '--reporter=json', `--outputFile=${reportFile}`], { cwd: root, encoding: 'utf8', timeout: 120000, maxBuffer: 16 * 1024 * 1024 });
  } catch (error) {
    if (error.status !== 1 || error.signal) throw error;
  }
  const report = JSON.parse(readFileSync(reportFile, 'utf8'));
  assert(report.testResults.length > 0 && typeof report.success === 'boolean', 'No classified test results');
  const failures = report.testResults.flatMap(file => file.assertionResults).filter(test => test.status === 'failed');
  for (const test of failures) {
    assert(test.failureMessages.length > 0, 'Failure without an assertion message');
    // Inspect the error header, not quoted document text in an assertion diff.
    for (const message of test.failureMessages) assert(!/^Error:.*(?:Test timed out|ETIMEDOUT|ECONN|EACCES|EPERM|ENOSPC|worker.*exited unexpectedly)/i.test(message.split('\n')[0]), 'Infrastructure failure cannot count as a mutation detection');
  }
  assert.equal(report.numFailedTests, failures.length, 'Unclassified test failures');
  assert.equal(report.numRuntimeErrorTestSuites ?? 0, 0, 'Runtime errors cannot count as a mutation detection');
  return { success: report.success, passed: report.numPassedTests, failures };
}

const clean = run();
assert.equal(clean.success, true, 'Unmutated inquiry tests must pass before mutations');
console.log(JSON.stringify({ phase: 'unmutated', selected: mutations.map(mutation => mutation.id), passed: clean.passed, failures: clean.failures.length }));
for (const mutation of mutations) {
  const file = path.join(root, mutation.file);
  const original = readFileSync(file, 'utf8');
  assert(original.includes(mutation.find), `Missing mutation target ${mutation.id}; use an LF checkout`);
  const changed = original.replace(mutation.find, mutation.replace);
  assert.notEqual(changed, original, `No-op mutation ${mutation.id}`);
  let result;
  try {
    writeFileSync(file, changed);
    result = run();
  } finally {
    writeFileSync(file, original);
  }
  assert.equal(result.success, false, `Surviving mutation ${mutation.id}`);
  assert(result.failures.length > 0, `No assertion failed for ${mutation.id}`);
  const failure = result.failures[0];
  console.log(JSON.stringify({ id: mutation.id, detected: true, failedTests: result.failures.length, firstFailure: failure.fullName, message: failure.failureMessages[0].split('\n')[0].replaceAll(root, '[checkout]/').replaceAll(root.replaceAll('\\', '/'), '[checkout]/') }));
}
const restored = run();
assert.equal(restored.success, true, 'Restored inquiry tests must pass after mutations');
console.log(JSON.stringify({ phase: 'restored', passed: restored.passed, detected: mutations.length, survived: 0, noops: 0 }));
