---
id: dora-ict-risk-2024-1774
lineage: dora-ict-risk-2024-1774
title: Commission Delegated Regulation (EU) 2024/1774, ICT risk management and simplified framework under DORA
issuer: European Commission
identifier: Commission Delegated Regulation (EU) 2024/1774, CELEX 32024R1774
edition: OJ L 2024/1774, 2024-06-25
status: amended
status_checked: 2026-12-19
type: law-or-regulation
type_confidence: clear
obligation_basis:
  - mandatory-by-law | for covered financial entities according to the framework governing the entity
jurisdiction: [eu-eea]
text_availability: public
url: https://eur-lex.europa.eu/eli/reg_del/2024/1774/oj/eng
packs: []
topics: [security-logging, operational-resilience, incident-investigation]
applicability:
  - MAY APPLY | financial-entity, security-logging, operational-resilience | For financial entities Article 12 addresses logging under the general framework and Article 34(f) covers a separate simplified route
  - MAY APPLY | financial-entity, incident-investigation, records-retention | Article 22(d) links incident evidence to necessity, criticality and an explicit recurrence provision
  - REQUIRES SPECIALIST DETERMINATION | financial-entity, regulator-supervision | DORA Article 16 status changes which risk management provisions govern the entity
versions:
  - Commission Delegated Regulation (EU) 2024/1774 | original | 2024-06-25 | Official Journal publication
  - 32024R1774R(01) | corrigendum | 2025-03-06 | Croatian, OJ L 2025/90206
  - 32024R1774R(02) | corrigendum | 2025-05-15 | OJ L 2025/90420, Article 22(d) cross-reference
supersedes:
superseded_by:
related_sources: [dora-2022-2554, dora-classification-2024-1772]
researched: 2026-12-19
research_depth: partial
---

# Commission Delegated Regulation (EU) 2024/1774, ICT risk management and simplified framework under DORA

## Source fact

SOURCE FACT. Adopted 13 March 2024. The 15 May 2025 correction to Article 22(d) replaces the reference to Article 15 of Regulation 2024/1772 with Article 8(2) of that instrument.

## Source summary

SOURCE SUMMARY. In the general framework Article 12 addresses event selection, detail, retention and handling with regard to purpose, business and security objectives and risk. It covers access and identity, capacity, changes, operations and network traffic. It addresses protection, detecting logging failures and synchronisation against a documented reliable time reference. Article 22(d) concerns all incident evidence for no longer than necessary given the purposes, criticality, recurrence provision and applicable Union retention requirements.

In the simplified framework Article 34(f) still addresses logical and physical access, operations including network traffic and changes. Detail is aligned with purpose and use of the assets. Check Article 33 on privileged, emergency and administrator access.

## Applicability hints

APPLICABILITY HINT. Determine the financial entity category first. A small organisation is not necessarily on the simplified route. A supplier asked for logs can have a contractual question distinct from the entity’s duty.

## What it asks about

- **Actors and responsibilities.** Who is responsible for classifying the entity and detecting recording failures?
- **Evidence and records.** What protects stored and transmitted logs?
- **Lifecycle and time.** What fixes the review history needed for recurring incidents?

## Semantic reading

SEMANTIC READING. A schedule designed only around one incident closing can lose the information needed for a later recurrence review. Preserving every diagnostic detail indefinitely would need a separate justification.

## Assurance questions

ASSURANCE QUESTION. Which evidence shows that clock synchronisation and failure detection worked during the period under review?

ASSURANCE QUESTION. Which items were retained to evaluate recurrence and which other items expired?

## Specialist questions

SPECIALIST QUESTION. For a financial regulation specialist: which framework and which other Union retention rules govern this particular entity and incident?

## Terminology

- **Retention** of incident evidence and configuration of routine logging have different objects.
- **Simplified** identifies a separate framework with its own event coverage.

## Pack relationships

This reading is adjacent to the zero-trust pack where access events are concerned. The financial framework also addresses operational evidence beyond access decisions.

## Provenance

Checked 2026-12-19 against indexed English [Official Journal text](https://eur-lex.europa.eu/eli/reg_del/2024/1774/oj/eng) and EUR-Lex publication data. Articles 12, 22(d), 33 and 34(f). [Croatian correction](https://eur-lex.europa.eu/eli/reg_del/2024/1774/corrigendum/2025-03-06/oj) checked for scope. Compared the [English correction](https://eur-lex.europa.eu/eli/reg_del/2024/1774/corrigendum/2025-05-15/oj) with [Article 8(2)](https://eur-lex.europa.eu/eli/reg_del/2024/1772/oj/eng).

## Known gaps

No sector-by-sector retention schedule or review of all detection mechanisms. The scope of Article 22(d) cannot be carried into Title III without a separate basis.
