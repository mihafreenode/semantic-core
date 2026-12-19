# Which pack speaks to which conditions

Authored. This page says, for each opinionated pack in `docs/packs/`, the conditions under which that
pack's way of reasoning is worth reading. It is the second half of the pack and source relationship: the
first half lives in each entry's `## Pack relationships` section and records which sources a pack cited.

Both halves are needed because they answer different questions and disagree usefully. A pack that cites
no source at all still has a standpoint worth reading, and the zero-trust pack is exactly that case: it
names no document anywhere, so nothing in `catalog/sources/` points back at it, and without this page the
router would never mention it.

A pack is not a source. Nothing here says a pack is authoritative about anything. A pack is one
professional way of reasoning, authored in this repository, and the router surfaces it as a lens to think
with rather than as a requirement to meet.

Format, enforced by the validator: a pack file basename as a level-three heading, then `- tokens:` with
conditions from [the applicability model](applicability-model.md), then `- speaks-to:` in one sentence.

### zero-trust

- tokens: identity-and-access, network-and-information-security, service-provider, software-development, cloud-services, managed-services, security-logging
- speaks-to: what a grant of access is, how long it lasts, what an enforcement point knows that a decision point does not, and why a withdrawn permission is not the same as an ended session.

### data-protection-purpose-limitation

- tokens: personal-data-processing, special-category-data, employee-data, controller, processor, automated-decision-making, rights-request, employee-monitoring
- speaks-to: purpose as a property of an operation rather than of a datum, basis as separate from compatibility, and correction that annotates rather than overwrites.

### records-archives-documentary-evidence

- tokens: records-retention, archival-preservation, dispute-or-litigation, original-equivalence, qualified-archiving, qualified-ledger, qualified-signature-preservation, service-exit
- speaks-to: the moment a record becomes fixed, authenticity as a claim inferred from evidence rather than a property held, and the bond between records as part of the record.

### legal-evidence-adjudication

- tokens: dispute-or-litigation, records-retention, public-authority, original-equivalence
- speaks-to: admissibility as a gate distinct from weight, who bears the burden, and what makes a finding final rather than merely recorded.

### audit-assurance

- tokens: external-assurance-engagement, practitioner, financial-reporting, internal-control-system, certification-sought
- speaks-to: evidence that is persuasive rather than conclusive, the date of a report as a claim about what was obtained by then, and four traditions that mean different things by finding.

### quality-management-nonconformity

- tokens: quality-management, manufacturer, supplier, certification-sought
- speaks-to: nonconformity as a judgement against a stated requirement, correction as distinct from corrective action, and disposition as a decision somebody takes and owns.

### requirements-verification

- tokens: systems-engineering, software-development, safety-related-control-system
- speaks-to: verification against a specification as a different question from validation against a need, and traceability as a relation that must survive change.

### measurement-metrology

- tokens: measurement-activity, calibration-activity, accredited-laboratory
- speaks-to: a value without an uncertainty not being a result, calibration being neither adjustment nor verification, and a conformity statement carrying a decision rule.

### statistical-inference

- tokens: statistical-inference, scientific-publication, clinical-or-health
- speaks-to: confidence as a property of a procedure rather than of an interval, and the question asked being fixed before the data answer it.

### scientific-evidence-reproducibility

- tokens: scientific-publication, research-organisation
- speaks-to: the difference between repeating a computation and repeating a study, and correction of the record as an act with its own provenance.

### safety-incident-investigation

- tokens: incident-investigation, safety-related-activity, occupational-health-and-safety
- speaks-to: an investigation's mandate, the stopping rule for cause, and closure as a decision somebody is authorised to take.

### safety-incident-learning

- tokens: incident-investigation, occupational-health-and-safety, safety-related-activity
- speaks-to: learning as the purpose rather than attribution, and the same family of reasoning as the investigation pack, which it shares an author with.

### reliability-maintenance

- tokens: maintenance-and-reliability, connected-equipment, safety-related-activity
- speaks-to: failure as an event against fault as a state, age that repair does not reset, and a prognosis that is not an observation.

### supply-chain-chain-of-custody

- tokens: physical-material-traceability, supplier, custodian, regulated-product
- speaks-to: custody, possession and title as three separate facts, and a mass balance claim as a statement about a book rather than about a thing.

### contractual-obligations-performance

- tokens: contractual-requirement, supplier, procurement, customer-requirement
- speaks-to: late performance being both performance and non-performance, notice carrying dispatch, receipt and reading moments, and consequences left open when the rule that would close them is absent.

### project-programme-management

- tokens: project-delivery, procurement, tender-or-public-funding
- speaks-to: a baseline as a dated commitment, a forecast that is not a plan, and status that can be honestly wrong.

### decision-analysis-choice

- tokens: procurement, project-delivery, tender-or-public-funding
- speaks-to: a decision judged by what was knowable when it was taken, the value of information relative to a decision, and a group that has no coherent preference.

### risk-management

- tokens: internal-control-system, operational-resilience, regulator-supervision
- speaks-to: risk as a stated effect on a stated objective, ownership of a risk as a real assignment, and treatment as a decision with a date.

### ledger-financial-control

- tokens: financial-reporting, internal-control-system
- speaks-to: a counter-entry that withdraws nothing, historical truth against current position, and a correction that never overwrites.

### public-power-good-administration

- tokens: public-authority, regulator-supervision, dispute-or-litigation
- speaks-to: the difference between withdrawing an unlawful act and revoking a lawful one, who may be heard before a decision, and what makes a decision defective rather than void.
