---
id: nist-sp-800-207-zero-trust
lineage: nist-sp-800-207
title: NIST SP 800-207, Zero Trust Architecture
issuer: National Institute of Standards and Technology
identifier: NIST SP 800-207
edition: August 2020, first and only edition
status: current
status_checked: 2026-09-13
type: framework
type_confidence: ambiguous
obligation_basis:
  - voluntary-guidance | when an organisation adopts zero trust concepts on its own initiative
  - contractual-or-certification | when a customer, a tender or a supply-chain clause names the publication
  - conditionally-applicable | when a United States federal directive, memorandum or contract flows the architecture down to an addressee
jurisdiction: [non-european, international]
text_availability: public
url: https://csrc.nist.gov/pubs/sp/800/207/final
packs: []
topics: [zero-trust, identity-and-access, authorization, access-control, revocation, session, device-posture, architecture]
applicability:
  - MAY APPLY | identity-and-access, network-and-information-security | the tenets in Section 2.1 address an enterprise that grants access to individual resources on a per-session basis after evaluating dynamic policy, which is the document's own trigger
  - DOES NOT APPEAR RELEVANT | service-provider, private-organisation | Section 2.1 closes by saying the tenets apply to work inside an organisation or with partner organisations, and not to anonymous public or consumer-facing business processes; a named, authenticated customer population would reverse this
  - MAY APPLY | tender-or-public-funding, non-european | Section 6 maps the publication onto United States federal programmes, so a federal contract or memorandum, and not the publication itself, is what would carry it to an addressee
  - REQUIRES SPECIALIST DETERMINATION | regulator-supervision, critical-or-essential-entity | whether a supervisor's expectations name this publication is a question about the supervisor's own instrument, which the publication cannot answer
versions:
  - NIST SP 800-207 | current | 2020-08 | final publication, dated 11 August 2020; no revision issued as at 2026-09-13
supersedes:
superseded_by:
related_sources: [nist-csf-2-0, external:nist-sp-800-63-digital-identity, external:nist-sp-800-207a, external:nist-sp-1800-35, external:nist-cswp-20, external:oasis-xacml-2-0]
researched: 2026-09-13
research_depth: full
---

# NIST SP 800-207, Zero Trust Architecture

## Source fact

SOURCE FACT. NIST Special Publication 800-207, titled Zero Trust Architecture, was published as a final
document on 11 August 2020 and carries the cover date August 2020. The authors named on the cover are
Scott Rose and Oliver Borchert of NIST, Stu Mitchell of Stu2Labs and Sean Connelly of the Department of
Homeland Security. Its DOI is 10.6028/NIST.SP.800-207. The document history recorded by NIST shows a
first public draft in September 2019, a second in February 2020 and the final in August 2020. No
revision has been issued as at 13 September 2026.

SOURCE FACT. The full normative text is published free of charge by NIST and was read in this session.
The document has seven numbered sections, a references list and four appendices. Section 2 gives the
basics and the tenets, Section 3 the logical components and the trust algorithm, Section 4 deployment
scenarios, Section 5 threats, Section 6 the relationship to other federal policy and guidance, and
Section 7 migration.

SOURCE FACT. NIST lists SP 800-207A and CSWP 20 as related publications. SP 800-207A, A Zero Trust
Architecture Model for Access Control in Cloud-Native Applications in Multi-Cloud Environments, was
published in September 2023. SP 1800-35, Implementing a Zero Trust Architecture, was published as a
final NCCoE practice guide on 10 June 2025 and describes example implementations built against
SP 800-207. These are recorded here as related sources and are not catalog entries.

SOURCE FACT. Footnote 3 to Section 2 attributes the policy decision point and policy enforcement point
split to OASIS XACML: "Part of the concepts defined in OASIS XACML 2.0". SP 800-207 is therefore not the
origin of that architecture, only the place where a zero trust reading of it was fixed.

SOURCE FACT, type ambiguity. Two readings of the `type` field are defensible and the entry does not
settle them. On the first reading this is a `framework`: it publishes tenets, an abstract architecture
and deployment variations to be adopted in part and adapted, and it says the tenets are an ideal goal
that need not be fully implemented. On the second it is `guidance`: it is a NIST Special Publication in
the computer security series, written in explanatory prose, interpreting a problem rather than stating
requirements, and it carries no clause structure anyone could be audited against. What would settle it
is not a property of the document but a reader's instrument: a United States federal memorandum or a
contract that names SP 800-207 turns it into something with addressees, and nothing in the publication
itself does that.

## Source summary

