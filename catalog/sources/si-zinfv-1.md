---
id: si-zinfv-1
lineage: si-zinfv-1
title: Zakon o informacijski varnosti (ZInfV-1), Slovenia
issuer: National Assembly of the Republic of Slovenia
identifier: ZInfV-1, Uradni list RS 40/25, SOP 2025-01-1571
edition: Act published 4 June 2025
status: current
status_checked: 2026-12-19
type: law-or-regulation
type_confidence: clear
obligation_basis:
  - mandatory-by-law | for covered essential and important entities subject to the applicable chapter and exceptions
jurisdiction: [slovenia]
text_availability: public
url: https://pisrs.si/Pis.web/pregledPredpisa?id=ZAKO8934
packs: []
topics: [security-logging, incident-investigation, security-measures]
applicability:
  - MAY APPLY | slovenia, security-logging | In Slovenia Articles 22(2) point 6 and 24 address monitoring and preservation for covered essential and important entities
  - MAY APPLY | slovenia, critical-or-essential-entity, incident-investigation | Articles 29 and 30 address the reporting of significant incidents to the competent response team
  - REQUIRES SPECIALIST DETERMINATION | slovenia, financial-entity, national-law-dependent | Article 3 excludes specified sectors from particular chapters before any Article 24 location exception is considered
versions:
  - ZInfV-1 | original | 2025-06-04 | UL RS 40/25
supersedes:
superseded_by:
related_sources: [nis2-directive-2022-2555, nis2-implementing-2024-2690, si-zvop-2, dora-2022-2554]
researched: 2026-12-19
research_depth: partial
---

# Zakon o informacijski varnosti (ZInfV-1), Slovenia

## Source fact

SOURCE FACT. The Act entered into force on 19 June 2025. Article 62 distinguishes 18 months for Articles 21–22 measures from one year for specified previously designated entities and public bodies and covered electronic communications operators.

## Source summary

SOURCE SUMMARY. Articles 3 and 6–7 separate exclusions, activity, size-independent cases and classification. For the ordinary Annex 1 or 2 route check at least 50 employees and either turnover or balance sheet total of at least EUR 10 million. Article 3(1) takes specified banking and financial market infrastructure entities out of Chapters IV and IX.

Articles 22(2) point 6 and 24 link risk measures to logs for detection, reconstruction and analysis of incidents and near misses. Article 24(2) includes traffic, creation, alteration or deletion of users and extensions of permissions, access, authentication, privileged activity, critical configuration and security files, security tools, capacity, network device use and access, and starts, stops and interruptions of system services and logging. Paragraph 9 substitutes the EU implementing measure for paragraph 2 on log scope for named providers. Paragraphs 3–4 concern authenticity, integrity, availability, confidentiality, synchronised time sources and at least six months of preservation, with longer storage linked to risk analysis and acceptable risk. Paragraphs 5–8 contain territorial conditions and exceptions, including for designated critical entities and parts of the national security system.

Articles 29–30 distinguish significance from mere occurrence. Immediate warning and notification ordinarily have outer limits of 24 and 72 hours from detection of a significant incident. Check the shorter notification rule for affected trust services.

## Applicability hints

APPLICABILITY HINT. Establish which chapter reaches the entity before deriving a location or time rule. Consider the separate cross-reference from Slovenian personal data law even where the ordinary size test fails.

## What it asks about

- **Actors and responsibilities.** Who operates the service and who detects the incident?
- **Evidence and records.** Can a service interruption be distinguished from an interruption of logging?
- **Lifecycle and time.** Which history was retained and when did the entity detect significance?

## Semantic reading

SEMANTIC READING. The storage horizon, the moment detection starts a reporting clock and the transition period for introducing measures have different subjects. A record of timely submission cannot demonstrate coverage of a past interval.

## Assurance questions

ASSURANCE QUESTION. Which logs from each system can still be retrieved for the relevant interval, with what gaps and time offsets?

ASSURANCE QUESTION. Where was each copy held through recovery and which exception, if any, was relied on?

## Specialist questions

SPECIALIST QUESTION. For Slovenian security counsel: how do classification, chapter exclusions, provider-specific coverage and any cross-reference from ZVOP-2 interact here?

## Terminology

- **Retention** under Article 24(4) is a minimum tied to security logs.
- **Detection** starts a reporting inquiry distinct from the period a log survives.

## Pack relationships

The zero-trust pack distinguishes a grant from its use. A security investigation also asks whether observations of either activity survived. This is a neighbouring source.

## Provenance

Checked 2026-12-19 in Slovenian using [PISRS](https://pisrs.si/Pis.web/pregledPredpisa?id=ZAKO8934), indexed [Official Gazette](https://www.uradni-list.si/glasilo-uradni-list-rs/vsebina/2025-01-1571) passages from Articles 3, 6–7, 22, 24, 29–30 and 62 and the [government commencement notice](https://www.gov.si/novice/2025-06-04-zakon-o-informacijski-varnosti-zinfv-1-objavljen-v-uradnem-listu-republike-slovenije/). Direct Gazette rendering was unreliable. English paraphrase.

## Known gaps

No determination of group size, designation, full territorial exceptions or sector-specific implementing rules. No general deferral of other duties inferred from Article 62.
