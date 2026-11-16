import { describe, expect, it } from "vitest";

import {
  EVENT_ORIGINS,
  canEvidenceExternalEffect,
  createEvent,
  defineEvent,
  recordedAt,
  requiresActor,
} from "../../src/library/events.js";
import { provenance } from "../../src/kernel/provenance.js";
import { subjectRef } from "../../src/kernel/refs.js";
import { instant } from "../../src/kernel/time.js";

const BILLING = subjectRef("Billing", "System", "primary");
const BANK = subjectRef("Bank", "System", "primary");
const INVOICE = subjectRef("Billing", "Invoice", "INV-2026-0412");
const DANA = subjectRef("Org", "Person", "dana");

// Three events from one story, three different cells of the taxonomy.
const InvoiceIssued = defineEvent<{ total: number }>({
  type: "InvoiceIssued",
  origin: "SYSTEM_ACTION",
  payloadVersion: 1,
});
const PaymentReceived = defineEvent<{ amount: number }>({
  type: "PaymentReceived",
  origin: "EXTERNAL_REPORT",
  payloadVersion: 1,
});
const CreditNoteIssued = defineEvent<{ amount: number; because: string }>({
  type: "CreditNoteIssued",
  origin: "HUMAN_ACTIVITY",
  payloadVersion: 1,
});

describe("the origin taxonomy", () => {
  it("has five values", () => {
    expect(EVENT_ORIGINS).toEqual([
      "HUMAN_ACTIVITY",
      "INDEPENDENT_OBSERVATION",
      "SYSTEM_DERIVATION",
      "SYSTEM_ACTION",
      "EXTERNAL_REPORT",
    ]);
  });

  it("requires an accountable person only for a human origin", () => {
    expect(requiresActor("HUMAN_ACTIVITY")).toBe(true);
    expect(requiresActor("SYSTEM_ACTION")).toBe(false);
  });

  it("lets only the outside world evidence an external effect, by itself", () => {
    // Our own deed is evidence that we did it, never by itself that it landed.
    expect(canEvidenceExternalEffect("SYSTEM_ACTION")).toBe(false);
    expect(canEvidenceExternalEffect("SYSTEM_DERIVATION")).toBe(false);
    expect(canEvidenceExternalEffect("HUMAN_ACTIVITY")).toBe(false);
    expect(canEvidenceExternalEffect("EXTERNAL_REPORT")).toBe(true);
    expect(canEvidenceExternalEffect("INDEPENDENT_OBSERVATION")).toBe(true);
  });

  it("is fixed on the definition, so one story places its events in different cells", () => {
    expect(InvoiceIssued.origin).toBe("SYSTEM_ACTION");
    expect(PaymentReceived.origin).toBe("EXTERNAL_REPORT");
    expect(CreditNoteIssued.origin).toBe("HUMAN_ACTIVITY");
  });
});

describe("event names are semantic", () => {
  it("refuses generic row-changed names", () => {
    for (const type of ["RecordUpdated", "StatusChanged", "Updated", "Event", "WebhookReceived"]) {
      expect(() => defineEvent({ type, origin: "SYSTEM_DERIVATION", payloadVersion: 1 })).toThrow(
        /generic/,
      );
    }
  });

  it("refuses names that are not PascalCase and versions that are not positive integers", () => {
    expect(() => defineEvent({ type: "invoiceIssued", origin: "SYSTEM_ACTION", payloadVersion: 1 })).toThrow(
      /PascalCase/,
    );
    expect(() => defineEvent({ type: "Invoice Issued", origin: "SYSTEM_ACTION", payloadVersion: 1 })).toThrow(
      /PascalCase/,
    );
    expect(() => defineEvent({ type: "InvoiceIssued", origin: "SYSTEM_ACTION", payloadVersion: 0 })).toThrow(
      /positive integer/,
    );
  });

  it("accepts a PascalCase name in the project's canonical model language", () => {
    // "RačunIzdan" is InvoiceIssued in Slovenian. Refused until 2026-09-12.
    expect(() => defineEvent({ type: "RačunIzdan", origin: "SYSTEM_ACTION", payloadVersion: 1 })).not.toThrow();
    expect(() => defineEvent({ type: "PlačiloPrejeto", origin: "EXTERNAL_REPORT", payloadVersion: 1 })).not.toThrow();
    expect(() => defineEvent({ type: "računIzdan", origin: "SYSTEM_ACTION", payloadVersion: 1 })).toThrow(
      /PascalCase/,
    );
  });
});

describe("creating an event", () => {
  const issuedAt = instant("2026-03-01T09:00:00Z");

  it("requires a human origin to name the accountable person", () => {
    expect(() =>
      createEvent(CreditNoteIssued, {
        id: "EVT-3",
        occurredAt: issuedAt,
        provenance: provenance({ source: BILLING, method: "MANUALLY_ENTERED", capturedAt: issuedAt }),
        primarySubject: INVOICE,
        payload: { amount: 4000, because: "goodwill" },
      }),
    ).toThrow(/must name the person accountable/);

    expect(() =>
      createEvent(CreditNoteIssued, {
        id: "EVT-3",
        occurredAt: issuedAt,
        provenance: provenance({ source: BILLING, method: "MANUALLY_ENTERED", capturedAt: issuedAt }),
        primarySubject: INVOICE,
        payload: { amount: 4000, because: "goodwill" },
        actor: DANA,
      }),
    ).not.toThrow();
  });

  it("refuses a record dated before the moment it records", () => {
    const paidAt = instant("2026-03-29T11:20:00Z");
    const learnedAt = instant("2026-03-29T09:00:00Z");
    expect(() =>
      createEvent(PaymentReceived, {
        id: "EVT-2",
        occurredAt: paidAt,
        provenance: provenance({ source: BANK, method: "SUPPLIED", capturedAt: learnedAt }),
        primarySubject: INVOICE,
        payload: { amount: 20_000 },
      }),
    ).toThrow(/claims to have been recorded earlier/);
  });

  it("keeps when it happened apart from when we learned of it", () => {
    const paidAt = instant("2026-03-29T11:20:00Z");
    const learnedAt = instant("2026-03-30T06:00:00Z");
    const event = createEvent(PaymentReceived, {
      id: "EVT-2",
      occurredAt: paidAt,
      provenance: provenance({ source: BANK, method: "SUPPLIED", capturedAt: learnedAt }),
      primarySubject: INVOICE,
      payload: { amount: 20_000 },
    });
    expect(event.occurredAt).toBe(paidAt);
    expect(recordedAt(event)).toBe(learnedAt);
    expect(event.affectedSubjects).toEqual([]);
    expect(event.actor).toBeUndefined();
  });
});
