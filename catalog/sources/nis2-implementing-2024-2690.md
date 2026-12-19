---
id: nis2-implementing-2024-2690
lineage: nis2-implementing-2024-2690
title: Commission Implementing Regulation (EU) 2024/2690, NIS 2 measures for specified digital and trust services
issuer: European Commission
identifier: Commission Implementing Regulation (EU) 2024/2690, CELEX 32024R2690
edition: OJ L 2024/2690, 2024-10-18
status: amended
status_checked: 2026-12-19
type: law-or-regulation
type_confidence: clear
obligation_basis:
  - mandatory-by-law | within the covered provider categories and NIS 2 perimeter, subject to the qualifications of the particular measure
jurisdiction: [eu-eea]
text_availability: public
url: https://eur-lex.europa.eu/eli/reg_impl/2024/2690/oj/eng
packs: []
topics: [security-logging, managed-services, incident-recurrence, monitoring]
applicability:
  - MAY APPLY | eu-eea, managed-services, security-logging | Articles 1–2 and Annex 3.2 address monitoring and logging by listed providers including managed service and managed security service providers
  - MAY APPLY | eu-eea, cloud-services, security-logging | Cloud computing service providers are listed, while simply consuming a cloud service does not establish that role
  - MAY APPLY | incident-recurrence, eu-eea, managed-services | Article 4 aggregates particular recurring incidents of covered entities using a financial criterion
  - REQUIRES SPECIALIST DETERMINATION | service-provider, national-law-dependent, network-and-information-security | Determine the actual listed service, jurisdiction and interaction with the national implementing regime
versions:
  - Commission Implementing Regulation (EU) 2024/2690 | original | 2024-10-18 | Official Journal publication
  - 32024R2690R(01) | corrigendum | 2025-03-12 | Polish, OJ L 2025/90225
  - 32024R2690R(02) | corrigendum | 2025-04-16 | Swedish, OJ L 2025/90331
  - 32024R2690R(03) | corrigendum | 2026-08-07 | Dutch, OJ L 2026/90675
supersedes:
superseded_by:
related_sources: [nis2-directive-2022-2555, si-zinfv-1, dora-classification-2024-1772]
researched: 2026-12-19
research_depth: partial
---

# Commission Implementing Regulation (EU) 2024/2690, NIS 2 measures for specified digital and trust services

## Source fact

SOURCE FACT. Adopted 17 October 2024 under Directive 2022/2555. The listed categories concern DNS, top-level domain registries, cloud computing, data centres, content delivery networks, managed and managed security services, online marketplaces, search engines, social networking service platforms and trust services.

## Source summary

SOURCE SUMMARY. Article 2(2) calls for comprehensible documentation of reasons when an entity considers a qualified measure inappropriate, inapplicable or infeasible. Annex 3.2.1–4 addresses procedures, tools, automation where feasible, continuous or periodic monitoring, risk-based asset selection, conditional event classes, regular review and appropriate alarms. Sections 3.2.5–7 address a predefined period for keeping and backing up logs, protection against unauthorised access and changes, synchronised time sources where feasible, an inventory, redundancy and availability monitoring independent of the systems monitored. Review procedures and the asset list regularly and after significant incidents.

Article 4 looks for individually non-significant incidents occurring at least twice in six months with the same apparent root cause and collectively meeting Article 3(1)(a)'s financial criterion.

## Applicability hints

APPLICABILITY HINT. Check the listed role before using the Annex. National obligations may independently prescribe a period. A supplier contract can request evidence without turning the customer into a provider.

## What it asks about

- **Actors and responsibilities.** Which service is actually provided and by whom?
- **Evidence and records.** What detects failure of monitoring itself?
- **Lifecycle and time.** How were the review interval and the preservation period chosen?

## Semantic reading

SEMANTIC READING. A six-month window for combining incidents answers a classification question. It supplies no duration for every raw log. To review an incident pattern, it matters whether the organisation can still relate the events and assess their combined impact.

## Assurance questions

ASSURANCE QUESTION. Can the asset list be reconciled with the systems whose logs can be recovered?

ASSURANCE QUESTION. Which independent observation would reveal that the monitoring path failed?

ASSURANCE QUESTION. Where a measure was considered infeasible, which circumstances and reasoning were recorded?

## Specialist questions

SPECIALIST QUESTION. For a security regulator or counsel: is the activity one of the listed services, and which significance and national storage rules also govern it?

## Terminology

- **Retention** in Annex 3.2.5 uses a predefined period.
- **Recurrence** under Article 4 involves a common apparent root cause and collective financial significance.

## Pack relationships

The zero-trust pack concerns access decisions. The Annex raises a different question about maintaining the capability to observe activity. No pack derives duties from this card.

## Provenance

Checked 2026-12-19 against indexed English [Official Journal text](https://eur-lex.europa.eu/eli/reg_impl/2024/2690/oj/eng) and EUR-Lex publication data. Articles 1–4, Annex 3.2. [Document history](https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=OJ%3AL_202402690) and corrigenda [PL](https://eur-lex.europa.eu/eli/reg_impl/2024/2690/corrigendum/2025-03-12/oj), [SV](https://eur-lex.europa.eu/eli/reg_impl/2024/2690/corrigendum/2025-04-16/oj), [NL](https://eur-lex.europa.eu/eli/reg_impl/2024/2690/corrigendum/2026-08-07/oj) for dates and affected languages.

## Known gaps

No comparison of all language versions or review of every service-specific threshold in Articles 5–14. The classification comparison with financial law is editorial.
