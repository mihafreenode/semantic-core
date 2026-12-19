# Worked project descriptions

Authored. This page maps a description somebody would actually write to the condition tokens the router
understands. The mapping is a judgement and is recorded here so that it can be argued with. The answers
it produces are derived and live in [ROUTER.md](ROUTER.md).

Every mapping carries a note saying what it assumed. That note is the important part: most of the
distance between a description and a candidate set is assumption, and hiding it would make the router
look cleverer than it is. Change one assumption and the answer changes, which is the honest behaviour.

Format, enforced by the validator: a short title as a level-three heading, then `- description:` with the
project in the words a person would use, then `- tokens:` with tokens defined in
[the applicability model](applicability-model.md), then `- note:` with the assumptions.

Run one of these:

```bash
node tools/catalog-route.mjs --profiles
node tools/catalog-route.mjs --profile planning-software-and-ai-agents-for-an-eu-manufacturer
```

### Planning software and AI agents for an EU manufacturer

- description: We are a Slovenian SaaS company providing planning software and AI agents to an EU manufacturer. Employees and customer users authenticate through a federated business-to-business directory, and agents may act on behalf of users.
- tokens: eu-eea, eu-member-state, national-law-dependent, private-organisation, software-producer, service-provider, supplier, ai-provider, ai-deployer, artificial-intelligence-system, personal-data-processing, employee-data, controller, processor, identity-and-access, network-and-information-security, customer-requirement
- note: assumes the company both builds the agents and runs the service, which is why both artificial-intelligence roles are present; the whole point of the classification question is that a model cannot settle it. It assumes personal data of two populations, our employees and the customer's users, and that we are controller for the first and processor for the second, which is a legal conclusion nobody here is entitled to draw. It does not assume the customer is a regulated financial entity, an essential entity, or that any certification has been promised. An agent acting on behalf of a user raises questions of standing and authority that no source in this catalog settles.

### Connected industrial equipment placed on the EU market

- description: We manufacture connected industrial equipment with embedded software and sell it across the EU.
- tokens: eu-eea, manufacturer, product-placed-on-eu-market, product-with-digital-elements, connected-equipment, software-development
- note: assumes the equipment is made available on the Union market, which is the trigger most product instruments use, and that it has a data connection. It does not assume the equipment performs a safety function; the next profile adds that, and the answer changes substantially.

### A safety-related control system for machinery

- description: We are building the control system that keeps a machine safe, and it contains software we wrote.
- tokens: safety-related-control-system, safety-related-activity, systems-engineering, software-development, manufacturer, product-placed-on-eu-market
- note: assumes the system's function is safety rather than production, which is the distinction the functional safety tradition turns on. The sector decides almost everything beyond that, and no token here names a sector.

### Employee occupational health data

- description: We hold occupational health records about our own employees at a Slovenian site, including results of medical surveillance.
- tokens: eu-eea, employer, controller, personal-data-processing, special-category-data, employee-data, occupational-health-and-safety
- note: assumes the organisation decides why and how the data are processed, which is what makes it a controller; if it processes on another organisation's instructions the role token changes and so does the answer. Health data and the employment relationship are two separate reasons for heightened treatment, so both tokens are present. National law is likely to matter more here than Union law, which is why this answer should never be read as complete.

### A customer wants ISO 27001 certification

- description: A customer will not sign unless we hold a certificate against the information security management standard.
- tokens: certification-sought, customer-requirement, network-and-information-security, private-organisation, service-provider
- note: the trigger here is a commitment, not a law. The useful result is that the answer should contain the certification machinery as well as the standard, because the scope of a certificate is decided by a certification body and not by the standard.

### Software supplied to a bank

- description: We supply and operate software for a bank in the euro area under a long-term service contract.
- tokens: eu-eea, financial-entity, ict-third-party-provider, software-producer, service-provider, contractual-requirement
- note: assumes the customer is a regulated financial entity and that the software is supplied as an ongoing service rather than sold once. This is the same company as the first profile with one fact changed, and the contrast is the point: whether the supplier is in scope itself or reached only through its customer's contract is exactly the question the router must not answer.

### Traceability of physical material through transformation

- description: We take delivery of material, transform it, and have to be able to say afterwards what went into what.
- tokens: physical-material-traceability, supplier, custodian, regulated-product, international
- note: deliberately sector-neutral. Material traceability is governed by sector instruments and by scheme rules far more than by general standards, so this answer is a starting point whose job is to make the reader name their sector.

