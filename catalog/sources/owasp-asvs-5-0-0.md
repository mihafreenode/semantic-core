---
id: owasp-asvs-5-0-0
lineage: owasp-asvs
title: OWASP Application Security Verification Standard, version 5.0.0
issuer: OWASP Foundation, ASVS project
identifier: OWASP ASVS 5.0.0, May 2025
edition: version 5.0.0, May 2025
status: current
status_checked: 2026-09-24
type: technical-standard
type_confidence: ambiguous
obligation_basis:
  - voluntary-guidance | when an organisation chooses a verification level for an application on its own risk analysis, which the standard's own text asks it to do
  - contractual-or-certification | when a contract, a tender or a customer names ASVS or a level of it; OWASP itself certifies nobody
jurisdiction: [international]
text_availability: public
url: https://github.com/OWASP/ASVS/tree/master/5.0/en
packs: []
topics: [application-security, verification, authentication, security-logging, documentation-requirements, verification-levels]
applicability:
  - MAY APPLY | software-development, software-producer, voluntary-adoption | the chapter "What is the ASVS" defines an application as the software product being developed and leaves the choice of level to the organisation's own risk analysis
  - MAY APPLY | software-development, contractual-requirement, customer-requirement | a contract or customer that names ASVS, or a level of it, is what would carry it to a developer; the standard has no addressees of its own
  - DOES NOT APPEAR RELEVANT | service-provider, network-and-information-security | processes outside the application, such as backups, DNS or CI/CD pipelines, are stated to be out of scope; a requirement that the product itself implements a control reverses this
  - REQUIRES SPECIALIST DETERMINATION | software-development, certification-sought | OWASP states it does not certify vendors, verifiers or software, so what a third-party "ASVS certification" establishes depends on who issued it and on what method
versions:
  - OWASP ASVS 5.0.0 | current | 2025-05 | latest stable version as the repository README states it at status_checked
  - OWASP ASVS 4.0.3 | superseded | 2021 | minor update of 4.0, named in the README; a major release renumbers requirements
supersedes: external:OWASP ASVS 4.0.3
superseded_by:
related_sources: [nist-csf-2-0, external:nist-sp-800-63b, external:owasp-web-security-testing-guide, external:owasp-cheat-sheet-series]
researched: 2026-09-24
research_depth: partial
---

# OWASP Application Security Verification Standard, version 5.0.0

## Source fact

SOURCE FACT. The OWASP Application Security Verification Standard version 5.0.0 is dated May 2025 in the document header `5.0/en/0x00-Header.yaml` of the `OWASP/ASVS` repository, and the repository README names 5.0.0 as the latest stable version. The project is led by three named project leaders supported by a working group, and the README records that 5.0 was released at an OWASP conference in 2025.

SOURCE FACT. The work is licensed under the Creative Commons Attribution-ShareAlike 4.0 International licence, stated in the README and in `LICENSE.md`. Share-alike means that an adaptation of the text is itself to be licensed under the same terms. This is why the catalog records ASVS requirements by number and by our reading, and does not reproduce requirement wording beyond short quotation.

SOURCE FACT. The chapter "What is the ASVS" states that the standard contains around 350 requirements in 17 chapters, each divided into sections. Chapters V1 to V17 run from encoding and sanitisation to WebRTC, with appendices for a glossary, references, cryptography, recommendations and contributors.

SOURCE FACT. The release strategy follows Major.Minor.Patch. A major release is a full reorganisation that may change requirement numbers and requires re-evaluation; a minor release may add or remove requirements with numbering kept; a patch release may only remove or relax requirements, so that "an application that complied with the previous release will comply with the patch release as well".

SOURCE FACT. The chapter "Assessment and Certification" states that OWASP "does not certify any vendors, verifiers, or software", and that a claim of ASVS certification is not endorsed by OWASP.

## Source summary

SOURCE SUMMARY. ASVS defines security requirements for web applications and services. Each requirement is phrased as something to verify, carries a level (1, 2 or 3), and is meant to yield a pass or fail decision. The standard says it contains only requirements and no recommendations as its main condition, and that it states the outcome to achieve without prescribing an implementation or a verification method, which it leaves to the Cheat Sheet Series and the Web Security Testing Guide.

SOURCE SUMMARY. Levels are cumulative and priority-based. Level 1 holds about 20 percent of requirements, level 2 about a further 50 percent, level 3 the rest. The standard does not say what level an application must be at: it says the organisation should analyse its risks and decide, and gives a startup and a bank as contrasting examples.

