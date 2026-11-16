# Pack draft: Zero Trust

**Status:** design draft, 2026-09-12. Not begun as code. No TypeScript, tests, mutations, scenarios or skills exist for this pack, and nothing here changes a semantic-core rule, a precedent or a verdict. Sections A to F were drafted without consulting the semantic core; section G was written afterwards. Nothing in this document is CORE or EARNED_LIBRARY.

**Discipline this pack speaks for:** access control as practised by people who have watched a compromised laptop on the corporate network read everything the network trusted. The author of this pack is assumed never to have seen the other four packs.

---

## A. Standpoint

These are the pack's assumptions. They are not proposed CORE rules.

1. **Nothing is trusted for where it is, what it is, whose it is, or what it was allowed yesterday.** Location, device, organisational rank, prior access and reputation are signals a policy may consult. None of them is authority. Every access is a fresh question.
2. **Identity and authority are different facts.** Authentication answers "who is asking, and how sure are we". Authorization answers "may this principal do this to this resource now". Perfect certainty about the first says nothing about the second.
3. **Authority is a bounded grant, never a property of a person.** A grant names an issuer with power to issue it, a principal, a scope (resources and actions), the conditions under which it holds, when it starts, when it ends, and how it is revoked. A permission that cannot name those things is a habit, not authority.
4. **An allow is a policy verdict, not a business truth.** A policy decision point answers, at an instant, with the signals it holds, whether the request matches a grant. Its verdict is not a statement that the access was proper, that the requester was who the credential said, or that whatever they then recorded is true.
5. **Acting for another is two principals, not one.** When an actor acts on behalf of a principal, both are recorded, the delegation that connects them is recorded, and neither disappears into the other. The actor's own authority never substitutes for the principal's.
6. **Possession is not permission.** Holding a credential, a token, a session, a file or a screenshot licenses nothing. Each use is a separate act, separately authorized, separately re-evaluable.
7. **Revocation ends authority from an instant; it does not reach backwards.** An act authorized under a grant that was valid when the act occurred stays authorized in the record, even after the grant is revoked, even if the revocation should have come earlier. What revocation changes is the future, and what the record must show is when the revocation was decided, when it was recorded, and when each enforcement point learned of it.

## B. Vocabulary under pressure

Not a final ontology. Each term says what it means in this pack and what it must not be confused with.

| concept | what it means here | must not be confused with |
| --- | --- | --- |
| **principal** | the party on whose authority an act is done: a person, a workload, a device, a customer | the *actor* who performs the act, the *identity* that was authenticated, the *account* record in a directory |
| **actor** | the party whose hands (or process) performed the act | the principal; in the ordinary case they coincide, and the pack refuses to let that coincidence become a default |
| **identity** | a set of attributes about a party that an identity provider asserts, with a strength (how it was proved) | authority; a principal may hold several identities (a corporate account, a federated login, a certificate), and the identity is not the principal |
| **credential** | the thing presented to prove an identity or carry a grant: password, key, certificate, token, session cookie | the identity it proves, the grant it carries, the principal it was issued to; a credential can be held by someone it was not issued to |
| **authentication event** | a dated record that a credential was presented and accepted at a strength | authorization; a successful authentication is a fact about the credential, not about permission |
| **grant** | a bounded statement of authority: issuer, principal, scope, conditions, validity window, revocation path | a role name, a group membership, a token; those may *carry* a grant and are not the grant |
| **scope** | the resources and actions a grant reaches, stated so that a request can be matched against it | the container a resource happens to sit in; a scope over a folder is not a scope over whatever is later put into the folder unless it says so |
| **resource** | the thing acted on, named so that the resource owner can be identified | the data inside it; possessing a copy of the data is not holding the resource |
| **policy** | the rule that maps (principal, action, resource, context) to a verdict, versioned | the grants it consults, the verdict it emits |
| **policy decision point** | the component that evaluates policy against the signals it has at an instant | the enforcement point that acts on the verdict; the two can hold different knowledge |
| **verdict (allow / deny)** | what the decision point said, when, on what signals, under which policy version | authority itself; a stale or misinformed allow is still an allow that was issued |
| **context signals** | device posture, network, time, location, risk score supplied by another system, freshness of authentication | facts about the principal; a signal is somebody's assertion with a capture time and it can be wrong |
| **session** | a period during which a decision point has agreed not to re-ask some questions | authority; a session is a caching decision and the cache can go stale |
| **delegation** | one principal's act that lets another act within a subset of the delegator's authority, for a period, under conditions | transfer of authority; impersonation; role assignment by an administrator (that is a grant, not a delegation) |
| **on-behalf-of** | an act performed by an actor under a delegation from a principal, recorded with both parties and the delegation | the actor's own grant covering the same action; the principal's own act |
| **consent** | a resource owner's permission for a specific use by a specific party, revocable by the owner | an organisation's policy grant; a consent to view is not a consent to change, share or retain |
| **revocation** | an issuer's or owner's act ending a grant, delegation or consent from an instant | deletion of the grant; discovery of misuse; propagation of the revocation to each enforcement point, which happens later and per point |
| **stale authority** | a grant that has been revoked or has expired at the issuer while some decision point still believes it valid | a forged grant; an overbroad grant |
| **service principal (workload identity)** | a non-human principal with its own grants, whose acts are its own | the humans who deployed it; the human who happens to be holding its credential |
| **possession** | having information, a file, a credential, a screen | permission to use, retain, forward or act on it |
| **break-glass access** | a pre-authorized emergency grant whose conditions include an after-the-fact review | an unauthorized access that was forgiven; an ordinary grant |
| **audit record** | the dated record of a request, the verdict, the signals, the policy version and the actor and principal | proof that the act was proper, or proof that what the actor then wrote into a business system is true |
| **business truth** | what is the case in the domain the resource belongs to (the shipment was delivered, the balance is 40) | the verdict that allowed someone to record it |

