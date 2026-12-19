# The applicability model

Applicability is recorded as conditions with a verdict and a reason. Never as a boolean, never as a
legal determination, and never inferred from a title.

This page is authoritative for two vocabularies the validator enumerates: the four verdicts, and the
condition tokens in the first column of every table under **Conditions**. The same tokens are the
router's query language. A token that meant one thing in an entry and another in a query would make
the router lie, which is why there is one list and it lives here.

## The line format

Each `applicability` line in an entry's frontmatter is three fields separated by pipes:

```
VERDICT | condition, condition, condition | reason
```

The reason must name the source's own trigger: its scope clause, its addressees, its defined terms, its
annex, or the instrument that references it. A reason that only restates the title is a validation
failure waiting to be caught by a reader, and the reviewer's question is always the same: where in the
source does that trigger appear?

## The four verdicts

| verdict | means | does not mean |
| --- | --- | --- |
| `LIKELY RELEVANT` | the conditions match the source's own stated trigger, and a competent reader would expect to have to deal with this source | that it applies; scope, thresholds and exemptions are not settled here |
| `MAY APPLY` | the conditions overlap the source's trigger, and something not visible from a software model decides | that it probably applies; this verdict is an instruction to investigate |
| `DOES NOT APPEAR RELEVANT` | on the conditions given, the source's own trigger is not met | that it is safe to ignore; a changed fact can change this, which is why the reason names the fact |
| `REQUIRES SPECIALIST DETERMINATION` | the question is of a kind that a model cannot answer at all | that the question is hard; it means the answer belongs to a named competent person |

Every entry carries at least one line, and at least one specialist question. An entry whose every line
is `LIKELY RELEVANT` is suspicious: sources that apply to everyone are rare, and usually the entry has
not yet found the trigger.

## Conditions

### Jurisdiction and geography

| token | meaning |
| --- | --- |
| `eu-eea` | the European Union or the European Economic Area as a whole |
| `slovenia` | a Slovenian legal connection needs examination, independently of any Union instrument |
| `eu-member-state` | the law of a particular member state matters, not only Union law |
| `european-non-eu` | Europe outside the Union, including the United Kingdom and Switzerland |
| `international` | applies or is used across jurisdictions, typically through adoption or trade |
| `national-law-dependent` | the answer depends on a national implementation or derogation |
| `non-european` | a source whose home jurisdiction is outside Europe |
| `cross-border-transfer` | data, goods or services cross a jurisdictional boundary |

### Organisation kind

| token | meaning |
| --- | --- |
| `public-authority` | a body exercising public power or performing a public task |
| `private-organisation` | an undertaking not exercising public power |
| `employer` | the organisation has workers, whatever their contractual form |
| `sme` | size thresholds may exempt or reduce obligations |
| `large-undertaking` | size thresholds may trigger obligations |
| `listed-company` | securities admitted to trading |
| `financial-entity` | a bank, insurer, investment firm, payment institution or comparable regulated entity |
| `critical-or-essential-entity` | designated or in scope of a resilience or infrastructure regime |
| `research-organisation` | performs or publishes research |
| `certification-body` | assesses and certifies others |
| `accredited-laboratory` | performs calibration or testing under accreditation |
| `notified-body` | performs conformity assessment under a product regime |

### Role in a value chain or processing chain

| token | meaning |
| --- | --- |
| `manufacturer` | makes a product, or has it made and markets it under its own name |
| `importer` | places a third-country product on the market |
| `distributor` | makes a product available without being manufacturer or importer |
| `authorised-representative` | acts for a manufacturer established elsewhere |
| `supplier` | supplies goods or services to another organisation |
| `service-provider` | provides a service rather than a product |
| `software-producer` | develops or supplies software |
| `ict-third-party-provider` | supplies information technology services to a regulated entity |
| `controller` | determines purposes and means of processing personal data |
| `processor` | processes personal data on another's behalf |
| `joint-controller` | jointly determines purposes and means with another |
| `ai-provider` | develops an artificial-intelligence system or model and places it on the market |
| `ai-deployer` | uses an artificial-intelligence system under its own authority |
| `custodian` | holds material, records or assets for another |
| `practitioner` | performs an audit, assurance, inspection or professional engagement |

### Activity, product or subject matter

