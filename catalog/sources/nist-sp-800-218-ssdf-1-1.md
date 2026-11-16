---
id: nist-sp-800-218-ssdf-1-1
lineage: nist-sp-800-218
title: NIST SP 800-218, Secure Software Development Framework (SSDF) Version 1.1
issuer: National Institute of Standards and Technology
identifier: NIST SP 800-218, version 1.1; DOI 10.6028/NIST.SP.800-218
edition: version 1.1, February 2022
status: current
status_checked: 2026-09-24
type: framework
type_confidence: clear
obligation_basis:
  - voluntary-guidance | when a software producer integrates the practices into its own development lifecycle
  - contractual-or-certification | when an acquirer, a tender or a contract asks a producer to attest to or evidence the practices
  - conditionally-applicable | when a governmental policy adopts it for software it acquires; which policy does so is not established here
jurisdiction: [non-european, international]
text_availability: public
url: https://csrc.nist.gov/pubs/sp/800/218/final
packs: []
topics: [secure-software-development, vulnerability-handling, software-supply-chain, provenance, sbom]
applicability:
  - MAY APPLY | software-development, software-producer, voluntary-adoption | the abstract presents the SSDF as a core set of practices that can be integrated into each software development lifecycle implementation
  - MAY APPLY | software-producer, contractual-requirement, customer-requirement | an acquirer that asks for evidence of the practices is what carries them to a producer; the framework states practices, not addressees
  - REQUIRES SPECIALIST DETERMINATION | software-producer, tender-or-public-funding | whether an acquisition policy requires a producer to attest to these practices is a question about that policy
versions:
  - NIST SP 800-218, SSDF version 1.1 | current | 2022-02 | as the CSRC page and the CPRT document record give it
supersedes:
superseded_by:
related_sources: [nist-sp-800-53-r5, nist-csf-2-0, cyber-resilience-act-2024-2847, external:nist-sp-800-218a]
researched: 2026-09-24
research_depth: partial
---

# NIST SP 800-218, Secure Software Development Framework (SSDF) Version 1.1

## Source fact

SOURCE FACT. NIST SP 800-218 is titled Secure Software Development Framework (SSDF) Version 1.1: Recommendations for Mitigating the Risk of Software Vulnerabilities, published February 2022, DOI 10.6028/NIST.SP.800-218. The CSRC page describes the SSDF as "a core set of high-level secure software development practices that can be integrated into each SDLC implementation", and lists SP 800-218A as a related part and a spreadsheet of the practices as supplemental material.

SOURCE FACT. NIST's Cybersecurity and Privacy Reference Tool publishes the framework as data under the document identifier `SP_800_218_1_1_0`, version 1.1. That export holds four practice groups, nineteen practices, forty-two tasks, 198 notional implementation examples and 528 reference items to 29 referenced documents.

SOURCE FACT. The four groups are Prepare the Organization (PO), Protect Software (PS), Produce Well-Secured Software (PW) and Respond to Vulnerabilities (RV). Their statements are written with "should", for instance that organisations "should produce well-secured software with minimal security vulnerabilities in its releases" (group PW).

## Source summary

SOURCE SUMMARY. Each practice has an identifier, a title, a statement of what it helps to ensure, tasks, notional implementation examples and references to other documents. Tasks are the finest unit. Practice PS.3 archives and protects each software release, with tasks to archive the files and supporting data to be retained for each release and to collect, safeguard, maintain and share provenance data for all components, a software bill of materials given as the example. Practice PW.4 reuses existing, well-secured software, with a task to verify that acquired third-party components comply with the requirements the organisation defines, throughout their life cycles. Practice RV.1 identifies and confirms vulnerabilities on an ongoing basis, with tasks to gather information from acquirers, users and public sources and investigate credible reports, to review or test code for undetected vulnerabilities, and to have a vulnerability disclosure and remediation policy with the roles and processes to support it. Practice RV.2 analyses each vulnerability for risk and plans and implements responses.

## Applicability hints

APPLICABILITY HINT. The trigger is producing software. The framework describes practices a producer integrates into its own lifecycle; it has no addressees of its own, and an acquirer or a policy that asks for evidence of the practices is what gives it force.

APPLICABILITY HINT. Several tasks are about components the producer did not write (PW.4.1, PW.4.4) and about information from outside (RV.1.1). A producer that ships third-party components is in the case the tasks address even if it writes little code.

## What it asks about