## C. Ten candidate fables

Each is a candidate for an executable story. Each has a trap.

### 1. The Token That Outlived the Contract

**Actors and things:** Nika (a contractor), the procurement system that ends her contract, the identity provider, a 24-hour access token issued at 08:00, a document store, its enforcement point.

**Story:** Nika's token is issued at 08:00 and is valid until 08:00 the next day. At 10:00 procurement records that her contract ended at 09:30. The identity provider revokes her grants at 10:05. The document store's enforcement point validates tokens locally and receives revocation lists every six hours; it next receives one at 14:00. At 12:30 Nika opens a design document; the enforcement point allows it. At 15:00 she tries again and is denied.

**Semantic question:** Was the 12:30 read authorized? The token was valid. The grant had been revoked two and a half hours earlier. The enforcement point did not know. The read happened and cannot be un-happened.

**Tempting collapse:** *valid token → authorized*, and its mirror, *revoked at 10:05 → the 12:30 read was a breach by Nika*. The pack holds four sentences apart: the credential was valid; the grant was revoked at 10:05 (decided) and known to this enforcement point at 14:00; the enforcement point issued an allow on the signals it had; the read occurred. Whether Nika did anything wrong is a fifth sentence the record does not settle.

### 2. The Same Person, Two Devices

**Actors and things:** Tomaž (a platform engineer), his managed laptop, his personal phone, the identity provider (which authenticates him at the same strength on both), a production console, a policy that permits deletion of a cluster only from a managed device.

**Story:** Tomaž authenticates with hardware-backed multi-factor from both devices within the same minute. From the laptop, the console lets him delete a test cluster. From the phone, the identical request is denied. He complains that "it is obviously me on both".

**Semantic question:** What was different? Not the identity, not its strength, not the principal, not the grant. The context signal (device posture) was a condition of the grant. Is the phone request "his" request that was refused, or a request from a different (principal, context) pair?

**Tempting collapse:** *identity established → authority established*. The pack says authority is (principal, action, resource, conditions), and a condition is part of the grant, not a nuisance in front of it.

### 3. On Behalf Of

**Actors and things:** Ema (a support agent), a customer named Rok, Rok's consent record ("support may view my account for 7 days"), the support console's impersonation feature, the address book of Rok's account, Ema's own support grant (which permits address edits on any account "when acting for the customer").