| token | meaning |
| --- | --- |
| `rights-request` | a person has made a request to exercise a right over information about them |
| `employee-monitoring` | workers' actions are observed or tracked, beyond merely holding personnel data |
| `security-logging` | activity is recorded for security detection, investigation or response |
| `incident-recurrence` | separate events may need collective assessment |
| `cloud-services` | a cloud service is used or provided, with responsibilities divided across parties |
| `managed-services` | a provider actively administers or operates another party's ICT systems or security |
| `original-equivalence` | a digital copy is proposed as equivalent to an original |
| `qualified-archiving` | qualified electronic archiving is claimed or sought for data or documents |
| `qualified-ledger` | qualified status is at issue for the service that records and orders entries |
| `qualified-signature-preservation` | a qualified preservation service for qualified signatures or seals is at issue |
| `historical-qualification` | a service's qualification at a past date needs to be established |
| `service-exit` | responsibility or access changes when a provider stops or is replaced |
| `edition-transition` | an adopted reference may differ from a later published edition |
| `product-placed-on-eu-market` | a product is made available on the Union market |
| `regulated-product` | the product falls under a sectoral product regime |
| `product-with-digital-elements` | hardware or software with a data connection |
| `connected-equipment` | industrial or consumer equipment communicating over a network |
| `safety-related-activity` | an activity whose failure can injure people |
| `safety-related-control-system` | a system whose function is to keep something else safe |
| `occupational-health-and-safety` | the safety of workers at work |
| `personal-data-processing` | any operation on personal data |
| `special-category-data` | data whose processing carries heightened conditions, including health data |
| `employee-data` | personal data about workers, where the relationship affects the analysis |
| `automated-decision-making` | decisions taken without meaningful human involvement |
| `artificial-intelligence-system` | a system that infers from inputs how to generate outputs is built, supplied or used |
| `measurement-activity` | quantities are measured and the values are used |
| `calibration-activity` | instruments are calibrated or verified against references |
| `physical-material-traceability` | physical material must be traced through transformations |
| `records-retention` | records must be kept, found and produced later |
| `archival-preservation` | records must survive longer than the systems that made them |
| `financial-reporting` | financial statements or comparable reports are prepared |
| `external-assurance-engagement` | an outside practitioner reports on someone else's subject matter |
| `internal-control-system` | controls are designed and operated over a process |
| `systems-engineering` | requirements, architecture, verification and validation of a system |
| `software-development` | software is specified, built and changed |
| `quality-management` | conformity of product or service is managed as a system |
| `maintenance-and-reliability` | assets are maintained and their failure behaviour managed |
| `project-delivery` | work is organised as a project or programme with a defined end |
| `scientific-publication` | results are published for others to rely on |
| `statistical-inference` | conclusions are drawn from data under uncertainty |
| `clinical-or-health` | health, care or clinical research |
| `procurement` | goods or services are bought under a formal process |
| `dispute-or-litigation` | a dispute may be decided by a tribunal |
| `incident-investigation` | an occurrence is investigated to learn or to attribute |
| `administrative-decision` | a body decides something about a named person or undertaking, and the decision can be challenged |
| `implementing-union-law` | a national body is acting in the field of Union law, which is the condition several Union instruments turn on |
| `public-document-access` | documents held by a body may have to be disclosed to somebody who asks |
| `standards-drafting` | a standard, scheme rule or specification is being written or revised |
| `identity-and-access` | who may act, on what, and under which authentication |
| `network-and-information-security` | availability, integrity and confidentiality of networks and systems |
| `operational-resilience` | the ability to keep operating through disruption |

### Commitment and trigger

| token | meaning |
| --- | --- |
| `contractual-requirement` | a contract has adopted the source |
| `certification-sought` | certification against the source is wanted or promised |
| `accreditation-sought` | accreditation of a body or laboratory is wanted |
| `customer-requirement` | a customer or a sector scheme demands it |
| `regulator-supervision` | a supervisory authority has jurisdiction over the activity |
| `tender-or-public-funding` | public money or a tender imposes conditions |
| `voluntary-adoption` | the organisation chose it with nothing behind the choice |
| `intellectual-lineage-only` | the source matters because a way of thinking came from it |

## Rules that bind every applicability line

1. **Never infer from a title.** The reason names the source's own trigger. If we could not find the
   trigger, the verdict is `REQUIRES SPECIALIST DETERMINATION` and the gap goes in `## Known gaps`.
2. **Never conclude.** No line says a source applies to anyone. The catalog has no facts about any
   particular organisation, and an applicability line that reads as advice is a defect.
3. **Role before organisation.** Most modern regimes attach obligations to roles. An organisation is
   several roles at once and can be in scope as one and out of scope as another.
4. **A negative verdict names the fact that would reverse it.** `DOES NOT APPEAR RELEVANT` without such
   a fact is a guess dressed as a finding.
5. **Conditions are neither necessary nor sufficient.** They are the reasons to look. The specialist
   question is where the answer lives.
