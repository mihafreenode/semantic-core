/**
 * Regressions for the reconstruction slice of 2026-09-15
 * (docs/reconnaissance-reconstruction-assessment-2026-09-15.md, section 3).
 *
 * Each test names the semantic failure it guards against, in the order the
 * assessment lists the changes: a stakeholder's word filed as documentation;
 * a structural relationship that cannot be recorded; a product page that
 * cannot be rendered without a change; a settled rule that reads as disputed
 * while its implementation lags.
 */

import { describe, expect, it } from "vitest";

import {
  analyseChange,
  budget,
  buildWorkingModel,
  documentationScope,
  phrase,
  renderProductDocumentation,
  semanticDelta,
  standing,
  understandingOf,
} from "../../src/reconnaissance/index.js";
import type { WorkingModelInput } from "../../src/reconnaissance/index.js";
import { AT, approvalModel, contradicts, evidence, supports } from "./helpers.js";

/** A stakeholder's note, anchored under its own system so the layer it comes from is legible. */
function testimony(id: string, anchor: string) {
  return {
    id,
    kind: "TESTIMONY" as const,
    anchor,
    provenance: { source: "stakeholder/Person/product-owner", method: "MANUALLY_ENTERED" as const, capturedAt: AT },
  };
}

/** Customers, contacts and account managers, known so far from a stakeholder's note only. */
function partnerModel(): WorkingModelInput {
  return {
    concepts: [
      { id: "Customer", name: "Customer", kind: "ENTITY" },
      { id: "Contact", name: "Contact", kind: "ENTITY" },
      { id: "AccountManager", name: "Account manager", kind: "AUTHORITY" },
      { id: "AddUser", name: "Add user", kind: "ACTION" },
      { id: "Administrator", name: "Administrator", kind: "AUTHORITY" },
    ],
    propositions: [
      { id: "P-ANY-ROLE", kind: "STATEMENT", statement: "An administrator may add a user of any role.", about: ["AddUser", "Administrator"] },
      { id: "P-ADD-AUTH", kind: "RELATIONSHIP", from: "AddUser", relation: "REQUIRES", to: "Administrator" },
    ],
    evidence: [testimony("E-NOTE", "stakeholder/Note/users-add-record")],
    bearings: [supports("E-NOTE", "P-ANY-ROLE"), supports("E-NOTE", "P-ADD-AUTH")],
  };
}