### A calibration laboratory seeking accreditation

- description: We calibrate instruments for other companies and want to be accredited so that our certificates are recognised.
- tokens: accredited-laboratory, calibration-activity, measurement-activity, accreditation-sought, quality-management
- note: assumes calibration rather than testing, and accreditation rather than certification, which are different things assessed by different bodies. It is also the query where the word verification splits into at least three senses, and an answer returning all three is correct behaviour rather than a defect.

### External assurance over a report we publish

- description: We publish a report and a customer wants an outside practitioner to give assurance over it.
- tokens: external-assurance-engagement, practitioner, private-organisation, financial-reporting
- note: assumes the subject matter is not historical financial statements, which have their own separate standard set, and that the engagement is wanted rather than required by law. The answer should surface what an assurance engagement is before it surfaces any standard about how to perform one.

### Records that may be produced in a dispute years from now

- description: We keep records of what we agreed and what we did, and they may have to be produced in a dispute long after the systems that made them are gone.
- tokens: records-retention, archival-preservation, dispute-or-litigation
- note: added by this catalog rather than asked for. It is the description that most clearly crosses traditions: the records, archives, legal evidence and audit packs each answer it differently, and the collision is the useful result. It is also the case where several sources are relevant and none is definitely applicable.

### A public authority automating a decision about a person

- description: A public body wants to decide benefit entitlement with a system that produces the decision, with a caseworker reviewing only flagged cases.
- tokens: eu-eea, public-authority, administrative-decision, automated-decision-making, personal-data-processing, ai-deployer, artificial-intelligence-system, dispute-or-litigation
- note: assumes the body is exercising public power and is implementing Union law in the activity, which is the condition that decides whether the Charter is engaged at all and which nobody here can settle. Whether a caseworker reviewing flagged cases is meaningful human involvement is the question the whole answer turns on, and it belongs to a lawyer.

### Research results others will rely on

- description: We publish quantitative results that other people will act on, and we want them to be able to check us.
- tokens: scientific-publication, research-organisation, statistical-inference
- note: assumes publication rather than internal reporting, and that the results are quantitative. It does not assume clinical research, which brings a regulatory regime of its own and would change the answer.

### A request arrives before scheduled deletion in Slovenia

- description: An employee asks for access to information about workplace monitoring. Some consultation records are due for disposal tomorrow.
- tokens: slovenia, eu-eea, controller, national-law-dependent, personal-data-processing, employee-monitoring, rights-request, records-retention
- note: assumes processing in the context of a controller established in Slovenia and a request about personal data. It leaves the authority to monitor, the affected records, the processing log trigger and the end of any preservation restriction open.

### Repeated interruptions at a managed service provider

- description: An operator in Slovenia administers networks for other organisations. Several short outages look related. How far back do we investigate and what records are we expected to keep?
- tokens: slovenia, eu-eea, managed-services, security-logging, incident-recurrence, network-and-information-security
- note: the provider role is a lead. A financial classification source matching recurrence alone would need a separate financial role. Scope, significance, attribution and the distinction between a classification window and a preservation period all need testing.

### A financial entity revisits earlier incidents

- description: A payments team reviewing last month’s incidents finds a similar interruption earlier in the year. It also needs to explain why it kept some records longer than others.
- tokens: eu-eea, financial-entity, operational-resilience, incident-recurrence, security-logging
- note: assumes an EU financial entity, leaving its exact category open. Check the simplified framework and the exclusions from collective assessment separately. Security logging alone supplies neither a Slovenian connection nor a listed digital service.

### A Slovenian archive changes providers

- description: We need to produce a digital copy as equivalent to an original after a qualified archive service ends. The documents contain qualified signatures.
- tokens: slovenia, eu-eea, original-equivalence, archival-preservation, qualified-archiving, historical-qualification, service-exit
- note: a qualified archive is claimed. Historical status is a question, with no ledger assumed. An embedded signature alone does not establish a separate qualified preservation service. Ask about that service separately if one was used.

### A cloud agreement names an older edition

- description: A cloud customer is renewing an agreement that divides security responsibilities by reference to a dated standard.
- tokens: cloud-services, contractual-requirement, edition-transition, network-and-information-security
- note: check the service and the actual reference. Publication of a successor alone cannot answer whether the agreement changed.