SOURCE SUMMARY. The document defines zero trust as a collection of concepts for making per-request
access decisions in information systems, and it states the assumption that makes the concepts necessary:
"a network viewed as compromised" (Section 2). A zero trust architecture is then an enterprise's plan
built on those concepts, and a zero trust enterprise is the infrastructure and operational policy that
result from the plan.

SOURCE SUMMARY. Section 2.1 sets out seven tenets, given as headline sentences with explanatory
paragraphs. Their headings are: all data sources and computing services are considered resources; "All
communication is secured regardless of network location."; access to individual enterprise resources is
granted on a per-session basis; access is determined by dynamic policy; the enterprise monitors and
measures the integrity and security posture of all owned and associated assets; all resource
authentication and authorization are dynamic and strictly enforced before access is allowed; and the
enterprise collects as much information as possible about the current state of assets, network
infrastructure and communications and uses it to improve its security posture. Section 2.1 also bounds
itself: the tenets apply to "work done within an organization or in collaboration with one or more
partner organizations" and "not to anonymous public or consumer-facing business processes".

SOURCE SUMMARY. Section 2 gives an abstract model in which a subject reaches a resource through a policy
decision point and a corresponding policy enforcement point. It introduces the implicit trust zone,
described as "an area where all the entities are trusted to at least the level of the last PDP/PEP
gateway", and argues that the zone must be made as small as possible because the enforcement point
cannot apply policy beyond its position in the traffic flow.

SOURCE SUMMARY. Section 3 splits the policy decision point into two logical components. The policy
engine is "responsible for the ultimate decision to grant access to a resource for a given subject"; the
policy administrator is "responsible for establishing and/or shutting down the communication path
between a subject and a resource"; the policy enforcement point is "responsible for enabling,
monitoring, and eventually terminating connections between a subject and an enterprise resource". The
division of labour is stated flatly: "the policy engine makes and logs the decision (as approved, or
denied), and the policy administrator executes the decision". Section 3 also lists the data sources that
feed the engine, among them a continuous diagnostics and mitigation system, threat intelligence feeds,
activity logs, identity management, and industry compliance and data access policies.

SOURCE SUMMARY. Section 3.3 names the trust algorithm as "the process used by the policy engine to
ultimately grant or deny access to a resource", and lists its inputs: the access request, a subject
database, an asset database with observable status, resource requirements and threat intelligence.
Section 3.3.1 gives two independent axes of variation, "Criteria- versus score-based" and "Singular
versus contextual". A criteria-based algorithm grants access when a configured set of attributes is
met; a score-based one computes a confidence level against a threshold. A singular algorithm evaluates
each request alone; a contextual one takes the subject's recent history into account and therefore
requires the engine to keep state about subjects.

SOURCE SUMMARY. Section 5 lists threats to the architecture itself, beginning with subversion of the
decision process, and Section 7 gives migration steps, including identifying actors and assets and
formulating policy before selecting a solution.

## Applicability hints

APPLICABILITY HINT. The publication's own trigger is not an interest in security. It is the shape of the
access problem described in Section 2.1: an enterprise granting access to individual resources on a
per-session basis, where the requester's asset is not necessarily owned or managed by the enterprise,
and where the network is assumed compromised. A project that authenticates once at a boundary and then
serves everything inside it is the case the tenets were written against, not a case they do not reach.

APPLICABILITY HINT. The publication draws its own negative line. Section 2.1 says the tenets are for
work inside an organisation or with partner organisations, and not for anonymous public or
consumer-facing processes, and it gives a reason: an organisation cannot impose internal policy on
external actors. A reader whose population is anonymous end users is outside the case the tenets address
until the population becomes named and enrolled, which is a fact about the project and not about the
document.

APPLICABILITY HINT. Nothing in SP 800-207 makes anyone do anything. It is a NIST Special Publication.
Where it has force, the force comes from somewhere else: a United States federal memorandum, an agency
directive, a contract clause, a customer questionnaire or a tender. A reader would have to know which
instrument, if any, names the publication, and whether it names this edition. A software model cannot
know that, and the applicability line above says so rather than guessing.

APPLICABILITY HINT. SP 1800-35 and SP 800-207A extend the material in directions a reader may actually
need, the first with worked implementations and the second with cloud-native and multi-cloud service
identity. A reader who concluded that SP 800-207 was relevant would then have to decide which of the
three documents answers the question in front of them, and that is a reading decision, not a lookup.

## What it asks about

- **Obligation families.** Treating every data source and computing service as a resource; securing
  communication independently of network location; evaluating authorisation per session and per request;
  making policy dynamic over identity, asset state and environment; monitoring asset posture
  continuously; enforcing authentication and authorisation before access; collecting telemetry and
  feeding it back into policy.

