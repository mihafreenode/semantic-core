---
id: nist-sp-800-53-r5
lineage: nist-sp-800-53
title: NIST SP 800-53 Rev. 5, Security and Privacy Controls for Information Systems and Organizations, release 5.2.0
issuer: National Institute of Standards and Technology
identifier: NIST SP 800-53 Rev. 5, release 5.2.0; DOI 10.6028/NIST.SP.800-53r5
edition: Revision 5, release 5.2.0 of 27 August 2025, read as the OSCAL catalog last modified 2026-05-11
status: current
status_checked: 2026-09-24
type: framework
type_confidence: ambiguous
obligation_basis:
  - voluntary-guidance | when an organisation adopts the catalog, a baseline or a tailored selection on its own initiative
  - conditionally-applicable | when a governmental policy, mandate or programme adopts it for the systems it governs; which instrument does so for which reader is not established here
  - contractual-or-certification | when a contract, a tender or an authorisation programme names a baseline or a tailored set of its controls
jurisdiction: [non-european, international]
text_availability: public
url: https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final
packs: []
topics: [security-controls, privacy-controls, control-assessment, organization-defined-parameters, supply-chain-risk, continuous-monitoring]
applicability:
  - MAY APPLY | network-and-information-security, voluntary-adoption | the catalog is published as controls an organisation selects and tailors, and nothing in the controls read names an addressee outside the adopting organisation
  - MAY APPLY | network-and-information-security, contractual-requirement, tender-or-public-funding | an instrument that names a baseline or a set of controls is what carries them to a reader, as the SA-9 control itself does to external service providers
  - MAY APPLY | ict-third-party-provider, contractual-requirement | SA-9 requires that providers of external system services employ organisation-defined controls and that their compliance be monitored, so a provider meets the catalog through its customer
  - REQUIRES SPECIALIST DETERMINATION | regulator-supervision, public-authority | whether a governmental policy obliges a given system to implement a baseline is a question about that policy, which the catalog does not answer
versions:
  - SP 800-53 Rev. 5, release 5.2.0 | current | 2025-08-27 | new controls and revisions, per the planning note on the CSRC page; read as OSCAL
  - SP 800-53 Rev. 5, update of 10 December 2020 | superseded | 2020-12-10 | the final page's date line; supersedes the 23 September 2020 publication
  - SP 800-53 Rev. 5 | superseded | 2020-09-23 | first final publication of Revision 5
supersedes:
superseded_by:
related_sources: [nist-csf-2-0, nist-sp-800-218-ssdf-1-1, external:nist-sp-800-53a-r5, external:nist-sp-800-53b, external:nist-ir-8170]
researched: 2026-09-24
research_depth: partial
---

# NIST SP 800-53 Rev. 5, Security and Privacy Controls for Information Systems and Organizations, release 5.2.0

## Source fact

SOURCE FACT. NIST Special Publication 800-53 Revision 5 is titled Security and Privacy Controls for Information Systems and Organizations, DOI 10.6028/NIST.SP.800-53r5. The CSRC final page gives its date as September 2020, including updates as of 10 December 2020, records that it supersedes the publication of 23 September 2020, and carries a planning note about release 5.2.0 of 27 August 2025, which contains new controls and revisions. The related publications named are SP 800-53A Rev. 5, SP 800-53B and IR 8170.

SOURCE FACT. NIST publishes the controls as data in OSCAL in the `usnistgov/oscal-content` repository. The catalog read for this entry is titled Electronic (OSCAL) Version of NIST SP 800-53 Rev 5.2.0 Controls and SP 800-53A Rev 5.2.0 Assessment Procedures, version 5.2.0, last modified 2026-05-11. It carries, for each control, a statement, organisation-defined parameters, related controls, enhancements, and the SP 800-53A assessment objectives as numbered determination statements.

SOURCE FACT. Counted over that catalog: 324 base controls, of which 86 carry at least one parameter whose label or guideline names a frequency.

SOURCE FACT. The controls read are AC-2, AU-11, CA-2, CA-7, CM-8, IR-6, PM-4, PM-30, RA-3, SA-9, SI-2 and SR-6. For instance, AU-11 retains audit records for an organisation-defined time period, and its parameter is described as a time period "consistent with the records retention policy". IR-6 requires personnel to report suspected incidents within an organisation-defined time period and incident information to organisation-defined authorities. RA-3 reviews and updates the risk assessment at organisation-defined frequencies "or when there are significant changes".

## Source summary

SOURCE SUMMARY. The catalog is a set of controls in families, each control a statement of what is to be done, many of them with holes the adopting organisation fills: a frequency, a time period, personnel or roles, a set of controls to impose on others. A control is selected, tailored, implemented and assessed; SP 800-53B supplies baselines and SP 800-53A the assessment procedures.

