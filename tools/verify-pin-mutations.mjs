/** Assertion-only verification of mutations/pin-export.json; no unrelated suites.
 * Run: node tools/verify-pin-mutations.mjs [P1 P2 ...]
 * Do not run alongside tests or other mutations in the same checkout.
 */
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const TEST = path.join(ROOT, "tests/tools/export-pin.test.ts");

/** Refuse infrastructure failures, skipped tests and failures from other files. */
export function classifyResult(report, exitCode) {
  assert.equal(report.testResults?.length, 1, "Expected only the export test file");
  const file = report.testResults[0];
  assert.equal(path.relative(TEST, file.name), "", "Unrelated test file cannot detect a pin mutation");
  assert.equal(report.numRuntimeErrorTestSuites ?? 0, 0, "Runtime errors cannot detect mutations");
  assert.equal(report.numPendingTests, 0, "Skipped tests cannot verify mutations");
  const tests = file.assertionResults;
  assert(tests.length > 0 && tests.every(test => ["passed", "failed"].includes(test.status)), "Unclassified test results");
  const failures = tests.filter(test => test.status === "failed");
  for (const test of failures) {
    assert(test.failureMessages.length > 0, "Failure without a message");
    for (const message of test.failureMessages) {
      assert(/^AssertionError:/u.test(message), "Only assertion failures can detect mutations");
      assert(!/Test timed out|ETIMEDOUT|EACCES|EPERM|ENOSPC|worker.*exited unexpectedly/iu.test(message), "Infrastructure failure cannot detect mutations");
    }
  }
  assert.equal(report.numTotalTests, tests.length, "Unclassified tests");
  assert.equal(report.numFailedTests, failures.length, "Unclassified failures");
  assert.equal(report.numPassedTests, tests.length - failures.length, "Unclassified passes");
  assert.equal(report.success, failures.length === 0, "Inconsistent report status");
  assert.equal(exitCode, failures.length === 0 ? 0 : 1, "Unexpected test process status");
  return { success: report.success, passed: report.numPassedTests, failures };
}

function main(ids) {
  const manifest = JSON.parse(readFileSync(path.join(ROOT, "mutations/pin-export.json"), "utf8"));
  const selected = new Set(ids);
  const mutations = manifest.filter(mutation => selected.size === 0 || selected.has(mutation.id));
  assert(ids.length === selected.size && (selected.size === 0 || mutations.length === selected.size), "Unknown or duplicate mutation ID");
  const reports = path.join(ROOT, "node_modules/.cache/pin-mutations");
  mkdirSync(reports, { recursive: true });
  function run(phase) {
    const reportFile = path.join(reports, `${phase}.json`);
    writeFileSync(reportFile, ""); // Never accept a stale report after a process failure.
    let exitCode = 0;
    try {
      execFileSync(process.execPath, [path.join(ROOT, "node_modules/vitest/vitest.mjs"), "run", TEST, "--maxWorkers=2", "--reporter=json", `--outputFile=${reportFile}`], { cwd: ROOT, encoding: "utf8", timeout: 120000, maxBuffer: 16 * 1024 * 1024 });
    } catch (error) {
      if (error.status !== 1 || error.signal) throw error;
      exitCode = error.status;
    }
    return classifyResult(JSON.parse(readFileSync(reportFile, "utf8")), exitCode);
  }
  const clean = run("unmutated");
  assert(clean.success, "Unmutated export tests must pass");
  console.log(JSON.stringify({ phase: "unmutated", passed: clean.passed, selected: mutations.map(mutation => mutation.id) }));
  for (const mutation of mutations) {
    assert.equal(mutation.file, "tools/export-pin.mjs", "Unexpected mutation target");
    const file = path.join(ROOT, mutation.file);
    const original = readFileSync(file);
    const source = original.toString("utf8");
    assert.equal(source.split(mutation.find).length - 1, 1, `Mutation ${mutation.id} must have exactly one target`);
    const changed = source.replace(mutation.find, mutation.replace);
    assert.notEqual(changed, source, `No-op mutation ${mutation.id}`);
    let result;
    try {
      writeFileSync(file, changed);
      result = run(mutation.id);
    } finally { writeFileSync(file, original); }
    assert(!result.success && result.failures.length > 0, `Surviving mutation ${mutation.id}`);
    console.log(JSON.stringify({ id: mutation.id, detected: true, failedTests: result.failures.length, firstFailure: result.failures[0].fullName, failureKind: "AssertionError" }));
  }
  const restored = run("restored");
  assert(restored.success, "Restored export tests must pass");
  console.log(JSON.stringify({ phase: "restored", passed: restored.passed, detected: mutations.length, survived: 0 }));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv.slice(2));