- **Distinctions it insists on.** Authentication against authorisation, named as the two basic areas in
  Section 2. Network location against trust. Subject against asset: the requester and the device it uses
  are separately evaluated. Decision against execution: the policy engine decides and logs, the policy
  administrator executes. Control plane against data plane, kept logically separate. Enterprise-owned
  against associated assets. Criteria against score, and singular against contextual, as two ways an
  algorithm can be built.

- **Actors and responsibilities.** The enterprise, which sets policy and owns the resources. The
  subject, human or process. The asset making the request. The policy engine, administrator and
  enforcement point as logical components. The data custodian and the business process owner, who
  Section 3.3 says should jointly develop resource requirements. External services supplying threat
  intelligence, named as the one input likely to be outside enterprise control.

- **Decisions it expects.** Which resources exist and who may reach them. How small the implicit trust
  zone will be, and therefore where enforcement points sit. Whether the trust algorithm is criteria or
  score based, and singular or contextual. How data source weights are set. When a session is paused,
  reauthenticated or terminated. Which of the deployment variations in Section 3.2 applies. In Section 7,
  which business process is migrated first.

- **Evidence and records.** Section 3 makes the policy engine log its decisions as approved or denied.
  Activity logs are an input to the engine, not only an audit artefact. The asset database holds known
  status against observed status. Section 5.5 raises the storage of system and network information as a
  threat in its own right, which makes the record a thing to be protected rather than only produced.

- **Lifecycle and time.** Per-session and per-request granularity. Continual monitoring with possible
  reauthentication and reauthorisation during a transaction. Time of request as a policy attribute.
  Session hold, pause and termination by the policy administrator. Tenet 3's acknowledgement that
  authentication may only mean "sometime recently" rather than immediately before the request.

- **Review, correction and reassessment.** Tenet 6 describes a constant cycle of obtaining access,
  assessing threats, adapting and reevaluating. Tenet 7 makes collected data feed back into policy
  creation. Section 7.3.6 and 7.3.7 place initial deployment, monitoring and expansion as recurring
  activity rather than a project end.

- **External dependencies.** OASIS XACML for the decision and enforcement point concepts, by footnote.
  SP 800-63 for the subject database and for authenticator assurance levels named among resource
  requirements. SP 800-162 and NISTIR 7987 for attribute-based access control. The NIST Risk Management
  Framework and Privacy Framework in Section 6. Continuous diagnostics and mitigation programmes. Threat
  intelligence services.

- **Assurance implications.** There is no certification against SP 800-207 and the publication does not
  contain auditable requirements. Where compliance is checked it is checked against something else that
  referenced it, and Appendix B of the publication itself records gaps that prevent an immediate move,
  including the absence of standardised interfaces between components.

## Semantic reading

SEMANTIC READING. Our reading is that this publication is the nearest authoritative text to the
zero-trust pack's architecture, and that reading it changes what the pack looks like. The pack's
vocabulary table gives a policy decision point and an enforcement point that "can hold different
knowledge". SP 800-207 gives three components, not two: the engine decides, the administrator executes,
the enforcement point enables and terminates. The pack's two-part split matches SP 800-207's Figure 1
abstract model rather than its Figure 2 component model. That is a real difference in where a verdict
can go stale, and a model built from the pack alone would have one fewer place for it to happen.

SEMANTIC READING. On identity and time, the publication supports the pack's temporal spine but does not
supply it. SP 800-207 gives session granularity, reauthentication and the policy administrator's power
to terminate a connection. What it does not do is separate the instant a revocation was decided from the
instant each enforcement point learned of it, which is the distinction the pack's fable 1 is built on.
Our reading is that the publication leaves the propagation delay as an implementation matter, and that
the pack is doing semantic work the publication does not do.

SEMANTIC READING. On confidence, the trust algorithm variations in Section 3.3.1 bear directly on a
model. A score-based algorithm produces a number that is a derived summary of weighted inputs, and the
weights may be proprietary. A criteria-based one produces a verdict traceable to named attributes. These
are not two implementations of one concept; they differ in what can be said afterwards about why a
request was allowed. The risk-management pack already refuses to let a score be a measurement, and its
terminology collision on `score` applies here without adjustment.

SEMANTIC READING. On provenance of signals, the publication treats posture and threat intelligence as
inputs with a source and a freshness, and it names threat intelligence as the input most likely to be
controlled by somebody else. Our reading is that this supports the pack's insistence that a context
signal is somebody's assertion with a capture time, and that a model should carry the asserter and the
capture time rather than a bare attribute.