SOURCE SUMMARY. The standard introduces documentation requirements. Where a control depends on choices specific to an application, the first section of a chapter asks for the decision to be documented, and a related implementation requirement asks for it to be implemented as documented. The standard says verifying that the documentation exists and verifying that the implementation matches are two separate activities. V6.1 and V16.1 are instances: V6.1.1 asks for documentation of how anti-automation controls are configured, and V6.3.1 asks that they be implemented according to that documentation; V16.1.1 asks for an inventory of logging, including how long logs are kept.

SOURCE SUMMARY. A verification report is to include the scope, a summary of every requirement checked, the exceptions noted, and the requirements judged not applicable, which must be noted rather than omitted. The verifier should state which level was attempted, describe the scope by inclusion, and give an opinion on the rationale for excluding requirements. Automated tools alone are stated to be insufficient for certification, and documentation-led or source-led testing is preferred over black-box testing.

## Applicability hints

APPLICABILITY HINT. The trigger is building or maintaining an application and choosing to verify it, or being asked to by a customer. Nothing in the text binds anyone; a contract or a tender that names a level is what does.

APPLICABILITY HINT. The unit of scope is the application, and the standard draws its own boundary: components that serve or modify HTTP traffic may count as part of the application for the controls that depend on them, while backups, DNS and pipeline processes are outside it. A reader whose question is about operations rather than the product is outside the case the standard addresses.

APPLICABILITY HINT. Chapters and sections are meant to be filtered by relevance. A machine-to-machine API has no use for the web frontend chapter; an application with no OAuth or WebRTC can set those chapters aside. The report is expected to say which requirements were judged not applicable and why.

APPLICABILITY HINT. The version matters for any conclusion. A major release renumbers requirements, so a report against 4.0.3 cannot be read against 5.0.0 by requirement number.

## What it asks about

- **Obligation families.** Encoding and sanitisation; validation and business logic; web frontend security; APIs and web services; file handling; authentication; session management; authorisation; self-contained tokens; OAuth and OIDC; cryptography; secure communication; configuration; data protection; secure coding and architecture; security logging and error handling; WebRTC.
- **Distinctions it insists on.** Documentation requirement against implementation requirement, verified separately. Requirement (must) against recommendation, excluded as a main condition. Level chosen by the organisation against a level prescribed by the standard, which it declines to do. The application's own responsibilities against those of external processes. Testable by automation against running an off-the-shelf tool, stated as not equivalent. Security logs against error or performance logs.
- **Actors and responsibilities.** The organisation developing the application, which takes and documents the security decisions; developers, who follow them; the verifier, who states scope, method and exceptions; OWASP, which states it certifies nobody.
- **Decisions it expects.** Which level to pursue. Which chapters and requirements are relevant. How application-specific controls are configured, recorded in the documentation requirements. Which requirements are not applicable, and why.
- **Evidence and records.** The documentation required by each chapter's first section; the logging inventory of V16.1.1; the verification report with scope, requirements checked, exceptions and non-applicable requirements; the verifier's work papers, screenshots, scripts and test logs, which the assessment chapter names as standard practice.
- **Lifecycle and time.** Requirements about time appear inside chapters: V6.2.10 asks that a password stay valid until discovered compromised or rotated by the user, and that periodic rotation not be required; V16.2.2 asks for synchronised time sources and timestamps in UTC or with an explicit offset; V16.1.1 asks how long logs are kept. Re-evaluation after a major or minor release.
- **Review, correction and reassessment.** Re-verification after major and minor releases; the verifier's opinion on excluded requirements; the encouragement to fork the standard for an organisation or a domain.
- **External dependencies.** NIST SP 800-63B, on which much of V6 is stated to be based while not attempting to cover it comprehensively; the OWASP Cheat Sheet Series for implementation; the OWASP Web Security Testing Guide for testing.
- **Assurance implications.** No official certification exists. A verification is only as informative as its stated scope, level, method and exceptions.

## Semantic reading

SEMANTIC READING. Our reading is that the documentation requirement is the clearest external witness this catalog holds for the reconnaissance model's distinction between what is asserted and what is demonstrated. The standard pairs every documentation requirement with an implementation requirement and says the two are verified separately. A model that let the documentation's existence stand in for the implementation would be doing exactly what the standard's structure forbids.

SEMANTIC READING. A level is a decision by the organisation about its own scope, not an imposition. The standard says so twice: it will not state what level an application should be at, and it encourages forks. Our reading is that an applicability derivation over ASVS has the organisation itself as the only settler, which is a different settler from a law's and should be recorded as such.

SEMANTIC READING. The documentation requirements leave parameters open for the application to fill, for instance which anti-automation controls and how they are configured. The implementation requirement is then checked against the filled parameter. That is the same shape as an organisation-defined parameter in a control catalog, and the model needs to hold who filled it and when.

