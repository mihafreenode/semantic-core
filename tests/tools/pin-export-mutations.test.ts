/** A mutation verdict must not come from a timeout, broken fixture or another suite. */
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const { classifyResult } = await import(new URL("../../tools/verify-pin-mutations.mjs", import.meta.url).href);
function report(message = "AssertionError: expected refusal") {
  return {
    success: false, numTotalTests: 1, numPassedTests: 0, numFailedTests: 1, numPendingTests: 0,
    testResults: [{
      name: fileURLToPath(new URL("./export-pin.test.ts", import.meta.url)),
      assertionResults: [{ fullName: "pin assertion", status: "failed", failureMessages: [message] }],
    }],
  };
}
describe("pin mutation verdicts", () => {
  it("accepts a failed assertion from the scoped export file", () => {
    expect(classifyResult(report(), 1)).toMatchObject({ success: false, passed: 0 });
  });
  it("refuses an unrelated inquiry failure", () => {
    const input = report();
    input.testResults[0]!.name = fileURLToPath(new URL("../inquiry/inquiry.test.ts", import.meta.url));
    expect(() => classifyResult(input, 1)).toThrow("Unrelated test file");
  });
  it.each(["Error: Test timed out in 30000ms", "Error: EPERM opening a fixture", "TypeError: invalid fixture", "AssertionError: EPERM prevented the expected export"])("does not count %s", message => {
    expect(() => classifyResult(report(message), 1)).toThrow();
  });
  it("refuses a process-status mismatch", () => {
    expect(() => classifyResult(report(), 2)).toThrow("process status");
  });
  it("refuses runtime errors even alongside an assertion", () => {
    expect(() => classifyResult({ ...report(), numRuntimeErrorTestSuites: 1 }, 1)).toThrow("Runtime errors");
  });
  it("refuses skipped tests", () => {
    expect(() => classifyResult({ ...report(), numPendingTests: 1 }, 1)).toThrow("Skipped tests");
  });
});