SOURCE SUMMARY. The assessment objectives decompose a control into atomic determination statements. CA-2 item b.3, the scope of an assessment plan, becomes two statements, one about the assessment environment and one about the team, roles and responsibilities. CM-8's single inventory item becomes five, one for each property of the inventory: accurate, complete, without duplicates, at the right granularity, carrying the required information.

SOURCE SUMMARY. Several controls are about other controls or about time. CA-2 assesses controls at an organisation-defined frequency to determine the extent to which they are implemented correctly, operating as intended and producing the desired outcome. CA-7 establishes continuous monitoring with frequencies for monitoring and for assessment. PM-4 maintains plans of action and milestones for remedial actions. SA-9 pushes organisation-defined controls onto external service providers and requires monitoring of their compliance on an ongoing basis. SR-6 assesses and reviews supplier risk at an organisation-defined frequency.

## Applicability hints

APPLICABILITY HINT. The catalog applies to nobody by itself. An organisation adopts it, or an instrument names a baseline for the systems it governs, or a contract imposes a tailored set. A reader has to know which of these, if any, reaches them, and at which release.

APPLICABILITY HINT. The unit of scope is a system and its environment of operation, and in the program management family the organisation. A control selected for one system says nothing about another.

APPLICABILITY HINT. An external service provider meets the catalog through SA-9 in its customer's selection, as contract terms and as monitoring of compliance. A provider concluding from its own status that the catalog does not concern it has not looked at its customers.

APPLICABILITY HINT. Releases within Revision 5 add and revise controls. A conclusion drawn against one release names it, because release 5.2.0 is not the text an assessment in 2021 was made against.

## What it asks about

- **Obligation families.** Access control, audit and accountability, assessment and monitoring, configuration management, incident response, program management, risk assessment, system and services acquisition, system and information integrity, supply chain risk management, among the families the controls read belong to.
- **Distinctions it insists on.** A control statement against its assessment objectives. A selected control against an implemented one against one operating as intended against one producing the desired outcome, which CA-2(d) lists as separate determinations. Monitoring against assessment, with separate frequencies in CA-7. An organisation's own controls against those it requires of external providers in SA-9. A periodic review against a review triggered by significant change in RA-3.
- **Actors and responsibilities.** The organisation; account managers and the personnel or roles each parameter names; the assessor or assessment team selected in CA-2(a); the authorising official who approves the assessment plan in CA-2(c); external service providers in SA-9; suppliers in SR-6.
- **Decisions it expects.** Values for every organisation-defined parameter. Which controls and enhancements to select and how to tailor them. Who assesses. Which remedial actions go on the plan of action and milestones. When a change is significant enough to update a risk assessment.
- **Evidence and records.** The system component inventory of CM-8; audit records retained under AU-11; the control assessment plan and report of CA-2; the continuous monitoring strategy of CA-7; the risk assessment results of RA-3; plans of action and milestones under PM-4.
- **Lifecycle and time.** Organisation-defined frequencies and time periods throughout: account review, notification of account managers, incident reporting, control assessment, risk assessment review and update, supplier risk review, strategy review, installation of security-relevant updates after release under SI-2(c).
- **Review, correction and reassessment.** CA-2, CA-7, RA-3(d) and (f), PM-4(b) and PM-30(c) are all review or reassessment duties; SI-2(a) is identification, reporting and correction of flaws.
- **External dependencies.** SP 800-53A for assessment, SP 800-53B for baselines, IR 8170, and whatever instrument adopts the catalog for a reader.
- **Assurance implications.** Assessment against the determination statements is the catalog's own assurance route; whether an assessment has any consequence depends on the adopting instrument.

## Semantic reading

SEMANTIC READING. The organisation-defined parameter is the construct this entry adds to the catalog that no other held entry makes so explicit. A control with a frequency parameter is not an expectation until something binds the parameter: the adopting organisation's policy, a baseline, a contract. Our reading is that a model has to hold the binding as its own fact, with its source, its value and its date, and that a control whose parameter is unbound is in a different state from one whose parameter is bound and unmet.

SEMANTIC READING. The determination statements show what granularity an evaluable expectation has. A proposition that says an inventory is accurate, complete, free of duplicates, at the right granularity and carrying the required information cannot be borne on partially; the assessment procedures split it into five for that reason. A model that bears evidence on a conjunction will grade the whole on its best part.

