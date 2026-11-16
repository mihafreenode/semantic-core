---
id: eia-748-earned-value
lineage: eia-748
title: EIA-748, Earned Value Management Systems
issuer: SAE International
identifier: EIA-748 (current revision EIA-748-E)
edition: revision E, issued 2026-02-17; revision D, issued 2019-01-08
status: current
status_checked: 2026-09-13
type: certifiable-management-system-standard
type_confidence: ambiguous
obligation_basis:
  - contractual-or-certification | when a contract incorporates an earned value management system clause that requires compliance with the EIA-748 guidelines
  - conditionally-applicable | when a procurement regime such as FAR Subpart 34.2 makes an earned value management system a condition of the acquisition, and the contracting officer inserts the prescribed clause
  - voluntary-guidance | when a company adopts earned value for internal programme control with no customer requirement behind it
jurisdiction: [international, non-european]
text_availability: partially-public
url: https://www.sae.org/standards/eia748e-earned-value-management-systems
packs:
  - project-programme-management | supplied the baseline discipline the pack adopts, and the only source the pack found that takes a position on whether a re-baseline may erase variances | fetched in-session (the NDIA EIA-748-D Intent Guide, not the standard)
topics: [project-delivery, earned-value, baseline, performance-measurement, procurement, government-contracting]
applicability:
  - LIKELY RELEVANT | procurement, project-delivery, contractual-requirement | the guidelines reach an organisation through a contract clause that requires an earned value management system, not through the standard itself
  - MAY APPLY | project-delivery, supplier, non-european | FAR 34.201 names Electronic Industries Alliance Standard 748 and prescribes clauses at FAR 52.234-2, 52.234-3 and 52.234-4, so a supplier to a United States federal customer may meet the trigger through the prime contract
  - MAY APPLY | project-delivery, supplier | the intent guide states that the guidelines apply to subcontracted effort through the prime, so a subcontractor can be inside the regime without contracting with the government
  - REQUIRES SPECIALIST DETERMINATION | procurement, contractual-requirement | whether a particular contract imposes the guidelines, at what threshold, and whether a system validation or surveillance regime follows, is read off the contract and the agency supplement, not off the standard
  - DOES NOT APPEAR RELEVANT | project-delivery, voluntary-adoption | absent a contract clause or an internal policy adopting it, nothing in the standard reaches an organisation; the fact that would reverse this is a customer or a tender naming EIA-748
versions:
  - EIA-748-E | current | 2026-02-17 | 27 guidelines in five process categories
  - EIA-748-D | superseded | 2019-01-08 | 32 guidelines; the revision the citing pack read through the NDIA intent guide
  - EIA-748 | original | 1998-06-01 | first issue, under the Electronic Industries Alliance
supersedes: external:EIA-748-D (2019)
superseded_by:
related_sources: [external:pmbok-7-2021, external:prince2-7th-2023]
researched: 2026-09-13
research_depth: full
---

# EIA-748, Earned Value Management Systems

## Source fact

SOURCE FACT. The standard is published and sold by SAE International. Its SAE Mobilus record gives the
sponsoring committee as G-47 Systems Engineering, an original issue date of 1 June 1998, a current
revision letter of E with a revision date of 17 February 2026, and the superseded revision as EIA-748D
issued 8 January 2019. The same record classes the document as an SAE Information Report rather than a
standard or a recommended practice, which is SAE's own content-type label and not a statement about how
customers use the document.

SOURCE FACT. The identifier carries a lineage that has changed owners. The number is an Electronic
Industries Alliance number, later carried by the Government Electronics and Information Technology
Association, and the document is now maintained and sold by SAE International. FAR 34.201(b) still names
it as "Electronic Industries Alliance Standard 748 (EIA-748)".

SOURCE FACT. Revision E contains 27 guidelines. The NDIA Integrated Program Management Division intent
guide for revision E, dated 14 May 2026, records that "Revision E guidelines were revised, merged, or
deleted to create a streamline set of 27 Guidelines", down from 32 in revision D, and that the standard
and the intent guide organise those 27 guidelines into five process categories: Organization; Planning,
Scheduling, and Budgeting; Progress Assessment and Data Collection; Analysis and Management Reports; and
Revisions and Data Maintenance.

SOURCE FACT. This entry is written at the level of the lineage rather than a single revision, because the
id it was assigned carries no revision letter. The frontmatter names revision E as current and revision D
as the revision the citing pack read. Where a statement below comes from the revision D intent guide
rather than the revision E one, it says so.

