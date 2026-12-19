# Source register

Every externally referenced source found in the twenty opinionated packs, researched or not.

A row records a pack citation or a neighbouring source explicitly marked as uncited. It records the citation, who issued or wrote it, the
identifier and edition the pack gave or the catalog holds, which packs cite it, a provisional type,
and either a link to a researched entry or a stated reason there is no entry yet. Entries are the
catalog's depth. This register is its completeness: a source cited by a pack and absent here is a bug,
and a source here without an entry is a known gap with a reason attached to it.

**Presence in this register is not endorsement and not applicability.** A neighbouring source does not establish that a pack relied on it. It does not say the source is good, current, authoritative for any reader, or
applicable to any project. Applicability is decided in an entry, under the four verdicts of
[applicability-model.md](applicability-model.md), and never here.

**The type column is provisional.** Every token comes from [taxonomy.md](taxonomy.md), but where there
is no entry the type was assigned from the citation alone and was not verified against the source. A
type in a row that links to an entry agrees with the entry; a type in a row that does not is a guess
recorded so that a later reader has somewhere to start.

**A few rows are held by the catalog and cited by no pack.** Four packs (`zero-trust.md`,
`risk-management.md`, `public-power-good-administration.md`, `ledger-financial-control.md`) cite no
source at all, and two others allude to instruments they refuse to name. The first research wave wrote
entries for the obvious instruments standing behind those allusions and for a few neighbours of
entries it had written. Those rows say `none` in the cited-by column, with the pack whose silence they
stand next to. They are here because every entry the catalog holds must appear in the register.

**How the gap reasons were assigned.**

- `not researched: interrupted` marks sources the first research wave had planned and never wrote. **As at 2026-09-25 this reason
  holds no rows: every source the first wave planned and never wrote has since been researched, recorded as
  not obtainable, or reclassified.**
  They are identified from the `external:` neighbour references carried in the entries that were
  written, from the clusters those references belong to (the ISA cluster, the RCM cluster), and from
  `legal-evidence-adjudication.md`, whose two neighbours were written while none of its own sources
  were.
- `not researched: low value` marks sources a pack itself treats as marginal: recorded and not
  adopted, named in one terminology row, cited jointly with a work the catalog holds, superseded by a
  held entry, or named without any work being identified.
- `not researched: secondary carrier` marks retrieval routes rather than sources: encyclopaedia
  articles, blog and legal-press summaries, training workbooks, vendor pages, glossaries carrying
  another publication, forum threads, mirrors and book reviews.
- `not researched: out of scope` marks things that are not documents at all: a discipline, a doctrine,
  a school, a method, a counting convention, an architecture alluded to without a publication.

## Lineage of the method

Literature that grounds this repository's own method rather than any pack: executable specifications run against scenarios, and the argument for giving coding agents something to run. Cited by `PHILOSOPHY.md` and `docs/forward-slice-2026-09-17.md`; no pack rests on them, and the catalog holds them so the lineage is recorded rather than remembered.

