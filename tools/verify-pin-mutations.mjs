/** Assertion-only verification of mutations/pin-export.json; no unrelated suites.
 * Run: node tools/verify-pin-mutations.mjs [P1 P2 ...]
 * Do not run alongside tests or other mutations in the same checkout.
 */
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const TEST = path.join(ROOT, "tests/tools/export-pin.test.ts");

/** Refuse infrastructure failures, skipped tests and failures from other files. */
export function classifyResult(report, exitCode, { testFile = TEST, baseline, expectedFailures = [] } = {}) {
  assert.equal(report.testResults?.length, 1, "Expected only the export test file");
  const file = report.testResults[0];
  assert.equal(path.relative(testFile, file.name), "", "Unrelated test file cannot detect a pin mutation");
  assert.equal(report.numRuntimeErrorTestSuites ?? 0, 0, "Runtime errors cannot detect mutations");
  assert.equal(report.numPendingTests, 0, "Skipped tests cannot verify mutations");
  const tests = file.assertionResults;
  assert(tests.length > 0 && tests.every(test => ["passed", "failed"].includes(test.status)), "Unclassified test results");
  const failures = tests.filter(test => test.status === "failed");
  for (const test of failures) {
    assert(test.failureMessages.length > 0, "Failure without a message");
    for (const message of test.failureMessages) {
      assert(/^AssertionError:/u.test(message), "Only assertion failures can detect mutations");
      const detail = message.slice("AssertionError:".length).trimStart();
      // Classify reported diagnostics, not error-code text quoted by an assertion.
      assert(!/^(?:export-pin: )?(?:E[A-Z]{2,}\b|SIG[A-Z0-9]+\b|(?:Reference|Syntax|Type|Range|Eval|URI|Aggregate)Error|Command failed:|Exporter execution failure|Test timed out|worker.*exited unexpectedly)/u.test(detail), "Execution failure cannot detect mutations");
    }
  }
  assert.equal(report.numTotalTests, tests.length, "Unclassified tests");
  assert.equal(report.numFailedTests, failures.length, "Unclassified failures");
  assert.equal(report.numPassedTests, tests.length - failures.length, "Unclassified passes");
  assert.equal(report.success, failures.length === 0, "Inconsistent report status");
  assert.equal(exitCode, failures.length === 0 ? 0 : 1, "Unexpected test process status");
  const testNames = tests.map(test => test.fullName).sort();
  assert.equal(new Set(testNames).size, tests.length, "Duplicate test names");
  if (baseline) assert.deepEqual(testNames, baseline, "Mutated test inventory differs from the clean run");
  const failedNames = new Set(failures.map(test => test.fullName));
  for (const name of expectedFailures) assert(failedNames.has(name), `Expected mutation detection missing: ${name}`);
  return { success: report.success, passed: report.numPassedTests, failures, testNames };
}

function main(ids) {
  const manifest = JSON.parse(readFileSync(path.join(ROOT, "mutations/pin-export.json"), "utf8"));
  const selected = new Set(ids);
  const mutations = manifest.filter(mutation => selected.size === 0 || selected.has(mutation.id));
  assert(ids.length === selected.size && (selected.size === 0 || mutations.length === selected.size), "Unknown or duplicate mutation ID");
  const reportRoot = path.join(ROOT, "node_modules/.cache/pin-mutations");
  mkdirSync(reportRoot, { recursive: true });
  const reports = mkdtempSync(path.join(reportRoot, "run-"));
  // Mutate only this owned copy. Even SIGKILL cannot leave the checkout mutated.
  const workspace = mkdtempSync(path.join(reports, "snapshot-"));
  const testFile = path.join(workspace, "tests/tools/export-pin.test.ts");
  try {
    for (const relative of ["tools/export-pin.mjs", "tools/check-pin.mjs", "tests/tools/export-pin.test.ts", "package.json"]) {
      mkdirSync(path.dirname(path.join(workspace, relative)), { recursive: true });
      copyFileSync(path.join(ROOT, relative), path.join(workspace, relative));
    }
    function run(phase, baseline, expectedFailures) {
      const reportFile = path.join(reports, `${phase}.json`);
      writeFileSync(reportFile, ""); // Never accept a stale report after a process failure.
      let exitCode = 0;
      try {
        execFileSync(process.execPath, [path.join(ROOT, "node_modules/vitest/vitest.mjs"), "run", testFile, "--root", workspace, "--config", path.join(ROOT, "vitest.config.ts"), "--maxWorkers=2", "--reporter=json", `--outputFile=${reportFile}`], { cwd: ROOT, encoding: "utf8", timeout: 120000, maxBuffer: 16 * 1024 * 1024 });
      } catch (error) {
        if (error.status !== 1 || error.signal) throw error;
        exitCode = error.status;
      }
      return classifyResult(JSON.parse(readFileSync(reportFile, "utf8")), exitCode, { testFile, baseline, expectedFailures });
    }
    const clean = run("unmutated");
    assert(clean.success, "Unmutated export tests must pass");
    for (const mutation of mutations) {
      assert(mutation.expectedFailures?.length > 0, `Missing expected failures: ${mutation.id}`);
      for (const name of mutation.expectedFailures) assert(clean.testNames.includes(name), `Unknown expected test: ${name}`);
    }
    console.log(JSON.stringify({ phase: "unmutated", passed: clean.passed, selected: mutations.map(mutation => mutation.id), reports: path.relative(ROOT, reports).split(path.sep).join("/") }));
    for (const mutation of mutations) {
      assert.equal(mutation.file, "tools/export-pin.mjs", "Unexpected mutation target");
      const file = path.join(workspace, mutation.file);
      const original = readFileSync(file);
      const source = original.toString("utf8");
      assert.equal(source.split(mutation.find).length - 1, 1, `Mutation ${mutation.id} must have exactly one target`);
      const changed = source.replace(mutation.find, mutation.replace);
      assert.notEqual(changed, source, `No-op mutation ${mutation.id}`);
      let result;
      try {
        writeFileSync(file, changed);
        result = run(mutation.id, clean.testNames, mutation.expectedFailures);
      } finally { writeFileSync(file, original); }
      assert(!result.success && result.failures.length > 0, `Surviving mutation ${mutation.id}`);
      console.log(JSON.stringify({ id: mutation.id, detected: true, failedTests: result.failures.length, firstFailure: result.failures[0].fullName, failureKind: "AssertionError" }));
    }
    const restored = run("restored", clean.testNames);
    assert(restored.success, "Restored export tests must pass");
    console.log(JSON.stringify({ phase: "restored", passed: restored.passed, detected: mutations.length, survived: 0 }));
  } finally {
    if (path.dirname(workspace) !== reports || !path.basename(workspace).startsWith("snapshot-")) throw new Error("Unexpected cleanup path");
    rmSync(workspace, { recursive: true, force: true });
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv.slice(2));