SEMANTIC READING. On absence, Section 5 gives four different failure modes that a model would be tempted
to collapse into one deny: the decision process is subverted, the network is disrupted, credentials are
stolen, or visibility is lost. The pack's negative space already asks what a decision point is entitled
to do when it cannot reach its policy store. The publication raises the question and does not answer it
either, which is worth recording because it means the pack's open question is open in the discipline,
not only in the pack.

SEMANTIC READING. One caution. The publication's `trust` is a quantity that can be evaluated, scored and
zoned. The pack refuses rankings of trustworthiness entirely. Reading SP 800-207 into the pack would
reintroduce exactly the ranking the pack's section H warns an extractor against, so the two senses are
recorded in `## Terminology` and left apart.

## Assurance questions

ASSURANCE QUESTION. Which instrument, if any, requires your project to follow SP 800-207, and does it
name this publication, a federal memorandum that cites it, or a customer questionnaire that paraphrases
it?

ASSURANCE QUESTION. Where are your policy decision points and your enforcement points, and for each pair
can you state what the enforcement point knows that the decision point does not, and how long that gap
lasts?

ASSURANCE QUESTION. Is your access decision criteria-based or score-based, and if a score is computed,
who set the weights, are they inspectable, and can a past allow be explained in terms of the inputs that
produced it?

ASSURANCE QUESTION. When a grant is withdrawn, what is the longest interval before every enforcement
point acts on the withdrawal, and is that interval recorded anywhere a later reader could find it?

ASSURANCE QUESTION. Does your decision log record the policy version and the signal capture times that
were used, or only the verdict?

ASSURANCE QUESTION. What does each enforcement point do when it cannot reach the policy store or a
signal source, and is that behaviour a decision someone took and wrote down, or a default?

## Specialist questions

SPECIALIST QUESTION. For a security professional: given your actual deployment variation from Section
3.2, which of the threats in Section 5 are realised in your architecture, and which components would an
attacker have to reach to subvert the decision process rather than defeat an enforcement point? This is
theirs because it needs knowledge of the deployed system and of current attack practice, neither of
which the publication supplies.

SPECIALIST QUESTION. For a lawyer or a contracts specialist: does any contract, tender condition or
regulatory expectation binding your organisation name SP 800-207 or a document derived from it, and if
so does it name an edition? The publication has no addressees of its own, so the obligation, if there is
one, lives entirely in the other instrument.

SPECIALIST QUESTION. For an auditor: if a control framework in use maps a control to SP 800-207, what
evidence would you accept that the mapping holds, given that the publication has no clause structure to
map to?

## Terminology

- **trust.** In SP 800-207 trust is a quantity that is evaluated, zoned and sometimes scored. Section 2
  describes an implicit trust zone as an area where entities are trusted to the level of the last gateway,
  and Section 3.3.1 allows a trust algorithm to compute a confidence level compared against a threshold.
  The zero-trust pack uses the word only to refuse it as a ranking. Both senses are recorded and neither
  is preferred here.

- **confidence.** Section 2 asks what the level of confidence about the subject's identity is for a
  unique request, and Section 3.3.1 lets a score-based algorithm produce a confidence level for a
  subject. The object of the confidence is the identity claim or the aggregate of inputs. The
  risk-management pack records three further professional senses of the word and requires each confidence
  to name its object. The senses are not the same and are not reconciled here.

- **authority.** SP 800-207 does not use the word as a noun for permission to act; it speaks of
  authorization and of policy. The zero-trust pack uses `authority` for permission to act, and the
  semantic core uses it for what a source may assert. Three usages, recorded and left apart.

- **verdict.** SP 800-207 does not use the word. Section 3 says the policy engine makes and logs a
  decision as approved or denied, and Section 2 says the decision and enforcement points pass judgment.
  The zero-trust pack's `verdict` names the same object and adds that it is what the decision point said,
  when, on what signals, under which policy version. The publication's decision record is thinner than
  the pack's verdict.

- **session.** In SP 800-207 a session is the unit of access granting, per tenet 3, and something the
  policy administrator can establish, pause and terminate. In the zero-trust pack a session is a caching
  decision by a decision point that has agreed not to re-ask some questions. The first is an access
  boundary; the second is an epistemic shortcut. Same word, different carrier.

- **resource.** SP 800-207 uses `resource` broadly, and tenet 1 makes all data sources and computing
  services resources, including personally owned devices where the enterprise so classifies them. The
  pack narrows it to the thing acted on, named so that its owner can be identified, and insists that
  possessing a copy of the data is not holding the resource. The publication does not draw that second
  line.

- **decision.** SP 800-207 uses `decision` for the policy engine's grant or deny. Several other packs in
  this repository use `decision` for a reviewable human act with reasons. A model that merges them will
  attribute reasons to a policy engine that never gave any.