describe("1. a stakeholder's word is a claim, not documentation of the system", () => {
  it("grades a proposition supported by testimony alone as CLAIMED, never accepted, low", () => {
    const grade = standing(buildWorkingModel(partnerModel()), "P-ANY-ROLE");
    expect(grade.summary).toBe("CLAIMED");
    expect(grade.accepted).toBe(false);
    expect(grade.confidence).toBe("low");
    expect(grade.corroboration).toBe(0);
    expect(grade.supports.claims).toEqual(["E-NOTE"]);
  });

  it("lets repository evidence raise a claim, and does not let the claim count as corroboration", () => {
    const input = partnerModel();
    const withTest = buildWorkingModel({
      ...input,
      evidence: [...input.evidence, evidence("E-TEST", "TEST", "app/Test/AdminCanAddAnyRoleTests")],
      bearings: [...input.bearings, supports("E-TEST", "P-ANY-ROLE")],
    });
    // A test plus the stakeholder saying the same thing is one kind of evidence, not two.
    expect(standing(withTest, "P-ANY-ROLE")).toMatchObject({ summary: "DEMONSTRATED", accepted: true, corroboration: 1, confidence: "medium" });

    const withDocs = buildWorkingModel({
      ...input,
      evidence: [...input.evidence, evidence("E-DOC", "DOCUMENTATION", "docs/Section/users-3.1")],
      bearings: [...input.bearings, supports("E-DOC", "P-ANY-ROLE")],
    });
    expect(standing(withDocs, "P-ANY-ROLE")).toMatchObject({ summary: "ASSERTED", accepted: true, corroboration: 1 });
  });

  it("understands a concept known from testimony alone at low, so work changing it may claim no more", () => {
    const understanding = understandingOf(buildWorkingModel(partnerModel()), "AddUser");
    expect(understanding.best).toBe("CLAIMED");
    expect(understanding.confidence).toBe("low");
  });

  it("declines a claimed edge under quick and follows it under standard at low confidence", () => {
    const model = buildWorkingModel(partnerModel());
    const delta = semanticDelta(model, {
      request: "Administrators must be able to add users of all levels.",
      changes: [{ kind: "MODIFY", concept: "Administrator", statement: "The administrator's authority extends to every role." }],
    });
    const quick = analyseChange(model, delta, budget("quick"));
    expect(quick.propagation.declined).toEqual([{ proposition: "P-ADD-AUTH", standing: "CLAIMED" }]);
    expect(quick.propagation.reach).toEqual([]);

    const standard = analyseChange(model, delta, budget("standard"));
    const reach = standard.propagation.reach.find((entry) => entry.concept === "AddUser");
    expect(reach).toMatchObject({ weakest: "CLAIMED", confidence: "low" });
    expect(standard.threads.some((thread) => thread.kind === "WEAK_EDGE" && thread.question.includes("on a person's word alone"))).toBe(true);
  });

  it("still refuses to let an agent's inference in, whatever kind it is filed under", () => {
    const input = partnerModel();
    expect(() =>
      buildWorkingModel({
        ...input,
        evidence: [
          ...input.evidence,
          { id: "E-GUESS", kind: "TESTIMONY", anchor: "stakeholder/Note/guess", provenance: { source: "lab/Agent/reader", method: "INFERRED", methodVersion: "v1", capturedAt: AT } },
        ],
      }),
    ).toThrow(/cannot be its own evidence/);
  });

  it("leaves the worked example's standings untouched", () => {
    const model = buildWorkingModel(approvalModel());
    expect(standing(model, "P-IMMUTABLE")).toMatchObject({ summary: "DEMONSTRATED", corroboration: 3, confidence: "high" });
    expect(standing(model, "P-SCHEDULE")).toMatchObject({ summary: "SUSPECTED", corroboration: 0 });
  });
});

/** The partner model with the structural relationships the schema shows. */
function structuredPartnerModel(): WorkingModelInput {
  const input = partnerModel();
  return {
    ...input,
    propositions: [
      ...input.propositions,
      { id: "P-CONTACTS", kind: "RELATIONSHIP", from: "Customer", relation: "HAS", to: "Contact", cardinality: "0..*" },
      { id: "P-MANAGERS", kind: "RELATIONSHIP", from: "Customer", relation: "HAS", to: "AccountManager", cardinality: "1", note: "One FK column; the stakeholder asks for one or more." },
    ],
    evidence: [...input.evidence, evidence("E-FK", "SCHEMA", "db/Column/Users.CustomerId"), evidence("E-FK-AM", "SCHEMA", "db/Column/Customers.AccountManagerId")],
    bearings: [...input.bearings, supports("E-FK", "P-CONTACTS"), supports("E-FK-AM", "P-MANAGERS")],
  };
}