- **Obligation families.** Preparing the organisation; protecting software from tampering and unauthorised access; producing well-secured software; responding to vulnerabilities.
- **Distinctions it insists on.** Practice against task against notional implementation example, three levels of specificity. Components acquired against components created in-house (PW.4.1 and PW.4.2). Identifying a vulnerability against assessing and remediating it (RV.1 and RV.2).
- **Actors and responsibilities.** The producing organisation; software acquirers and users as sources of vulnerability reports; third-party developers of components.
- **Decisions it expects.** Which requirements acquired components must meet (PW.4.4 leaves them to the organisation). What risk response each vulnerability gets. What the disclosure policy says.
- **Evidence and records.** Archived release files and integrity data; provenance data for components, with an SBOM as the example; the vulnerability disclosure and remediation policy.
- **Lifecycle and time.** Ongoing identification of vulnerabilities (RV.1), verification of components throughout their life cycles (PW.4.4), retention of release data (PS.3.1).
- **Review, correction and reassessment.** RV.1 and RV.2 as a loop; the RV group's statement that similar vulnerabilities are to be prevented in future.
- **External dependencies.** The 29 referenced documents, and SP 800-218A.
- **Assurance implications.** Whatever an acquirer's attestation or evidence request makes of the practices; the framework itself certifies nothing.

## Semantic reading

SEMANTIC READING. Our reading is that the SSDF's practices sit beside the Cyber Resilience Act's vulnerability-handling expectations without being a harmonised standard for them. A producer that follows RV.1 and PS.3 holds evidence that bears on the Act's Annex I Part II, and the relation between the two is our observation, not a declaration by either source. A model that recorded the relation as presumption of conformity would be inventing a legal effect.

SEMANTIC READING. PW.4.4 leaves the requirements for acquired components to the organisation. That is the same open parameter as in a control catalog, and the expectation is not evaluable until the organisation's requirements are recorded.

SEMANTIC READING. The three levels, practice, task and example, are three different kinds of statement. A task is what an evaluation could range over; an example is one way of meeting it and never the expectation itself.

## Assurance questions

ASSURANCE QUESTION. For each release, where are the archived files and the provenance data for its components, and could an SBOM for a past release be produced today?

ASSURANCE QUESTION. What requirements has the organisation defined for acquired components under PW.4.4, and what record shows each component was checked against them?

ASSURANCE QUESTION. What is the vulnerability disclosure and remediation policy, and which roles carry it out?

## Specialist questions

SPECIALIST QUESTION. For an application security professional: do the organisation's review, analysis and testing practices under RV.1.2 reach the kinds of vulnerability its software is exposed to? The task leaves the method open, and only someone who knows the codebase can judge coverage.

SPECIALIST QUESTION. For a lawyer or a regulatory affairs specialist: does following these practices count for anything under a law the producer is subject to, such as the Cyber Resilience Act, and if so by what mechanism? The framework does not say, and this catalog has found no source that does.

## Terminology

- **practice.** A named, identified unit of secure development with a statement of what it helps ensure; the level between a group and a task.
- **task.** An individual action for a practice; the finest normative unit in the framework.
- **notional implementation example.** An illustration of how a task might be carried out; not a requirement.
- **provenance.** Used in PS.3.2 for data about the components of a release, with an SBOM as example; closer to the supply-chain sense than to the provenance of a record or a value.

## Pack relationships

No pack cites the SSDF. The nearest is `supply-chain-chain-of-custody.md`, whose provenance vocabulary PS.3.2 touches, and `requirements-verification.md`, whose verification of a realised item against requirements PW.4.4 touches.

The catalog holds it as the neighbour of the Cyber Resilience Act that the normative-sources record names for vulnerability handling (`docs/normative-sources-as-semantic-models-2026-09-24.md`), so that a reader who arrives at the Act can see that a public practice framework exists and what its relation to the Act is not.

## Provenance

Fetched in this session, 2026-09-24:

- `https://csrc.nist.gov/pubs/sp/800/218/final`, the CSRC publication page, through a summarising fetch that quoted the title, version, date, DOI and the abstract sentence.
- `https://csrc.nist.gov/extensions/nudp/services/json/nudp/framework/version/sp_800_218_1_1_0/export/json?element=all`, the CPRT export of the framework, parsed locally. The document record, the element counts, the four group statements, the practices PS.3, PW.4, RV.1 and RV.2 and their tasks PS.3.1, PS.3.2, PW.4.1, PW.4.2, PW.4.4, RV.1.1 to RV.1.3, RV.2.1 and RV.2.2 were read.

Read only as a secondary summary: none relied on.

Prior familiarity, unverified: that a United States federal acquisition policy asks producers to attest to SSDF practices. Not read today; the applicability line that touches it says only that a policy, not the framework, would carry it.

Attempted and refused or unavailable: the PDF `NIST.SP.800-218.pdf` was downloaded and could not be read as text by the tools available; a summarising fetch of it returned no content. The introduction, the discussion of how to use the framework and the appendices are therefore unread, and this entry says nothing about them.

## Known gaps

- The body of the publication was not read. What it says about how an organisation should apply the practices, and whether all of them are expected, is not established here.
- Fifteen of nineteen practices and thirty of forty-two tasks were not read, nor any implementation example beyond counting them, nor the reference items.
- SP 800-218A was not read.
- Which acquisition policies name the SSDF was not established.
