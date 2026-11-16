# Deliberate negative space

What the source corpora refused to build, and why; and, since the adversarial review of 2026-09-12, what they *assumed* without saying so. Negative space is evidence: each refusal names a plausible generalisation that was declined until a scenario forced it, and most were never forced. A new model should not acquire these by default either. Per-precedent negative space lives in each precedent; this page holds the cross-cutting refusals and the shared assumptions.

## Assumptions the corpora share (recorded, not endorsed)

These are not refusals. They are choices both corpora made without a scenario that tested the alternative, and they travelled into the kernel and library as if they were rules. A fork that does not share one of them will find several precedents unsayable rather than false. None is wrong; each is a choice, and it is recorded here so it is made rather than inherited.

| assumption | where it shows | what a fork should decide first |
| --- | --- | --- |
| **A first-person organisation.** Both corpora are written from inside an organisation with a boundary, subjects it owns, and third parties it observes or is told about. | "ours" and "theirs" in the source-domain rule, in SYSTEM_ACTION versus EXTERNAL_REPORT, in DEADLINE versus WAITING, in `canEvidenceExternalEffect`, in `our-deed-is-not-their-receipt`, in `placement-requires-standing`, and in the projector rule that arithmetic over records cannot establish a fact about the world | Whether the model has a first person at all. A court recording that A owes B, a public register, a marketplace, a clinical trial database, a scientific dataset, a publishing house's manuscript record between authors and reviewers: in each the model is a third party to most of what it records, or is itself the system of record for the primary facts. Neither corpus contains such a model. Open question Q12. |
| **Not the system of record.** Both corpora observe other systems' truth and refuse to be a system of record for anybody else's object. | the first extraction's "never one status word" as CORE; the projector's exclusion of established authorities | Whether the model owns lifecycles whose status is the primary fact (a court's procedural status, a QC release, an admission, an enrolment). Both corpora *do* store the status words of the lifecycles they own (`CASE_STATES`, `ROUTE_STATES`, `MACHINE_STATES`, `TERMS_VERDICTS`, `CONCERN_LIFECYCLES`); what they refuse is a derived summary stored as data. See `several-facts-not-one-status`. |
| **An eventful, timestamped world.** Both corpora are fed by systems that emit precise instants. | `Instant` as the only time type; `Duration` in milliseconds; an exact `occurredAt` on every event; one clock for occurrence and capture | Whether the domain has civil dates (a date of birth, a publication date, a court deadline at end of business in a jurisdiction), approximate or unknown occurrence ("sometime in March", "on or about"), terms computed in civil days across clock changes, or sources whose clocks disagree with ours. None has a representation here. Open question Q17. |
| **Two sources of standing: owning and observing.** | the source-domain rule; CP-1; every refusal of EXTERNAL_OBSERVATION as a placement authority | Whether the domain runs on **conferred** standing: courts, auditors, notaries, certification bodies, examiners, physicians are authoritative about other parties' state because a law, contract or role confers it, and a data subject, regulator or court can compel a correction of a record they did not author. In institutional domains this is the main road; the corpora never took it. Open question Q16. |
| **English, ASCII identifiers.** Situation Room chose English early (H-13). | until 2026-09-12: subject segments, event types and id prefixes were ASCII-only, against the language policy this repository asks every project to establish | Lifted. Segments admit letters and digits of any script; PascalCase and upper-case conventions remain and presuppose a script with case. |
| **Devices sense, third parties report, humans are named.** | the two empty cells of the origin grid; `requiresActor` | Whether the domain has devices that act (lab automation, warehouse robots), third parties that change the world and report it (a carrier), or human acts whose actor must not be recorded (a secret ballot, a whistleblower, a de-identified patient). See `event-origin-taxonomy`. |

## Not built because the vocabulary could not say it

| gap | where it shows |
| --- | --- |
| **No authority class for a claim.** The source-domain rule says an assertion beyond standing is a claim; none of the six authority classes names it. Situation Room uses a separate `Claim` subject with derived standing and no authority class; ledger-lab uses an EXTERNAL_REPORT whose truth "stays open" in prose. The CORE vocabulary cannot name the CORE rule's own output. | `authority-class-and-strength-order`, Q15 |
| **The authority vocabulary was unstable in its own source.** The design record's D-10 lists five classes ("authoritative, derived, forecast, simulation, approved decision"); its B.5 lists six with EXTERNAL_OBSERVATION and no approved decision. A fork inheriting six values inherits the later list, not a settled one. | `conceptual-reconstruction.md` lines 188 and 339; `authority-class-and-strength-order` |
| **A viewer-relative absence at rest.** INACCESSIBLE ("this viewer may not see it") carried no viewer and was removed from the library's `Knowledge<T>` on 2026-09-12; the viewer-relative answer is the resolver's WITHHELD. Whether concerns raised on restricted evidence respect visibility scope (Situation Room's H-11) is the question underneath. | `kinds-of-absence`, `perspective-declares-labels-not-values`, Q18 |

## Rejected outright in Situation Room (must not resurface)

| refusal | why |
| --- | --- |
| A metadata or scaffolding entity DSL (`entity({ fields })`, auto-CRUD pages, generic relation rendering) | The low-code trap. Watch for it re-entering as an ORM schema DSL that quietly becomes the domain model. |
| A universal entity graph, an entity base class, `RELATED_TO` | A relation nobody can phrase turns reachability into an explanation it has not earned. Typed references and a closed relation vocabulary instead. |
| A universal business ontology as the bootstrap | A shipped ontology is a set of answers to questions nobody asked yet; every one is a concept somebody will bend rather than delete. The empty bootstrap should contain semantic machinery, and precedent, not nouns. |
| A severity, priority or urgency score stored as data | What makes something matter is what it threatens and how soon. Relevance is exposure, explained, never a number. |
| A stored word summarising several independent facts (`AT_RISK`, `DELAYED`, `PARTIALLY_PAID`) | Six separately true statements say more than one word can. A summary has to choose which of two facts is *the* fact. This is a refusal of *derived* summaries stored as data; the corpora store the status words of lifecycles they own. |
| `null` as the representation of absence | Absences differ, and a dash cannot say how. The kinds are a library vocabulary, not a fixed taxonomy. |
| Agent prose as evidence | An interpretation does not become a fact by being written down. Enforced in types and schema, not by guidance. |
| A default owner, an inherited owner | An unowned subject must render as NOBODY, never as untroubled. (The wider refusal of hierarchy, delegation and escalation is the attention pack's stance, not the register's rule; see `accountability-register-and-nobody`.) |
| A `currentBinding` during a system migration | Two bindings legitimately hold at once during a cutover; picking one is a business decision the model has no basis for. |
| A vendor enum (`SAP | DYNAMICS | SALESFORCE`) | A published vocabulary that has to grow when a customer buys something is not a vocabulary. The vendor name is data. |

## Deferred until a scenario forces it (and, at extraction time, still unforced)

| refusal | what would force it |
| --- | --- |
| A generic workflow engine or fluent workflow builder | Three workflows do not justify an engine. One explicit function per workflow until duplication is demonstrated. |
| A fluent scenario DSL (`given/when/then` chains) | Three scenarios demonstrably duplicating the same shape. Plain functions and plain assertions until then. |
| Event-sourcing infrastructure as the persistence strategy | Never forced. The event ledger is an append-only record, not a rehydration mechanism. |
| A generic rules or expression language for routing, materiality, retention | Never forced. Explicit predicates. |
| A `REOPENED` concern lifecycle state | A condition that came back after being resolved. No scenario in either corpus has produced one, and since 2026-09-12 the library refuses every transition out of RESOLVED rather than letting REOPENED arrive unnamed through a worsen call. |
| A capability `kind` (read, command, feed) | A conformance harness that must generate a different test per kind, or an agent allowance that treats a command differently from a read. The name prefix and a conformance sentence carry the distinction until then. |
| An `ALTERNATIVE` capability need level | A scenario offering two routes to the same knowledge. None has. |
| `not supported` and `not applicable` as absences | A story that branches on the difference from `unavailable`. Recorded, unrepresented. |
| A `Money` type in Situation Room | A second currency, or an amount crossing a boundary that cares. When it arrives it arrives for every amount at once. |
| A `RECEIVED_ASSESSMENT` participant in the evidence relation | A forecast contradicting a claim (a traffic model against a driver's account). It would arrive together with the guard that refuses the AI-interpretation half. |
| Consolidating `Decision` with `ApprovalDecision` | Scenarios showing approval is a specialisation at the persisted level rather than only at the read level. Kept apart for now; adapted at the read model. |
| Merging `Application`, `Attribution`, the credit note's placement and a rule's scope in ledger-lab | A story that repeats the shape *without* differing from it. All four witnesses differed in exactly the way that would break a premature abstraction. |
| Fingerprints and hashes on dependency edges | A scenario that needs to know *how* a subject changed rather than that it did. |
| A stored reverse-impact fan-out, a stored briefing, a stored awareness obligation | Never. Each is a second answer to a question the ledgers already answer, and goes stale the first time the world moves. |
| An agent that defers, transfers or accepts responsibility | A scenario producing one. Human/agent symmetry has a hard limit at the event spine: the events are HUMAN_ACTIVITY, and origin is fixed per type. |
| Any LLM in the assurance layer | Never in the lab. Perspectives are deterministic rule functions so that PASS, WORSENED and RESOLVED are snapshot-testable. |
| Health checking, heartbeats, retry schedules, circuit breakers for connectors | Never. An outage is something the connector *tells* us, with a reason and a start, like every other external fact. |
| A historical baseline ("this customer usually responds within two hours") | Data behind it. There is none. |
| Generated narrative prose in a briefing | Not built. A verbatim selection of other components' sentences is not an interpretation; the moment anything generates prose, it is one and must be graded as such. |
| A civil date type, an approximate occurrence, a duration in civil days, a skew tolerance between clocks | A scenario in a domain with a date of birth, a "sometime last week", a court deadline at end of business, or a source clock that disagrees with ours. Recorded as Q17; none is patched here, because each has several plausible shapes and no witness. |

## Refused in ledger-lab

| refusal | why |
| --- | --- |
| A per-item lifecycle, status or `outstanding` on invoice lines | The moment a settlement computes per item, money has to be split across items, and nobody in the story split anything. |
| Matching a customer's prose to a billed item by substring | Reading a customer's words onto our document is work somebody does, with a name, a time, an authority and a reason. |
| A refund obligation, a reverse expectation, a negative amount | Money owed back is a business fact somebody has to establish; it does not fall silently out of a subtraction. Direction lives in the instrument, not in a sign. |
| A rounding rule | Picking half-up silently is how a model acquires an accounting policy nobody chose. Fractions are refused until the scenario that brings them brings the rule. |
| `reducedBy` (invoiced minus outstanding) | Deleted, not patched: a derived figure summarising "the ways X can move" stops being true the moment a story adds a way. |
| Deciding whether the customer has standing over its own dock (I-2) | "Not something this scenario settles." The assertion is recorded as an EXTERNAL_REPORT whose truth stays open. The lab withheld the source-domain rule's grant rather than apply it. |

### Refused in ledger-lab I-7 (rules over time)

| refusal | why |
| --- | --- |
| `effectiveUntil` on a rule | Predicted, and the scenarios refuted it: Net-30 is never retired; on the February invoice it is **outranked** from 20 March by a later-effective rule that also reaches it. Marking it retired would say something false about every invoice the later rule never touches. A time-limited discount would force it; none exists. |
| A `TermsAmendment` type | An amendment is a new rule with a later `effectiveFrom`, exactly as Situation Room has no "binding amendment" and only bindings with validity windows. |
| Two rules starting at the same instant | Refused, not ordered. Picking one silently would decide when a customer has to pay by the order the records happen to sit in. |
| A due moment with no rule behind it | Refused. A date nobody can explain is a date somebody typed. |
| A predicate language for scope ("invoices outstanding on 20 March") | A scope is two optional dates. A rule that consults positions is the first step to a predicate language, and the second step is a rules engine. |
| A bitemporal query layer or `asOf` API | The world's own `now` gates what is knowable, and `effectiveFrom` is compared against it. One gate and one comparison. |
| An authority register behind `establishTerms` | The model refuses a counterparty amending the agreement alone and makes no claim about whether the person named held authority on that date. The limit is stated rather than implied. |
| Carrying the rule that made a due date in provenance | `Expectation` acquired `basis: { rule, asAt }` because provenance answers "how do we know?" and this answers "which rule made it so, as at when?". Two fields were enough. |

## The test behind every entry

For any proposed generalisation: *what concrete sentence becomes impossible or dishonest without it?* No sentence, no concept. "The registry contains examples of all three kinds" is classification for its own sake; "the conformance harness cannot generate a test without knowing the kind" is a forcing sentence. And for any inherited rule: *does my model share the assumption this rule rests on?* If not, the rule is unsayable, which is different from false, and it should be recorded as such rather than bent.