describe("2. a structural relationship can be recorded, with its cardinality, and the walk crosses it both ways", () => {
  it("phrases HAS and carries the cardinality on the proposition", () => {
    const model = buildWorkingModel(structuredPartnerModel());
    const contacts = model.propositions.get("P-CONTACTS");
    expect(contacts).toMatchObject({ kind: "RELATIONSHIP", relation: "HAS", cardinality: "0..*" });
    expect(phrase(model, contacts!)).toBe("Customer has Contact");
    expect(standing(model, "P-CONTACTS")).toMatchObject({ summary: "INFERRED", accepted: false });
  });

  it("refuses a cardinality that is prose, and accepts the four shapes a schema states", () => {
    const input = structuredPartnerModel();
    expect(() =>
      buildWorkingModel({
        ...input,
        propositions: [...input.propositions, { id: "P-BAD", kind: "RELATIONSHIP", from: "AccountManager", relation: "HAS", to: "Customer", cardinality: "one or more" }],
      }),
    ).toThrow(/a cardinality reads like/);
    for (const cardinality of ["1", "0..1", "1..*", "0..*", "2..5"]) {
      expect(() =>
        buildWorkingModel({
          ...input,
          propositions: [...input.propositions, { id: "P-OK", kind: "RELATIONSHIP", from: "AccountManager", relation: "HAS", to: "Customer", cardinality }],
        }),
      ).not.toThrow();
    }
  });

  it("reaches the owner from what it has, and what it has from the owner", () => {
    const model = buildWorkingModel(structuredPartnerModel());
    const fromContact = analyseChange(
      model,
      semanticDelta(model, { request: "Contacts change.", changes: [{ kind: "MODIFY", concept: "Contact", statement: "A contact gains a second customer." }] }),
      budget("standard"),
    );
    expect(fromContact.propagation.reach.map((entry) => entry.concept)).toContain("Customer");

    const fromPartner = analyseChange(
      model,
      semanticDelta(model, { request: "Customers change.", changes: [{ kind: "MODIFY", concept: "Customer", statement: "A customer may be archived." }] }),
      budget("standard"),
    );
    const reached = fromPartner.propagation.reach.map((entry) => entry.concept);
    expect(reached).toContain("Contact");
    expect(reached).toContain("AccountManager");
  });

  it("lets a change propose a new cardinality on a relationship it introduces, checked by the same rule", () => {
    const model = buildWorkingModel(structuredPartnerModel());
    const delta = semanticDelta(model, {
      request: "A customer should have one or more account managers.",
      changes: [{ kind: "MODIFY", concept: "Customer", statement: "A customer is managed by several account managers." }],
      relationships: [{ from: "Customer", relation: "HAS", to: "AccountManager", statement: "Multi-select account managers.", cardinality: "1..*" }],
    });
    const analysis = analyseChange(model, delta, budget("quick"));
    expect(analysis.propagation.proposed).toEqual(["DELTA-1"]);
    expect(() =>
      analyseChange(model, { ...delta, relationships: [{ ...delta.relationships[0]!, cardinality: "several" }] }, budget("quick")),
    ).toThrow(/a cardinality reads like/);
  });
});

/**
 * The partner model with the three enforcement layers a web application
 * has: the UI, the server-side authorization, the database. The UI restricts
 * Add user to contacts; the server policy permits any role; the database
 * says nothing about it.
 */
function layeredPartnerModel(): WorkingModelInput {
  const input = structuredPartnerModel();
  return {
    ...input,
    concepts: [...input.concepts, { id: "AddUserDialog", name: "Add new record dialog", kind: "VIEW" }],
    propositions: [
      ...input.propositions,
      { id: "P-DIALOG", kind: "RELATIONSHIP", from: "AddUserDialog", relation: "READS", to: "AddUser" },
      { id: "P-DIALOG-ROLE", kind: "STATEMENT", statement: "The Add new record dialog shows the role fixed to contact and disabled.", about: ["AddUserDialog"] },
      { id: "P-LEVELS", kind: "STATEMENT", statement: "User roles are ordered as levels.", about: ["Administrator"] },
    ],
    evidence: [
      ...input.evidence,
      evidence("E-UI", "IMPLEMENTATION", "ui/Component/UsersPage.AddDialog"),
      evidence("E-POLICY", "IMPLEMENTATION", "app/Symbol/UserAdministrationPolicy"),
      { id: "E-SHOT", kind: "OBSERVATION", anchor: "ui/Screenshot/users-add-new-record", provenance: { source: "stakeholder/Document/notes-2026-09", method: "EXTRACTED", capturedAt: AT } },
    ],
    bearings: [
      ...input.bearings,
      contradicts("E-UI", "P-ANY-ROLE"),
      supports("E-POLICY", "P-ANY-ROLE"),
      supports("E-UI", "P-DIALOG"),
      supports("E-SHOT", "P-DIALOG-ROLE"),
    ],
  };
}