SOURCE FACT. The normative text of EIA-748 in any revision was not read. SAE sells it. The 27 guideline
statements are reprinted with SAE's permission inside the NDIA intent guide, which NDIA publishes free of
charge, and the intent guide carries NDIA's own notice that the guidelines "are the copyright of SAE
International". That is why `text_availability` is `partially-public`: the guideline statements and the
five categories can be read for nothing, the standard's Section 3 process discussion cannot.

SOURCE FACT. The imposition route is contractual. FAR Subpart 34.2 states at 34.201(a) that an earned
value management system is required for major acquisitions for development in accordance with OMB
Circular A-11, names EIA-748 at 34.201(b), and prescribes the solicitation provision and clauses at FAR
52.234-2, 52.234-3 and 52.234-4. The standard itself binds nobody; the contract clause does.

## Source summary

SOURCE SUMMARY. EIA-748 describes the characteristics an earned value management system is expected to
have. It does not prescribe software, an organisational form or a reporting format. It states what the
system produces: an integration of authorised scope, a schedule and a time-phased budget at a level where
one manager is accountable, a measurement of work accomplished against that plan, and a disciplined
process for changing the plan.

SOURCE SUMMARY (from the NDIA revision E intent guide, which reprints the guideline statements and adds
NDIA's reading of intent). The five categories run in sequence. Organization (guidelines 1 to 4) creates
control accounts at the intersection of a work breakdown structure and an organisational breakdown
structure. Planning, Scheduling, and Budgeting (5 to 13) establishes the performance measurement baseline.
Progress Assessment and Data Collection (14 to 16) measures what was accomplished and collects actual
costs. Analysis and Management Reports (17 to 23) generates variances, evaluates significant ones, and
produces a revised estimate at completion. Revisions and Data Maintenance (24 to 27) governs customer
directed changes, internal replanning, retroactive changes, and the over-target baseline.

SOURCE SUMMARY. Four guidelines carry most of the weight for the questions this catalog cares about.
Guideline 7 requires a time-phased budget baseline of scope, schedule and budget at control account level,
and the intent guide calls the resulting performance measurement baseline "the formal plan for the control
account managers to accomplish the authorized work assigned to them". Guideline 23 requires a revised
estimate at completion developed from performance to date, estimates of future resource requirements and
an evaluation of risks and opportunities, described in the intent guide as "the project manager's most
likely assessment of the cost of the project at completion". Guideline 26 controls retroactive changes to
records of work already performed, permitting them only for error correction, routine accounting
adjustments, or customer or management directed changes. Guideline 27 covers the over-target baseline and
over-target schedule, and requires advance notification to the customer before implementation.

SOURCE SUMMARY. The revision D numbering differs. The citing pack worked from revision D guidelines 8,
27, 28, 29, 30, 31 and 32. In revision E the same concerns sit at guidelines 7, 23, 24, 25, 26 and 27. A
reader following the pack's clause references into revision E will not find them at the numbers the pack
gives.

## Applicability hints

APPLICABILITY HINT. The standard's own trigger is a contract. Nothing in EIA-748 states that an
organisation is in scope. What puts an organisation in scope is a clause, and the clause comes from a
procurement regime. FAR 34.201 is the clearest published example: it ties the requirement to major
acquisitions for development under OMB Circular A-11 and leaves other acquisitions to agency procedures.
Agency supplements, notably the defence supplement, add their own thresholds and their own validation
expectations. None of that is visible from the standard.

APPLICABILITY HINT. The reach extends past the signing party. The intent guide states that the guidelines
apply to subcontracted effort, and describes subcontractor schedule and budget plans being reconciled with
the prime's. A supplier two tiers down a defence programme can therefore be operating inside the regime
without having read a word of the standard.

APPLICABILITY HINT. What a software model cannot know: whether the contract in question actually carries
an earned value clause; which dollar threshold the agency applied; whether the organisation's system has
been through a formal validation or is merely required to be compliant; whether a surveillance body has
open findings; and whether the customer has approved an over-target baseline, which changes what the
reported variances mean.

APPLICABILITY HINT. Outside government contracting the standard is a source of practice rather than an
obligation. Commercial organisations adopt earned value voluntarily, and adopt parts of it. A voluntary
adopter is not thereby subject to anything, which is why this entry carries a negative verdict naming the
fact that would reverse it.

## What it asks about

- **Obligation families.** Decomposition of authorised scope and assignment of responsibility; integrated
  scheduling; time-phased budgeting to a control account; objective measurement of accomplishment; actual
  cost collection at the level at which budget was set; variance generation and evaluation; forecasting a
  cost at completion; and disciplined control of changes to the baseline.
- **Distinctions it insists on.** Budget is not estimate: the performance measurement baseline is the plan
  against which performance is measured, while the estimate at completion is a forecast, and guideline 23
  treats the two as different documents produced by different processes. Contract budget base is not total
  allocated budget: they are equal except when an over-target baseline has been approved, and the gap
  between them is the visible record that the plan now exceeds what was contracted. Authorised work is not
  started work: no work begins before a work authorisation. Correction is not replanning: guideline 26
  permits adjustment for error but treats the elimination of variances as a separate, notifiable act.
- **Actors and responsibilities.** The control account manager owns a control account and is accountable
  for the work in it. The project manager owns the estimate at completion. The customer receives advance
  notification of an over-target baseline and, the intent guide says, typically approves it. A separate
  surveillance or acceptance body may assess the system, but that body is named by the contract, not by
  the standard.
- **Decisions it expects.** Whether to authorise work; whether a variance is significant enough to analyse;
  what the estimate at completion now is; whether to make a retroactive adjustment and on what ground;
  whether to make a single point adjustment that eliminates variances; and whether to go to an over-target
  baseline or over-target schedule.
- **Evidence and records.** A time-phased baseline that can be compared period to period; work
  authorisation documents recording scope, period of performance and budget agreed between the project
  manager and the control account manager; earned value input source documents; variance analyses with
  explanations; a documented change control process with its policy on retroactive changes; and a record
  reconciling current to prior budgets.
- **Lifecycle and time.** The baseline is expected to be in place as early as possible after contract award
  or authority to proceed. Measurement is periodic, conventionally monthly. Comprehensive bottom-up
  estimates at completion are prepared periodically rather than every period. Summary level planning
  packages are converted into control accounts at the earliest opportunity under a planning horizon or
  rolling wave.
- **Review, correction and reassessment.** Significant variances are identified and evaluated; indirect
  cost variances are evaluated separately; estimates at completion are updated at control account level and
  rolled into a project estimate; retroactive changes are controlled; and formal reprogramming is the
  reviewed decision of last resort when the remaining budget can no longer support valid measurement.
- **External dependencies.** The contract and the procurement regime that put the guidelines there; the
  NDIA Integrated Program Management Division intent guide, which is the industry reading of what each
  guideline means; agency validation and surveillance regimes; and the organisation's own accounting
  system, since actual costs come from it.
- **Assurance implications.** Compliance is assessed against the guidelines by or on behalf of the
  customer. The intent guide is explicit that customers should weigh past acceptance, company policy and
  surveillance activity before deciding to run a compliance assessment, which tells you that assessment is
  a customer decision rather than a periodic certificate.

## Semantic reading

SEMANTIC READING. This is the source in the whole project set that most clearly separates a commitment
from a forecast and then refuses to let one silently become the other. The performance measurement
baseline is a dated, approved artefact; the estimate at completion is a current claim about the future
that is expected to move. A model that stores one field called "cost" and overwrites it monthly has
collapsed exactly the distinction guideline 23 and guideline 7 hold apart. This is the pack's standpoint 1
and standpoint 2, and the pack got them from here.

SEMANTIC READING. Guideline 26 is the strongest statement any of the project sources makes about
correction. It treats a change to a record of work already performed as a different kind of act from a
change to the plan for work not yet performed, and it makes the ground for the change part of the record:
error correction, routine accounting adjustment, or a directed change. Our reading is that a model needs
a reason code on a correction, not merely a new value and a timestamp, and that the earlier value has to
survive. The intent guide's own justification is that retroactive changes "may mask variance trends".

SEMANTIC READING. The over-target baseline gives a clean model of re-baselining without erasure. A new
baseline is established for remaining work; the contract budget base does not move; the difference between
contract budget base and total allocated budget is itself a recorded fact; and the customer is told in
advance. The pack's terminology row on "re-baseline" says this is "the closest to a position" any of its
sources takes, and adopts it. The thing a model must carry, on our reading, is not just the new baseline
version but the authority who was notified and the date they were notified, because that is what makes the
new baseline legitimate rather than a quiet edit.

SEMANTIC READING. Derivation is explicit here in a way it rarely is elsewhere. Earned value, cost
variance, schedule variance and estimate at completion are all computed from a named baseline and a stated
earning technique. Change the baseline and every derived number changes without any work having moved.
Our reading is that each of these numbers needs a pointer to the baseline version it was computed against,
or it is not a measurement of anything. This is the pack's standpoint 6.

SEMANTIC READING. On status reporting the standard is nearly silent about honesty and loud about
mechanism. It requires variances to be generated and significant ones to be evaluated; it does not address
the possibility that a manager's judgement of status is sincerely wrong. The pack's standpoint 5 comes
from the management literature, not from here. What EIA-748 contributes is the narrower claim that a
variance is a computed quantity with a stated provenance, so a disagreement about status can at least be
traced to a disagreement about a baseline, an earning technique or a booked actual.

SEMANTIC READING (on the ambiguous type). Two readings of what this document is. Read one: it is a
management-system standard, because the 27 guidelines are pass or fail criteria for an organisational
system and an external party assesses a system against them. Read two: it is a technical specification of
a measurement method, because what it actually pins down is how accomplishment is measured and how derived
quantities are computed. The taxonomy's test for the first reading half fails, because no accredited
certification scheme exists for EIA-748; what exists instead is customer acceptance and government
surveillance under a contract. SAE's own content-type label, Information Report, is a third reading again.
What would settle it is a statement from SAE about the document's classification and from a validating
authority about the legal character of a validation decision. Until then the entry records the ambiguity
rather than picking one.

## Assurance questions

- ASSURANCE QUESTION. Which contract clause imposes the guidelines on this programme, which revision of
  EIA-748 does it name, and does the system description map to that revision's guideline numbering?
- ASSURANCE QUESTION. For the last reported cost variance, which baseline version was it computed against,
  which earning technique produced the earned value, and can both be produced from the record?
- ASSURANCE QUESTION. Has a retroactive change been made to performance to date data in the last twelve
  months, and for each one, what ground was recorded and what was the value before the change?
- ASSURANCE QUESTION. Has a single point adjustment been made that eliminated existing variances, and if
  so, on what date was the customer informed and in what form?
- ASSURANCE QUESTION. If an over-target baseline is in place, what is the current gap between contract
  budget base and total allocated budget, and where in the reporting is that gap visible to the reader of
  a variance report?
- ASSURANCE QUESTION. When the project manager's estimate at completion last moved materially, what
  changed: performance to date, an estimate of future conditions, or a risk assessment?
- ASSURANCE QUESTION. For subcontracted work, are the subcontractor's schedule and budget plans
  reconcilable to the prime's baseline, and who checks that?

## Specialist questions

- SPECIALIST QUESTION. For a **government contracts lawyer or contracting specialist**: does this contract,
  read with its agency supplement, impose the EIA-748 guidelines, at what threshold, and does it require a
  validated system or only a compliant one? The answer is in the clause and the supplement, not in the
  standard, and the consequences of getting it wrong are contractual.
- SPECIALIST QUESTION. For the **customer's earned value surveillance or acceptance body**: is this
  organisation's system currently accepted, and are there open findings? Acceptance status is a decision
  that body holds, and the intent guide says customers weigh past acceptance before deciding to reassess.
- SPECIALIST QUESTION. For an **auditor or cost accountant**: are actual costs collected at the level at
  which budget was authorised, and does the accounting system support that without adjustment? Whether the
  general ledger can do this is a question about the books, not about the project.
- SPECIALIST QUESTION. For a **scheduler or planning specialist**: is the integrated master schedule
  horizontally and vertically integrated in the sense the guidelines use, and would the critical path
  survive scrutiny? This is a technical judgement about a schedule network.

## Terminology

- **Baseline.** Here the performance measurement baseline: a time-phased budget for authorised work at
  control account level, distinct from the contract budget base and from the total allocated budget.
  Guideline 7 in revision E. Note that this is a budget, not a set of approved document versions, which is
  what PRINCE2 means by the word, and not a schedule under configuration control, which is what the GAO
  schedule guide means.
- **Forecast.** Here the estimate at completion: guideline 23 requires it to be developed from performance
  to date, estimates of future resource requirements, and an evaluation of risks and opportunities. It is
  a claim about the future that is expected to be revised, and the standard never calls it a plan.
- **Correction.** Guideline 26 uses the word narrowly: an adjustment to records of work already performed,
  permitted for error correction, routine accounting adjustment or a directed change. Replanning remaining
  work is a different act under guidelines 24 and 25.
- **Variance.** A computed difference between earned value and either budget or actual cost, generated at
  guideline 17 and evaluated at guideline 18. It is arithmetic, not judgement. The word does not carry the
  sense of a permitted departure that it carries in construction contracts.
- **Authority.** Distributed here across work authorisation, which the intent guide describes as the formal
  agreement between the project manager and the control account manager, and customer authorisation, which
  is what moves contractual budget values. Two different authorities, two different artefacts.
- **Significance.** Guideline 18 speaks of significant variances, and leaves the threshold to the
  organisation's documented process. The word does its work here as a reporting threshold, not as a
  statistical or an accounting-materiality concept.
- **Risk.** Treated as an input to the estimate at completion and to baseline planning, and paired
  throughout revision E with opportunity. The standard does not define risk; it uses the word as the
  reason an estimate moves.

## Pack relationships

The `project-programme-management` pack cites the NDIA Integrated Program Management Division intent guide
for EIA-748-D, August 2018, and states it fetched that PDF in session and extracted its text. It did not
read the standard. It also recorded that "EIA-748-E (2026, 27 guidelines) was noted in search results and
not read", so the pack knew a newer revision existed and worked from the older one deliberately.

The pack's header adopts "EIA-748 style baseline discipline", and the pack chose this source over the
nearer alternatives for a specific reason it states: on re-baselining, "EIA-748 forbids it from erasing
variances, which is the closest to a position" among its sources. PRINCE2 offers an exception plan, PMBOK
offers a definition, Scrum has no referent for the concept at all. Only this source says what may not be
done. That is why it is in the catalog even though its own reach is limited to organisations under a
particular kind of contract.

The pack attributes standpoints 1 and 6 to it, the vocabulary rows baseline, baseline version,
re-baseline, earned value, estimate at completion and variance, and fables 3, 4 and 9. It flagged
disagreement on "baseline" and "re-baseline".

One caution for a reader of the pack. Because the pack worked from revision D, its guideline numbers are
revision D numbers. Its guideline 8 is revision E guideline 7; its guideline 27 is revision E guideline
23; its guidelines 30 and 32 map onto revision E guideline 26; its guideline 8 over-target material is
revision E guideline 27. The substance the pack relied on survives the renumbering, but the citations do
not.

## Provenance

Fetched in this session, 2026-09-13:

- SAE Mobilus record for EIA748E, https://saemobilus.sae.org/standards/eia748e-earned-value-management-systems,
  read through a fetch tool that summarised the page. It gave the designation, title, committee G-47
  Systems Engineering, issue date 1 June 1998, revision date 17 February 2026, revision letter E, status
  revised, superseded document EIA748D issued 8 January 2019, and the content type Information Report. The
  two SAE product pages at www.sae.org rendered as empty shells and gave nothing.
- NDIA IPMD, Earned Value Management Systems EIA-748-E Intent Guide, 14 May 2026, fetched from
  https://www.ndia.org/-/media/sites/ndia/divisions/ipmd/division-guides-and-resources/2026/ndia_ipmd_intent_guide_ver_e_rev_05142026.pdf
  and text extracted locally. Read directly, in full, for the guideline titles, the five categories, the
  change history log, and the intent text for guidelines 7, 23, 26 and 27. Every quotation in this entry
  comes from this document.
- FAR Subpart 34.2, https://www.acquisition.gov/far/subpart-34.2, read through a summarising fetch, for
  34.201(a) to (d) and the prescribed clauses.
- A general web search established that revision E was released in February 2026 with 27 guidelines. It
  was used only to locate the SAE and NDIA records and is not relied on for any fact stated above.

Read only as a secondary summary: nothing beyond the search results named above.

Prior familiarity, unverified: none relied on.

Attempted and refused or unavailable: https://webstore.ansi.org/standards/sae/saeeia748e2026 returned
HTTP 403. The two SAE pages named above returned pages with no content.

The normative text of EIA-748, in revision D or revision E, was not read. The guideline statements were
read only as reprinted in the NDIA intent guide, with SAE's permission, and the intent guide's reading of
their intent is NDIA's reading, not SAE's.

## Known gaps

- The full text of EIA-748-E, in particular Section 3, the EVMS process discussion, which the intent guide
  says it supplements. It is sold by SAE International and would settle how much of the process detail is
  in the standard and how much is NDIA's gloss.
- SAE's own classification of the document. The Mobilus record's content type reads Information Report,
  which in SAE's scheme is weaker than a standard or a recommended practice. A statement from SAE, or the
  document's own foreword, would settle whether that label is meaningful here or an artefact of the EIA
  lineage. This is what keeps `type_confidence` at ambiguous.
- The page count and the exact scope statement of revision E, which the Mobilus record did not give.
- What revision E actually changed in substance, as opposed to the count of guidelines. The intent guide's
  change history log records the renumbering; a redline or the standard's own foreword would show the rest.
- Which defence and civil agency supplements impose validation as opposed to compliance, and at what
  thresholds. That is in the agency supplements, not in FAR Subpart 34.2.
- Whether any regime outside United States federal contracting imposes EIA-748, which would change the
  jurisdiction field. National defence procurement regimes elsewhere would be the place to look.
