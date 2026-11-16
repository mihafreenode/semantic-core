/**
 * References to things.
 *
 * There is exactly one reference type. `ActorRef`, `PartyRef` and `SourceRef`
 * are aliases that document the **role** a subject plays in a given record,
 * not distinct kinds of thing: the driver who fails a delivery is an actor;
 * quoted in the case file she is a source; on the customer's contract she is
 * a party. One person, three roles, one identity.
 *
 * Three rules carry the semantics, and they are the CORE candidate:
 *
 *   - identity is a reference, not a class: anything can refer to anything
 *     without an entity base class or a shared database;
 *   - `system` names a **role** ("ERP", "Billing", "Bank"), never a product.
 *     `ERP/Order/SO-418` is the same order before and after a vendor
 *     migration; the vendor name is data on a binding, not part of identity;
 *   - `label` is presentation and is never part of identity.
 *
 * The fixed triple `system/type/id` is the shape both executable corpora use,
 * and it is library-grade rather than CORE: it puts `type` inside identity,
 * so a lead that becomes an account or a suspect who becomes a defendant is a
 * new identity (corpus/open-questions.md, Q13); it requires an owning system
 * for every referent, so a person, a statute or a species must be somebody's
 * record; and it offers one canonical identity where medicine, publishing and
 * public registers routinely hold several at once (Q14). Neither corpus met
 * these cases. The triple stays because no replacement has a witness.
 *
 * Segments admit letters and digits of any script plus `_ . : + @ -`. They
 * exclude `/` (the canonical form must round-trip) and whitespace. Until
 * 2026-09-12 they were ASCII-only, which contradicted the language policy
 * this repository asks every project to establish; that was Situation Room's
 * early choice of English (H-13) travelling into the kernel as a constraint.
 *
 * The kernel does not enumerate systems or types. Those are domain vocabulary
 * and stay open strings.
 *
 * Classification: CORE candidate for the three rules. Witnesses in two
 * unrelated corpora: Situation Room (operations across CRM/ERP/MES/TMS,
 * sharpest in `erp-replaced`) and ledger-lab (billing, bank, customer; every
 * story). See corpus/precedents/subject-reference.md.
 */

const SEGMENT = /^[\p{L}\p{N}\p{M}_.:+@-]+$/u;

export interface SubjectRef {
  /** Owning system, as a role: "CRM", "ERP", "Billing", "Bank", "lab", ... */
  readonly system: string;
  /** Type within that system: "Customer", "SalesOrder", "Invoice", ... */
  readonly type: string;
  /** Identifier within that type. */
  readonly id: string;
  /** Optional human label. Never part of identity. */
  readonly label?: string;
}

/** A subject in the role of "who or what performed this action". */
export type ActorRef = SubjectRef;

/** A subject in the role of "a business party". */
export type PartyRef = SubjectRef;

/** A subject in the role of "where this information came from". */
export type SourceRef = SubjectRef;

function requireSegment(name: string, value: string): string {
  if (!SEGMENT.test(value)) {
    throw new Error(
      `SubjectRef ${name} must be non-empty, made of letters or digits of any script ` +
        `and "_ . : + @ -", and free of "/" and whitespace: received "${value}"`,
    );
  }
  return value;
}

export function subjectRef(
  system: string,
  type: string,
  id: string,
  label?: string,
): SubjectRef {
  const base = {
    system: requireSegment("system", system),
    type: requireSegment("type", type),
    id: requireSegment("id", id),
  };
  return label === undefined ? base : { ...base, label };
}

/** Canonical string form: `CRM/Customer/CUST-42`. Excludes the label. */
export function formatSubjectRef(ref: SubjectRef): string {
  return `${ref.system}/${ref.type}/${ref.id}`;
}

export function parseSubjectRef(text: string): SubjectRef {
  const parts = text.split("/");
  if (parts.length !== 3) {
    throw new Error(
      `SubjectRef must have exactly three segments "system/type/id": received "${text}"`,
    );
  }
  const [system, type, id] = parts as [string, string, string];
  return subjectRef(system, type, id);
}

/** Identity ignores the label, which is presentation. */
export function subjectRefEquals(left: SubjectRef, right: SubjectRef): boolean {
  return left.system === right.system && left.type === right.type && left.id === right.id;
}