**Story:** Rok phones support about a lost parcel and, in the call, gives verbal consent to have his address "sorted out". Ema enters impersonation mode, sees his account as he would, and changes the delivery address. The audit record shows the actor as Rok. Rok later disputes the change; the recorded consent covers viewing only.

**Semantic question:** Whose authority was exercised at the moment of the edit? Ema's own grant says she may edit "when acting for the customer". The consent says view. The verbal consent exists only in Ema's account of the call. The record names the wrong actor.

**Tempting collapse:** three at once. *actor → principal* (the record says Rok did it). *the agent's role grant → the customer's delegation* (Ema's grant is conditional on acting for the customer, which presupposes a delegation the record does not hold). *consent to view → consent to change*. The pack insists on recording actor Ema, principal Rok, the delegation relied on (a verbal consent Ema reports), and the scope mismatch.

### 4. The Credential That Was Nobody's Hands

**Actors and things:** a nightly reporting job (a service principal with read access to every customer record), its API key stored in a shared vault, Luka (an analyst with vault access), one customer record, the customer data service and its audit log.

**Story:** Every night the job reads all records and produces a report. One afternoon Luka, investigating a complaint, copies the job's key from the vault and queries the single customer record from his own laptop. The audit log records "reporting-job read customer 4471 at 15:12".

**Semantic question:** Who read the record? The credential belongs to the job. The hands were Luka's. The grant was the job's and was scoped to the job's nightly purpose. The log names the wrong actor and cannot show that a human was involved.

**Tempting collapse:** *credential → principal → actor*. A credential identifies nothing but itself. The pack wants three sentences: the job's credential was used; the request pattern did not match the job's behaviour; the actor is unknown to the log and known only from Luka's later admission.

### 5. Break Glass at 03:00

**Actors and things:** Ajda (an on-call engineer), a production database, a break-glass grant (any on-call engineer may obtain write access for 60 minutes, with mandatory review within 5 days), an incident, a review board.

**Story:** During an outage Ajda invokes break-glass at 03:00, gains write access, and runs three queries. The outage turns out to have been a network fault; her queries changed nothing. The review board finds that the access "was not necessary" and recommends that break-glass be withdrawn from her for three months.

**Semantic question:** Was the access authorized? Yes: the grant existed, its conditions (on-call, incident open) were met, and the decision point allowed it. Was it justified? The board says no. Are those the same question? What does the board's finding change: the past record, or her future grants?

**Tempting collapse:** *authorized → justified*, and its reverse *found unjustified → retroactively unauthorized*. The pack says the grant's condition was "review afterwards", not "be right"; the review changes future authority and never the verdict that was issued.

### 6. The Screenshot

**Actors and things:** Vid (a financial analyst with read access to a margin report), the report, a screenshot, Sara (a colleague in another department with no grant to the report), a chat system.

**Story:** Vid is authorized to read the report. He takes a screenshot of one table and sends it to Sara in chat, to ask her opinion. Sara now possesses the numbers. Nobody accessed the report without a grant.

**Semantic question:** Was anything unauthorized? Vid's grant covered reading. Did it cover disclosure? Sara's possession is a fact; her authority to use the numbers is absent. The report's enforcement point saw nothing.

**Tempting collapse:** *permitted to read → permitted to disclose*, and *possesses → may use*. The pack distinguishes access to a resource from use of information, and refuses to let the first license the second.

### 7. The Cached Yes

**Actors and things:** a policy decision point, an enforcement point in front of a source-code repository that caches allow verdicts for five minutes, a device-posture service, Bor's laptop, Bor.

**Story:** At 09:00:00 Bor's request to clone a repository is evaluated: allow. At 09:02 the posture service records that Bor's laptop has failed an integrity check. At 09:03 Bor pushes a commit; the enforcement point serves the cached allow. At 09:06 the next evaluation denies him.

**Semantic question:** What is the 09:03 allow a statement about? It is a statement about what the enforcement point believed at 09:00. The posture signal existed at 09:02 and was not consulted. Was the push authorized? Under the policy as evaluated, yes; under the policy as it would have evaluated at 09:03, no.

**Tempting collapse:** *the enforcement point allowed it → it was authorized*, treating a cached verdict as a fresh one. Also *posture failed → Bor is compromised*; a posture signal is a report by a service, with a capture time, and can be wrong. Differs from fable 1 in that no grant was revoked; a condition changed.

### 8. Delegation Chain Broken in the Middle

**Actors and things:** Maja (a team lead with approval authority up to 50 000), Jan (her deputy), a delegation Maja issued to Jan on day 1 for 14 days, an organisational change on day 5 that moves Maja to a role with no approval authority, a purchase order Jan approves on day 8.

**Story:** Maja delegates. On day 5 she changes role; her own approval grant ends. Nobody touches the delegation. On day 8 Jan approves a 30 000 purchase, and the system allows it because the delegation record is unexpired.

**Semantic question:** Did Jan have authority on day 8? Two readings are defensible. Under the first, a delegation is derivative: it can never exceed what the delegator holds at the moment the delegate acts, so Jan's authority ended on day 5 with Maja's. Under the second, a delegation is an instrument with its own term issued by someone who then held the power to issue it; it stands until it expires or is revoked. The delegation instrument is silent.

**Tempting collapse:** picking a default. *silent → derivative* or *silent → independent*. The pack records: the delegation was validly issued; the delegator's authority ended day 5; the delegation was not revoked; whether the day-8 approval was authorized depends on a term the instrument did not state, and the record must say UNDETERMINED with the reason rather than allow or deny by construction. This is the pack's deliberately ambiguous fable.

### 9. The File That Moved Into the Folder

**Actors and things:** a shared folder "Q3 planning", a grant to Pia over that folder (read), a personnel file owned by HR, an HR clerk who moves the file into the folder by mistake, Pia, the enforcement point.

**Story:** Pia has a read grant on the folder. The clerk moves a personnel file into it. Pia opens the file. The enforcement point allows it because the file is in the folder.

**Semantic question:** What was Pia's grant a grant over: the container, or the set of objects it contained when the grant was issued, or anything the container ever contains? HR never granted anything. Whose authority reached the file?

**Tempting collapse:** *scope over a container → scope over whatever is inside it*, and *the system allowed it → the resource owner permitted it*. The pack wants the scope's semantics stated on the grant, and wants the resource owner's absence from the chain visible.

### 10. Policy Said Yes, Business Says No

**Actors and things:** a warehouse operator, a shipment, the logistics system, a policy that allows operators to mark shipments in their zone as delivered, an audit record, a customer who never received the shipment.

**Story:** The operator marks shipment 812 delivered. The policy decision point allowed it: right principal, right action, right zone. The audit record is clean. The customer never received anything; the shipment is later found in the warehouse.

**Semantic question:** What did the allow establish? That the operator was permitted to record a delivery. Not that a delivery occurred. When the customer disputes, which record is evidence of what?

**Tempting collapse:** *authorized to record → the recorded thing is true*, and its reverse, *the recorded thing is false → the access was unauthorized*. The pack keeps the policy verdict, the act of recording, and the business proposition as three things.

## D. Three hero fables

Selected: **1. The Token That Outlived the Contract**, **3. On Behalf Of**, **8. Delegation Chain Broken in the Middle**.

- **Fable 1** carries the pack's temporal spine: a grant has a decided end, a recorded end, and a per-enforcement-point learned end, and an act sits at an instant relative to all three. It also carries the revocation principle (backwards it does not reach) against the strongest temptation to rewrite the past.
- **Fable 3** carries the principal/actor split, delegation, consent, and scope, in one act. It is the fable most likely to be flattened by any model in which "the user" is one field, and it forces a record with two parties and a relation between them.
- **Fable 8** is the deliberately ambiguous one. It does not have a neat answer, and the pack's position is that a system which resolves it by default has invented a term of the delegation that nobody wrote. It tests whether the model can say UNDETERMINED about authority and still record the act.

Together they cover time (1), structure of the act (3) and the limits of the pack's own theory (8). Fable 7 is close to fable 1 and is kept as a secondary story; fable 4 is close to fable 3 (credential versus hands) and is kept for the same reason. Fable 10 is the bridge to anything outside the pack and would be the first to add if a fourth were allowed.

## E. Mutation ideas

Conceptual only; none is implemented.

**Fable 1**
- `authenticated → authorized` (a valid token counts as a valid grant)
- `revocation decided → revocation known everywhere` (collapse issuer time and enforcement-point time)
- `revoked later → never authorized` (the 12:30 read is rewritten as a breach)
- `allow issued → access proper` (the verdict is read as a judgement of the act)
- `contract ended 09:30 → grant ended 09:30` (the business event is treated as the revocation)

**Fable 3**
- `actor → principal` (the record names one party)
- `agent's role grant → customer's delegation` (the conditional grant is read as unconditional)
- `consent to view → consent to change` (scope of consent widened by proximity)
- `reported verbal consent → recorded consent` (Ema's account becomes the consent itself)
- `on-behalf-of act → principal's own act` (Rok "changed his address")

**Fable 8**
- `silent instrument → derivative by default` (allow becomes deny by construction)
- `silent instrument → independent by default` (deny becomes allow by construction)
- `delegator's later loss → delegate's retroactive loss` (day-5 change reaches back to day 1)
- `unexpired record → valid authority` (expiry is the only end a delegation can have)
- `UNDETERMINED → DENY` (uncertainty about authority is rendered as refusal, hiding that the act occurred)

## F. Negative space

Questions the pack deliberately does not answer, because none of its fables witnesses them. They are not to be filled from general security knowledge.

- What strength of authentication is "enough" for any action. The fables assume strength is a signal and never rank strengths.
- Whether a denied request is an incident, a signal, or nothing.
- How trust is established between two organisations (federation, cross-tenant delegation). Every fable sits inside one policy domain except fable 3, which is a customer and an organisation, and it does not settle who governs the consent record.
- Who owns a resource and how ownership is established. Fable 9 needs a resource owner and does not say how HR came to be one.
- Whether an automated agent, a large language model, or a script started by a person is a principal, an actor, or a tool. Fable 4 has a workload with its own principal; it says nothing about agents that act with a person's grant.
- What a policy decision point is entitled to do when it cannot reach its policy store or its signal sources (fail open, fail closed). Fable 1 has a delayed revocation list and treats the delay as a fact, not a policy.
- How long audit records must be retained and who may read them.
- Whether revocation can carry a reason and whether the reason is part of authority.
- Whether an enforcement point's cached verdict is a *decision* of that point or a *repetition* of an earlier one.
- Proportionality, least privilege as a measure, and whether a grant can be "too broad". The pack states grants are bounded; it does not say what a good bound is.
- Anything about encryption, network segmentation, or lateral movement. The pack is about the semantics of authority, not the mechanics of containment.
- Whether the business proposition in fable 10 has a truth the logistics system could ever establish. The pack only says the allow did not establish it.

## G. Likely pressure on existing semantic core

Written after sections A to F, against `src/kernel`, `src/library`, `corpus/precedents`, `corpus/open-questions.md` and `corpus/negative-space.md` as they stand on 2026-09-12. One pack disagreeing proposes nothing.

| observation | classification |
| --- | --- |
| The word "authority" means two different things. The core's `authority-bounded-by-source-domain` and `authority-class-and-strength-order` are about *epistemic* authority: what a source may assert, what a value licenses. This pack's authority is *permission to act*. Fable 10 keeps them apart explicitly (the operator's permission to record and the truth of what was recorded). Any extraction that reads this pack's "authority" into the core's `AuthorityClass` would be a category error. | superficially similar but semantically different |
| `record-time-vs-occurrence-time`: fable 1 needs the grant's decided end, recorded end and per-point learned end; fable 7 needs the signal's capture time versus the verdict's evaluation time. The knowledge reading ("what did this enforcement point know at 12:30") is exactly the core's. | appears to support |
| `decision-judged-at-the-time`: "authority is verified against the grant as it stood at the act". Fable 1 asks *as it stood where*: at the issuer (revoked) or at the enforcement point (valid)? The precedent's witness had one authority register; this pack has several with different knowledge. The core's phrasing is not wrong but is unsayable without choosing a vantage. | appears to pressure |
| `decision-judged-at-the-time` invariant "an out-of-mandate decision causes nothing; the effect is nil". In fables 1, 5, 8 and 9 an act whose authority is later found absent or undetermined had a real effect (a read, three queries, an approval, a disclosure). The core learned "effect nil" from a first-person approval seam that could withhold the deed. An enforcement point that already served the request cannot. | appears to pressure |
| `corrections-never-overwrite`: revocation is a new record from an instant and never edits the grant; fable 5's review changes future grants and not the verdict. | appears to support |
| `claim-vs-record-of-assertion` and `several-facts-not-one-status`: "the enforcement point allowed it" is the record of a verdict; "the access was authorized" is a proposition about it; "the delivery occurred" is a third. Fables 7 and 10 need all three apart. | appears to support |
| `subject-reference` and Q14 (several canonical identities): a principal in this pack routinely holds several identities from several providers, and a service principal's "owning system" is the identity provider, not a business system. Fable 4 also needs "the credential" as a subject distinct from the principal it was issued to. | appears to pressure |
| Q16 (conferred standing): every grant in this pack is conferred by an issuer. But it is conferred *permission*, not conferred *standing to assert*, so this pack does not by itself witness the third source of epistemic standing that Q16 asks about. The nearest is fable 5, where the review board's finding about Ajda's access is authoritative about her act although the board neither owns nor observed it. | no evidence yet for Q16 as posed; one near-witness |
| `event-origin-taxonomy` and the shared assumption "devices sense, third parties report, humans are named": fable 4 has a workload whose acts are its own and a human whose act is invisible to the log; fable 3 has an act with two named parties. The origin grid's "who" cell is too small for actor-plus-principal. | appears to pressure |
| `kinds-of-absence`: "no grant found", "grant revoked", "revocation list not yet received", "policy store unreachable" are four different absences at a decision point and produce different verdicts. | appears to support (the library vocabulary would need its own kinds) |
| `authority-class-and-strength-order` R1: no fable derives a value from other values in the core's sense. A verdict is not a derivation over the signals; it is a decision. | no evidence yet |
| Q12 (first person): the pack has a first person (the policy domain) in nine fables; fable 3 is the exception, where the customer's consent and the organisation's policy are two authorities over one act. It does not remove the first person; it doubles it. | superficially similar but semantically different |
| `accountability-register-and-nobody` and the attention pack's refusal of delegation: this pack is built on delegation as a first-class instrument (fables 3, 8). That refusal was already recorded as a pack stance, not a rule, and this pack is the counter-stance. | appears to contradict a recorded pack stance, not the core |

## H. Extraction risks

Ways this pack could mislead extraction if it is later turned into a corpus.

- **One security architecture.** The fables assume tokens, a policy decision point, enforcement points, revocation lists and posture services, which is the vocabulary of one family of architectures. A capability-based system or a purely cryptographic one would not have "stale authority" in this shape. The pack's semantics (authority bounded, verdict not truth, revocation forward-only) should be separated from that architecture before anything is extracted.
- **Enterprise standpoint.** Nine fables sit inside one organisation's policy domain. Consumer consent (fable 3) and cross-organisation trust are barely present, and a model built from this pack alone would inherit an organisation boundary it never examined.
- **Every fable is designed.** Each was written to force a distinction the author already held. Under the corpus's own rule, a designed story is weak evidence for the concept it was built around. Natural precedents (a real access review, a real audit log dispute) would be stronger.
- **Zero Trust as a slogan.** The discipline's rhetoric ("never trust, always verify") invites reading the pack as a ranking of trustworthiness. It is not; the pack refuses rankings and speaks only of bounded grants and dated verdicts. An extractor could mistake the rhetoric for the semantics.
- **Conflating security authorization with legitimacy or correctness.** Fables 5 and 10 exist to prevent that inside the pack; a reader who skips them will import "authorized" as "proper".
- **Identity-provider centrism.** The pack's identities come from providers that assert attributes. Domains where identity is established differently (a notary, a biometric, a physical badge) would not share the strength model.
- **Fable 8's ambiguity may be read as a bug.** An implementer under pressure to make the story "pass" will pick a default. The ambiguity is the finding.
