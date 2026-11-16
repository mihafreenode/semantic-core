import { describe, expect, it } from "vitest";

import {
  CONCERN_LIFECYCLES,
  changedKeys,
  concernKey,
  continueConcern,
  improveConcern,
  raiseConcern,
  resolveConcern,
  sameConcern,
  snapshotChanged,
  worsenConcern,
} from "../../src/library/concern.js";
import { subjectRef } from "../../src/kernel/refs.js";
import { instant } from "../../src/kernel/time.js";

const INVOICE = subjectRef("Billing", "Invoice", "INV-2026-0412");
const ITEM = subjectRef("Billing", "BilledItem", "INV-2026-0412-X17");
const T1 = instant("2026-04-01T08:00:00Z");
const T2 = instant("2026-04-08T08:00:00Z");
const T3 = instant("2026-04-15T08:00:00Z");

describe("concern identity is stable while evidence moves", () => {
  const overdue = { concernType: "PAYMENT_OVERDUE", primarySubject: INVOICE, cause: "DUE_DATE_PASSED" };

  it("has a readable key rather than a hash, so a collision can be diagnosed", () => {
    expect(concernKey(overdue)).toBe("PAYMENT_OVERDUE|Billing/Invoice/INV-2026-0412|DUE_DATE_PASSED|-");
  });

  it("stays one problem as the amount outstanding changes", () => {
    const born = raiseConcern(overdue, { outstandingUnits: 28_000 }, T1);
    const later = improveConcern(born, { outstandingUnits: 8_000 }, T2);

    expect(later.key).toBe(born.key);
    expect(later.lifecycle).toBe("IMPROVED");
    expect(later.firstRaisedAt).toBe(T1);
    expect(later.lastEvaluatedAt).toBe(T2);
  });

  it("lets two concerns coexist on one subject when their identities differ", () => {
    const contested = { concernType: "ITEM_CONTESTED", primarySubject: ITEM, cause: "CUSTOMER_ASSERTION" };
    expect(sameConcern(overdue, contested)).toBe(false);
    expect(sameConcern(overdue, { ...overdue })).toBe(true);
  });

  it("distinguishes the same type on the same subject by what it affects", () => {
    const commitment = subjectRef("Sales", "Commitment", "COM-19");
    const withAffects = { ...overdue, affects: commitment };
    expect(sameConcern(overdue, withAffects)).toBe(false);
  });
});

describe("the lifecycle", () => {
  const late = { concernType: "LATE_DELIVERY_RISK", primarySubject: INVOICE };

  it("has five states and no REOPENED, because no scenario has produced one", () => {
    expect(CONCERN_LIFECYCLES).toEqual(["NEW", "ONGOING", "WORSENED", "IMPROVED", "RESOLVED"]);
  });

  it("moves only by evaluation against the condition", () => {
    const born = raiseConcern(late, { lateByMinutes: 20 }, T1);
    expect(born.lifecycle).toBe("NEW");
    expect(continueConcern(born, { lateByMinutes: 20 }, T2).lifecycle).toBe("ONGOING");
    expect(worsenConcern(born, { lateByMinutes: 74 }, T2).lifecycle).toBe("WORSENED");

    const resolved = resolveConcern(born, { lateByMinutes: 0 }, T2);
    expect(resolved.lifecycle).toBe("RESOLVED");
    expect(resolved.resolvedAt).toBe(T2);
  });

  it("refuses to move a resolved concern, so REOPENED cannot arrive through the back door", () => {
    const resolved = resolveConcern(raiseConcern(late, { lateByMinutes: 20 }, T1), { lateByMinutes: 0 }, T2);

    expect(() => worsenConcern(resolved, { lateByMinutes: 90 }, T3)).toThrow(/cannot be worsened/);
    expect(() => improveConcern(resolved, { lateByMinutes: 1 }, T3)).toThrow(/cannot be improved/);
    expect(() => continueConcern(resolved, { lateByMinutes: 0 }, T3)).toThrow(/cannot be continued/);
    expect(() => resolveConcern(resolved, { lateByMinutes: 0 }, T3)).toThrow(/cannot be resolved again/);
    expect(resolved.lifecycle).toBe("RESOLVED");
  });

  it("refuses WORSENED and IMPROVED when nothing moved", () => {
    const born = raiseConcern(late, { lateByMinutes: 20 }, T1);

    expect(() => worsenConcern(born, { lateByMinutes: 20 }, T2)).toThrow(/identical snapshot/);
    expect(() => improveConcern(born, { lateByMinutes: 20 }, T2)).toThrow(/identical snapshot/);

    // ONGOING is the word for "looked again, nothing to say", and it may carry
    // an immaterial movement: the threshold is per type and unsettled (Q6).
    expect(continueConcern(born, { lateByMinutes: 20 }, T2).lifecycle).toBe("ONGOING");
    expect(continueConcern(born, { lateByMinutes: 21 }, T2).lifecycle).toBe("ONGOING");
  });
});

describe("material change keeps the keys, not the boolean", () => {
  it("says what moved, in deterministic order", () => {
    const moved = changedKeys(
      { lateByMinutes: 20, commitment: "COM-19", spare: true },
      { lateByMinutes: 74, commitment: "COM-19", added: "x" },
    );
    expect(moved).toEqual([
      { key: "added", after: "x" },
      { key: "lateByMinutes", before: "20", after: "74" },
      { key: "spare", before: "true" },
    ]);
  });

  it("reduces to a boolean without losing the keys", () => {
    expect(snapshotChanged({ a: 1 }, { a: 1 })).toBe(false);
    expect(snapshotChanged({ a: 1 }, { a: 2 })).toBe(true);
  });
});