## Pack relationships

No pack cites this publication. It is in the catalog because one pack draft is built on its architecture
without naming it, and that unattributed lineage is itself a finding worth recording.

The zero-trust pack draft in `docs/packs/zero-trust.md` has no references section. The batch 5 inventory
records two separate allusions for it. The first is to the discipline as a whole, cited only as "Zero
Trust", with issuer, identifier and edition all blank. The second is recorded in the inventory as
"allusion: policy decision point / enforcement point architecture", and it is the one that matters: the
pack's section B defines a policy decision point as "the component that evaluates policy against the
signals it has at an instant" and distinguishes it from "the enforcement point that acts on the verdict",
and its section H concedes that "The fables assume tokens, a policy decision point, enforcement points,
revocation lists and posture services, which is the vocabulary of one family of architectures." For both
allusions the inventory records `why_this_source: not stated` and `fetch_status_claimed_by_pack: not
stated`. The pack names no document, no issuer and no edition anywhere.

The pack's section H also warns that "The discipline's rhetoric ('never trust, always verify') invites
reading the pack as a ranking of trustworthiness", and then refuses the ranking. That phrase does not
appear anywhere in SP 800-207; the full text was searched in this session and there is no occurrence.
The slogan and the architecture, which a reader would naturally assume come from the same place, do not.

So the lineage the pack alludes to runs through this publication only in part, and the publication is
itself downstream: its footnote 3 attributes the decision point and enforcement point concepts to OASIS
XACML 2.0. A pack whose architecture is unattributed cannot be checked against the document it is
paraphrasing, and two consequences follow that a later reader should keep. First, the pack's two-part
split is SP 800-207's abstract Figure 1 model and not its three-part Figure 2 model, which changes where
a stale verdict can arise. Second, the pack's section H instruction that its semantics "should be
separated from that architecture before anything is extracted" cannot be carried out precisely while the
architecture has no citation, because there is nothing fixed to separate from.

Why this source rather than a neighbour: SP 800-207 is the publication that fixed the zero trust reading
of the decision and enforcement point split, it is free and readable, and it is the document that
SP 1800-35 and SP 800-207A both build on. XACML would be the better source for the split itself and the
worse one for the zero trust framing. Neither is named by the pack, so this paragraph records our choice
and not the pack's.

## Provenance

Fetched in this session, 13 September 2026:

- `https://csrc.nist.gov/pubs/sp/800/207/final`, the NIST publication detail page. Gave the title,
  authors, final date of 11 August 2020, DOI, keywords, document history and the related publication
  list naming SP 800-207A and CSWP 20.
- `https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-207.pdf`, the full publication. The
  PDF was converted to text locally and read directly. The normative text was read. Sections 2, 2.1, 3,
  3.3, 3.3.1 and 5 were read in full; Sections 4, 6, 7 and the appendices were read through the table of
  contents and by targeted search rather than line by line.
- `https://csrc.nist.gov/pubs/sp/1800/35/final`, for SP 1800-35's title, final date of 10 June 2025 and
  its stated relationship to SP 800-207.
- `https://csrc.nist.gov/pubs/sp/800/207/a/final`, for SP 800-207A's title and September 2023 date.

Searched, not read: the phrase "never trust, always verify" was searched for across the full converted
text of SP 800-207 and does not occur. This is stated as a negative finding about the text we read, not
about the discipline.

Read only as a secondary summary: none.

Prior familiarity, unverified: the claim that United States federal memoranda have made zero trust
adoption mandatory for federal agencies is prior familiarity. No memorandum was fetched and none is
cited in this entry. The applicability line that touches this says only that a federal instrument, and
not the publication, would carry it.

Attempted and refused or unavailable: none for this entry.

## Known gaps

- Which instruments name SP 800-207 was not established. A United States federal memorandum, an agency
  directive or a sector supervisor's expectation would establish it. None was fetched.
- SP 1800-35 and SP 800-207A were established bibliographically only. Their own texts were not read, so
  what they add to or correct in SP 800-207 is not recorded here.
- The OASIS XACML 2.0 specification named in footnote 3 was not fetched. Reading it would establish how
  much of the decision and enforcement point model SP 800-207 took unchanged, which matters for the
  lineage finding above.
- The origin of the phrase about never trusting and always verifying was not established. It is not in
  SP 800-207. Establishing it would need the Forrester and earlier trade literature, which is outside
  what was fetched here.
- Appendix B records gaps in the state of the art as at 2020. Whether those gaps have closed in the six
  years since was not established and would need the current NCCoE project material.