SEMANTIC READING. The verification report must say what was not applicable and must describe scope by inclusion. Our reading is that ASVS already refuses the collapse of not applicable, not checked and passed into one silence, which is the distinction a derived evaluation must keep.

## Assurance questions

ASSURANCE QUESTION. Which ASVS version and level does the project claim to target, who decided the level, and on what documented risk analysis?

ASSURANCE QUESTION. For each chapter's documentation requirement that applies, where is the documented decision, and has anyone verified separately that the implementation matches it?

ASSURANCE QUESTION. Does the latest verification report state its scope by inclusion, list every requirement checked, record the exceptions and name the requirements judged not applicable with a reason?

ASSURANCE QUESTION. If a report was produced against an earlier major version, has anyone mapped its conclusions to 5.0.0 requirement numbers, or is the report being read against a numbering it did not use?

## Specialist questions

SPECIALIST QUESTION. For an application security professional: are the requirements the project marked not applicable genuinely irrelevant to its functionality, or were they excluded because they were hard? Only somebody who knows the application's architecture and threat model can answer.

SPECIALIST QUESTION. For a contracts specialist: where a customer requires "ASVS compliance", which version and level does the contract name, and what does it accept as evidence, given that OWASP issues no certification?

## Terminology

- **requirement.** Used for what must be achieved to satisfy it, and explicitly not for a recommendation. Each requirement is meant to be verifiable with a pass or fail decision. Narrower than a management-system sense of requirement and closer to a verification criterion.
- **verification.** The act of deciding pass or fail for a requirement; the standard does not prescribe the method and names penetration testing, source review and documentation review as possible mechanisms.
- **level.** A cumulative, priority-based band of requirements chosen by the organisation. Not a maturity level and not a certification grade.
- **application.** The software product being developed, into which controls are integrated, with HTTP-handling components included for the controls that depend on them.
- **certification.** Named only to say that OWASP does not certify, and that organisations may offer assurance services without claiming official certification.

## Pack relationships

No pack in `docs/packs/` cites ASVS. The nearest by subject is `zero-trust.md`, which holds security vocabulary without citing any application-security standard, and `requirements-verification.md`, whose distinction between a requirement and its verification ASVS exercises directly.

The catalog holds it because it was requested as one of eight openly available sources used to pressure-test the semantic vocabulary (`docs/normative-sources-as-semantic-models-2026-09-24.md`), and because it is the only source among them whose unit of scope is a software product under development rather than an organisation or a product placed on a market.

## Provenance

Fetched in this session, 2026-09-24, as raw files from the `master` branch of `https://github.com/OWASP/ASVS`:

- `README.md`, for the version, date, licence statement and project leadership.
- `LICENSE.md`, for the licence text, which opens "Attribution-ShareAlike 4.0 International".
- `5.0/en/0x00-Header.yaml`, for the title, version and date.
- `5.0/en/0x03-What-is-the-ASVS.md`, read in full: scope, requirement, documented security decisions, levels, structure, release strategy, flexibility.
- `5.0/en/0x04-Assessment_and_Certification.md`, read in full.
- `5.0/en/0x15-V6-Authentication.md`, read from the start through section V6.3's first requirement.
- `5.0/en/0x25-V16-Security-Logging-and-Error-Handling.md`, read in full.
- The GitHub contents listing of `5.0/en`, for the chapter file names.

Read only as a secondary summary: none.

Prior familiarity, unverified: none relied on.

Attempted and refused or unavailable: nothing was refused. The standard is published as Markdown source; no PDF rendering was consulted, so this entry cannot say whether the published PDF differs from the source files at the same version.

Licence note: the owner decided on 2026-09-24 that ASVS enters this repository by reference and by our semantic interpretation, and that substantial reproduction of requirement wording is avoided for now (`docs/normative-sources-as-semantic-models-2026-09-24.md`, section 16).

## Known gaps

- Chapters V1 to V5, V7 to V15 and V17 were not read; nor were V6.3 onward beyond its first requirement, and the appendices. The chapter list above comes from the file names.
- The requirement count per level was taken from the introduction's percentages and was not counted.
- Whether a 5.0.x patch release has been published after 5.0.0 was checked only against the README at the date above; the repository's tags would establish it.
- The mapping between ASVS 4.0.3 and 5.0.0 requirement numbers, which the project publishes in a chapter for users of 4.0, was not read.
- Type ambiguity. Two readings are defensible. On the first this is a `technical-standard`: it specifies verifiable properties of a product, in requirement form, at a version. On the second it is a `framework`: it is published to be adopted in part, forked, filtered by chapter and levelled by the adopter's own choice, and it certifies nobody. What would settle it is not the document but its use: a contract or a certification scheme that treats it as pass-or-fail criteria makes the first reading operative for that reader.