| source as cited | issuer or author | identifier and edition | cited by | provisional type | entry or gap |
| --- | --- | --- | --- | --- | --- |
| A toolset to support the construction and animation of formal specifications | Ian Morrey, Jawed Siddiqi, Richard Hibberd, Graham Buckberry | Journal of Systems and Software 41(3), 1998; DOI 10.1016/S0164-1212(97)10016-4 | none (the method's lineage) | literature | [entry](sources/morrey-siddiqi-1998-specification-animation.md), partial: publisher metadata only, text paywalled |
| Supporting use case based requirements engineering | Stéphane S. Somé | Information and Software Technology 48(1), 2006; DOI 10.1016/j.infsof.2005.02.006 | none (the method's lineage) | literature | [entry](sources/some-2006-use-case-requirements.md), partial: publisher metadata only, text paywalled |
| Synthesizing Executable Specifications to Improve AI Programming Agents | Naman Jain, doctoral dissertation, UC Berkeley EECS | Technical Report UCB/EECS-2026-158, 15 May 2026 | none (the method's contemporary argument) | literature | [entry](sources/jain-2026-executable-specifications.md), partial: abstract read, body not |

## Data protection and European digital regulation

Sources of the fair-information-practice lineage that `data-protection-purpose-limitation.md` adopts,
its recorded rivals, and the horizontal European digital instruments the catalog holds beside them.

| source as cited | issuer or author | identifier and edition | cited by | provisional type | entry or gap |
| --- | --- | --- | --- | --- | --- |
| U.S. Department of Health, Education and Welfare, Records, Computers and the Rights of Citizens, the Code of Fair Information Practice | U.S. Department of Health, Education and Welfare | 1973 | data-protection-purpose-limitation.md | historical-intellectual-source | [researched](sources/hew-1973-fair-information-practice.md). DHEW Publication No. (OS)73-94, read from the U.S. Department of Justice scan; the five principles and both sets of safeguard requirements. |
| OECD, Guidelines on the Protection of Privacy and Transborder Flows of Personal Data | OECD | 1980, revised 2013 | data-protection-purpose-limitation.md | guidance | [researched](sources/oecd-privacy-guidelines-2013.md). OECD/LEGAL/0188, read in full from the publisher compendium; free and redistributable. Next Council reporting scheduled 2026. |
| Council of Europe, Convention 108 and the amending Protocol CETS 223 (Convention 108+) | Council of Europe | ETS No. 108, 1981; CETS No. 223, 2018 | data-protection-purpose-limitation.md | law-or-regulation | [researched](sources/convention-108-plus-cets-223.md) |
| Article 29 Working Party, Opinion 03/2013 on purpose limitation | Article 29 Data Protection Working Party | WP 203, adopted 2 April 2013 | data-protection-purpose-limitation.md | guidance | [researched](sources/wp29-opinion-03-2013-purpose-limitation.md) |
| Article 29 Working Party, Opinion 05/2014 on anonymisation techniques | Article 29 Data Protection Working Party | WP 216, adopted 10 April 2014 | data-protection-purpose-limitation.md | guidance | [researched](sources/wp29-opinion-05-2014-anonymisation.md) |
| Article 29 Working Party, Opinion 1/2010 on the concepts of controller and processor | Article 29 Data Protection Working Party | WP 169, 2010 | data-protection-purpose-limitation.md | guidance | not researched: low value. The EDPB guidelines that replaced it are held, and the pack cites the two in one bullet. |
| European Data Protection Board, Guidelines 07/2020 on the concepts of controller and processor | European Data Protection Board | Guidelines 07/2020; the pack read the consultation version, the entry holds version 2.1 | data-protection-purpose-limitation.md | guidance | [researched](sources/edpb-guidelines-07-2020-controller-processor.md) |
| NIST Privacy Framework | National Institute of Standards and Technology | Version 1.0, January 2020 | data-protection-purpose-limitation.md | framework | [researched](sources/nist-privacy-framework-1-0.md). Read in full from the publisher, free of charge. Version 1.1 is an initial public draft only, not final as at 2026-09-20. |
| ISO/IEC 29100, privacy framework | ISO/IEC | 2011; second edition 2024 | data-protection-purpose-limitation.md | framework | [researched](sources/iso-iec-29100-2024.md). Second edition, free of charge, CHF 0. The whole of clause 3 read from the publisher browsing platform, all 24 terms. Clauses 4 and 5 are not served there, so the eleven privacy principles remain unread. |
| Helen Nissenbaum, Privacy as Contextual Integrity, and Privacy in Context | Helen Nissenbaum | Washington Law Review, 2004; book, 2010 | data-protection-purpose-limitation.md (named, not used) | literature | not researched: low value. Recorded as the competing tradition; the pack says it influenced no vocabulary row. |
| Stanford Encyclopedia of Philosophy, entry on privacy | Stanford Encyclopedia of Philosophy | online | data-protection-purpose-limitation.md | literature | not researched: secondary carrier. The route to Nissenbaum after the direct fetch failed. |
| Fred Cate, The Failure of Fair Information Practice Principles | Fred Cate | 2006 | data-protection-purpose-limitation.md | literature | not researched: not obtainable. Identity confirmed: a chapter in Consumer Protection in the Age of the "Information Economy", ed. Winn, Routledge 2006, pages 343 to 375, SSRN 1156972. Four routes tried on 2026-09-20 and all refused: the publisher's chapter is sold, the author-affiliated copy answers 403 to every client, the preprint server is behind a bot check that must not be bypassed, and the metadata services rate-limited. No summary was substituted. One standpoint and one negative-space bullet rest on it. |
| Daniel Solove, Privacy Self-Management and the Consent Dilemma | Daniel Solove | Harvard Law Review, 2013 | data-protection-purpose-limitation.md | literature | [researched](sources/solove-2013-privacy-self-management.md). 126 Harv. L. Rev. 1880, read in full from the journal free PDF. |
| Sandra Wachter and Brent Mittelstadt, A Right to Reasonable Inferences | Sandra Wachter and Brent Mittelstadt | Columbia Business Law Review, 2019 | data-protection-purpose-limitation.md | literature | [researched](sources/wachter-mittelstadt-2019-reasonable-inferences.md). 2019 Colum. Bus. L. Rev. 494, from the Oxford research archive. Abstract, Part III and the whole conclusion read; Parts IV to VII not, so the entry is partial. |
| Supervisory-authority guidance on erasure and backups | several supervisory authorities, unnamed | a 2026 coordinated enforcement report, otherwise unidentified | data-protection-purpose-limitation.md | guidance | not researched: low value. The pack names no authority and no document and calls it nothing normative. |
| Property and control theories of privacy (Westin) | Westin | no work identified | data-protection-purpose-limitation.md (named, not used) | literature | not researched: low value. A tradition named as absent; no work identified. |
| Regulation (EU) 2016/679, General Data Protection Regulation | European Parliament and Council | Regulation (EU) 2016/679, text of 27 April 2016 | none (neighbour of data-protection-purpose-limitation.md, which cites the lineage and no law) | law-or-regulation | [researched](sources/gdpr-2016-679.md) |
| Zakon o varstvu osebnih podatkov (ZVOP-2), Slovenia | National Assembly of Slovenia | PISRS ZAKO7959, unofficial consolidated text 2 | none (neighbour of data-protection-purpose-limitation.md) | law-or-regulation | [researched](sources/si-zvop-2.md) |
| Directive 95/46/EC on the protection of individuals with regard to the processing of personal data | European Parliament and Council | Directive 95/46/EC, repealed 25 May 2018 | none (the text the two Working Party opinions in this catalog read) | law-or-regulation | [researched](sources/directive-95-46-ec.md) Superseded, kept because the opinions read its articles and not the Regulation. |
| Regulation (EU) No 910/2014, eIDAS | European Parliament and Council | Regulation (EU) No 910/2014, consolidated to 18 October 2024 | none (neighbour of records-archives-documentary-evidence.md, which names long-term signature validation as unrepresented) | law-or-regulation | [researched](sources/eidas-regulation-910-2014.md) |
| Commission Implementing Regulation (EU) 2025/2531, reference standards and specifications for qualified electronic ledgers | European Commission | OJ L 2025/2531, 2025-12-17 | none (neighbour of records-archives-documentary-evidence.md) | law-or-regulation | [researched](sources/eidas-ledgers-2025-2531.md) |
| Commission Implementing Regulation (EU) 2025/2532, qualified electronic archiving services | European Commission | OJ L 2025/2532, 2025-12-17 | none (neighbour of records-archives-documentary-evidence.md) | law-or-regulation | [researched](sources/eidas-archiving-2025-2532.md) |
| Commission Implementing Regulation (EU) 2025/1946, qualified preservation services for qualified electronic signatures and seals | European Commission | OJ L 2025/1946, 2025-09-30 | none (neighbour of records-archives-documentary-evidence.md) | law-or-regulation | [researched](sources/eidas-preservation-2025-1946.md) |
| Regulation (EU) 2024/1689, Artificial Intelligence Act | European Parliament and Council | Regulation (EU) 2024/1689, consolidated to 27 July 2026 | none (held as a horizontal instrument beside the data-protection pack) | law-or-regulation | [researched](sources/eu-ai-act-2024-1689.md) |

## Security and identity

`zero-trust.md` names no source. Its rows are the discipline and the architecture it alludes to; the
entries beside them are the instruments the first wave researched in that silence.

| source as cited | issuer or author | identifier and edition | cited by | provisional type | entry or gap |
| --- | --- | --- | --- | --- | --- |
| Zero Trust, as the name of the discipline the pack speaks for | not attributed | none given | zero-trust.md | framework | not researched: out of scope. The pack names a discipline and a slogan, not a document. |
| The policy decision point and enforcement point architecture | not attributed | none given | zero-trust.md | framework | not researched: out of scope. An allusion to what the pack calls the vocabulary of one family of architectures. |
| A capability-based system or a purely cryptographic one | not attributed | none given | zero-trust.md (named, not used) | framework | not researched: out of scope. Named as the access-control architectures the pack is not. |
| Least privilege | not attributed | none given | zero-trust.md (named, not used) | guidance | not researched: out of scope. Named as a doctrine the pack declines to answer to. |
| NIST SP 800-207, Zero Trust Architecture | National Institute of Standards and Technology | NIST SP 800-207, August 2020 | none (neighbour of zero-trust.md) | framework | [researched](sources/nist-sp-800-207-zero-trust.md) |
| RFC 6749, The OAuth 2.0 Authorization Framework | Internet Engineering Task Force | RFC 6749, October 2012 | none (neighbour of zero-trust.md) | technical-standard | [researched](sources/rfc-6749-oauth-2-0.md) |
| The NIST Cybersecurity Framework 2.0 | National Institute of Standards and Technology | NIST CSWP 29, version 2.0, 26 February 2024 | none (neighbour of zero-trust.md) | framework | [researched](sources/nist-csf-2-0.md) |
| ISO/IEC 27001:2022, information security management systems, requirements | ISO/IEC | ISO/IEC 27001:2022, third edition, with Amendment 1:2024 | none (neighbour of zero-trust.md) | certifiable-management-system-standard | [researched](sources/iso-iec-27001-2022.md) |
| ISO/IEC 27001:2013, information security management systems, requirements | ISO/IEC | ISO/IEC 27001:2013, second edition, with Cor 1:2014 and Cor 2:2015 | none (predecessor of the 2022 edition) | certifiable-management-system-standard | [researched](sources/iso-iec-27001-2013.md) Superseded, kept because certificates and contracts name it by year. |
| ISO/IEC 27002:2022, information security controls | ISO/IEC | ISO/IEC 27002:2022, third edition | none (neighbour of zero-trust.md) | guidance | [researched](sources/iso-iec-27002-2022.md) |
| ISO/IEC 27017:2026, Information security, cybersecurity and privacy protection, Information security controls based on ISO/IEC 27002 for cloud services | ISO and IEC | second edition, 2026-07 | none (neighbour of zero-trust.md) | guidance | [researched](sources/iso-iec-27017-2026.md) |
| Directive (EU) 2022/2555, NIS 2 | European Parliament and Council | Directive (EU) 2022/2555, 14 December 2022 | none (neighbour of zero-trust.md) | law-or-regulation | [researched](sources/nis2-directive-2022-2555.md) |
| Zakon o informacijski varnosti (ZInfV-1), Slovenia | National Assembly of Slovenia | Act published 4 June 2025 | none (neighbour of zero-trust.md) | law-or-regulation | [researched](sources/si-zinfv-1.md) |
| Commission Implementing Regulation (EU) 2024/2690, NIS 2 measures for specified digital and trust services | European Commission | OJ L 2024/2690, 2024-10-18 | none (neighbour of zero-trust.md) | law-or-regulation | [researched](sources/nis2-implementing-2024-2690.md) |
| Regulation (EU) 2022/2554, DORA | European Parliament and Council | Regulation (EU) 2022/2554, 14 December 2022 | none (neighbour of zero-trust.md) | law-or-regulation | [researched](sources/dora-2022-2554.md) |
| Commission Delegated Regulation (EU) 2024/1774, ICT risk management and simplified framework under DORA | European Commission | OJ L 2024/1774, 2024-06-25 | none (neighbour of zero-trust.md) | law-or-regulation | [researched](sources/dora-ict-risk-2024-1774.md) |
| Commission Delegated Regulation (EU) 2024/1772, classification of ICT incidents under DORA | European Commission | OJ L 2024/1772, 2024-06-25 | none (neighbour of zero-trust.md) | law-or-regulation | [researched](sources/dora-classification-2024-1772.md) |
| Regulation (EU) 2024/2847, Cyber Resilience Act | European Parliament and Council | Regulation (EU) 2024/2847, 23 October 2024 | none (neighbour of zero-trust.md) | law-or-regulation | [researched](sources/cyber-resilience-act-2024-2847.md) |
| OWASP Application Security Verification Standard 5.0.0 | OWASP Foundation, ASVS project | OWASP ASVS 5.0.0, May 2025 | none (requested for docs/normative-sources-as-semantic-models-2026-09-24.md) | technical-standard | [researched](sources/owasp-asvs-5-0-0.md), partial: four of twenty-seven chapter files read. CC BY-SA 4.0; held by reference and reading, not by reproduced wording |
| NIST SP 800-53 Rev. 5, Security and Privacy Controls, release 5.2.0 | National Institute of Standards and Technology | NIST SP 800-53 Rev. 5, release 5.2.0, 27 August 2025 | none (requested for docs/normative-sources-as-semantic-models-2026-09-24.md) | framework | [researched](sources/nist-sp-800-53-r5.md), partial: twelve of 324 base controls read from the OSCAL catalog, with their SP 800-53A objectives |
| NIST SP 800-218, Secure Software Development Framework 1.1 | National Institute of Standards and Technology | NIST SP 800-218, version 1.1, February 2022 | none (neighbour of cyber-resilience-act-2024-2847) | framework | [researched](sources/nist-sp-800-218-ssdf-1-1.md), partial: structure and twelve of forty-two tasks from the CPRT export; the PDF body not read |

## Quality and conformity assessment

The ISO 9000 vocabulary tradition `quality-management-nonconformity.md` adopts, the aerospace and
automotive practice that sharpens it, and the counter-lineages it records.

| source as cited | issuer or author | identifier and edition | cited by | provisional type | entry or gap |
| --- | --- | --- | --- | --- | --- |
| ISO 9000:2015, Quality management systems, Fundamentals and vocabulary | ISO | ISO 9000:2015, fourth edition | audit-assurance.md, measurement-metrology.md, quality-management-nonconformity.md, requirements-verification.md | technical-standard | [researched](sources/iso-9000-2015.md) The quality pack read it through the ISO/TC 176/SC 1 alphabetical listing; metrology and requirements each name it for one contested sense. |
| ISO 9001:2015, clauses 8.7.1, 8.7.2, 10.2 and 8.2.4 | ISO | ISO 9001:2015, fifth edition | quality-management-nonconformity.md | certifiable-management-system-standard | [researched](sources/iso-9001-2015.md) |
| ISO 9001:2026, Quality management systems, Requirements | International Organization for Standardization | sixth edition, 2026-09 | none (neighbour of quality-management-nonconformity.md) | certifiable-management-system-standard | [researched](sources/iso-9001-2026.md) |
| ISO 19011:2018, Guidelines for auditing management systems | ISO | ISO 19011:2018, third edition | audit-assurance.md (named, not used), quality-management-nonconformity.md | guidance | [researched](sources/iso-19011-2018.md) |
| ISO/IEC 17021-1, requirements for bodies certifying management systems | ISO/IEC | ISO/IEC 17021-1:2015, first edition, June 2015 | audit-assurance.md (named, not used) | certifiable-management-system-standard | [researched](sources/iso-iec-17021-1-2015.md) Partial: the publicly available clauses were read from the ISO platform; clauses 4 to 10 are paywalled and were not read. The provisional `technical-standard` in this row was a guess and the entry corrects it. |
| IATF 16949:2016, clauses 10.2.3 and 10.2.6 | IATF | first edition, October 2016, effective 1 January 2017, as altered by Sanctioned Interpretations to November 2025 | quality-management-nonconformity.md | certifiable-management-system-standard | [researched](sources/iatf-16949-2016.md) Partial: the standard is sold and was not obtained; clause 10.2.3 was read in its current text from the issuing body Sanctioned Interpretations, and clause 10.2.6 could not be reached at all. |
| SAE AS9100D clause 8.7, and AS9110 | SAE, for the IAQG | AS9100D revised 2016-09-20; AS9110C dated 2016-11-04 | quality-management-nonconformity.md | certifiable-management-system-standard | [researched](sources/as9100d.md) Partial: both standards are sold and neither was obtained; the published scope and six IAQG dictionary definitions were read, and clause 8.7 was not reached. The entry covers both, as the pack cites them jointly. |
| ISO 13485, on the retention of preventive action | ISO | no edition given by the pack | quality-management-nonconformity.md | certifiable-management-system-standard | not researched: low value. Named in one negative-space bullet, as the contrast to ISO 9001:2015. |
| Fokker Landing Gear B.V., Supplier Quality Requirements WI 8.3-1, Control of Nonconforming Product | Fokker Landing Gear B.V., hosted by GKN Aerospace | WI 8.3-1, Issue 00, 2013 | quality-management-nonconformity.md | technical-standard | not researched: low value. One company's supplier instruction, with no standing beyond its own chain. |
| Eight disciplines problem solving, with the Ford 1987 and MIL-STD-1520 lineage | a Wikipedia article, with ASQ and practitioner summaries | 8D; MIL-STD-1520; Ford, 1987 | quality-management-nonconformity.md | framework | not researched: secondary carrier. The pack read an encyclopaedia article, not the Ford or MIL-STD text. |
| Practitioner forum threads on defect, use-as-is marking and nonconformance | practitioners on forums, unnamed | none | quality-management-nonconformity.md | literature | not researched: secondary carrier. |
| J. M. Juran, Juran's Quality Handbook | J. M. Juran | no edition given | quality-management-nonconformity.md (named, not used) | literature | not researched: low value. Recorded as a tradition the pack does not adopt. |
| P. B. Crosby, Quality is Free | P. B. Crosby | 1979 | quality-management-nonconformity.md | literature | not researched: low value. Cited only in the terminology row for quality. |
| W. E. Deming, Out of the Crisis | W. E. Deming | 1986 | quality-management-nonconformity.md (named, not used) | literature | not researched: low value. Recorded and not adopted, though the pack credits one standpoint to him. |
| Six Sigma DPMO definitions, Motorola lineage | Motorola lineage, unnamed | DPMO | quality-management-nonconformity.md (named, not used) | framework | not researched: out of scope. A counting convention; no document is named. |
| Taguchi's loss function | Taguchi | no work identified | quality-management-nonconformity.md (named, not used) | literature | not researched: out of scope. A method named without a work. |
| Regulation (EU) 2023/1230 on machinery | European Parliament and Council | Regulation (EU) 2023/1230, consolidated to 27 July 2026 | none (held for product conformity assessment beside the quality pack) | law-or-regulation | [researched](sources/machinery-regulation-2023-1230.md) |

## Metrology and measurement

The Uncertainty Approach `measurement-metrology.md` adopts, the Error Approach it records, and the
conformity-assessment machinery around both.

| source as cited | issuer or author | identifier and edition | cited by | provisional type | entry or gap |
| --- | --- | --- | --- | --- | --- |
| JCGM 200:2012, International vocabulary of metrology (VIM), third edition | JCGM | JCGM 200:2012(E/F) | measurement-metrology.md, scientific-evidence-reproducibility.md | technical-standard | [researched](sources/jcgm-200-2012-vim.md) |
| A fourth-edition committee draft of the VIM | JCGM | 2021 committee draft | measurement-metrology.md (named, not used) | technical-standard | not researched: low value. A committee draft the pack records as not consulted. |
| JCGM 100:2008, Guide to the expression of uncertainty in measurement (GUM) | JCGM | JCGM 100:2008 | measurement-metrology.md, statistical-inference.md (named, not used) | technical-standard | [researched](sources/jcgm-100-2008-gum.md) |
| JCGM 101 and JCGM 102, the GUM's supplements | JCGM | JCGM 101; JCGM 102 | measurement-metrology.md (named, not used), statistical-inference.md (named, not used) | technical-standard | not researched: low value. Named as neighbours by both packs; neither models them. |
| JCGM 106:2012, the role of measurement uncertainty in conformity assessment | JCGM | JCGM 106:2012, first edition | measurement-metrology.md | technical-standard | [researched](sources/jcgm-106-2012.md) |
| ISO/IEC 17025:2017, clauses 3.7 and 7.8.6 | ISO/IEC | ISO/IEC 17025:2017, third edition | measurement-metrology.md | certifiable-management-system-standard | [researched](sources/iso-iec-17025-2017.md) |
| ILAC-G8:09/2019, Guidelines on Decision Rules and Statements of Conformity | ILAC | ILAC-G8:09/2019 | measurement-metrology.md | guidance | [researched](sources/ilac-g8-2019.md) |
| ISO 5725, parts 1 to 6, Accuracy (trueness and precision) of measurement methods and results | ISO | 1994, with part 5 published 1998 | measurement-metrology.md | technical-standard | [researched](sources/iso-5725-1994.md) |
| OIML documents on legal metrology | International Organization of Legal Metrology, through its Bureau International de Métrologie Légale; developed by OIML TC 1 Terminology | **OIML V 1:2022 (E/F)**, International vocabulary of terms in legal metrology (VIML), Edition 2022, approved at the 57th CIML meeting in October 2022, **superseding Edition 2013** | measurement-metrology.md (named, not used) | technical-standard | [researched](sources/oiml-v-1-2022.md), depth **partial**: three of seven clauses and the start of the normative annex read in English, four clauses and the whole French column not read. **Identified and the edition settled** — the row said the pack had identified no document. Free from the issuer, no account and no check. **Verification here is defined by its artefact**, a procedure "which results in the affixing of a verification mark and/or issuing of a verification certificate", where the general vocabulary this catalog holds defines it epistemically. **Nearly every term cites its source by clause**, mostly to OIML V 2-200, which is a second declared definitional dependency between held entries in two consecutive items. **The issuer also publishes the standing of its own document classes**, down to expert reports that "do not necessarily represent the views of the OIML". |

## Electrical installations and measurement

No pack cites anything in this section. It was opened on 2026-09-19 by a priority insertion into the
assurance corpus wave: a cluster of electrical installation, measuring-equipment, equipment-safety, power
quality, photovoltaic, EV charging, machinery and lightning-protection standards, requested as a group
because they interlock. Rows arrive here one at a time as each item is completed, and a row appears only
once its entry exists or its blocker is recorded. The cited-by column says `none` throughout, which is the
same convention the other thirty-three uncited rows in this register use.

Almost every document in this cluster is sold, most of them by both the IEC and a CENELEC member body, and
the two publications of the same number are frequently not the same text. Entries here should be read as
records of identity, edition, status and structure rather than as readings of requirements, and each says so
in its own Source fact section.

| source as cited | issuer or author | identifier and edition | cited by | provisional type | entry or gap |
| --- | --- | --- | --- | --- | --- |
| IEC 60364-4-41, protection against electric shock, with its CENELEC harmonization document | IEC; CENELEC | IEC 60364-4-41:2005+AMD1:2017 CSV, edition 5.1; HD 60364-4-41:2017 with A11:2017 and A12:2019 | none | technical-standard | [researched](sources/iec-60364-4-41.md) |
| IEC 60364-5-52, wiring systems, with its CENELEC harmonization document | IEC; CENELEC | IEC 60364-5-52:2009+AMD1:2024 CSV, edition 3.1; HD 60364-5-52:2011 with A11:2017, A12:2022 and A1:2025 | none | technical-standard | [researched](sources/iec-60364-5-52.md) |
| IEC 60364-6, verification, with its CENELEC harmonization document | IEC; CENELEC | IEC 60364-6:2016, edition 2.0, with COR1:2017; HD 60364-6:2016 with A11:2017, A12:2017 and AC:2017-11 | none | technical-standard | [researched](sources/iec-60364-6.md) |
| IEC 60364-7-710, medical locations, with its CENELEC harmonization document | IEC; CENELEC | IEC 60364-7-710:2021, edition 2.0; HD 60364-7-710:2025 with A11:2025 | none | technical-standard | [researched](sources/iec-60364-7-710.md) |
| IEC 60364-7-722, supplies for electric vehicles, with its CENELEC harmonization document | IEC; CENELEC | IEC 60364-7-722:2018, edition 2.0; HD 60364-7-722:2018 | none | technical-standard | [researched](sources/iec-60364-7-722.md) |
| IEC 61557-1, equipment for testing protective measures, general requirements, with its CENELEC adoption | IEC; CENELEC | IEC 61557-1:2019+AMD1:2024 CSV, edition 3.1; EN IEC 61557-1:2021 with A1:2024 | none | harmonised-or-referenced-standard | [researched](sources/iec-61557-1.md) |
| IEC 61557-2, equipment for measuring insulation resistance, with its CENELEC adoption | IEC; CENELEC | IEC 61557-2:2019, edition 3.0; EN IEC 61557-2:2021 | none | harmonised-or-referenced-standard | [researched](sources/iec-61557-2.md) |
| IEC 61557-3, equipment for measuring loop impedance, with its CENELEC adoption | IEC; CENELEC | IEC 61557-3:2019, edition 3.0; EN IEC 61557-3:2022 | none | harmonised-or-referenced-standard | [researched](sources/iec-61557-3.md) |
| IEC 61557-4, equipment for measuring resistance of earth connection and equipotential bonding, with its CENELEC adoption | IEC; CENELEC | IEC 61557-4:2019, edition 3.0; EN IEC 61557-4:2021 | none | harmonised-or-referenced-standard | [researched](sources/iec-61557-4.md) |
| IEC 61557-5, equipment for measuring resistance to earth, with its CENELEC adoption | IEC; CENELEC | IEC 61557-5:2019, edition 3.0; EN IEC 61557-5:2021 | none | harmonised-or-referenced-standard | [researched](sources/iec-61557-5.md) |
| IEC 61557-6, equipment for testing effectiveness of residual current devices, with its CENELEC adoption | IEC; CENELEC | IEC 61557-6:2019, edition 3.0; EN IEC 61557-6:2021 | none | harmonised-or-referenced-standard | [researched](sources/iec-61557-6.md) |
| IEC 61557-7, equipment for testing phase sequence, with its CENELEC adoption | IEC; CENELEC | IEC 61557-7:2019+AMD1:2023 CSV, edition 3.1; EN IEC 61557-7:2022 with A1:2023 | none | harmonised-or-referenced-standard | [researched](sources/iec-61557-7.md) |
| IEC 61557-10, combined measuring equipment, with its CENELEC adoption | IEC; CENELEC | IEC 61557-10:2024, edition 3.0; EN IEC 61557-10:2024 | none | harmonised-or-referenced-standard | [researched](sources/iec-61557-10.md) |
| IEC 61557-11, equipment for testing effectiveness of residual current monitors, with its CENELEC adoption | IEC; CENELEC | IEC 61557-11:2020, edition 2.0; EN IEC 61557-11:2022 | none | harmonised-or-referenced-standard | [researched](sources/iec-61557-11.md) |
| IEC 61557-12, power metering and monitoring devices, with its CENELEC adoption | IEC; CENELEC | IEC 61557-12:2018+AMD1:2021 CSV, edition 2.1; EN IEC 61557-12:2022 with A1:2022 and AC:2022-09 | none | harmonised-or-referenced-standard | [researched](sources/iec-61557-12.md) |
| IEC 61557-14, equipment for testing the safety of electrical equipment of machinery, with its CENELEC adoption | IEC; CENELEC | IEC 61557-14:2023, edition 2.0; EN IEC 61557-14:2024 | none | harmonised-or-referenced-standard | [researched](sources/iec-61557-14.md) |
| IEC 61557-16, equipment for testing protective measures of electrical and medical electrical equipment, with its CENELEC adoption | IEC; CENELEC | IEC 61557-16:2023, edition 2.0; EN IEC 61557-16:2024 | none | harmonised-or-referenced-standard | [researched](sources/iec-61557-16.md) |
| EN 50678, verifying protective measures of electrical equipment after repair | CENELEC | EN 50678:2020 with AC:2021-04 | none | technical-standard | [researched](sources/en-50678-2020.md) |
| EN 50699, recurrent tests of electrical equipment | CENELEC | EN 50699:2020 | none | technical-standard | [researched](sources/en-50699-2020.md) |
| IEC 60335-1, household and similar electrical appliances, safety, general requirements, with its CENELEC adoptions | IEC; CENELEC | IEC 60335-1:2020+AMD1:2025 CSV, edition 6.1; EN IEC 60335-1:2023 with A11:2023 | none | harmonised-or-referenced-standard | [researched](sources/iec-60335-1.md) |
| IEC 60598-1, luminaires, general requirements and tests, with its CENELEC adoption | IEC; CENELEC | IEC 60598-1:2024, edition 10.0; EN IEC 60598-1:2024 with A11:2024 | none | harmonised-or-referenced-standard | [researched](sources/iec-60598-1.md) |
| IEC 62368-1, audio/video, information and communication technology equipment, safety requirements, with its CENELEC adoption | IEC; CENELEC | IEC 62368-1:2023, edition 4.0; EN IEC 62368-1:2024 with A11:2024 | none | harmonised-or-referenced-standard | [researched](sources/iec-62368-1.md) |
| IEC 60974-4, arc welding equipment, periodic inspection and testing, with its CENELEC adoption | IEC; CENELEC | IEC 60974-4:2025, edition 4.0; EN IEC 60974-4:2025 | none | technical-standard | [researched](sources/iec-60974-4.md) |
| IEC 62353, recurrent test and test after repair of medical electrical equipment, with its CENELEC adoption | IEC; CENELEC | IEC 62353:2014, edition 2.0; EN 62353:2014 | none | technical-standard | [researched](sources/iec-62353-2014.md) |
| IEC 60601-1, medical electrical equipment, general requirements for basic safety and essential performance, with its CENELEC adoption | IEC; CENELEC | IEC 60601-1:2005+AMD1:2012+AMD2:2020 CSV, edition 3.2; EN 60601-1:2006 with A1:2013, A12:2014, A2:2021 and A13:2024 | none | harmonised-or-referenced-standard | [researched](sources/iec-60601-1.md) |
| IEC 61000-4-30, power quality measurement methods, with its CENELEC adoption | IEC; CENELEC | IEC 61000-4-30:2025, edition 4.0, with COR1:2026; EN IEC 61000-4-30:2025 with AC:2026-08 | none | technical-standard | [researched](sources/iec-61000-4-30.md) |
| IEC 61000-4-15, flickermeter, functional and design specifications, with its CENELEC adoption | IEC; CENELEC | IEC 61000-4-15:2010, edition 2.0, with COR1:2012 and ISH1:2017; EN 61000-4-15:2011 | none | technical-standard | [researched](sources/iec-61000-4-15.md) |
| IEC 62586-1, power quality instruments, with its CENELEC adoption | IEC; CENELEC | IEC 62586-1:2017, edition 2.0; EN 62586-1:2017 | none | technical-standard | [researched](sources/iec-62586-1.md) |
| IEC 62586-2, functional tests and uncertainty requirements for power quality instruments, with its CENELEC adoption | IEC; CENELEC | IEC 62586-2:2017+AMD1:2021 CSV, edition 2.1; EN 62586-2:2017 with A1:2021 and AC:2018-09 | none | technical-standard | [researched](sources/iec-62586-2.md) |
| EN 50160, voltage characteristics of electricity supplied by public electricity networks | CENELEC | EN 50160:2022 with A1:2025 | none | technical-standard | [researched](sources/en-50160-2022.md) |
| IEEE 1459, definitions for the measurement of electric power quantities | IEEE | IEEE Std 1459-2025 with its correction sheet of 2025-06-06 | none | technical-standard | [researched](sources/ieee-1459-2025.md) |
| IEEE 519, harmonic control in electric power systems | IEEE | IEEE Std 519-2022 | none | technical-standard | [researched](sources/ieee-519-2022.md) |
| IEC 60364-7-712, solar photovoltaic power supply installations, with its CENELEC harmonization document | IEC; CENELEC | IEC 60364-7-712:2025, edition 3.0; HD 60364-7-712:2016 | none | technical-standard | [researched](sources/iec-60364-7-712.md) |
| IEC 62446-1, photovoltaic systems, documentation, commissioning tests and inspection, with its CENELEC adoption | IEC; CENELEC | IEC 62446-1:2016+AMD1:2018 CSV, edition 1.1; EN 62446-1:2016 with A1:2018 | none | technical-standard | [researched](sources/iec-62446-1.md) |
| IEC 62446-2, maintenance of grid connected photovoltaic systems, with its CENELEC adoption | IEC; CENELEC | IEC 62446-2:2020, edition 1.0; EN IEC 62446-2:2020 | none | technical-standard | [researched](sources/iec-62446-2.md) |
| IEC 61829, on-site measurement of photovoltaic array current-voltage characteristics, with its CENELEC adoption | IEC; CENELEC | IEC 61829:2015, edition 2.0; EN 61829:2016 | none | technical-standard | [researched](sources/iec-61829-2015.md) |
| IEC 60891, temperature and irradiance corrections to measured photovoltaic I-V characteristics, with its CENELEC adoption | IEC; CENELEC | IEC 60891:2021, edition 3.0, with COR1:2024; EN IEC 60891:2021 with AC:2024-11 | none | technical-standard | [researched](sources/iec-60891-2021.md) |
| IEC 61851-1, electric vehicle conductive charging system, general requirements, with its CENELEC adoption | IEC; CENELEC | IEC 61851-1:2017, edition 3.0, with COR1:2023; EN IEC 61851-1:2019 with AC:2023-12 | none | technical-standard | [researched](sources/iec-61851-1.md) |
| IEC 62752, in-cable control and protection device for mode 2 charging, with its CENELEC adoption | IEC; CENELEC | IEC 62752:2024, edition 2.0; EN IEC 62752:2024 | none | technical-standard | [researched](sources/iec-62752-2024.md) |
| IEC 62955, residual direct current detecting device for mode 3 charging, with its CENELEC adoption | IEC; CENELEC | IEC 62955:2018, edition 1.0; EN 62955:2018 | none | technical-standard | [researched](sources/iec-62955-2018.md) |
| IEC 60204-1, safety of machinery, electrical equipment of machines, with its CENELEC adoption | IEC; CENELEC | IEC 60204-1:2016+AMD1:2021 CSV, edition 6.1; EN 60204-1:2018 with A1:2025 | none | harmonised-or-referenced-standard | [researched](sources/iec-60204-1.md) |
| IEC 62305-3, protection against lightning, physical damage to structures and life hazard, with its CENELEC adoption | IEC; CENELEC | IEC 62305-3:2024, edition 3.0; EN IEC 62305-3:2024 | none | technical-standard | [researched](sources/iec-62305-3.md) |
| Referencing of CENELEC Standards under the Frankfurt Agreement | CENELEC | approved through decision D159/013 of 2018-05-30 | none | guidance | [researched](sources/cenelec-frankfurt-referencing-2018.md) |

## Safety and incident investigation

The systems standpoint `safety-incident-learning.md` adopts, the single-cause tradition it records,
and the methods `safety-incident-investigation.md` names in order to prescribe none of them.

| source as cited | issuer or author | identifier and edition | cited by | provisional type | entry or gap |
| --- | --- | --- | --- | --- | --- |
| ISO 45001:2018, clause 3 definitions | ISO | ISO 45001:2018, first edition, with Amd 1:2024 | safety-incident-learning.md | certifiable-management-system-standard | [researched](sources/iso-45001-2018.md) |
| OHSAS 18001:2007, occupational health and safety assessment series | BSI and the OHSAS Project Group | OHSAS 18001:2007 | none (predecessor of ISO 45001:2018) | certifiable-management-system-standard | [researched](sources/ohsas-18001-2007.md) Withdrawn, kept because certification to it was valid until the migration deadline. |
| ICAO Annex 13, Aircraft Accident and Incident Investigation | ICAO | Annex 13, thirteenth edition, July 2024 | safety-incident-learning.md | law-or-regulation | [researched](sources/icao-annex-13.md) |
| The United States National Transportation Safety Board's probable cause practice | United States National Transportation Safety Board | no document identified | safety-incident-learning.md | guidance | not researched: low value. The pack records a practice described in secondary analyses, not a document. |
| The Canadian board's findings as to causes and contributing factors | the Canadian board, not further named | no document identified | safety-incident-learning.md | guidance | not researched: low value. The pack names neither the board nor a document. |
| J. Reason, Human Error | J. Reason | 1990 | safety-incident-learning.md | literature | not researched: low value. Cited in one bullet with Managing the Risks, which is held. |
| J. Reason, Managing the Risks of Organizational Accidents | J. Reason | first edition, 1997 | safety-incident-learning.md | literature | [researched](sources/reason-managing-risks-1997.md) |
| S. Dekker, The Field Guide to Understanding Human Error | S. Dekker | third edition, 2014 | safety-incident-learning.md | literature | [researched](sources/dekker-field-guide-2014.md) |
| N. G. Leveson, CAST Handbook, How to Learn More from Incidents and Accidents | N. G. Leveson | 2019 | safety-incident-learning.md | literature | [researched](sources/leveson-cast-2019.md) |
| N. G. Leveson, Engineering a Safer World | N. G. Leveson | 2011 | safety-incident-learning.md | literature | not researched: low value. Cited in one bullet with the CAST Handbook, which is held. |
| E. Hollnagel, Safety-I and Safety-II | Erik Hollnagel | Safety-I and Safety-II: The Past and Future of Safety Management, 2014, with a 2018 printing; Taylor and Francis / CRC Press | safety-incident-learning.md (named, not used) | literature | **not researched: not obtainable** (2026-09-25). Sold by its publisher; the bibliographic record reports **no electronic access** for either printing. **But the free neighbour was found and is now held**: EUROCONTROL's own white paper of September 2013, written by this author with three co-authors and published on the agency's public repository, states the Safety-I and Safety-II definitions, the comparison table and the Work-As-Imagined against Work-As-Done distinction in full. See the row below. **How much of the book the white paper represents is not established and the white paper does not claim to be a summary of it.** |
| EUROCONTROL, From Safety-I to Safety-II: A White Paper | EUROCONTROL, Network Manager, DNM Safety; written by Erik Hollnagel and Jörg Leonhardt with Tony Licu and Steven Shorrock | September 2013; no document number, dated from the file's own production metadata | safety-incident-learning.md (named, not used) | guidance | [researched](sources/eurocontrol-safety-i-safety-ii-2013.md). **A new row, added 2026-09-25 as the free neighbour of the unobtainable Hollnagel book**, on the pattern used three times in tradition 7. Free of charge from the issuing agency, no account and no check; **read in full**. The pack records Safety-II in negative space as an unrepresented neighbour and adopts no fable from it, so **the catalog now holds a source its own pack deliberately excludes**, which is the point of writing it. Note for citation: **the repository's record page credits the author as "EUROCONTROL" and loses all four names.** |
| D. Marx, Patient Safety and the "Just Culture" | David Marx, JD, David Marx Consulting, in support of Columbia University; published by the Trustees of Columbia University under NIH grant R01 HL53772 | dated 17 April 2001; no report number; produced for the Medical Event Reporting System for Transfusion Medicine | safety-incident-learning.md (named, not used) | guidance | [researched](sources/marx-just-culture-2001.md), **read in full**. Located through a federal patient-safety index and retrieved from a **United States state government agency's site**. **The right to use it comes from the document, not from the host**: its copyright page permits reproduction in whole or in part for noncommercial use on condition that a stated attribution line appears, and the entry reproduces that line. The notice was read before the text was used, **the same order followed for ISO 21502 on the same day, with the opposite answer**. **A pack correction**: the pack cites this document for a human error / at-risk behaviour / reckless behaviour distinction it does not draw — **this document has four categories and says "negligence" where the pack says at-risk behaviour; "at-risk" appears once, undefined, against fifty-eight occurrences of "negligen-".** |
| H. W. Heinrich's accident triangle | H. W. Heinrich | 1931 | safety-incident-learning.md (named, not used) | historical-intellectual-source | not researched: low value. Deliberately excluded and recorded in negative space. |
| F. Manuele, critique of the accident triangle | F. Manuele | 2011 | safety-incident-learning.md (named, not used) | literature | not researched: low value. Cited only as the critique accompanying Heinrich. |
| Swiss cheese, as a causal model | not attributed | none | safety-incident-investigation.md (named, not used) | framework | not researched: out of scope. A model named in order to be not assumed. |
| Bow-tie, as a causal model and method | not attributed | none | safety-incident-investigation.md (named, not used) | framework | not researched: out of scope. |
| Systems-theoretic causal models, and systems-safety traditions | not attributed | none | safety-incident-investigation.md (named, not used) | framework | not researched: out of scope. |
| Five whys | not attributed | none | safety-incident-investigation.md (named, not used) | framework | not researched: out of scope. |
| Fault tree | not attributed | none | safety-incident-investigation.md (named, not used) | framework | not researched: out of scope. |
| What "just culture" requires | not attributed | none | safety-incident-investigation.md (named, not used) | framework | not researched: out of scope. Named in negative space as a framework the pack declines to apply. |
| Regulation (EU) No 996/2010 on the investigation and prevention of accidents and incidents in civil aviation | European Parliament and Council | Regulation (EU) No 996/2010, consolidated to 19 May 2024 | none (neighbour of the ICAO Annex 13 entry) | law-or-regulation | [researched](sources/eu-regulation-996-2010-aviation-occurrences.md) |

## Reliability and maintenance

All from `reliability-maintenance.md`: the IEC event and state vocabulary it adopts as ISO 14224
carries it, the RCM tradition it adopts for what failure means, and the traditions it disputes.

| source as cited | issuer or author | identifier and edition | cited by | provisional type | entry or gap |
| --- | --- | --- | --- | --- | --- |
| IEC 60050-192:2015, International Electrotechnical Vocabulary, Part 192, Dependability | IEC | IEC 60050-192:2015, first edition, amended by AMD1:2016 | reliability-maintenance.md | technical-standard | [researched](sources/iec-60050-192-2015.md) |
| A Czech bilingual terminology dictionary carrying the ČSN adoption of IEC 60050-192 | not named | entries 192-03-01, 192-03-02, 192-03-17, 192-06-06 | reliability-maintenance.md | technical-standard | not researched: secondary carrier. One of the two routes to IEC 60050-192 after the vocabulary site refused the session. |
| ISO 14224:2016, clause 3, definitions 3.1 to 3.45 | ISO | ISO 14224:2016, third edition, corrected version 2016-10 | reliability-maintenance.md | technical-standard | [researched](sources/iso-14224-2016.md) |
| ISO 13381-1, Prognostics, Part 1, General guidelines and requirements | ISO | ISO 13381-1:2025, third edition; the 2015 edition the pack read is withdrawn | reliability-maintenance.md | technical-standard | [researched](sources/iso-13381-1-2025.md) |
| ISO 13372:2012, Condition monitoring and diagnostics of machines, Vocabulary | ISO | ISO 13372:2012, second edition, confirmed 2023 | reliability-maintenance.md | technical-standard | [researched](sources/iso-13372-2012.md) |
| SAE JA1012:2002, A Guide to the Reliability-Centered Maintenance Standard | SAE | the pack read JA1012_200201; the current revision is JA1012_201108 of 2011-08-21, and a further revision is listed by the publisher as work in progress | reliability-maintenance.md | guidance | [researched](sources/sae-ja1012.md) Partial: the guide is sold and was not read at any edition; the publisher scope, rationale and edition history were. Entered as `sae-ja1012` rather than the planned `sae-ja1012-2002`, because the catalog describes the lineage and not the edition the pack read. |
| SAE JA1011:1999, Evaluation Criteria for RCM Processes | SAE | three revisions: 1999-08-01, 2009-08-25 and the current JA1011_202411 of 2024-11-05 | reliability-maintenance.md | technical-standard | [researched](sources/sae-ja1011.md) Partial: the standard is sold and was not read; the publisher scope sentence, rationale and edition history were. The criteria are expected to be reached through JA1012, the next item. |
| Nowlan, F. S. and Heap, H. F., Reliability-Centered Maintenance | F. S. Nowlan and H. F. Heap, United Airlines, for the Office of the Assistant Secretary of Defense | AD-A066579, report dated 29 December 1978 | reliability-maintenance.md | historical-intellectual-source | [researched](sources/nowlan-heap-1978.md) Read in full for Part One and the glossary; a United States Government work approved for public release, and the first source of this tradition the catalog could read. |
| Moubray, J., Reliability-centred Maintenance (RCM II) | J. Moubray | second edition, 1997 | reliability-maintenance.md | literature | not researched: low value. Used only as JA1012 restates it. |
| EN 13306:2017, Maintenance, Maintenance terminology | CEN, technical committee CEN/TC 319 | EN 13306:2017, approved 16 July 2017, published 29 November 2017, replacing EN 13306:2010 | reliability-maintenance.md | technical-standard | [researched](sources/en-13306-2017.md) Partial: the standard is sold and no definition was read; the scope, the full clause and annex structure, the committee, the status and eight identical national adoptions were. |
| A maintenance manual quoting EN 13306 | not named | none | reliability-maintenance.md | literature | not researched: secondary carrier. The route to EN 13306. |
| NASA Reliability-Centered Maintenance Guide for Facilities and Collateral Equipment | NASA | 2008 | reliability-maintenance.md | guidance | not researched: low value. Used as evidence of terminological disagreement and for one definition. |
| ISO 55000:2024, Asset management, Vocabulary, overview and principles | ISO | ISO 55000:2024 | reliability-maintenance.md (named, not used) | technical-standard | [researched](sources/iso-55000-2024.md) |
| Ascher and Feingold, repairable-systems theory | Ascher and Feingold | 1984 | reliability-maintenance.md | literature | not researched: low value. Prior familiarity only; no source was fetched. |
| Brown and Proschan, on imperfect repair | Brown and Proschan | 1983 | reliability-maintenance.md | literature | not researched: low value. Cited in the same bullet as Ascher and Feingold. |
| Kijima, on virtual age | Kijima | 1989 | reliability-maintenance.md | literature | not researched: low value. Cited in the same bullet. |
| ISO 20815 | ISO | no edition given | reliability-maintenance.md | technical-standard | not researched: low value. Reached through a note in ISO 14224, for one terminology point. |
| ISO 26262, functional safety | ISO | no edition given | reliability-maintenance.md (named, not used) | technical-standard | not researched: low value. Named as a fourth sense of fault, which the pack does not take. |
| IEC 61508, functional safety | IEC | IEC 61508-1:2010 to 61508-7:2010, second edition | reliability-maintenance.md (named, not used) | technical-standard | [researched](sources/iec-61508-2010.md) |
| API 580 and API 581, risk-based inspection | API | no editions given | reliability-maintenance.md (named, not used) | technical-standard | not researched: low value. Listed among traditions not represented. |
| EN 50126, rail RAMS | CENELEC | no edition given | reliability-maintenance.md (named, not used) | technical-standard | not researched: low value. Listed among traditions not represented. |
| MIL-STD-1629A, military FMECA | United States Department of Defense | MIL-STD-1629A | reliability-maintenance.md (named, not used) | technical-standard | not researched: low value. Listed among traditions not represented. |

## Records, archives and evidence

Two packs sit here. `records-archives-documentary-evidence.md` adopts the archival and diplomatic
tradition; `legal-evidence-adjudication.md` adopts a blended international-tribunal reading. Nothing
of the second was researched, and the reason is stated in every row.

| source as cited | issuer or author | identifier and edition | cited by | provisional type | entry or gap |
| --- | --- | --- | --- | --- | --- |
| ISO 15489-1:2016, Records management, Part 1, Concepts and principles | ISO | ISO 15489-1:2016, second edition | records-archives-documentary-evidence.md | technical-standard | [researched](sources/iso-15489-1-2016.md) |
| Zakon o varstvu dokumentarnega in arhivskega gradiva ter arhivih (ZVDAGA), Slovenia | National Assembly of Slovenia | PISRS ZAKO4284, unofficial consolidated text 2 | none (neighbour of records-archives-documentary-evidence.md) | law-or-regulation | [researched](sources/si-zvdaga.md) |
| DCC briefing paper | Digital Curation Centre | none | records-archives-documentary-evidence.md | guidance | not researched: secondary carrier. One of two routes to ISO 15489-1 after the preview could not be read. |
| CASRAI guide | CASRAI | none | records-archives-documentary-evidence.md | guidance | not researched: secondary carrier. The second route to ISO 15489-1. |
| ISO 23081-1:2017, Metadata for records, Part 1, Principles | ISO | ISO 23081-1:2017 | records-archives-documentary-evidence.md | technical-standard | [researched](sources/iso-23081-1-2017.md). Second edition, confirmed 2023. The browsing platform served the contents, front matter and terms 3.1 to 3.10 only; clauses 4 to 9 not read, so the entry is partial. |
| InterPARES 1, Authenticity Task Force, Requirements for Assessing and Maintaining the Authenticity of Electronic Records | InterPARES 1, Authenticity Task Force | benchmark requirements A.1 to A.8, baseline B.1 to B.3, March 2002 | records-archives-documentary-evidence.md | literature | [researched](sources/interpares-project.md) |
| InterPARES Trust terminology database, entries record and authenticity | InterPARES Trust | online | records-archives-documentary-evidence.md | literature | not researched: low value. A later product of the project whose entry is held. |
| MacNeil, on the distinction between reliability and authenticity | MacNeil | no work identified | records-archives-documentary-evidence.md | literature | not researched: low value. Reached through the InterPARES Trust database; no work identified. |
| Duranti, L., Diplomatics, New Uses for an Old Science | Luciana Duranti | Archivaria 28 to 33, 1989 to 1992 | records-archives-documentary-evidence.md | literature | [researched](sources/duranti-diplomatics-1989-1992.md). **The row previously said "Part V on copies"; it is Part I, Archivaria 28, pages 19 to 21.** Part V, which is about the elements of documentary form, was read in full; Part I in the passages on originality and copies; Part IV sampled. Parts II, III and VI not read. The Archivaria files are open and carry a text layer, against the pack note that its fetch was image-only. |
| Duranti, L., The Archival Bond | Luciana Duranti | Archives and Museum Informatics 11, 1997 | records-archives-documentary-evidence.md | literature | [researched](sources/duranti-guercio-1997-archival-bond.md) **by way of a different document, and the entry says so.** The journal article is behind a commercial publisher and was not obtained; what was read in full is the Duranti and Guercio statement to the 1997 Electronic Records Meeting, free from the same publisher, which carries the archival bond doctrine entire. No substitution was made silently. |
| Cencetti's vincolo archivistico | Cencetti | no work identified | records-archives-documentary-evidence.md | historical-intellectual-source | not researched: low value. Named beside Duranti; no work identified. |
| Society of American Archivists, Dictionary of Archives Terminology | Society of American Archivists | online, twenty-four entries cited | records-archives-documentary-evidence.md | guidance | [researched](sources/saa-dictionary-archives-terminology.md). Free and public. The same twenty-four entries the pack names were read and its rows checked against them; four check out exactly, two are the pack sharpening other sources, and `appraisal` is wider in the pack than in the dictionary. Partial: the rest of the dictionary was not read. |
| Mason, S. and Seng, D. (eds), Electronic Evidence and Electronic Signatures, chapter 6 | Stephen Mason and Daniel Seng, University of London Press | fifth edition, 2021, open access | records-archives-documentary-evidence.md | literature | [researched](sources/mason-seng-electronic-evidence-5th-ch6.md). Open access, CC BY-NC-ND. **Chapter 6 is by Luciana Duranti and Allison Stanfield, not by the editors**, and the authentication definition the pack quotes is InterPARES, quoted in its footnote 2. Opening, admissibility and the identity, integrity, reliability and accuracy sections read; about half the chapter not, so the entry is partial. |
| ISO 14721:2012, CCSDS 650.0-M-2, Reference Model for an Open Archival Information System | ISO, from CCSDS | ISO 14721:2012, second edition | records-archives-documentary-evidence.md | technical-standard | [researched](sources/iso-14721-oais-2012.md) |
| Digital Preservation Coalition, Digital Preservation Handbook glossary | Digital Preservation Coalition | online | records-archives-documentary-evidence.md | guidance | not researched: secondary carrier. A glossary carrying the migration and fixity vocabulary. |
| The National Archives (UK), What is digital continuity? | The National Archives (UK) | online | records-archives-documentary-evidence.md | guidance | not researched: low value. The pack says it influenced the usability side of the standpoint and otherwise little. |
| BS 10008-1:2020, Evidential weight and legal admissibility of electronic information | BSI | BS 10008-1:2020, formerly BS 10008:2014 | records-archives-documentary-evidence.md | technical-standard | not researched: low value. Recorded as a jurisdiction-flavoured tradition, not as normative. |
| A legal-press article (Pinsent Masons) | Pinsent Masons | none | records-archives-documentary-evidence.md | literature | not researched: secondary carrier. The route to BS 10008. |
| Records continuum model (Upward, McKemmish) | Frank Upward and Sue McKemmish | no work identified | records-archives-documentary-evidence.md (named, not used) | literature | not researched: low value. A school the pack silences; no work identified. |
| Civil-law versus common-law notarial authentication | not attributed | none | records-archives-documentary-evidence.md | law-or-regulation | not researched: out of scope. Two legal traditions reached through search summaries; no document. |
| ISO 16175-1, functional requirements for software that manages digital records | ISO | ISO 16175-1:2020, second edition | records-archives-documentary-evidence.md | technical-standard | [researched](sources/iso-16175-1-2020.md). **Split out of a row the pack cited jointly with MoReq2010 for rendition and component vocabulary.** The current edition defines no terms at all: clause 3 adopts ISO 30300 entire. Any vocabulary the pack took from ISO 16175 came from the withdrawn 2010 and 2011 parts. Clauses 4 to 7 not read, so the entry is partial. |
| MoReq2010, Volume 1, Core Services and Plug-in Modules | DLM Forum Foundation | version 1.1, 2011 | records-archives-documentary-evidence.md | technical-standard | [researched](sources/moreq2010-v1-1.md). Free and reproducible non-commercially. **The component vocabulary is there and is richer than the row claimed; the word "rendition" does not occur in Volume 1 at all.** Requirements, glossary, information model and plug-in modules not read, so the entry is partial. |
| Schellenberg's evidential value | Schellenberg | no work identified | records-archives-documentary-evidence.md | historical-intellectual-source | not researched: low value. Reached through the SAA dictionary; no work identified. |
| Jenkinson | Jenkinson | no work identified | records-archives-documentary-evidence.md | historical-intellectual-source | not researched: low value. Reached through the SAA dictionary; no work identified. |
| Postcustodial and postmodern archival theory (Cook, Ketelaar) | Terry Cook and Eric Ketelaar | no work identified | records-archives-documentary-evidence.md (named, not used) | literature | not researched: low value. A school the pack silences; no work identified. |
| Trustworthy digital repository audit (ISO 16363) | ISO, from CCSDS | ISO 16363:2012, first edition | records-archives-documentary-evidence.md (named, not used) | certifiable-management-system-standard | [researched](sources/iso-16363-2012.md) |
| The rules of evidence of any particular jurisdiction | not attributed | none | records-archives-documentary-evidence.md (named, not used) | law-or-regulation | not researched: out of scope. Named as a whole field the pack does not represent. |
| United States Federal Rules of Evidence, with advisory committee notes | United States | Rules 104, 201, 301, 401, 403, 702 as amended 2023, 801, 803, 901; read at the text as amended to **1 December 2025** | legal-evidence-adjudication.md | law-or-regulation | [researched](sources/us-federal-rules-of-evidence.md). Free from the United States Government in two carriers, because the committee print has no notes and the United States Code has them; both were used and every quotation says which. **All nine rules read in full**, with rule 402 and with the notes to 401, 402, 301 and the 2023 amendment to 702. The other fifty-nine rules were not read. The pack's attribution of principle 2 to the rule 401 note is confirmed against the primary text. **Rule 801 is amended with effect from 1 December 2026, in the limb fable 5 turns on, and rules 104 and 902 are proposed for 2028.** |
| Rome Statute of the International Criminal Court | adopted by the United Nations Diplomatic Conference; the Secretary-General is depositary | Articles 66, 69, 74, 81, 84; adopted 17 July 1998, in force 1 July 2002, UNTS vol. 2187 p. 3, No. 38544 | legal-evidence-adjudication.md | law-or-regulation | [researched](sources/rome-statute-icc.md). Free from both the Court and the depositary. **The ICC publication is an informal consolidated version and says so, so all five articles were compared word by word against the depositary's certified true copy**; articles 66 and 74 matched exactly and the other three differed only where the scan of the authentic copy misread a character. All four pack attributions confirmed. The other 123 articles, the Rules of Procedure and Evidence and the case law were not read. |
| ICC Rules of Procedure and Evidence | Assembly of States Parties to the Rome Statute | Rules 63, 64, 68, 69 and 69 bis; adopted 2002 as ICC-ASP/1/3 part II.A, read in the Court's 2026 printing ICC-PIOS-LT-03-007/26_Eng | legal-evidence-adjudication.md | law-or-regulation | [researched](sources/icc-rules-of-procedure-and-evidence.md). Free, and it opens without difficulty from the Court's publication page — **the pack's access error was not reproduced.** Three printings were compared word by word: rules 63, 64, 68 and 69 are identical in all of them, and **the comparison surfaced rule 69 bis, judicial notice of adjudicated facts, inserted in December 2023 and absent from the two printings reachable by guessing at file names.** The other 200-odd rules, the Regulations of the Court and the case law were not read. |
| IBA Rules on the Taking of Evidence in International Arbitration | International Bar Association, Arbitration Committee | adopted by IBA Council resolution 17 December 2020; article 9 with the Preamble and Definitions | legal-evidence-adjudication.md | guidance | [researched](sources/iba-rules-of-evidence-2020.md). Free from the publisher, and **the parse failure the pack reported was not reproduced** — the PDF converted on the first attempt. Article 9 read in full, all eight sub-rules. **Materiality is a live term here and is distinguished from relevance, which is the other end of the disagreement item 92 found in the Federal Rules.** The publisher states which edition governs which arbitrations, and the 2010 edition still applies to agreements made in its window. Type recorded as ambiguous: it is drafted as rules, binds nobody, and may be adopted in part or varied. Articles 1 to 8 and the Commentary were not read. |
| German Code of Civil Procedure (ZPO), official English translation | Federal Republic of Germany; gesetze-im-internet.de | sections 138, 286, 288, 292, 322, 415 to 418, 529, 545, 546, 580; German text current to 22 December 2025, **official English translation current only to 10 October 2013** | legal-evidence-adjudication.md | law-or-regulation | [researched](sources/german-zpo-evidence-sections.md). Free and official in both German and English. **The English translation is thirteen years behind and the publisher says so on the page**, so all thirteen sections were read in both and compared: no substantive divergence, established by checking rather than assumed. The German page carries a three-state currency note, distinguishing the consolidated text from amendments recorded but not yet worked in. The rest of the Code, all German case law and the Land legislation under section 418 were not read. |
| French Code of Criminal Procedure, Article 353 | French Republic; consolidated text distributed by DILA as the LEGI open dataset | article 353, the version in force from 1 January 2023, carrying the wording introduced on 1 January 2012 | legal-evidence-adjudication.md | law-or-regulation | [researched](sources/french-cpp-article-353.md). **The pack's access error is real and reproduces**: Legifrance refuses machine requests behind a security check, which this wave will not complete. The text was taken instead from the same administration's **LEGI open dataset**, streamed from a 1.1 GB archive, with all three versions and their metadata. **Since 1 January 2012 the instruction opens "Sous réserve de l'exigence de motivation de la décision"** — the two-century-old denial that the law asks how judges were convinced now begins by subordinating itself to a duty to give reasons. Corroborated against two Constitutional Council decisions. Article 365-1, the rest of the code and all case law were not read. |
| Civil Procedure Rules (England and Wales), rule 52.21 | Civil Procedure Rule Committee; published by the Ministry of Justice | rule 52.21, with rules 52.20 and 52.30; the consolidated Part 52 as published, stating its own update as 1 October 2023 | legal-evidence-adjudication.md | law-or-regulation | [researched](sources/cpr-rule-52-21.md). Free and reached without difficulty. **Currency established a third way**: the page states an update date, so the eight Civil Procedure (Amendment) Rules made since were each fetched and searched — five touch Part 52, at rules 52.3, 52.4, 52.6, 52.8 and 52.12, and **none touches rule 52.21 or 52.30**. All three pack attributions confirmed. **The record is frozen and the inferences are not**, which is the inverse of the German allocation at ZPO section 529. Practice directions 52A to 52E, the rest of the Part and all case law were not read. |
| Ladd v Marshall | Court of Appeal (England and Wales) | [1954] 1 WLR 1489; neutral citation [1954] EWCA Civ 1 | legal-evidence-adjudication.md | law-or-regulation | [researched](sources/ladd-v-marshall-1954.md), at **`partial`** and with the carrier chain stated. **The judgment was not obtained**: the approved reports are sold, and the free transcript service refuses automated readers in a notice naming AI scraping as what it defends against, which this wave treats as a request rather than an obstacle. **The three conditions are confirmed in the pack's own words by two English courts on the National Archives' service**, one quoting them verbatim and one restating them. **The Court of Appeal places them under CPR 52.21(2)(b) and the overriding objective and calls the pre-CPR cases persuasive authority** — so the pack's revision row rests on a test its own courts have reclassified. The facts, the reasoning and everything else in the report are not held. |
| In re H (Minors) | House of Lords | In re H (Minors) (Sexual Abuse: Standard of Proof) [1996] AC 563 | legal-evidence-adjudication.md | law-or-regulation | [researched](sources/in-re-h-minors-1996.md), at **`partial`** and with the carrier chain stated. **The judgment was not obtained**: the official Law Reports are sold, the free transcript service refuses automated readers, and the parliamentary archive answers with a security check. **Held through *R (Pearce) v Parole Board* [2023] UKSC 13**, which examines the case at length and quotes one paragraph of Lord Nicholls. **Its rule is that an allegation not established as a fact may not be taken into account at all**, and the Supreme Court held that the reasons behind it do not transplant. **The pack's principle 1 is In re B's, not this case's**, and its "one civil standard" is the proposition the Supreme Court says was misunderstood until 2009. The speeches, facts and reasoning are not held. |
| In re B (Children) | House of Lords | In re B (Children) [2008] UKHL 35; [2009] 1 AC 11 | legal-evidence-adjudication.md | law-or-regulation | [researched](sources/in-re-b-children-2008.md), at **`partial`** and with the carrier chain stated. **The judgment was not obtained** — third row running — but **this one is better held**: both central passages verbatim, from two courts, one of them the Supreme Court. Baroness Hale on the "simple balance of probabilities, neither more nor less", and Lord Hoffmann on the binary system and on doubt being resolved by the burden. **The pack's principle 1 and its "one civil standard" are this case's, not In re H's**, and this case is the reason In re H no longer means what it was read as meaning for thirteen years. The speeches, facts and reasoning are not held. |
| Thayer, on relevance as logic and admissibility as law | Thayer | no work identified | legal-evidence-adjudication.md | historical-intellectual-source | not researched: low value. Named from prior familiarity; no work identified. |
| Wigmore, on the hearsay dangers | Wigmore | no work identified | legal-evidence-adjudication.md | historical-intellectual-source | not researched: low value. Named from prior familiarity; no work identified. |
| Damaška, on adversarial and inquisitorial procedure | Damaška | no work identified | legal-evidence-adjudication.md | literature | not researched: low value. Named from prior familiarity; no work identified. |
| Convention for the Protection of Human Rights and Fundamental Freedoms, Article 6 | Council of Europe | ETS No. 005, Article 6, as amended by Protocol No. 15 | none (neighbour of legal-evidence-adjudication.md) | law-or-regulation | [researched](sources/echr-article-6.md) |

## Audit and assurance

All from `audit-assurance.md`, which speaks for the IAASB lineage and records four other audits.
ISO 19011 and ISO/IEC 17021-1, which it also names, are in the quality section above.

| source as cited | issuer or author | identifier and edition | cited by | provisional type | entry or gap |
| --- | --- | --- | --- | --- | --- |
| IAASB, International Framework for Assurance Engagements | IAASB | amended edition issued December 2013, effective for reports dated on or after 15 December 2015 | audit-assurance.md | framework | [researched](sources/iaasb-assurance-framework-2013.md) |
| IAASB, ISAE 3000 (Revised), paragraph 24 and paragraph A138 | IAASB | final pronouncement December 2013 | audit-assurance.md | professional-standard | [researched](sources/isae-3000-revised-2013.md) |
| IAASB, ISA 200, Overall Objectives of the Independent Auditor | IAASB | 2012 handbook edition text | audit-assurance.md | professional-standard | [researched](sources/isa-200.md) |
| IAASB, ISA 320, Materiality in Planning and Performing an Audit | IAASB | effective for periods beginning on or after 15 December 2009, as amended; read in the 2025 IAASB Handbook, Volume 1 | audit-assurance.md | professional-standard | [researched](sources/isa-320.md) |
| IAASB, ISA 450, Evaluation of Misstatements Identified during the Audit | IAASB | effective for periods beginning on or after 15 December 2009, as amended; read in the 2025 IAASB Handbook, Volume 1 | audit-assurance.md | professional-standard | [researched](sources/isa-450.md) |
| IAASB, ISA 500, Audit Evidence | IAASB | 2009 clarified edition text | audit-assurance.md | professional-standard | [researched](sources/isa-500.md) |
| IAASB project pages on ISA 330, 500, 520, and the ISA 501 and 505 exposure work | IAASB | in exposure, comments due 15 December 2026 | audit-assurance.md | guidance | not researched: secondary carrier. Project pages used to date an edition, not the standards. |
| IAASB, ISA 505, External Confirmations | IAASB | effective for periods beginning on or after 15 December 2009, as amended; read in the 2025 IAASB Handbook, Volume 1; under revision in the ISA 500 Series project | audit-assurance.md | professional-standard | [researched](sources/isa-505.md) |
| IAASB, ISA 560, Subsequent Events | IAASB | 2012 handbook edition | audit-assurance.md | professional-standard | [researched](sources/isa-560.md) |
| IAASB, ISA 580, Written Representations | IAASB | conformed edition referencing ISA 705 (Revised); effective for periods beginning on or after 15 December 2009, as amended; read in the 2025 IAASB Handbook, Volume 1 | audit-assurance.md | professional-standard | [researched](sources/isa-580.md) The pack edition description matches the printing read. |
| IAASB, ISA 700 (Revised), Forming an Opinion and Reporting on Financial Statements | IAASB | effective for periods ending on or after 15 December 2016, as amended; read in the 2025 IAASB Handbook, Volume 1 | audit-assurance.md | professional-standard | [researched](sources/isa-700.md) The pack effective date matches paragraph 5. |
| IAASB, ISA 705 (Revised), Modifications to the Opinion | IAASB | effective for periods ending on or after 15 December 2016, as amended; read in the 2025 IAASB Handbook, Volume 1 | audit-assurance.md | professional-standard | [researched](sources/isa-705.md) |
| IAASB, ISA 706, Emphasis of Matter Paragraphs | IAASB | the pack read the 2009 Revised and Redrafted edition; the catalog holds ISA 706 (Revised), effective for periods ending on or after 15 December 2016, read in the 2025 IAASB Handbook, Volume 1 | audit-assurance.md | professional-standard | [researched](sources/isa-706.md) The revision the pack could not retrieve has now been read. |
| IAASB, ISA 240, The Auditor’s Responsibilities Relating to Fraud | IAASB | extant text effective 2009; ISA 240 (Revised), July 2025, effective for periods beginning on or after 15 December 2026 | audit-assurance.md | professional-standard | [researched](sources/isa-240.md) Both texts read. Split out of the six-standard bullet the pack cites; the other five keep their own rows below. |
| IAASB, ISA 260 (Revised), Communication with Those Charged with Governance | IAASB | effective for periods ending on or after 15 December 2016, as amended; read in the 2025 IAASB Handbook, Volume 1 | audit-assurance.md | professional-standard | [researched](sources/isa-260.md) |
| IAASB, ISA 265, Communicating Deficiencies in Internal Control | IAASB | effective for periods beginning on or after 15 December 2009, as amended; read in the 2025 IAASB Handbook, Volume 1 | audit-assurance.md | professional-standard | [researched](sources/isa-265.md) |
| IAASB, ISA 570, Going Concern | IAASB | ISA 570 (Revised), effective for periods ending on or after 15 December 2016; and ISA 570 (Revised 2024), effective for periods beginning on or after 15 December 2026; both read in the 2025 IAASB Handbook, Volume 1 | audit-assurance.md | professional-standard | [researched](sources/isa-570.md) Both texts read. |
| IAASB, ISA 600 (Revised), Audits of Group Financial Statements | IAASB | effective for periods beginning on or after 15 December 2023; read in the 2025 IAASB Handbook, Volume 1 | audit-assurance.md | professional-standard | [researched](sources/isa-600.md) |
| IAASB, ISA 230, Audit Documentation | IAASB | clarified edition effective for periods beginning on or after 15 December 2009; **read in the 2025 IAASB Handbook, Volume 1**, where its cross-references are conformed to ISA 220 (Revised), ISQM 1 and ISA 315 (Revised 2019) | audit-assurance.md | professional-standard | [researched](sources/isa-230.md), **read in full** — the standard, all ten requirement paragraphs, A1 to A24 and the appendix. **The row said "no edition given"; the edition is settled.** Its operative test is a reader: documentation "sufficient to enable **an experienced auditor, having no previous connection with the audit**, to understand" what was done, what came of it, and the significant matters, conclusions and **professional judgments**. It requires the **handling of contradicted evidence** to be recorded, permits a **documented, reasoned departure** from its own requirements, gives a **closed two-case rule** for when a requirement does not apply, and states a **tolerance rule**: not every matter or judgment need be documented, and nothing already demonstrated by a document in the file need be recorded again. |
| IESBA, Handbook of the International Code of Ethics for Professional Accountants | IESBA | 2024 edition, Parts 1 to 3 revisions effective 15 December 2024 | audit-assurance.md | professional-standard | [researched](sources/iesba-code-2024.md) |
| The IIA, Global Internal Audit Standards | The Institute of Internal Auditors | 2024 edition, effective 9 January 2025 | audit-assurance.md | professional-standard | [researched](sources/iia-global-internal-audit-standards-2024.md) |
| INTOSAI, ISSAI 200, Financial Audit Principles | INTOSAI | 2020 reformulation; content endorsed 2001, reformulated 2013 and 2020 | audit-assurance.md | professional-standard | [researched](sources/intosai-issai-200.md) The pack identification of the 2020 reformulation is correct. |
| IAASB, ISSA 5000, sustainability assurance | IAASB | first edition, published November 2024 | audit-assurance.md (named, not used) | professional-standard | [researched](sources/issa-5000.md) |
| EU Regulation 537/2014, statutory audit of public-interest entities | European Parliament and Council | Regulation (EU) No 537/2014, consolidated 9 January 2024 | audit-assurance.md | law-or-regulation | [researched](sources/eu-audit-regulation-537-2014.md) |
| Directive 2006/43/EC, statutory audit | European Parliament and Council | Directive 2006/43/EC; consolidated version 02006L0043 of 09.01.2024 | audit-assurance.md | law-or-regulation | [researched](sources/eu-statutory-audit-directive-2006-43.md) Partial: named articles read, the instrument not read in full. |
| PCAOB and AICPA standards | PCAOB; AICPA | no documents identified | audit-assurance.md (named, not used) | professional-standard | not researched: low value. Named as a tradition the pack silences entirely; no document identified. |
| ISO 14064-3, greenhouse-gas assurance | ISO | no edition given | audit-assurance.md (named, not used) | technical-standard | not researched: low value. Listed among traditions not represented. |
| ISAE 3402, service-organisation controls reporting | IAASB | no edition given | audit-assurance.md (named, not used) | professional-standard | not researched: low value. Listed among traditions not represented. |
| ISRS 4400 and ISRS 4410, agreed-upon procedures and compilation | IAASB | no editions given | audit-assurance.md (named, not used) | professional-standard | not researched: low value. Listed among traditions not represented. |
| ISRE 2400, review of historical financial information | IAASB | no edition given | audit-assurance.md (named, not used) | professional-standard | not researched: low value. Named only in the terminology row for review. |
| The academic theory of audit evidence and the expectation gap | not attributed | none | audit-assurance.md (named, not used) | literature | not researched: out of scope. A body of scholarship, not a source. |
| Statistical sampling theory | not attributed | none | audit-assurance.md (named, not used) | literature | not researched: out of scope. A body of theory, not a source. |

## Risk

`risk-management.md` cites nothing. Its rows are its own discipline and the vocabulary it uses without
naming a standard. The four entries beside them are what the first wave researched in that silence,
plus ISO 31000, which `decision-analysis-choice.md` does cite in order to decline it.

| source as cited | issuer or author | identifier and edition | cited by | provisional type | entry or gap |
| --- | --- | --- | --- | --- | --- |
| Qualitative enterprise risk management, with a register, an owner and a board | not attributed | none | risk-management.md | framework | not researched: out of scope. The pack's own discipline, named as one tradition. |
| The standard risk-management vocabulary (source of risk, likelihood, consequence, treatment, owner, appetite) | not attributed | none | risk-management.md | technical-standard | not researched: out of scope. An allusion; the pack names no standard, body or edition anywhere. |
| Quantitative risk traditions (loss distributions, calibrated probabilities) | not attributed | none | risk-management.md (named, not used) | literature | not researched: out of scope. A tradition named as differing on what likelihood is. |
| Project risk management (schedule risk) | not attributed | none | risk-management.md (named, not used) | framework | not researched: out of scope. |
| Safety risk assessment | not attributed | none | risk-management.md (named, not used) | framework | not researched: out of scope. |
| Three lines of defence, and assurance mapping | **The Institute of Internal Auditors, Inc.**, identified at item 124; the pack attributed it to nobody | "The IIA's Three Lines Model: An Update of the Three Lines of Defense", position paper, **copyright 2020 and updated September 2024**; free from the issuer in more than twenty languages | risk-management.md (named, not used) | framework | [researched](sources/iia-three-lines-model-2020.md), **read in full** from the issuer's own site, free of charge and with no check. **The planned identifier named a 2020 document and the current text is the 2024 update**, which aligns its vocabulary with the Global Internal Audit Standards glossary — **a declared definitional dependency on another entry this catalog holds**, which is rare here. The paper **keeps the name "in the interests of familiarity" and disclaims in a footnote everything it implies**: the lines are roles and not structures, and the numbering is not a sequence because "all roles operate concurrently". **Half this row's subject is still unidentified**: the document says nothing about assurance mapping, and no document has been found for that phrase. |
| Administrative law | not attributed | none | risk-management.md (named, not used) | law-or-regulation | not researched: out of scope. A field named as the boundary the pack stops at. |
| ISO 31000:2018, Risk management, Guidelines | ISO | ISO 31000:2018, second edition | decision-analysis-choice.md | guidance | [researched](sources/iso-31000-2018.md) The decision pack cites it only to decline its vocabulary. |
| ISO 31000:2009, Risk management, Principles and guidelines | ISO | ISO 31000:2009, first edition | none (predecessor of the 2018 edition) | guidance | [researched](sources/iso-31000-2009.md) Superseded, kept because the 2018 revision redefined words a project may still be using. |
| ISO Guide 73:2009, Risk management, Vocabulary | ISO | ISO Guide 73:2009, first edition | none (neighbour of the ISO 31000 entry) | technical-standard | [researched](sources/iso-guide-73-2009.md) |
| IEC 31010:2019, Risk assessment techniques | IEC and ISO | IEC 31010:2019, second edition | none (neighbour of the ISO 31000 entry) | technical-standard | [researched](sources/iec-31010-2019.md) |
| COSO, Enterprise Risk Management, Integrating with Strategy and Performance | Committee of Sponsoring Organizations of the Treadway Commission | 2017 | none (neighbour of risk-management.md) | framework | [researched](sources/coso-erm-2017.md) |

## Financial reporting and control

`ledger-financial-control.md` cites nothing and deliberately refuses to name the reporting framework
its fables imply. The four entries are what the first wave researched behind that refusal.

| source as cited | issuer or author | identifier and edition | cited by | provisional type | entry or gap |
| --- | --- | --- | --- | --- | --- |
| General-ledger accounting and financial control, as a discipline | not attributed | none | ledger-financial-control.md | framework | not researched: out of scope. The pack's own discipline. |
| Double entry | not attributed | none | ledger-financial-control.md | technical-standard | not researched: out of scope. An assumption named in section H, with its internals excluded. |
| Accrual accounting | not attributed | none | ledger-financial-control.md | technical-standard | not researched: out of scope. The basis of every fable, named without a source. |
| Cash-basis accounting | not attributed | none | ledger-financial-control.md (named, not used) | technical-standard | not researched: out of scope. |
| Fund accounting | not attributed | none | ledger-financial-control.md (named, not used) | technical-standard | not researched: out of scope. |
| Continuous-close systems | not attributed | none | ledger-financial-control.md (named, not used) | technical-standard | not researched: out of scope. |
| An unnamed financial reporting framework, for FX translation, restatement, and error against change in estimate | not attributed | deliberately unnamed | ledger-financial-control.md | harmonised-or-referenced-standard | not researched: out of scope. The pack forbids filling recognition and measurement rules from any standard. |
| External audit practice, for materiality, the schedule of unadjusted differences and the unqualified opinion | not attributed | none | ledger-financial-control.md | professional-standard | not researched: out of scope. An allusion; the audit standards themselves are in the audit section above. |
| The rule of appropriation of payments | not attributed | none | ledger-financial-control.md | law-or-regulation | not researched: out of scope. A legal doctrine the pack states as its own standpoint and forbids extracting as fact. |
| Segregation of duties, and approval of entries | not attributed | none | ledger-financial-control.md (named, not used) | framework | not researched: out of scope. A control doctrine named in negative space. |
| IAS 8, Accounting Policies, Changes in Accounting Estimates and Errors | International Accounting Standards Board | reissued December 2003, as amended to 2021; EU-endorsed text at 1 January 2025 | none (neighbour of ledger-financial-control.md) | harmonised-or-referenced-standard | [researched](sources/ias-8.md) |
| IAS 21, The Effects of Changes in Foreign Exchange Rates | International Accounting Standards Board | reissued December 2003, as amended August 2023; EU-endorsed text at 1 January 2025 | none (neighbour of ledger-financial-control.md) | harmonised-or-referenced-standard | [researched](sources/ias-21.md) |
| Regulation (EC) No 1606/2002 on the application of international accounting standards | European Parliament and Council | Regulation (EC) No 1606/2002, consolidated 10 April 2008 | none (neighbour of ledger-financial-control.md) | law-or-regulation | [researched](sources/ias-regulation-1606-2002.md) |
| Directive 2013/34/EU on annual and consolidated financial statements | European Parliament and Council | Directive 2013/34/EU, consolidated 18 March 2026 | none (neighbour of ledger-financial-control.md) | law-or-regulation | [researched](sources/eu-accounting-directive-2013-34.md) |

## Contract and commercial

All from `contractual-obligations-performance.md`, which uses the international instruments because
their vocabulary was designed to be neutral between legal traditions.

| source as cited | issuer or author | identifier and edition | cited by | provisional type | entry or gap |
| --- | --- | --- | --- | --- | --- |
| UNIDROIT, Principles of International Commercial Contracts | UNIDROIT | 2016 edition, Articles 1.10, 7.1.1, 7.1.4, 7.1.5, 7.1.7, 7.3.1, 7.3.2, 7.3.5 | contractual-obligations-performance.md | framework | [researched](sources/unidroit-picc-2016.md) |
| United Nations Convention on Contracts for the International Sale of Goods | United Nations, UNCITRAL | 1980, Articles 39, 48, 81 | contractual-obligations-performance.md | law-or-regulation | [researched](sources/cisg-1980.md) |
| Uniform Commercial Code (United States), Article 2 | The American Law Institute and the National Conference of Commissioners on Uniform State Laws, through the Permanent Editorial Board | sections 2-508, 2-606, 2-607 and 1-308; **edition not established** | contractual-obligations-performance.md | law-or-regulation | [researched](sources/ucc-article-2-sale-of-goods.md), depth **partial**: all four sections read in full, the official comments not held. **Status recorded as `unknown` on purpose.** The carrier is authorised by the rights-holder's own editorial board and states two limits about itself: it shows "**the version which is most widely adopted by states**", which is a rule about adoption and not about currency, and "**due to license restrictions**" it omits the official comments. Its permission is "for the limited purposes of study, teaching, and academic research", **recorded rather than resolved.** All four of the pack's citations are confirmed; **one is sharper in the statute** — the notice clock runs from when the buyer "discovers **or should have discovered**" the breach — and **2-607(4), which moves the burden of proof on acceptance, has no row in any pack.** |
| Incoterms (International Chamber of Commerce) | International Chamber of Commerce | the pack names no edition; the entry holds Incoterms 2020 | contractual-obligations-performance.md | technical-standard | [researched](sources/incoterms-2020.md) The difference matters: the pack cites the rules generically, the entry is the 2020 revision. |
| Principles of European Contract Law | not attributed by the pack | none | contractual-obligations-performance.md (named, not used) | framework | not researched: low value. The pack names them for a reader from that tradition and did not consult them. |
| Draft Common Frame of Reference | not attributed by the pack | none | contractual-obligations-performance.md (named, not used) | framework | not researched: low value. Same bullet as the Principles of European Contract Law. |
| Regulation (EC) No 593/2008 on the law applicable to contractual obligations (Rome I) | European Parliament and Council | Regulation (EC) No 593/2008, adopted 17 June 2008 | none (neighbour of the CISG and UNIDROIT entries) | law-or-regulation | [researched](sources/rome-i-regulation-593-2008.md) |

## Supply chain and traceability

All from `supply-chain-chain-of-custody.md`, which adopts the scheme-based tradition and records the
forensic and pharmaceutical-serialisation traditions it does not.

| source as cited | issuer or author | identifier and edition | cited by | provisional type | entry or gap |
| --- | --- | --- | --- | --- | --- |
| ISO 22095:2020, Chain of custody, General terminology and models | ISO | ISO 22095:2020, first edition, with Amendment 1, 2026, noted and not read | supply-chain-chain-of-custody.md | technical-standard | [researched](sources/iso-22095-2020.md) |
| GS1 EPCIS 2.0 ontology | GS1 | EPCIS 2.0, ratified June 2022; the pack dates it 2021 | supply-chain-chain-of-custody.md | technical-standard | [researched](sources/gs1-epcis-2-0.md) |
| ISO 22005:2007, Traceability in the feed and food chain | ISO | ISO 22005:2007, clauses 3.3, 3.4, 3.6 and 5.5.1 | supply-chain-chain-of-custody.md | technical-standard | [researched](sources/iso-22005-2007.md). Eight pages, confirmed 2022. The whole terms clause was served, carrying three of the four cited clauses; 5.5.1 and clauses 4 to 8 were not, so the entry is partial. **Its one normative reference is dated to ISO 22000:2005, an edition withdrawn in 2018.** |
| FSC-STD-40-004 V3-1, Chain of Custody Certification | FSC | V3-1, approved 2021-01-14, effective 2021-09-01 | supply-chain-chain-of-custody.md | certifiable-management-system-standard | [researched](sources/fsc-std-40-004-v3-1.md). Free to download, reproduction forbidden. **Its chain follows legal ownership and expressly excludes logistics providers holding the material.** V4-0 was in a second consultation that closed 2026-06-15 and is not approved. Front matter, objective, scope and the terms annex read; Parts I to IV and Annexes A to D not, so the entry is partial. |
| Commission Delegated Regulation (EU) 2016/161 | European Commission | (EU) 2016/161, Articles 4, 10, 11, 12, 25 and 36(b) | supply-chain-chain-of-custody.md | law-or-regulation | [researched](sources/eu-delegated-regulation-2016-161.md). All six cited Articles read from the EUR-Lex consolidation to 2022-01-01, which carries three amendments and states it has no legal effect. **Article 11 makes authenticity a database condition; Article 36(b) flags a failed check as a potential falsification by default.** Most of the Regulation and the Annexes not read, so the entry is partial. |
| A national medicines verification organisation's alert-handling guideline (Finland) | a national medicines verification organisation, unnamed | none | supply-chain-chain-of-custody.md | guidance | not researched: low value. The pack names neither the organisation nor the document. |
| United States Drug Supply Chain Security Act, 21 USC 360eee | United States | 21 USC 360eee, US Code 2023 Edition | supply-chain-chain-of-custody.md | law-or-regulation | [researched](sources/us-dscsa-21-usc-360eee.md). **The whole definitions section, all twenty-nine terms, read from the Government Publishing Office.** A transaction is a change of ownership with eighteen exemptions; a trading partner is defined on an ownership limb and a possession limb. The operative sections 360eee-1 to -3 are not held. |
| 21 CFR Part 7, Subpart C, sections 7.42 and 7.55 | United States, Code of Federal Regulations | 21 CFR 7.42, 7.55; eCFR as at 2026-09-01 | supply-chain-chain-of-custody.md | law-or-regulation | [researched](sources/us-21-cfr-part-7-subpart-c.md). **Both cited sections read in full, with the whole of Subpart C and the definitions at 7.3.** The subpart calls itself guidance and says recall is voluntary, with seizure named as the alternative. Correction is defined by the product not moving; effectiveness checks have a level meaning none. |
| NIST CSRC glossary, chain of custody | NIST | quoting SP 800-72 and SP 800-101 Rev. 1 | supply-chain-chain-of-custody.md (named, not used) | guidance | not researched: secondary carrier. A glossary carrying two publications the pack did not read. |
| Codex Alimentarius principles for traceability | Codex Alimentarius | CAC/GL 60-2006 | supply-chain-chain-of-custody.md | guidance | not researched: low value. Listed under prior familiarity with no influence stated. |
| Regulation (EC) 178/2002, Article 18, one step back and one step forward | European Parliament and Council | (EC) 178/2002, Article 18 | supply-chain-chain-of-custody.md | law-or-regulation | not researched: low value. Prior familiarity only; the pack keeps the duty in negative space. |
| The mass-balance rules of commodity sustainability schemes for palm oil, sugar and biofuels | commodity sustainability schemes, unnamed | none | supply-chain-chain-of-custody.md (named, not used) | certifiable-management-system-standard | not researched: low value. No scheme and no document identified. |
| A certification consultant's conference deck on chain-of-custody models | a certification consultant, unnamed | none | supply-chain-chain-of-custody.md | literature | not researched: secondary carrier. Attempted in-session and unreadable or paywalled. |
| A life-cycle-assessment journal article on chain-of-custody models | not named | none | supply-chain-chain-of-custody.md | literature | not researched: secondary carrier. Attempted in-session and unreadable or paywalled. |

## Systems engineering and requirements

All from `requirements-verification.md`, which adopts the ISO, INCOSE and NASA tradition with a
certification flavour and records the behaviour-driven and CMMI usages it does not.

| source as cited | issuer or author | identifier and edition | cited by | provisional type | entry or gap |
| --- | --- | --- | --- | --- | --- |
| NASA Systems Engineering Handbook, sections 4.2, 5.3, 5.4 and 6.5 | NASA | NASA/SP-2016-6105 Rev 2, 2016 | requirements-verification.md | guidance | [researched](sources/nasa-se-handbook-2016.md). Free from the NASA Technical Reports Server; Rev 2 confirmed current, no Rev 3 found. **All four cited sections read, with 2.4 which they point to.** Most of the handbook and appendices C and E not read, so the entry is partial. |
| NASA Software Engineering Handbook, SWE-028 Verification Planning | NASA | SWE-028 | requirements-verification.md | guidance | not researched: low value. Confirmed one phrase and the contents of a plan. |
| MIL-HDBK-61A(SE), Configuration Management Guidance, section 6.3 | United States Department of Defense | MIL-HDBK-61A(SE), 2001 | requirements-verification.md | guidance | [researched](sources/mil-hdbk-61a-se-2001.md). **Section 6.3 is Request for Deviation, and it is read in full.** Its cover forbids citing it as a requirement. The publisher ASSIST register could not be queried, so `status` is recorded as unknown; the copy read is a public mirror of a US Government work, with the reason given in the entry. |
| ISO/IEC/IEEE 15288, System life cycle processes | ISO/IEC JTC 1/SC 7 with the IEEE Computer Society | the pack cites the 2015 and 2023 editions; the entry holds the 2023 second edition | requirements-verification.md | technical-standard | [researched](sources/iso-iec-ieee-15288-2023.md) |
| ISO/IEC/IEEE 29148:2018, Requirements engineering | ISO/IEC/IEEE | ISO/IEC/IEEE 29148:2018 | requirements-verification.md | technical-standard | [researched](sources/iso-iec-ieee-29148-2018.md). **The whole terms clause, all 37 definitions, read 2026-09-24 after accepting the browsing platform new Terms of Use gate on the owner instruction.** Clauses 4 to 8 not read. Confirmed 2024 and at stage 90.92, to be revised; its dated normative reference is to ISO/IEC/IEEE 15288:2015, and this catalog holds the 2023 edition. |
| NIST CSRC glossary, derived requirement | NIST | quoting SP 800-37 Rev 2 and SP 800-160 | requirements-verification.md | guidance | not researched: secondary carrier. A glossary giving two definitions that disagree with each other. |
| INCOSE Guide to Writing Requirements, and Needs and Requirements Manual | INCOSE | INCOSE-TP-2010-006-04 v4, 2023; the manual, 2022 | requirements-verification.md | guidance | [researched](sources/incose-gtwr-v4-2023.md) **through INCOSE own public Summary Sheet, which is expressly free to reproduce with attribution.** It carries the 15 characteristics, 42 rules and 49 attributes with a starred minimum of 16. The Guide is members-only and was not used from third-party copies; the Manual, where the attributes are defined, was not obtained. |
| RTCA DO-178C, sections 6.3, 6.4 and Annex A | RTCA | DO-178C, 2011 | requirements-verification.md | technical-standard | not researched: not obtainable. Sold by RTCA, which directs purchasers to its store; no free route found on 2026-09-24, and no third-party copy sought. **Its neighbour FAA AC 20-115D, the instrument that gives it effect in United States certification, is free and is held** — see the row below. Three vocabulary rows and two fables rest on DO-178C. |
| FAA Advisory Circular 20-115D, Airborne Software Development Assurance | United States Federal Aviation Administration | AC 20-115D, 21 July 2017 | none (neighbour of the RTCA DO-178C row, which could not be obtained) | guidance | [researched](sources/faa-ac-20-115d.md). Free from the regulator. It recognises ED-12C/DO-178C and four companions as an acceptable means of compliance, declares the ED and DO pairs equivalent, and describes the guidance as objectives, activities and evidence. |
| SAE ARP4754A | SAE | ARP4754A, 21 December 2010; **SAE lists this edition as historical and sells ARP4754B, 20 December 2023** | requirements-verification.md | technical-standard | not researched: not obtainable. Sold by SAE, as is the edition that replaced it; the publisher's free record gives scope, committee, DOI, page count and revision history and no normative text. No free route found on 2026-09-24, and no third-party copy sought. **Its neighbour FAA AC 20-174, the instrument that gives it effect in United States certification, is free and is held** — see the row below. The validation row and one fable rest on it, and the pack's inventory records its ARP4754A reading as prior familiarity plus a vendor summary, so the three terminology attributions the pack makes to it are unverifiable and no ARP4754A sense was added to the collisions page. |
| FAA Advisory Circular 20-174, Development of Civil Aircraft and Systems | United States Federal Aviation Administration | AC 20-174, 30 September 2011 | none (neighbour of the SAE ARP4754A row, which could not be obtained) | guidance | [researched](sources/faa-ac-20-174.md). Free from the regulator and read in full; status confirmed Active. **It recognises the 2010 edition by date, and the publisher retired that edition in 2023** — the extension to ARP4754B is asserted only in the FAA's quarterly issues list. It also states two precedence rules, a floor under the assurance levels, and a release clause by which the authority may decline to be bound by its own circular. |
| IEEE 1012-2016, System, Software, and Hardware Verification and Validation | IEEE | IEEE 1012-2016, published 29 September 2017; **IEEE marks it superseded by IEEE 1012-2024, published 22 August 2025** | requirements-verification.md | technical-standard | not researched: not obtainable. Sold by IEEE, as is the edition that replaced it; the publisher's free record gives title, status, abstract, scope, purpose and dates, and the definitions are gated behind a sign-in that was not used. No free route found on 2026-09-24, and no third-party copy sought. **Its neighbour NRC RG 1.168 Revision 2 is free and is held** — see the row below — **but that guide endorses the 2004 edition, not this one.** The independence and anomaly rows rest on this standard, and the pack's inventory records its reading as prior familiarity plus a search-result summary with an unreadable file, so the independence sense now on the collisions page is filed under the regulator's name and not under IEEE's. |
| NRC Regulatory Guide 1.168 Revision 2, Verification, Validation, Reviews, and Audits for Digital Computer Software Used in Safety Systems of Nuclear Power Plants | United States Nuclear Regulatory Commission | RG 1.168 Rev. 2, July 2013 | none (neighbour of the IEEE 1012-2016 row, which could not be obtained) | guidance | [researched](sources/nrc-rg-1-168-rev2.md). Free from the regulator and read in full, with the NRC's own periodic review memorandum of December 2023. **It endorses IEEE Std 1012-2004 annex by annex, refusing five of eight annexes and one whole concept, and promoting five optional tasks to a minimum set.** It names the three forms of independence and rejects a fourth; it gives non-bindingness a remedy in the form of a backfit appeal; and the review decided in 2023 to revise it and had not been acted on by 2026-09-24. |
| Barry Boehm, Verifying and Validating Software Requirements and Design Specifications | Barry Boehm | 1984; the two questions are usually dated 1979 | requirements-verification.md | historical-intellectual-source | not researched: low value. Supplied two questions, through encyclopaedia pages. |
| Gotel and Finkelstein, An Analysis of the Requirements Traceability Problem | Gotel and Finkelstein | 1994 | requirements-verification.md | literature | not researched: low value. Supplied one definition, through an encyclopaedia page. |
| Dan North, Introducing BDD | Dan North | 2006 | requirements-verification.md (named, not used) | literature | not researched: low value. Recorded as the counter-lineage the pack does not adopt. |
| Gojko Adzic, Specification by Example | Gojko Adzic | 2011 | requirements-verification.md (named, not used) | literature | not researched: low value. Same bullet as Dan North. |
| The V-model (German V-Modell, IABG; US NCOSE) | IABG; NCOSE | late 1980s; 1991 | requirements-verification.md | framework | not researched: out of scope. A model reached through encyclopaedia pages; no document named. |
| ISTQB acceptance testing definition | ISTQB | no edition given | requirements-verification.md | technical-standard | not researched: low value. One definition, reached through encyclopaedia pages. |
| The CMMI and IEEE 610 swapped verification and validation usage | CMMI; IEEE | IEEE 610 | requirements-verification.md (named, not used) | technical-standard | not researched: low value. Named as a usage the pack silences. |
| SEBoK, the Systems Engineering Body of Knowledge | SEBoK | online | requirements-verification.md | guidance | not researched: secondary carrier. Stood in for ISO/IEC/IEEE 15288 when the standard could not be fetched. |

## Project and programme

All from `project-programme-management.md`, which adopts the governance-and-control tradition,
except PMBOK, which `requirements-verification.md` also names for one terminology row.

| source as cited | issuer or author | identifier and edition | cited by | provisional type | entry or gap |
| --- | --- | --- | --- | --- | --- |
| NDIA Integrated Program Management Division, Earned Value Management Systems EIA-748-D Intent Guide, and EIA-748-E noted and not read | NDIA Integrated Program Management Division; the standard is issued by SAE International | EIA-748-D Intent Guide, August 2018; EIA-748-E, 2026 | project-programme-management.md | certifiable-management-system-standard | [researched](sources/eia-748-earned-value.md) The difference matters: the entry is the EIA-748 standard at revision E, the pack read the NDIA intent guide to revision D. |
| The Scrum Guide, 2020 edition | Ken Schwaber and Jeff Sutherland | November 2020 edition | project-programme-management.md | framework | [researched](sources/scrum-guide-2020.md) |
| PRINCE2, 7th edition | PeopleCert, which acquired the Axelos portfolio; the manual is Managing Successful Projects with PRINCE2 | 7th edition, 2023 | project-programme-management.md | framework | **not researched: not obtainable** (2026-09-25). A commercial manual with no free official text. Three hosts were tried: the certification body's product page for the manual answered 500, its site root and its PRINCE2 7 Foundation certification page load but are **rendered in the browser and expose no document**, and the brand's own site is the same shell. **No syllabus or sample was found without guessing addresses, and guessing was not done.** The bibliographic record carries editions only to 2017 and reports no electronic access for any of them, so **the 7th edition could not be confirmed as current from an independent source** either. The free neighbour already exists and is held: **ISO 21502:2020**, the open-standard counterpart, is a researched entry in this section. |
| Managing Successful Programmes (MSP), 5th edition | PeopleCert, which acquired the Axelos portfolio; published for it by The Stationery Office | 5th edition, 2020; **confirmed as a published edition by an independent bibliographic record**, which reports no electronic access for it | project-programme-management.md | framework | **not researched: not obtainable** (2026-09-25). A commercial manual with no free official text, from the publisher whose site was established one row earlier to be a browser-rendered shell exposing no documents. **An edition finding available without the manual, and it is the sharp one**: the pack's provenance says the 5th edition came from "prior familiarity and vendor summaries found in search", and that the only text it actually read was a **training provider's pre-course workbook for the 2011 edition** — which this register carries as its own secondary-carrier row. **So the pack's programme vocabulary rests on a third-party workbook summarising an edition nine years older than the one the pack claims to speak for.** |
| Managing Successful Programmes (MSP), 2011 edition, through a training provider's pre-course workbook | a training provider, unnamed | 2011 edition | project-programme-management.md | framework | not researched: secondary carrier. A workbook standing in for the manual. |
| Association for Project Management, APM Body of Knowledge, section 5.11.2 | Association for Project Management | 8th edition, 2025, sample chapter | project-programme-management.md | framework | not researched: low value. One sample chapter behind two vocabulary rows. |
| ISO 21502:2020, Guidance on project management | ISO | ISO 21502:2020, first edition | project-programme-management.md | guidance | [researched](sources/iso-21502-2020.md) The pack read clause structure through secondary summaries and says the standard itself was not read. |
| PMI, PMBOK Guide, 6th edition | Project Management Institute | A Guide to the Project Management Body of Knowledge (PMBOK Guide), 6th edition, 2017; **confirmed as a published edition by an independent bibliographic record, which reports no electronic access** | project-programme-management.md, requirements-verification.md (named, not used) | framework | **not researched: not obtainable** (2026-09-25). The institute's own standards page answers an ordinary request with a check asking whether the reader is human. **This row was split out of a single row naming both editions** (item 121a), because the version model here is one entry per source edition and a row naming two could never become one entry. The pack takes from this edition the definition of a baseline as "the approved version of a work product used as a basis for comparison to actual results", on prior familiarity and search summaries. |
| PMI, PMBOK Guide, 7th edition | Project Management Institute | A Guide to the Project Management Body of Knowledge (PMBOK Guide), 7th edition, 2021; **confirmed as a published edition by an independent bibliographic record, which reports no electronic access** | project-programme-management.md, requirements-verification.md (named, not used) | framework | **not researched: not obtainable** (2026-09-25). Same acquisition finding as the 6th edition row, from which this was split (item 121a). **The pack treats this edition as a change of kind rather than a revision** — principles in place of processes, and a benefits owner left unassigned where the 6th edition and the other frameworks name one — and its provenance for that contrast is "prior familiarity plus search summaries", so **the contrast between the two editions rests on summaries and neither edition is held.** |
| United States Government Accountability Office, Schedule Assessment Guide | United States Government Accountability Office | GAO-16-89G, 2015 | project-programme-management.md | guidance | not researched: low value. Search summaries only, behind one vocabulary row. |
| Goldratt, Critical Chain, and the critical chain literature | Goldratt | 1997 | project-programme-management.md | literature | not researched: low value. Recorded as a competing tradition. |
| The PMI library article on critical chain | PMI | none | project-programme-management.md (named, not used) | literature | not researched: secondary carrier. Sought as a route to critical chain and not retrievable. |
| Keil, Smith, Iacovou and Thompson, The Pitfalls of Project Status Reporting | Keil, Smith, Iacovou and Thompson | MIT Sloan Management Review, 2014 | project-programme-management.md | literature | not researched: low value. One standpoint and one fable. |
| Snow and Keil | Snow and Keil | 2002 | project-programme-management.md | literature | not researched: low value. Cited with Keil and colleagues, through search summaries. |
| UK Infrastructure and Projects Authority delivery confidence assessment scale | UK Infrastructure and Projects Authority | a five-point scale, Green through Red | project-programme-management.md | guidance | not researched: low value. Definitions through search summaries; the review-team guide was not fetched. |
| HM Treasury, Green Book supplementary guidance on optimism bias | HM Treasury | no edition given | project-programme-management.md | guidance | not researched: low value. The pack says it influenced section H only. |

## Statistics and scientific evidence

Two packs. `statistical-inference.md` adopts a frequentist, error-statistical standpoint;
`scientific-evidence-reproducibility.md` adopts the National Academies convention. The metrology
sources both of them name as neighbours are in the metrology section above.

| source as cited | issuer or author | identifier and edition | cited by | provisional type | entry or gap |
| --- | --- | --- | --- | --- | --- |
| The ASA Statement on Statistical Significance and P-Values | American Statistical Association; Wasserstein and Lazar | The American Statistician 70(2), 2016 | scientific-evidence-reproducibility.md, statistical-inference.md | literature | [researched](sources/asa-statement-p-values-2016.md) The statistics pack cites it by its authors, the reproducibility pack by its issuer. |
| Wasserstein, Schirm and Lazar, Moving to a World Beyond p < 0.05 | Ronald L. Wasserstein, Allen L. Schirm and Nicole A. Lazar, **writing as individuals** | The American Statistician 73(sup1), pages 1 to 19; DOI 10.1080/00031305.2019.1583913, published online 20 March 2019 | statistical-inference.md | literature | [researched](sources/wasserstein-schirm-lazar-2019.md). **The publisher fetch the pack recorded as failed succeeds**: the article is open access under CC BY-NC-ND and the publisher's own page serves it. Sections 1 to 6 read in full. **Its first line disclaims institutional endorsement** — it is three editors as individuals, where the 2016 ASA Statement held in this catalog is the Association's own position, and the pack cites both without distinguishing them. **The objection is to thresholding at any number of categories, not to the binary**, and the editorial declines to offer a replacement. Section 7 and the 43 articles of the special issue were not read. |
| An IMS president's column (Meng) | Meng | 2019 | statistical-inference.md | literature | not researched: secondary carrier. The route to the 2019 editorial's summary. |
| Greenland, Senn, Rothman, Carlin, Poole, Goodman and Altman, Statistical tests, P values, confidence intervals, and power | Sander Greenland, Stephen J. Senn, Kenneth J. Rothman, John B. Carlin, Charles Poole, Steven N. Goodman and Douglas G. Altman | European Journal of Epidemiology 31, pages 337 to 350; DOI 10.1007/s10654-016-0149-3, published online 21 May 2016 | statistical-inference.md | literature | [researched](sources/greenland-et-al-2016.md). **Open access under CC BY 4.0; both publisher carriers read in full and they agree.** **It carries a double standing an editor's note records**: an article by seven named authors in an epidemiology journal, and the supplementary material that the ASA's own 2016 statement points to, which the pack's phrase "house rules" flattens. The twenty-five enumerated misreadings are **a document form this catalog does not have**, chosen because no definition of these concepts is at once simple, intuitive, correct and foolproof. Its citation of a unanimous Supreme Court holding was checked: **the locator is exact and the proposition is wider than the holding.** The 126 references were not followed. |
| Morey, Hoekstra, Rouder, Lee and Wagenmakers, The fallacy of placing confidence in confidence intervals | Richard D. Morey, Rink Hoekstra, Jeffrey N. Rouder, Michael D. Lee and Eric-Jan Wagenmakers | Psychonomic Bulletin and Review 23(1), pages 103 to 123; DOI 10.3758/s13423-015-0947-8, published online 8 October 2015 and in the issue of February 2016 | statistical-inference.md | literature | [researched](sources/morey-et-al-2016.md). **Open access under CC BY 4.0; both publisher carriers read in full and they agree.** The paper's **relevant-subsets** result gives two equally valid long-run probabilities, 50 per cent and 5 per cent, for one observed interval, which is the strongest statement in this catalog about what a derived qualifier is a property of. Its ranking of four procedures is **the reverse of their usability**, and it holds that a confidence interval must remain uninterpreted. **The pack took its diagnosis and rejected its prescription**, which the pack's provenance does not say. The supplement, the code and the figures were not read; its quotations of Neyman and others were not checked against the originals. |
| Neyman, Outline of a theory of statistical estimation based on the classical theory of probability | Jerzy Neyman | Philosophical Transactions of the Royal Society of London A 236(767), pages 333 to 380; DOI 10.1098/rsta.1937.0005, published 30 August 1937 | statistical-inference.md | historical-intellectual-source | **not researched: not obtainable** (2026-09-25). Identity confirmed at the registration agency: title, journal, volume, issue, pagination, date and sole author. **The publisher's platform answers 403 to an ordinary request and presents an explicit human-verification interstitial in a browser**, which this catalog does not pass; the aggregate open-access record reports the work closed, with no repository copy. **This is the first row here made unobtainable by a bot check rather than by a price**, so unlike the four sold rows it may be free and merely unreachable, and a later attempt from elsewhere could succeed. Two entries in this catalog — Greenland et al. 2016 and Morey et al. 2016 — quote page 349 of it for the denial of a post-data reading, and **those quotations are reported on the quoting papers' authority and remain unverified against the original.** Neyman 1941, quoted at greater length by Morey et al., is not a row here at all. |
| Mayo, Statistical Inference as Severe Testing | Deborah G. Mayo, Virginia Tech; Cambridge University Press | ISBN 9781107054134, 9781107664647, 9781107286184; DOI 10.1017/9781107286184; online 14 September 2018, print 20 September 2018, 500 pages | statistical-inference.md | literature | [researched](sources/mayo-severe-testing-2018.md), depth **partial** and narrowly so. **The publisher sells the book and gives away exactly one item, the Preface**, which was taken from the publisher's own free PDF and read in full together with the complete contents listing; **nothing else was read and no third-party copy was sought.** The free portion is unusually load-bearing: it states the severity requirement in both directions in the author's own words, which is what the pack had only at second hand. **It confirms one of the pack's three attributions and neither of the others**, and both unconfirmed ones are placed by the contents in tours that are not held. |
| A Notre Dame Philosophical Reviews review (Bandyopadhyay) | Bandyopadhyay, Notre Dame Philosophical Reviews | none | statistical-inference.md | literature | not researched: secondary carrier. The route to Mayo. |
| Lehmann, The Fisher, Neyman-Pearson theories of testing hypotheses, one theory or two? | E. L. Lehmann, University of California, Berkeley | JASA 88(424), pages 1242 to 1249; DOI 10.1080/01621459.1993.10476404, December 1993. Reprinted at pages 201 to 208 of Selected Works of E. L. Lehmann, DOI 10.1007/978-1-4614-1412-4_19 | statistical-inference.md | literature | [researched](sources/lehmann-one-theory-or-two-1993.md). **The original was not obtained** — that platform asks whether the reader is human — and the paper was read in full **in the publisher's reprint, whose own page link served the chapter to an unauthenticated request while the page heading says otherwise**; both facts are recorded in the entry and the carrier is a damaged scan. **It names the gap the last three entries all arrive at**: level and power mean nothing until the frame of reference is fixed, and "a fundamental gap in the theory is the lack of clear principles for selecting the appropriate framework". **It corrects the history everyone else here repeats** — the fixed 5 per cent level is Fisher's, and it exists because tabulating selected quantiles was cheaper than tabulating distributions. **Two of the pack's statements about this source are not the source's positions.** |
| Royall, Statistical Evidence, A Likelihood Paradigm | Richard Royall, Chapman and Hall | 1997 | statistical-inference.md (named, not used) | literature | not researched: low value. The likelihoodist tradition is recorded as a rival voice, not adopted. |
| Gelman, Vehtari, Simpson, Margossian, Carpenter, Yao, Kennedy, Gabry, Bürkner and Modrák, Bayesian Workflow | Gelman and colleagues | arXiv 2011.01808, 2020 | statistical-inference.md | literature | not researched: low value. The Bayesian tradition is recorded as a rival voice; the pack read the abstract. |
| Gelman and Loken, The garden of forking paths | Andrew Gelman, Columbia University, and Eric Loken, Penn State University | unpublished working paper dated 14 November 2013, posted by the first author's department; no DOI and no publisher | statistical-inference.md | literature | [researched](sources/gelman-loken-forking-paths-2013.md), read in full from the authors' own department copy. **Status recorded as `unknown`** because a related published article by the same authors under a different title — The Statistical Crisis in Science, American Scientist 102(6), DOI 10.1511/2014.111.460 — could not be obtained: the journal answered 503 to every request that day. **Its erratum is not attached to the document it corrects**: the address Greenland et al. cite for it has moved host and the redirected page asks whether the reader is human. The paper's case 3, a single analysis chosen by a rule that is a function of the data, **produces a record identical to a preregistered one**, and the pack's PDF is readable after all. |
| ICH E9(R1), Addendum on estimands and sensitivity analysis in clinical trials | ICH | ICH E9(R1), Step 4, 2019 | statistical-inference.md | guidance | [researched](sources/ich-e9-r1-2019.md) |
| Rubin, Inference and missing data | Donald B. Rubin | Biometrika 63(3), pages 581 to 592; DOI 10.1093/biomet/63.3.581, 1976 | statistical-inference.md | literature | **not researched: not obtainable** (2026-09-25). Identity confirmed at the registration agency and at an institutional repository, which cites it as "Rubin, Donald B. 1976. Inference and missing data. Biometrika 63(3): 581-592". **Three routes were tried and all three closed.** The publisher answers an ordinary request with a check asking whether the reader is human. **Harvard's repository holds a record for it that an aggregator reports as open access under CC BY, and the file behind that record answers 401 Unauthorized** — there is no unrestricted copy, only an empty text-extraction stub. The author's own earlier issue of the work, an ETS Research Bulletin of June 1975 with its own DOI, sits behind the same kind of check at its publisher; **it is in any case a different document and was not substituted.** The publisher's abstract is public and is quoted in the wave record, **labelled as the abstract and not used as an entry**; it shows that the pack's single "missing at random" assumption is, in the source, two conditions that differ by the kind of inference being made. |
| Lee et al., Assumptions and analysis planning in studies with missing data in multiple variables | Lee et al. | International Journal of Epidemiology 52, 2023 | statistical-inference.md | literature | not researched: low value. Cited in the same bullet as Rubin. |
| Box, Science and statistics | George E. P. Box | JASA 71, 1976 | statistical-inference.md | literature | not researched: low value. Two vocabulary rows; confirmed by search snippets only. |
| Cox, Principles of Statistical Inference | D. R. Cox | 2006 | statistical-inference.md | literature | not researched: low value. Cited in the same bullet as Box. |
| ISO 3534-1:2006, Statistics, Vocabulary and symbols, Part 1 | ISO | ISO 3534-1:2006 | statistical-inference.md | technical-standard | not researched: low value. The pack used it as a neighbour and explicitly did not adopt its glossary. |
| Fisher | R. A. Fisher | no work identified | statistical-inference.md | historical-intellectual-source | not researched: low value. Named as lineage and as one pole of a terminology disagreement; no work identified. |
| Pearson | Egon Pearson, as Neyman and Pearson | no work identified | statistical-inference.md | historical-intellectual-source | not researched: low value. Same bullet as Fisher. |
| National Academies of Sciences, Engineering, and Medicine, Reproducibility and Replicability in Science | National Academies of Sciences, Engineering, and Medicine | consensus study report, 2019 | scientific-evidence-reproducibility.md | literature | [researched](sources/nasem-reproducibility-2019.md) |
| Goodman, Fanelli and Ioannidis, What does research reproducibility mean? | S. N. Goodman, D. Fanelli and J. P. A. Ioannidis | Science Translational Medicine 8(341), 2016 | scientific-evidence-reproducibility.md | literature | [researched](sources/goodman-fanelli-ioannidis-2016.md) |
| Kerr, HARKing, Hypothesizing After the Results are Known | Norbert L. Kerr | Personality and Social Psychology Review 2(3), pages 196 to 217; DOI 10.1207/s15327957pspr0203_4, August 1998 | scientific-evidence-reproducibility.md | literature | **not researched: not obtainable** (2026-09-25). Identity confirmed at the registration agency and at the author's own institutional repository. **Two routes, both closed, and the second closed by a statement rather than by an obstacle.** The publisher answers an ordinary request with a check asking whether the reader is human. The author deposited the paper in his university's repository himself, and that record says of the file: "Restricted due to publisher copyright policies ... Restricted to Repository staff only" — **so the holder has said it is not for this reader, and the file was not requested.** The full abstract is public and gives the definition verbatim: HARKing is "presenting a post hoc hypothesis (i.e., one based on or informed by one's results) in one's research report as if it were, in fact, an a priori hypotheses", with the author conceding that whether its costs exceed its benefits "is a complex one that ought to be addressed through research, open discussion, and debate". **Quoted in the wave record as the abstract and not used as an entry.** |
| Committee on Publication Ethics, Retraction Guidelines | Committee on Publication Ethics | version 2, 2019; a 2025 update noted and not consulted | scientific-evidence-reproducibility.md | guidance | [researched](sources/cope-retraction-guidelines-2019.md) |
| Claerbout and Karrenbach | Claerbout and Karrenbach | 1992 | scientific-evidence-reproducibility.md | literature | not researched: low value. Prior familiarity only, behind two fables. |
| Buckheit and Donoho | Buckheit and Donoho | 1995 | scientific-evidence-reproducibility.md | literature | not researched: low value. Cited in the same bullet as Claerbout and Karrenbach. |
| Popper's falsificationism | Popper | no work identified | scientific-evidence-reproducibility.md | historical-intellectual-source | not researched: out of scope. A doctrine named without a work. |
| The ACM badging system | ACM | pre-2020 badges and the 2020 alignment | scientific-evidence-reproducibility.md | framework | not researched: low value. Reached through the National Academies report's account of the divergence. |

## Decision analysis

All from `decision-analysis-choice.md`, which adopts the expected-utility and decision-quality
tradition and records four schools it does not adopt. ISO 31000, which it declines, is in the risk
section above.

| source as cited | issuer or author | identifier and edition | cited by | provisional type | entry or gap |
| --- | --- | --- | --- | --- | --- |
| Ronald A. Howard, Information Value Theory | Ronald A. Howard | IEEE Transactions on Systems Science and Cybernetics 2(1), 1966 | decision-analysis-choice.md | historical-intellectual-source | [researched](sources/howard-1966-information-value.md) |
| Ronald A. Howard, The Foundations of Decision Analysis | Ronald A. Howard | IEEE Transactions on Systems Science and Cybernetics 4(3), 1968 | decision-analysis-choice.md | historical-intellectual-source | [researched](sources/howard-1968-foundations.md) |
| Ronald A. Howard, Decision Analysis, Practice and Promise | Ronald A. Howard | Management Science, 1988 | decision-analysis-choice.md | literature | not researched: low value. Cited in the same bullet as the two held Howard entries. |
| The Wikipedia articles on decision analysis, value of information and the clarity test | Wikipedia | online | decision-analysis-choice.md | literature | not researched: secondary carrier. The route by which the Howard works were confirmed. |
| Ronald A. Howard and Ali E. Abbas, Foundations of Decision Analysis | Ronald A. Howard and Ali E. Abbas, Pearson | two editions: a 2008 Prentice Hall printing and the 2015 Pearson edition, ISBN 9780132336246, with a 2015 Global Edition, ISBN 9781292079691 | decision-analysis-choice.md | literature | **not researched: not obtainable** (2026-09-25). A current textbook sold by its publisher; **the bibliographic record reports no electronic access for either edition**, so there is no lending copy to decline and no open carrier to accept. Two neighbours were checked and neither helps: Howard's 2007 chapter "The Foundations of Decision Analysis Revisited" is paywalled with only a general abstract public, and **Howard's 1968 paper of the same title is already an entry here whose own text is not held.** **The pack's definition of a decision as an irrevocable allocation of resources is therefore still unverified against any source** — and `sources/howard-1968-foundations.md` names that as its own open question, which makes upgrading that entry, not this row, the way to settle it. |
| Carl Spetzler, Hannah Winter and Jennifer Meyer, Decision Quality | Spetzler, Winter and Meyer, Wiley | Decision Quality: Value Creation from Better Business Decisions, 2016; ISBN 9781119144670 and 9781119176657, DOI 10.1002/9781119176657 | decision-analysis-choice.md | literature | **not researched: not obtainable** (2026-09-25). Sold by its publisher, whose platform answers an ordinary request with a check asking whether the reader is human; the bibliographic record reports **no electronic access**. The publisher registers the front matter under its own identifier, and **that is behind the same check.** Identity confirmed at the registration agency, which also shows where the pack's material would be: chapter 3 "Getting to Decision Quality", chapter 12 and chapter 15. **A provenance finding available without the book**: the pack cites this book jointly with the Wikipedia article of the same name and records only the latter as fetched, so **the pack's six elements and weakest-link reading rest on an encyclopaedia article** that this register already classifies as a secondary carrier. |
| The Wikipedia article Decision quality | Wikipedia | online | decision-analysis-choice.md | literature | not researched: secondary carrier. |
| Howard Raiffa, Decision Analysis, Introductory Lectures on Choices under Uncertainty | Howard Raiffa, Addison-Wesley | first published 1968 by Addison-Wesley; reissued 1997 by McGraw-Hill. The register names the 1968 original and that remains right | decision-analysis-choice.md | literature | **not researched: not obtainable** (2026-09-25). A 1968 textbook, long out of print and still in copyright. **The only electronic access recorded anywhere is controlled digital lending**, which requires creating an account and taking out a loan — **a third kind of obstacle, after a price and a bot check, and this catalog declines it on the standing rule against creating accounts.** No open carrier exists. The pack's own line says it used "bibliographic pages only", so **the decision-tree framing behind two fables and the expected value of sample information behind A.6 rest on prior familiarity and nothing this catalog holds.** |
| Ralph L. Keeney and Howard Raiffa, Decisions with Multiple Objectives | Keeney and Raiffa, Wiley | Decisions with Multiple Objectives: Preferences and Value Tradeoffs, Wiley 1976; reissued by Cambridge University Press on 1 July 1993, ISBN 9780521438834, with an online edition of 5 July 2014, DOI 10.1017/CBO9781139174084 | decision-analysis-choice.md | literature | **not researched: not obtainable** (2026-09-25). Three carriers established and none open. The Wiley original is out of print. **The Cambridge reissue's own contents listing was read in full and every one of its items is behind a login — the front matter, the contents, both prefaces and all chapters.** The library record reports the only electronic access as **print-disabled**, a restriction naming a class of reader this one is not in. **A useful negative**: at Mayo 2018 the same publisher gave the preface away, so **a free preface is a per-title decision and not a house rule**. The pack's own line says it used "search summaries in-session" for this book and for both Keeney rows. |
| Ralph L. Keeney, Value-Focused Thinking | Ralph L. Keeney, Harvard University Press | Value-Focused Thinking: A Path to Creative Decisionmaking, Harvard University Press 1992, with printings of 1996 and 2009; the electronic edition is registered at DOI 10.2307/j.ctv322v4g7 | decision-analysis-choice.md | literature | **not researched: not obtainable** (2026-09-25). Sold by its publisher; the bibliographic record reports **no electronic access** for any printing. The electronic edition resolves to an aggregator that answers with a **client challenge requiring JavaScript**, which is a bot check this catalog does not pass. **The register names the 1992 first edition and that remains right.** The pack cites this book together with Keeney and Raiffa 1976 behind two standpoints and four vocabulary rows, on "search summaries in-session". |
| Keeney's 1996 European Journal of Operational Research article of the same title | Ralph L. Keeney | EJOR, 1996 | decision-analysis-choice.md | literature | not researched: low value. Cited in the same bullet as the book. |
| David E. Bell, Howard Raiffa and Amos Tversky (eds.), Decision Making, Descriptive, Normative and Prescriptive Interactions | Bell, Raiffa and Tversky, Cambridge University Press | 1988, chapter 1 abstract | decision-analysis-choice.md | literature | not researched: low value. The abstract only, behind one standpoint. |
| Daniel Kahneman and Amos Tversky, Prospect Theory | Daniel Kahneman and Amos Tversky, **in that order** | Prospect Theory: An Analysis of Decision under Risk, Econometrica 47(2), pages 263 to 292, March 1979; DOI 10.2307/1914185 | decision-analysis-choice.md (named, not used) | literature | **not researched: not obtainable** (2026-09-25). Three routes, all closed: the identifier resolves to an aggregator answering with a **client challenge requiring JavaScript**; the current publisher's platform answers 403 behind a check asking whether the reader is human; and **the learned society that publishes the journal gates its own page with "Log In To View Full Content"**. The society's page does give the full abstract. **A carrier defect worth recording**: that same page generates its MLA, Chicago and APA citations as "Tversky, Amos, and Daniel Kahneman", **reversing the published author order**, which both the registration agency and the aggregate record give as Kahneman then Tversky. A reader copying the publisher's own citation would misattribute first authorship. |
| Daniel Kahneman and Amos Tversky, Choices, Values, and Frames | Kahneman and Tversky | American Psychologist, 1984 | decision-analysis-choice.md (named, not used) | literature | not researched: low value. Recorded as a tradition not adopted. |
| Valerie Belton and Theodor J. Stewart, Multiple Criteria Decision Analysis, An Integrated Approach | Belton and Stewart, Kluwer | 2002 | decision-analysis-choice.md (named, not used) | literature | not researched: low value. Recorded rather than blended. |
| The Wikipedia article Multiple-criteria decision analysis | Wikipedia | online | decision-analysis-choice.md | literature | not researched: secondary carrier. |
| Bernard Roy, The European school of MCDA | Bernard Roy | Journal of Multi-Criteria Decision Analysis, 1996 | decision-analysis-choice.md (named, not used) | literature | not researched: low value. Recorded as the silenced constructivist school. |
| Alexis Tsoukiàs, From decision theory to decision aiding methodology | Alexis Tsoukiàs | EJOR, 2008 | decision-analysis-choice.md (named, not used) | literature | not researched: low value. Same bullet as Roy. |
| Alberto Colorni and Alexis Tsoukiàs, What is a decision problem? | Colorni and Tsoukiàs | arXiv, 2023 | decision-analysis-choice.md (named, not used) | literature | not researched: low value. The abstract only. |
| Kenneth J. Arrow and Anthony C. Fisher, Environmental Preservation, Uncertainty, and Irreversibility | Kenneth J. Arrow and Anthony C. Fisher | Quarterly Journal of Economics 88(2), pages 312 to 319, May 1974; DOI 10.2307/1883074 | decision-analysis-choice.md | literature | **not researched: not obtainable** (2026-09-25). Three routes, all closed: the identifier resolves to an aggregator answering with a **client challenge**, the journal's publisher answers 403 behind a check asking whether the reader is human, and the economics preprint service lists the article without an open copy. **The substantive question the row carries is therefore still open**, and the pack itself states it: the Arrow-Fisher **quasi-option value** (the value of information preserved by not foreclosing) and the Dixit-Pindyck **value of waiting** (which includes a postponement component independent of information) are **not the same quantity**, the pack's row uses the former, and neither source is held here. |
| Avinash K. Dixit and Robert S. Pindyck, Investment under Uncertainty | Dixit and Pindyck, Princeton | 1994 | decision-analysis-choice.md (named, not used) | literature | not researched: low value. The reading the pack does not take. |
| Paul Mensink and Till Requate, on the non-equivalence of the two option values | Mensink and Requate | Resource and Energy Economics, 2005 | decision-analysis-choice.md | literature | not researched: low value. One note in the option-value bullet. |
| The Wikipedia article Real options valuation | Wikipedia | online | decision-analysis-choice.md | literature | not researched: secondary carrier. |
| Leonard J. Savage, The Foundations of Statistics | Leonard J. Savage | first edition, 1954 | decision-analysis-choice.md | historical-intellectual-source | [researched](sources/savage-1954.md) |
| Daniel Ellsberg, Risk, Ambiguity, and the Savage Axioms | Daniel Ellsberg | Quarterly Journal of Economics 75(4), pages 643 to 669, November 1961; DOI 10.2307/1884324 | decision-analysis-choice.md | literature | **not researched: not obtainable** (2026-09-25). Four routes, all closed: the identifier resolves to an aggregator answering with a **client challenge**; the journal's publisher answers 403 behind a check asking whether the reader is human; the journal's **legacy open-archive address is dead** and redirects into that same check; and the economics preprint service lists the article without an open copy. **No other document was substituted** — Ellsberg's 1962 thesis and any report version are different documents. The neighbour is held: `sources/savage-1954.md` records that the pack cites this paper with Savage in one bullet, and its own Known gaps already says that **what Savage wrote about Ellsberg's criticism in his second edition is not established**. |
| Kenneth J. Arrow, Social Choice and Individual Values | Kenneth J. Arrow | first edition, 1951 | decision-analysis-choice.md | historical-intellectual-source | [researched](sources/arrow-1951.md) |
| The Condorcet cycle | not attributed | none | decision-analysis-choice.md | historical-intellectual-source | not researched: out of scope. A result named without a work. |
| Robin Gregory, Lee Failing, Michael Harstone, Graham Long, Tim McDaniels and Dan Ohlson, Structured Decision Making | Gregory and colleagues, Wiley-Blackwell | 2012 | decision-analysis-choice.md | literature | not researched: low value. One fable's consequence table and one negative-space bullet. |
| The analytic hierarchy process and its critics | not attributed | none | decision-analysis-choice.md (named, not used) | framework | not researched: out of scope. A method named without a work. |
| Naturalistic decision making (Klein) | Klein | no work identified | decision-analysis-choice.md (named, not used) | literature | not researched: out of scope. A research programme named without a work. |
| Knight | Knight | no work identified | decision-analysis-choice.md (named, not used) | historical-intellectual-source | not researched: low value. Named as one pole of the risk and uncertainty disagreement; no work identified. |

## Public power and administration

`public-power-good-administration.md` cites nothing and assumes no jurisdiction's doctrine. Its rows
are the discipline, the procedural components it uses, and the doctrines it names in order to leave
them unfilled. The four entries are what the first wave researched in that silence.

| source as cited | issuer or author | identifier and edition | cited by | provisional type | entry or gap |
| --- | --- | --- | --- | --- | --- |
| Administrative decision-making and its review, as a discipline | not attributed | none | public-power-good-administration.md | framework | not researched: out of scope. The pack's own discipline. |
| Good administration | not attributed | none | public-power-good-administration.md | framework | not researched: out of scope. Named as the pack's subject, with no instrument behind it. |
| Participation, the right to be heard | not attributed | none | public-power-good-administration.md | framework | not researched: out of scope. A procedural component named without a source. |
| The reasonable-observer test for apparent conflict of interest | not attributed | none | public-power-good-administration.md | framework | not researched: out of scope. An allusion; no instrument is named. |
| The civil-law reading of an annulled act | not attributed | none | public-power-good-administration.md (named, not used) | law-or-regulation | not researched: out of scope. A tradition the pack refuses to choose between. |
| The common-law reading of an annulled act | not attributed | none | public-power-good-administration.md (named, not used) | law-or-regulation | not researched: out of scope. The second half of the same refusal. |
| Ratification, nullity, irregularity | not attributed | none | public-power-good-administration.md (named, not used) | law-or-regulation | not researched: out of scope. Three doctrinal outcomes one fable declines to choose between. |
| Proportionality | not attributed | none | public-power-good-administration.md (named, not used) | law-or-regulation | not researched: out of scope. Substantive doctrine the pack leaves out. |
| Legitimate expectation | not attributed | none | public-power-good-administration.md (named, not used) | law-or-regulation | not researched: out of scope. Substantive doctrine the pack leaves out. |
| Public-interest standing, and the standing of associations | not attributed | none | public-power-good-administration.md (named, not used) | law-or-regulation | not researched: out of scope. Forms of standing no fable witnesses. |
| The difference between a discretionary and a bound decision | not attributed | none | public-power-good-administration.md (named, not used) | law-or-regulation | not researched: out of scope. A doctrinal distinction no fable witnesses. |
| Recommendation CM/Rec(2007)7 on good administration, with the appended Code | Committee of Ministers of the Council of Europe | CM/Rec(2007)7, adopted 20 June 2007 | none (neighbour of public-power-good-administration.md) | guidance | [researched](sources/coe-recommendation-2007-7-good-administration.md) |
| The European Code of Good Administrative Behaviour | European Ombudsman | text approved 6 September 2001, later updated | none (neighbour of public-power-good-administration.md) | guidance | [researched](sources/european-code-of-good-administrative-behaviour.md) |
| Charter of Fundamental Rights of the European Union | European Parliament, Council and Commission | 2012/C 326/02, consolidated text of 26 October 2012 | none (neighbour of public-power-good-administration.md) | law-or-regulation | [researched](sources/eu-charter-fundamental-rights-2012.md) |
| Regulation (EC) No 1049/2001 on public access to documents | European Parliament and Council | Regulation (EC) No 1049/2001, adopted 30 May 2001, unamended | none (neighbour of public-power-good-administration.md) | law-or-regulation | [researched](sources/regulation-1049-2001-access-to-documents.md) |

## Named but not held

Every source that an entry points at as a predecessor, a successor or a related source, and that the
catalog does not hold. Some are earlier or later editions of works we do hold; some are the neighbours
the first wave meant to write and did not; some are instruments no pack has ever cited. This is the
visible edge of the catalog. It is not tidied away, and it is not a work list: nothing here has been
judged worth an entry, only recorded as named.

Two entries, `iso-iec-27001-2022` and `iso-iec-27002-2022`, write `external:iso-31000-2018` for a
source the catalog does hold. That is a defect in those two entries, not an edge, and it is not
listed below.

- 2023 Handbook of the International Code of Ethics for Professional Accountants, predecessor, from `iesba-code-2024`
- 2025 Handbook of the International Code of Ethics for Professional Accountants, successor, from `iesba-code-2024`
- Article 29 Working Party Opinion 1/2010 on controller and processor, WP 169, predecessor, from `edpb-guidelines-07-2020-controller-processor`
- `as9100d`, related, from `iso-9001-2015`
- Commission Decision 2005/909/EC, predecessor, from `eu-audit-regulation-537-2014`
- COPE Retraction guidelines, version 1, September 2009, predecessor, from `cope-retraction-guidelines-2019`
- COPE Retraction guidelines, released 4 September 2025, successor, from `cope-retraction-guidelines-2019`
- `coretrustseal-requirements`, related, from `iso-16363-2012`
- COSO Enterprise Risk Management, Integrated Framework (2004), predecessor, from `coso-erm-2017`
- `coso-internal-control-2013`, related, from `coso-erm-2017`
- Council Directive 78/660/EEC and Council Directive 83/349/EEC, predecessors, from `eu-accounting-directive-2013-34`
- Council Directive 94/56/EC, predecessor, from `eu-regulation-996-2010-aviation-occurrences`
- `csrd-2022-2464`, related, from `eu-audit-regulation-537-2014`
- Directive 95/46/EC, predecessor, from `gdpr-2016-679`
- Directive 1999/93/EC, predecessor, from `eidas-regulation-910-2014`
- Directive 2006/42/EC, predecessor, from `machinery-regulation-2023-1230`
- Directive (EU) 2016/1148, predecessor, from `nis2-directive-2022-2555`
- `draft-ietf-oauth-v2-1`, related, from `rfc-6749-oauth-2-0`
- `duranti-diplomatics-1989`, related, from `interpares-project`
- EIA-748-D (2019), predecessor, from `eia-748-earned-value`
- `ellsberg-1961`, related, from `savage-1954`
- `en-13306-2017`, related, from `iec-60050-192-2015` and `iso-14224-2016`
- `eu-regulation-376-2014-occurrence-reporting`, related, from `eu-regulation-996-2010-aviation-occurrences`
- `eu-statutory-audit-directive-2006-43`, related, from `eu-audit-regulation-537-2014` and `iesba-code-2024`
- `fsc-std-40-004-v3-1`, related, from `iso-22095-2020`
- `greenland-et-al-2016`, related, from `asa-statement-p-values-2016`, `goodman-fanelli-ioannidis-2016` and `ich-e9-r1-2019`
- GS1 EPCIS 1.2 (September 2016), predecessor, from `gs1-epcis-2-0`
- GUM:1995, Guide to the expression of uncertainty in measurement, ISO/TAG 4, predecessor, from `jcgm-100-2008-gum`
- `hew-1973-fair-information-practice`, related, from `convention-108-plus-cets-223`
- `hollnagel-safety-i-and-safety-ii-2014`, related, from `dekker-field-guide-2014`
- `iaf-md-26-2023`, related, from `iso-iec-27001-2022`
- `iatf-16949-2016`, related, from `iso-9001-2015`
- IAS 8, Net Profit or Loss for the Period, Fundamental Errors and Changes in Accounting Policies, revised 1993, predecessor, from `ias-8`
- IAS 21, The Effects of Changes in Foreign Exchange Rates, revised 1993, predecessor, from `ias-21`
- IEC 31010:2009, predecessor, from `iec-31010-2019`
- IEC 60050-191:1990, sections 1 to 20, predecessor, from `iec-60050-192-2015`
- IEC 61508:1998, predecessor, from `iec-61508-2010`
- `ieee-1012-2016`, related, from `iso-iec-ieee-15288-2023`
- `iia-three-lines-model-2020`, related, from `coso-erm-2017`
- ILAC-G8:03/2009, Guidelines on the Reporting of Compliance with Specification, predecessor, from `ilac-g8-2019`
- `incose-se-handbook-2023`, related, from `iso-iec-ieee-15288-2023`
- Incoterms 2010, predecessor, from `incoterms-2020`
- International Framework for Assurance Engagements (2005 text), predecessor, from `iaasb-assurance-framework-2013`
- International Standards for the Professional Practice of Internal Auditing (2017 IPPF), predecessor, from `iia-global-internal-audit-standards-2024`
- International vocabulary of basic and general terms in metrology, second edition, 1993, predecessor, from `jcgm-200-2012-vim`
- `intosai-issai-200`, related, from `iesba-code-2024` and `iia-global-internal-audit-standards-2024`
- ISA 200 (pre-clarity text), predecessor, from `isa-200`
- ISA 500 (pre-clarity text), predecessor, from `isa-500`
- ISA 560 (pre-clarity text), predecessor, from `isa-560`
- ISAE 3000 (2003), predecessor, from `isae-3000-revised-2013`
- ISO 5725:1986, Precision of test methods, predecessor, from `iso-5725-1994`
- ISO 5725-1:2023, with the later editions of parts 2 to 5, successors, from `iso-5725-1994`
- ISO 9000:2005, predecessor, from `iso-9000-2015`
- ISO 9000:2026, successor, from `iso-9000-2015`
- ISO 9001:2008, predecessor, from `iso-9001-2015`
- ISO 14224:2006, predecessor, from `iso-14224-2016`
- ISO 14721:2003, predecessor, from `iso-14721-oais-2012`
- ISO 14721:2025, successor, from `iso-14721-oais-2012`
- ISO 15489-1:2001, predecessor, from `iso-15489-1-2016`
- ISO 16363:2025, successor, from `iso-16363-2012`
- ISO 19011:2011, predecessor, from `iso-19011-2018`
- ISO 19011:2026, successor, from `iso-19011-2018`
- ISO 21500:2012, predecessor, from `iso-21502-2020`
- ISO 31000:2009, predecessor, from `iso-31000-2018`
- ISO/CD 31000, successor in development, from `iso-31000-2018`
- ISO 31073:2022, successor by the issuer's own signposting, from `iso-guide-73-2009`
- `iso-22005-2007`, related, from `iso-22095-2020`
- `iso-23081-1-2017`, related, from `iso-15489-1-2016`
- `iso-30300-2020`, related, from `iso-15489-1-2016`
- `iso-55000-2024`, related, from `iec-60050-192-2015`
- ISO/IEC Guide 73:2002, predecessor, from `iso-guide-73-2009`
- ISO/IEC 17025:2005, predecessor, from `iso-iec-17025-2017`
- `iso-iec-17000-2020`, related, from `iso-9000-2015`
- `iso-iec-17021-1-2015`, related, from `iso-19011-2018` and `iso-9001-2015`
- ISO/IEC 27001:2013, predecessor, from `iso-iec-27001-2022`
- ISO/IEC 27002:2013, predecessor, from `iso-iec-27002-2022`
- `iso-iec-27000-2018`, related, from `iso-iec-27001-2022` and `iso-iec-27002-2022`
- `iso-iec-27005-2022`, related, from `iso-iec-27001-2022` and `iso-iec-27002-2022`
- `iso-iec-27006-1-2024`, related, from `iso-iec-27001-2022`
- ISO/IEC 27017:2015, predecessor, from `iso-iec-27017-2026`
- `iso-iec-27701`, related, from `iso-iec-27002-2022`
- ISO/IEC/IEEE 15288:2015, predecessor, from `iso-iec-ieee-15288-2023`
- `iso-iec-ieee-29148-2018`, related, from `iso-iec-ieee-15288-2023`
- `kahneman-tversky-1979`, related, from `howard-1968-foundations` and `savage-1954`
- `keeney-raiffa-1976`, related, from `arrow-1951` and `howard-1966-information-value`
- `kerr-harking-1998`, related, from `cope-retraction-guidelines-2019` and `nasem-reproducibility-2019`
- `late-payment-directive-2011-7`, related, from `rome-i-regulation-593-2008`
- `marx-just-culture-2001`, related, from `dekker-field-guide-2014` and `reason-managing-risks-1997`
- `mayo-severe-testing-2018`, related, from `asa-statement-p-values-2016`
- `measuring-instruments-directive-2014-32`, related, from `jcgm-106-2012`
- `moreq2010`, related, from `iso-15489-1-2016`
- `msp-5th-2020`, related, from `iso-21502-2020`
- `nasa-se-handbook-2016`, related, from `iso-iec-ieee-15288-2023`
- NIST CSWP 6, Cybersecurity Framework Version 1.1, predecessor, from `nist-csf-2-0`
- `nist-cswp-20`, related, from `nist-sp-800-207-zero-trust`
- `nist-ir-8286r1`, related, from `nist-csf-2-0`
- `nist-sp-800-63-digital-identity`, related, from `nist-csf-2-0`, `nist-sp-800-207-zero-trust` and `rfc-6749-oauth-2-0`
- `nist-sp-800-207a`, related, from `nist-sp-800-207-zero-trust`
- `nist-sp-1299`, related, from `nist-csf-2-0`
- `nist-sp-1300`, related, from `nist-csf-2-0`
- `nist-sp-1301`, related, from `nist-csf-2-0`
- `nist-sp-1800-35`, related, from `nist-sp-800-207-zero-trust`
- `oasis-xacml-2-0`, related, from `nist-sp-800-207-zero-trust`
- `oecd-privacy-guidelines-2013`, related, from `convention-108-plus-cets-223`
- OHSAS 18001:2007, predecessor, from `iso-45001-2018`
- `oiml-v-1-2022`, related, from `jcgm-200-2012-vim`
- `openid-connect-core-1-0`, related, from `rfc-6749-oauth-2-0`
- `pmbok-7-2021`, related, from `eia-748-earned-value`, `iso-21502-2020` and `scrum-guide-2020`
- `prince2-7th-2023`, related, from `eia-748-earned-value`, `iso-21502-2020` and `scrum-guide-2020`
- RFC 5849, predecessor, from `rfc-6749-oauth-2-0`
- RFC 6750, related, from `rfc-6749-oauth-2-0`
- RFC 6819, related, from `rfc-6749-oauth-2-0`
- RFC 8252, related, from `rfc-6749-oauth-2-0`
- RFC 9700, related, from `rfc-6749-oauth-2-0`
- Rome Convention 1980 (80/934/EEC), predecessor, from `rome-i-regulation-593-2008`
- `sae-ja1012-2002`, related, from `iso-14224-2016`
- `spetzler-decision-quality-2016`, related, from `arrow-1951`, `howard-1966-information-value` and `howard-1968-foundations`
- The Field Guide to Understanding Human Error, second edition, 2006, predecessor, from `dekker-field-guide-2014`
- The Scrum Guide, November 2017, predecessor, from `scrum-guide-2020`
- ULIS and ULF, The Hague, 1964, predecessors, from `cisg-1980`
- UNIDROIT Principles 2010, predecessor, from `unidroit-picc-2016`

## Named only as a tradition not represented

What each pack says it is not. These are not sources and they get no rows above. They are recorded
because a pack's negative space is a research lead: it names, in the pack's own words, the readings
that would reject its standpoints.

**audit-assurance.md.** Management-system certification, where the third party issues a certificate
and the cycle continues through corrective action. Internal audit, a first-party function with an
advisory mandate and root-cause vocabulary. Public-sector audit, with a legislative mandate and
compliance and performance audit alongside financial audit. The United States tradition, with
integrated audits of internal control and a litigation-shaped concept of the opinion. Sustainability
and greenhouse-gas assurance. Service-organisation controls reporting. Agreed-upon procedures and
compilation. Forensic examination. The academic theory of audit evidence and the expectation gap.
Statistical sampling theory. Also absent as domains: review engagements on interim statements, tax
opinions, and audits of very small entities where the practitioner also advises.

**legal-evidence-adjudication.md.** The jury tradition, in which admissibility is decided by a judge
and weight by lay persons who give no reasons. The inquisitorial investigating judge who assembles
the file. Religious, customary and indigenous adjudication. Probabilistic and Bayesian theories of
evidence, including work on statistical evidence and likelihood ratios, which would call the pack's
refusal to quantify a dodge. Administrative adjudication, excluded as another discipline's concern,
along with internal disciplinary panels, sports tribunals, peer review, insurance claims handling and
audit findings.

**records-archives-documentary-evidence.md.** The records continuum and its Australian standards
lineage. Postcustodial and postmodern archival theory. Community archives and Indigenous data
sovereignty, for which trusted custodian is precisely the contested term. The rules of evidence of any
particular jurisdiction. Digital forensics, where chain of custody is item-level and hash-based.
Research data curation. Audiovisual and web archiving. The German and French registry traditions in
their own terms. Macro-appraisal and appraisal theory generally. Trustworthy digital repository audit.
Long-term validation of electronic signatures.

**statistical-inference.md.** The Bayesian tradition, subjective, objective and pragmatic, which would
make the posterior the primary object and call one of the pack's standpoints wrong. The likelihoodist
tradition, for which a stopping rule is irrelevant to evidence. Fiducial and structural inference,
decision-theoretic (Wald) formulations, randomisation-based inference, robust and nonparametric
traditions, and the causal-inference school. Also absent as domains: forecasting, prediction and
machine learning, official statistics disclosure control, and every Bayesian workflow.

**data-protection-purpose-limitation.md.** Contextual integrity, which would replace purpose and basis
with context-relative informational norms. The notice-and-choice sectoral tradition, which would treat
most fables as questions of what the notice said. The risk-based engineering tradition, which would
treat the pack's binary justified-or-not as a missing likelihood-and-impact assessment. Property and
control theories of privacy. The confidentiality tradition of the professions. Also absent as domains:
law enforcement and intelligence processing, children's data, journalism's exemptions, and household
use, several of which would reject the pack's assumption that a basis is always required.

**supply-chain-chain-of-custody.md.** The forensic evidence-handling tradition, where an undocumented
interval is presumptively disqualifying. Pharmaceutical serialisation as a primary standpoint.
Commodity mass-balance schemes with their own period, credit and conversion rules. Food-law
traceability as a regulatory duty rather than a scheme. Distributed-ledger provenance projects,
deliberately ignored because they answer the documentary chain and not the physical one. Customs and
authorised-operator regimes. Blood, tissue and organ traceability, art and cultural-property
provenance, and financial chain of title. Informal and smallholder supply chains without documents.

**quality-management-nonconformity.md.** Statistical process control and Deming's theory of variation.
Six Sigma and its opportunity counting. Taguchi's loss function. Pharmaceutical GMP deviation,
out-of-specification investigation and CAPA under regulatory oversight, and medical device quality
systems. The Toyota tradition of stopping the line at the first defect, total quality management, and
service quality models. Software defect management, where a defect is a bug and a requirement is a
user story. Reliability engineering's failure, fault and error. Product liability law. Juran's income
side of quality.

**requirements-verification.md.** The behaviour-driven and specification-by-example lineage, in which
the example is the requirement and the executable test is the specification. Formal methods, where
verification is proof against a formal specification. Quality management under ISO 9001 as a process
discipline rather than an item discipline. Safety cases and assurance arguments, where the unit of
verification is an argument. Regulatory conformity assessment and type certification as an activity of
an authority. Contract law on acceptance, defects and remedies. Agile definition of done and
continuous verification in deployment pipelines. The CMMI and IEEE 610 usage of validation.

**measurement-metrology.md.** Legal metrology and the Error Approach as a regulatory framework, with
maximum permissible errors, accuracy classes and verification marks. Bayesian and Monte Carlo
treatments of uncertainty and conformity. Chemical and clinical metrology, with reference-material
commutability and method-defined measurands. Nominal properties and ordinal scales. Software, economic
and psychometric measurement. Field and process instrumentation practice outside laboratories. The
history of unit definitions and realisation.

**scientific-evidence-reproducibility.md.** Bayesian inference. Qualitative and interpretive research.
Observational, historical and field sciences that cannot repeat observations. Theoretical work.
Simulation-based science. Disciplines where preregistration is unknown or inapplicable.
Research-integrity procedures as a legal or institutional process.

**safety-incident-learning.md.** Aviation safety management as an operating system. Healthcare
incident review, with root cause analysis and action and patient-safety reporting. Rail and maritime
investigation bodies. Software incident review and blameless post-mortems. Safety-II and resilience
engineering as a learning practice. Criminal and regulatory investigation of the same events. The
injured party's and the workforce's participation in investigations. Recorded and not adopted: the
single-probable-cause tradition, and Heinrich's accident triangle, which is deliberately excluded.

**reliability-maintenance.md.** Mathematical reliability and survival analysis, with Weibull fitting,
renewal and non-homogeneous Poisson processes and optimal replacement models. The prognostics and
health management community's data-driven remaining-useful-life estimation. Functional safety.
Risk-based inspection for static equipment. Rail RAMS. Military FMECA. Total productive maintenance
and OEE. Asset management's value language. Human reliability analysis. The pack states that each
would dispute its first standpoint, because functional safety and mathematics define failure without
an owner.

**decision-analysis-choice.md.** The European constructivist school of decision aiding, with
outranking methods, incomparability as a result, and preference construction with the client. The
analytic hierarchy process and its critics. Naturalistic decision making, which would regard the
decision basis as a post-hoc reconstruction. Heuristics-and-biases and nudge research as prescriptive
programmes. Robust decision making and decision making under deep uncertainty, which deliberately
refuse probabilities. Game theory. Reinforcement learning and sequential decision processes. The legal
and administrative-law understanding of a decision as a reviewable act with reasons. Frequentist,
evidential and imprecise-probability traditions, which would refuse the fables' probability
assignments as meaningless.

**project-programme-management.md.** Backlog-based agile delivery beyond the Scrum Guide's own words.
Critical chain and buffer management. The principle-led PMBOK 7 reading and its value-delivery system.
Construction contract administration in which the baseline programme has contractual status.
Product management's outcome-over-output framing. Portfolio management and prioritisation.
Reference-class forecasting and the academic project-studies literature on optimism and strategic
misrepresentation. Lean and flow-based delivery. Continental European construction and public
procurement.

**contractual-obligations-performance.md.** Consumer-protection regimes. Employment. Construction
standard forms with their own certification and variation machinery. Civil-law doctrines of good faith
and abuse of right as independent grounds. Common-law consideration and estoppel as the basis of
waiver. Equitable remedies. Islamic finance contracts. Smart contracts and automated performance.
Multi-party and platform agreements. Dispute resolution as a process that changes the record. Named as
sources a reader would look for but not consulted: the Principles of European Contract Law and the
Draft Common Frame of Reference.

**safety-incident-investigation.md.** No particular causal model or method: five whys, fault tree,
bow-tie, systems-theoretic, Swiss cheese. Blame, culpability and discipline, and what just culture
requires. Legal liability, regulator notification thresholds and reportable-incident definitions.
Human-factors taxonomies. Chain-of-custody rules for physical evidence. Healthcare, aviation and
software incident review, which share the semantics and differ in vocabulary, evidence types and
mandates. Small organisations that investigate informally.

**zero-trust.md.** Capability-based and purely cryptographic access-control systems. Identity
established other than by an identity provider, by a notary, a biometric or a physical badge.
Cross-organisation trust, federation and cross-tenant delegation. Proportionality, least privilege as
a measure, and whether a grant can be too broad. Encryption, network segmentation and lateral
movement, because the pack is about the semantics of authority and not the mechanics of containment.
Also refused as vocabulary: rankings of trustworthiness and of authentication strengths.

**risk-management.md.** Quantitative traditions, with loss distributions and calibrated probabilities.
Project risk management as schedule risk. Safety risk assessment. All three differ from the pack on
what likelihood is. Three lines of defence, assurance mapping, and who may audit the register.
Administrative law, named as the boundary where risk management stops being self-contained. Opportunity
and upside risk. Portfolio aggregation and correlation between risks.

**public-power-good-administration.md.** Any jurisdiction's doctrine, explicitly. The civil-law and
common-law readings of annulment, standing and whether reasons are constitutive, both named and
neither adopted. Proportionality, legitimate expectation and any other substantive doctrine.
Public-interest standing, standing of associations, and standing conferred by a regulator's own
initiative. The difference between a discretionary and a bound decision. Collective decision-makers,
with voting, quorum and dissent, about which a model built from this pack alone would be wrong. The
evidentiary weight of different kinds of evidence and any standard of proof. Electronic signature,
form and service rules.

**ledger-financial-control.md.** Any accounting standard, explicitly: recognition and measurement
rules are not to be filled from a standard or a textbook. Cash-basis entities, fund accounting and
continuous-close systems, which would not share several of the pack's principles. The reporting
framework its FX and restatement fables imply and it refuses to name. The law of appropriation of
payments, which must not be extracted as a fact about payments. Segregation of duties and approval of
entries, and who may post, close, reopen or restate. Multi-entity consolidation, intercompany and
elimination. Tax, depreciation, provisions, leases and every other specific accounting topic.

## Coverage, honestly stated

Recounted on 2026-09-19, against the files rather than against the previous paragraph, and the source and entry totals again on 2026-09-24. The register
lists **381 distinct sources** across nineteen sections. **203 have entries**, which is every entry the
catalog holds; each is linked from exactly one row. **178 are gaps**, by reason:

| reason | count | what it means |
| --- | --- | --- |
| not researched: interrupted | 0 | planned by the first research wave and never written |
| not researched: not obtainable | 20 | the source is identified and its identity confirmed, but no route to its text was found that this catalog is willing to use, and no summary was put in its place |
| not researched: low value | 87 | the citing pack itself treats it as marginal, records it without adopting it, cites it jointly with a work we hold, or names no work at all |
| not researched: secondary carrier | 23 | a retrieval route rather than a source |
| not researched: out of scope | 48 | a discipline, doctrine, school, method or allusion, not a document |

**The fifth reason now covers two different situations and the rows say which.** Four of them are
documents a publisher sells, where the obstacle is a price this catalog will not pay and no later attempt
will change that. The fifth, added 2026-09-25, is a document that may well be free and could not be
reached, because the publisher's platform asks the reader to prove they are human and this catalog does not
answer that question. **The second kind is worth retrying and the first is not.** Rubin 1976, added 2026-09-25, is of the
second kind and adds a third lesson: **an aggregator's open-access flag is a claim, not a fact.** That row
was reported open access under a named licence at a named repository, and the repository's own file answers
401. Check the repository, not the flag. Kerr 1998, added the same day, adds a fourth: **a
stated restriction is a request and a user-interface label is not.** ISO 21502, checked on 2026-09-25 and **not** a gap row, adds a sixth
distinction that no gap reason here covers: **a text can be free to view and unusable by this catalog.**
The publisher's browsing platform offers anonymous view-only access on terms that forbid making any copy,
forbid extracting or indexing, and forbid use "for commercial purposes, training, development, or operation
of any artificial intelligence or machine-learning system". **An entry is exactly that use**, so the terms
were read and the gate was left alone. Raiffa 1968 adds a fifth: **a loan
is not a copy.** Where the only electronic access is controlled digital lending, taking it would mean
creating an account, which this catalog does not do; such a row is not obtainable here and would be
obtainable to a reader who holds a library card. That repository says in words that the
file is restricted to its own staff, so it was not requested; elsewhere a publisher's own page carried a
heading implying restriction while the same page's link served the file unauthenticated, and that was read
the other way and recorded as such.

**The fifth reason is new, added on 2026-09-20.** Until then a gap had been either unvisited, judged
marginal, a retrieval route or not a document at all. **None of those describes a source that was gone
after and could not be had.** Leaving such a row marked interrupted would have said the work was never
started; marking it low value would have said something false about the source. The distinction the
research brief asks for — between a source inspected, a secondary description inspected, a source
identified but not held, and a source unavailable — had no place in this table, and now the third of the
four does.

**It happened again on 2026-09-20.** The pack cited MoReq2010 and ISO 16175 in one row for rendition and
component vocabulary. Reading ISO 16175 showed that its current edition defines no terms at all, so the
row's promise could only ever have been met by the withdrawn 2010 and 2011 parts. Splitting the row turned
one interrupted row into one researched row and one interrupted row: **the total went from 372 to 373 and
the gap count did not fall.** Nothing became less known. The register stopped attributing to a live
document a vocabulary that is not in it.

One gap count went up while an entry was being written, and that is the honest direction. The pack
cited ISA 240, 260, 265, 570, 600 and 230 in a single bullet and the register carried the six as one row
with one gap reason. Researching ISA 240 meant splitting that row into six, so one interrupted row became
five interrupted rows and one researched row. Nothing became less known; the register stopped hiding four
of the five gaps behind the one it named.

Seven rows and seven entries have been added since that paragraph last said 317 and 79, and the four
gap counts are unchanged because every one of the seven arrived as a new row rather than by filling a
gap. That is the shape to expect from a wave that writes neighbours: the catalog got deeper without the
backlog getting shorter, and a coverage percentage computed across the two dates would be measuring
nothing.

Three rows and three entries were added on 2026-09-24, for OWASP ASVS 5.0.0, NIST SP 800-53 Rev. 5 and NIST SP 800-218, requested as sources for the normative-sources record rather than cited by a pack. The gap counts are unchanged for the same reason as before.

Of the 379 rows, **82 are cited by no pack**, counted on 2026-09-24 by parsing the cited-by column; the paragraph before that date said 80 where the same parse finds 79, and the difference was not traced. They are entries the first wave wrote as neighbours of
what it had written, or as the instruments standing behind the four packs that cite nothing. They are
listed so that every entry the catalog holds appears here, as the design requires, and their
cited-by column says plainly that no pack cites them. From 2026-09-19 they also include the electrical
installations and measurement section, which was opened by a request rather than by a pack and which no
pack is expected to cite; a row there is a record that a document was acquired and identified, not a
record that anything in this repository depends on it. A further **78 rows are named by a pack only as
a tradition it does not represent**; they are marked `(named, not used)` and they are not endorsements
of anything.

**The first research wave was interrupted by a usage limit partway through.** That is why the
`interrupted` count is the largest single gap reason and why it falls unevenly: the metrology, audit,
data-protection and safety clusters were partly written, the ISA cluster stopped after three of
thirteen, the RCM cluster was never started, and `legal-evidence-adjudication.md` has thirteen sources
in this register and not one entry, although two of its neighbours were written. The gap is an
accident of where the wave stopped, not a judgement about the sources.

**The entries written before the interruption were not affected by it.** Nothing was truncated,
downgraded or hurried to fit; the wave stopped between entries, not inside one.

**No gap here was filled from memory or from secondary summaries to make the register look complete.**
A row with no entry says so and says why. Where a pack itself reached a source only through a mirror,
an encyclopaedia article, a training workbook or a search summary, the row says that too, and the
carrier gets its own row rather than being quietly credited to the work it stood in for. Where a pack
names a tradition without naming a work, the row says no work is identified rather than guessing one.

Two things this register cannot tell you. It does not say whether any source applies to anyone: that
is decided in an entry, under the applicability model, and a row here is only a record that a pack
cited something. And the type column is unverified wherever there is no entry, so a reader who needs
the type to be right should treat an unlinked row's token as a starting point and nothing more.