SEMANTIC READING. CA-2(d) keeps four determinations apart: implemented correctly, operating as intended, producing the desired outcome, and the implicit fact that the control was selected. That is the difference between what is built and what is demonstrated, extended by one step to what it achieves. The reconnaissance standings carry the first two and have no word for the third.

SEMANTIC READING. SA-9 is an expectation about a relationship, pushed through a contract, with monitoring of the other party as part of it. It is the same shape as the contractual provisions of the European instruments in this catalog, stated without a jurisdiction.

## Assurance questions

ASSURANCE QUESTION. Which release of Revision 5 is the organisation's selection built against, and has it been compared with release 5.2.0?

ASSURANCE QUESTION. For each selected control with an organisation-defined parameter, where is the value recorded, who set it, and when was it last reviewed?

ASSURANCE QUESTION. For each control reported as satisfied, which determination statements were examined, by whom, and which were not?

ASSURANCE QUESTION. For each external service provider, which controls were required of it under SA-9, and what evidence of its compliance has been obtained, over which period?

## Specialist questions

SPECIALIST QUESTION. For a security professional: are the organisation's chosen parameter values, such as the time to install security-relevant updates or the frequency of control assessment, appropriate to the system's risk? The catalog leaves the value open precisely because it depends on the system.

SPECIALIST QUESTION. For a lawyer or a compliance specialist: does any policy, mandate, contract or programme binding the organisation adopt a baseline of this catalog, and at which release? The catalog cannot say who it binds.

## Terminology

- **control.** A statement of something to be done, selected and tailored by an organisation, with enhancements. Several other traditions in this catalog use control for a barrier or for a measure that changes exposure; here it is closer to a requirement the organisation chose.
- **organization-defined parameter.** A placeholder in a control statement for a value the organisation supplies, such as a frequency, a time period or a set of roles.
- **assessment.** In CA-2, a determination of the extent to which controls are implemented correctly, operating as intended and producing the desired outcome; not an audit opinion.
- **risk.** In RA-3, determined from the likelihood and magnitude of harm, and separately the likelihood and impact of adverse effects on individuals from processing personally identifiable information.
- **authority.** Used in IR-6 for the authorities to whom incident information is reported, and in CA-2 for the authorising official who approves an assessment plan.

## Pack relationships

No pack in `docs/packs/` cites this catalog. The register records a secondary citation of SP 800-37 Rev. 2 and SP 800-160 through a NIST glossary in `requirements-verification.md`, which is not this document.

The catalog holds it because it was requested as one of eight openly available sources used to pressure-test the semantic vocabulary (`docs/normative-sources-as-semantic-models-2026-09-24.md`), and because its organisation-defined parameters and its atomic assessment objectives are two structures the other held sources leave implicit.

## Provenance

Fetched in this session, 2026-09-24:

- `https://raw.githubusercontent.com/usnistgov/oscal-content/main/nist.gov/SP800-53/rev5/json/NIST_SP-800-53_rev5_catalog.json`, the OSCAL catalog, about ten megabytes, parsed locally. The metadata (title, version 5.2.0, last modified 2026-05-11) was read, the twelve controls named above were read with their parameters, statements, related controls, enhancement identifiers and the opening of their assessment objectives, and the counts were computed over the whole catalog.
- `https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final`, the CSRC publication page, through a summarising fetch that quoted it, for the title, the date line, the DOI, the supersession note, the release 5.2.0 planning note and the related publications. Nothing beyond those fields rests on that fetch.
- `https://www.nist.gov/oism/copyrights`, through the same fetch, for the statement that information on NIST sites "may be distributed or copied", with credit requested.

Read only as a secondary summary: none.

Prior familiarity, unverified: that NIST technical publications are works of the United States government not subject to copyright in the United States, and that United States federal law makes the catalog mandatory for federal information systems through a baseline. Neither was read today, and no applicability line rests on either.

Attempted and refused or unavailable: the PDF of the publication was not read; the controls come from the OSCAL catalog, which NIST publishes as the same content in data form.

## Known gaps

- Only twelve of 324 base controls were read. The families and their introductions, the enhancements' text, and the discussion sections were not read.
- SP 800-53A was read only as the assessment objectives embedded in the OSCAL catalog; its assessment methods (examine, interview, test) and objects were not read.
- SP 800-53B baselines were not read, so nothing here says which controls a baseline selects.
- The difference between releases 5.1.x and 5.2.0 was not established beyond the planning note.
- Type ambiguity. Two readings are defensible. As a `framework`, it is a catalog an organisation selects from and tailors, with parameters left open. As a `technical-standard`, it states controls and atomic determination statements against which an assessment decides. What settles it for a reader is the adopting instrument: a baseline imposed by a policy or a contract makes the second reading operative.