describe("3. a product page renders over the model alone", () => {
  it("refuses a root the model lacks, a duplicate root, an empty title and a request in nobody's words", () => {
    const model = buildWorkingModel(layeredPartnerModel());
    expect(() => documentationScope(model, ["Nowhere"])).toThrow(/not a concept in the model/);
    expect(() => documentationScope(model, ["Customer", "Customer"])).toThrow(/named twice/);
    expect(() => documentationScope(model, [])).toThrow(/at least one root/);
    expect(() => renderProductDocumentation(model, { title: " ", roots: ["Customer"] })).toThrow(/needs a title/);
    expect(() => renderProductDocumentation(model, { title: "Users", roots: ["AddUser"], requests: [{ request: "", changes: [] }] })).toThrow(/requester's words/);
  });

  it("scopes the page to the roots, their relationships, their neighbours and the neighbours' statements", () => {
    const model = buildWorkingModel(layeredPartnerModel());
    const scope = documentationScope(model, ["Customer"]);
    expect(scope.concepts).toEqual(["Customer", "AccountManager", "Contact"]);
    expect(scope.relationships.map((entry) => entry.id)).toEqual(["P-CONTACTS", "P-MANAGERS"]);
    // A statement about a neighbour (the administrator's levels) is not about a partner's neighbour here; nothing leaks in.
    expect(scope.statements).toEqual([]);
    expect([...scope.evidence].sort()).toEqual(["E-FK", "E-FK-AM"]);
  });

  it("shows a permission's enforcement by layer, with silence as a dash", () => {
    const page = renderProductDocumentation(buildWorkingModel(layeredPartnerModel()), { title: "Users", roots: ["AddUser", "Administrator"] });
    expect(page).toContain("| Permission | app | stakeholder | ui |");
    expect(page).toContain("| P-ANY-ROLE: An administrator may add a user of any role. | supports | supports | contradicts |");
    expect(page).toContain("| P-ADD-AUTH: Add user requires Administrator | - | supports | - |");
    expect(page).toContain("| P-LEVELS: User roles are ordered as levels. | - | - | - |");
    expect(page).toContain("- Contradicted: P-ANY-ROLE");
    expect(page).toContain("Nobody with standing has settled it.");
  });

  it("puts a screenshot's observation under current UI behaviour and a stakeholder's claim under unknowns", () => {
    const page = renderProductDocumentation(buildWorkingModel(layeredPartnerModel()), { title: "Users", roots: ["AddUser"] });
    expect(page).toContain("- Add new record dialog shows Add user [INFERRED]");
    expect(page).toContain("- Observed: The Add new record dialog shows the role fixed to contact and disabled. (E-SHOT)");
    expect(page).toContain("a person's word only (E-NOTE); nothing read or run in the system bears it out yet.");
    expect(page).toContain("`E-SHOT` OBSERVATION ui/Screenshot/users-add-new-record");
  });

  it("renders cardinality on a relationship and a proposed cardinality on a request, and is byte-identical across runs", () => {
    const model = buildWorkingModel(layeredPartnerModel());
    const input = {
      title: "Customers",
      roots: ["Customer"],
      requests: [
        {
          request: "When editing a customer, list its account managers (one or more).",
          changes: [{ kind: "MODIFY" as const, concept: "Customer", statement: "A customer is managed by several account managers." }],
          relationships: [{ from: "Customer", relation: "HAS" as const, to: "AccountManager", statement: "Multi-select account managers.", cardinality: "1..*" }],
        },
      ],
    };
    const page = renderProductDocumentation(model, input);
    expect(renderProductDocumentation(model, input)).toBe(page);
    expect(page).toContain("- P-MANAGERS: Customer has Account manager (1)  ");
    expect(page).toContain("- P-CONTACTS: Customer has Contact (0..*)  ");
    expect(page).toContain("  - NEW Customer HAS Account manager (1..*): Multi-select account managers.");
    expect(page).toContain("- Requested: When editing a customer");
  });
});

/**
 * The layered model after the product owner has decided the rule: accepted, while the UI still diverges.
 * Since 2026-09-25 the page calls a settled contradiction a rule divergence only where the proposition
 * is about a RULE or OBLIGATION concept and something that runs or was built contradicts it (the owner's
 * narrowing; docs/cross-pack-semantic-review-remediation-2026-09-25.md). The decided rule therefore names the
 * role-assignment rule it states; `untaggedSettledPartnerModel` is the same world without it.
 */
function settledPartnerModel(): WorkingModelInput {
  const input = untaggedSettledPartnerModel();
  return {
    ...input,
    concepts: [...input.concepts, { id: "RoleAssignment", name: "Role assignment rule", kind: "RULE" }],
    propositions: input.propositions.map((proposition) =>
      proposition.id === "P-ANY-ROLE" && proposition.kind === "STATEMENT" ? { ...proposition, about: [...proposition.about, "RoleAssignment"] } : proposition,
    ),
  };
}

/** The settled world as it was recorded before 2026-09-25: the rule's proposition names no RULE concept. */
function untaggedSettledPartnerModel(): WorkingModelInput {
  const input = layeredPartnerModel();
  return {
    ...input,
    acceptances: [
      {
        proposition: "P-ANY-ROLE",
        provenance: { source: "stakeholder/Person/product-owner", method: "CONFIRMED", capturedAt: "2026-09-20T10:00:00Z" },
        note: "Decided at the settlement workshop: the UI restriction is a defect, tracked as a change.",
      },
    ],
  };
}

describe("5. a settled rule is not the same fact as an accepted one", () => {
  it("keeps a contradicted rule out of propagation while recording that a person with standing settled it", () => {
    const grade = standing(buildWorkingModel(settledPartnerModel()), "P-ANY-ROLE");
    expect(grade.summary).toBe("CONTRADICTED");
    expect(grade.accepted).toBe(false);
    expect(grade.settled).toBe(true);
    expect(grade.acceptedBy).toMatchObject([{ id: "product-owner" }]);
    expect(grade.contradicts).toEqual(["E-UI"]);
  });

  it("derives settled from the acceptance alone, never from the evidence", () => {
    const model = buildWorkingModel(layeredPartnerModel());
    // Plenty of evidence, nobody has decided: not settled.
    expect(standing(model, "P-DIALOG").settled).toBe(false);
    expect(standing(model, "P-ANY-ROLE").settled).toBe(false);
    // An acceptance with no contradiction: accepted and settled, two facts that happen to agree.
    const agreed = buildWorkingModel({ ...settledPartnerModel(), bearings: settledPartnerModel().bearings.filter((bearing) => !(bearing.evidence === "E-UI" && bearing.proposition === "P-ANY-ROLE")) });
    expect(standing(agreed, "P-ANY-ROLE")).toMatchObject({ summary: "INFERRED", accepted: true, settled: true });
  });

  it("renders the settled rule with its divergence as a discrepancy, not as a dispute", () => {
    const page = renderProductDocumentation(buildWorkingModel(settledPartnerModel()), { title: "Users", roots: ["AddUser", "Administrator"] });
    expect(page).toContain("CONTRADICTED, confidence low, candidate, settled (");
    expect(page).toContain("settled by stakeholder/Person/product-owner on 2026-09-20T10:00:00.000Z. Decided at the settlement workshop");
    expect(page).toContain("Implementation diverges: E-UI; see Known discrepancies.");
    expect(page).toContain('- Settled rule, implementation diverges: P-ANY-ROLE "An administrator may add a user of any role." is settled by');
    expect(page).not.toContain("- Contradicted: P-ANY-ROLE");
    expect(page).not.toContain("Nobody with standing has settled it.");
  });

  it("names the same settled contradiction neutrally when the proposition names no RULE or OBLIGATION concept", () => {
    const page = renderProductDocumentation(buildWorkingModel(untaggedSettledPartnerModel()), { title: "Users", roots: ["AddUser", "Administrator"] });
    expect(page).toContain("settled by stakeholder/Person/product-owner on 2026-09-20T10:00:00.000Z. Decided at the settlement workshop");
    expect(page).toContain("Contradicted by E-UI; see Known discrepancies.");
    expect(page).toContain('- Settled proposition, contradicted: P-ANY-ROLE "An administrator may add a user of any role." is settled by');
    expect(page).not.toContain("implementation diverges");
    expect(page).not.toContain("Implementation diverges");
    expect(page).not.toContain("Nobody with standing has settled it.");
  });

  it("leaves the briefs and the example untouched when nothing is settled", () => {
    const page = renderProductDocumentation(buildWorkingModel(layeredPartnerModel()), { title: "Users", roots: ["AddUser", "Administrator"] });
    expect(page).not.toContain("settled by");
    expect(page).toContain("- Contradicted: P-ANY-ROLE");
  });
});
