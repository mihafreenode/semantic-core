---
id: eurocontrol-safety-i-safety-ii-2013
lineage: hollnagel-safety-ii
title: EUROCONTROL, "From Safety-I to Safety-II: A White Paper", Network Manager, DNM Safety, 2013
issuer: EUROCONTROL, the European Organisation for the Safety of Air Navigation, as Network Manager nominated by the European Commission; written by Erik Hollnagel and Jörg Leonhardt with Tony Licu and Steven Shorrock
identifier: no document number on the paper; published on the agency's own public knowledge repository. The file was produced 20 September 2013
edition: the white paper of September 2013; it names an earlier agency white paper on resilience engineering for ATM (2009) as its predecessor in the series and promises a future guidance document
status: current
status_checked: 2026-09-25
type: guidance
type_confidence: ambiguous
obligation_basis:
  - voluntary-guidance | in every use; it is a white paper that argues a position and offers no requirement, and nothing follows from declining it
  - scholarly | its argument is the authorship's, and two of the four authors write from universities
jurisdiction: [international, eu-eea]
text_availability: public
url: https://skybrary.aero/bookshelf/safety-i-safety-ii-white-paper
packs:
  - safety-incident-learning | not cited by the pack; the pack names Hollnagel's 2014 book of nearly the same title and **deliberately does not use it**, recording Safety-II in negative space as an unrepresented neighbour | this entry is the free neighbour of that unobtainable book, by the same lead author, and it is written so the pack's exclusion can be checked against a text
topics: [safety-management, incident-investigation, resilience, performance-variability, work-as-done, risk-assessment, human-factors, air-traffic-management]
applicability:
  - LIKELY RELEVANT | safety-related-activity, incident-investigation | the paper's subject is what an investigation is for, and it proposes changing that purpose rather than its method
  - LIKELY RELEVANT | operational-resilience, safety-related-activity | it argues that the ability to succeed under varying conditions is what safety management should be measuring
  - MAY APPLY | clinical-or-health, safety-related-activity | the lead author writes from health research and the argument is made for socio-technical systems generally, though every worked example is air traffic management
  - MAY APPLY | quality-management, safety-related-activity | its claim that safety cannot be managed by constraining normal work bears on any system of controls over how work is performed
  - DOES NOT APPEAR RELEVANT | measurement-activity, calibration-activity | it concerns how an organisation learns about its own operations, not the uncertainty of a measured quantity
  - REQUIRES SPECIALIST DETERMINATION | safety-related-activity, regulator-supervision | whether a regulator may accept learning from frequent ordinary events in place of counting adverse ones is a question for the regulator, and the paper says the regulatory level is where the older view dominates
versions:
  - From Safety-I to Safety-II: A White Paper | current | 2013-09-20 | the file read, dated by its own production metadata and by its citations to material of 2013
  - A white paper on resilience engineering for ATM | amending | 2009 | named in its own reference list as the agency's earlier paper in the same series, not a version of this one and not held here
supersedes:
superseded_by:
related_sources: [dekker-field-guide-2014, iec-61508-2010]
researched: 2026-09-25
research_depth: full
---

# EUROCONTROL, From Safety-I to Safety-II: A White Paper

## Source fact

SOURCE FACT. **What this is and why it is here.** A white paper published by a European agency on its own
public knowledge repository, written by four named authors, the first of whom is the author of the book
this catalog could not obtain. **It is the free neighbour of that book**, not a copy of it and not a
substitute for it.

SOURCE FACT. **Two definitions of safety, set against each other in the paper's own table.** Safety-I:
"**That as few things as possible go wrong.**" Safety-II: "**That as many things as possible go right.**"

SOURCE FACT. **And four more rows of the same table.** *Safety management principle*: "Reactive, respond
when something happens or is categorised as an unacceptable risk" against "Proactive, continuously trying to
anticipate developments and events." *View of the human factor*: "Humans are predominantly seen as a
liability or hazard" against "**Humans are seen as a resource necessary for system flexibility and
resilience.**" *Accident investigation*: "Accidents are caused by failures and malfunctions. The purpose of
an investigation is to identify the causes" against "**Things basically happen in the same way, regardless
of the outcome.** The purpose of an investigation is to understand how things usually go right as a basis
for explaining how things occasionally go wrong." *Risk assessment*: identifying causes and contributory
factors, against "To understand the conditions where performance variability can become difficult or
impossible to monitor and control."

SOURCE FACT. **They are not rivals.** "It is important to emphasise that **Safety-I and Safety-II represent
two complementary views of safety rather than two incompatible or conflicting approaches.** Many of the
existing practices can therefore continue to be used, although possibly with a different emphasis."

SOURCE FACT. **Work-As-Imagined and Work-As-Done.** "**Work-As-Imagined is an idealistic view of the formal
task that disregards how task performance must be adjusted** to match the constantly changing conditions of
work and of the world. Work-As-Imagined describes what should happen under nominal working conditions.
**Work-As-Done, on the other hand, describes what actually happens**, how work unfolds over time in a
concrete situation." And the instruction: "**The way we think of safety must correspond to Work-As-Done and
not rely on Work-As-Imagined.**"

SOURCE FACT. **Why the older view cannot explain success.** "Crucially, **the Safety-I view does not explain
why human performance practically always goes right.** The reason that things go right is not people behave
as they are told to, but that **people can adjust their work so that it matches the conditions.**"

SOURCE FACT. **The claim that constraint does not produce safety.** "Because successes and failures both
depend on performance variability, **failures cannot be prevented by eliminating it; in other words, safety
cannot be managed by imposing constraints on normal work.**"

SOURCE FACT. **The same mechanism, different outcomes.** "From a Safety-II view they do not fail because of
some kind of error or malfunction, **but because of unexpected combinations of everyday performance
variability.**"

SOURCE FACT. **Where the assumptions of the older view came from, and why they lapsed.** "This view of
safety was developed between the 1960s and 1980s, when performance demands were significantly lower and
systems were simpler and more independent. It was assumed that systems could be decomposed and that **the
components of the system functioned in a bimodal manner — either working correctly or working incorrectly.**
... These assumptions do not fit today's world, where systems such as ATM cannot be decomposed in a
meaningful way, where system functions are not bimodal."

SOURCE FACT. **And where Work-As-Imagined came from.** Scientific Management "provided the theoretical and
practical foundation for the notion that **Work-As-Imagined was a necessary and sufficient basis for
Work-As-Done.** (Safety was, however, not an issue considered by Scientific Management.)"

SOURCE FACT. **Learn by frequency, not by severity.** "[A] SMS should allocate some resources to the look at
the events that go right and try to learn from them. **Instead of learning from events based on their
severity, the SMS should try to learn from events based on their frequency. And instead of analysing single
severe events in depth, a SMS should explore the regularity of the many frequent events in breadth**, to
understand the patterns in system performance."

SOURCE FACT. **Which events are easy to see, and the trap in that.** Safety-I "focuses on events at the
tails of the normal distribution ... Such events are easy to see because they are rare and because the
outcomes differ from the usual. They are, however, **difficult to explain**." Safety-II "focuses on events in
the middle of the distribution. These are 'difficult' to see, **but only because we habitually ignore them
in our daily activities.** The 'logic' seems to be that if something works, then why spend more time on it?"

SOURCE FACT. **Why management and regulators stay on the older side, in the paper's own account.** Three
reasons: their primary objective "historically has been to make sure that the customers or the public are
not subjected to harm"; they are "removed in time and space from the actual operation"; and "**it is much
simpler to count the few events that fail than the many that do not** — in other words an
efficiency-thoroughness trade-off", with the parenthesis that it "is also — wrongly — assumed to be easier
to account for the former than for the latter."

SOURCE FACT. **The closing recommendation on vocabulary.** "A good way to start would be to **reduce the
dependency on 'human error' as a near-universal cause of incidents** and instead understand the necessity of
performance variability."

SOURCE FACT. **A practical rule for where to look.** "A practical implication of this is that **we can only
understand the risks, if we get out from behind our desk, out of meetings, and into operational environments
with operational people.**"

## Source summary

A European air-navigation agency publishes an argument that safety management has been measuring the wrong
thing. The established view, which the paper names Safety-I, defines safety as the absence of adverse
outcomes, treats adverse outcomes as caused by failures and malfunctions, investigates in order to find
those causes, and regards the human as a hazard to be constrained. The paper's case against it is not that
it is wrong but that it is **incomplete in a way that matters more as systems get less decomposable**: it
has nothing to say about why almost everything goes right almost all the time, and the reason almost
everything goes right is that people adjust what they do to conditions that the procedures did not
anticipate.

The proposed complement, Safety-II, defines safety as the presence of successful outcomes, holds that
success and failure arise by the same mechanism — everyday performance variability — and therefore that
eliminating the variability would remove the successes with the failures. Its consequences are practical
and stated as such: investigate in order to understand how things usually go right; select what to learn
from by frequency rather than by severity; study the middle of the distribution rather than the tails; and
stop treating human error as a near-universal cause.

The paper is careful to say the two are complementary rather than rival, that most existing methods survive
with a change of emphasis, and that the older view remains adequate for many adverse events. Its central
conceptual instrument is the distinction between **Work-As-Imagined**, what the formal task says should
happen under nominal conditions, and **Work-As-Done**, what actually happens — with the claim that safety
thinking must correspond to the second.

## Applicability hints

- **Wherever a record of how work is supposed to be done is being used as a record of how it is done**, the
  Work-As-Imagined distinction applies directly and is the paper's most portable idea.
- **Wherever learning is triggered only by something going wrong**, the frequency-against-severity argument
  applies: the events that are easiest to notice are the hardest to explain.
- **Wherever a proposal is to reduce variation in how people work**, the paper's claim is that the same
  variation produces the successes, and that the proposal must say why it will not remove them.
- **Wherever "human error" appears as a cause**, the closing recommendation applies.
- **Not a standard and not a requirement.** It is a white paper with no addressee, and the entry's type is
  recorded as ambiguous for that reason: it is issued by an agency, which makes it look institutional, and
  it argues rather than prescribes.

## What it asks about

- Does this organisation have any record of what happened when nothing went wrong?
- Is the description of how work is done taken from a document that says how it should be done?
- When something goes wrong, does the investigation ask how the same activity usually succeeds?
- Are the events studied chosen because they are severe or because they are frequent?
- If variation in how work is performed were removed, what would be lost as well as prevented?
- Does any record treat the people doing the work as a source of reliability rather than as a risk?
- Who is deciding what counts as safe, and how far are they from where the work is done?

## Semantic reading

Our reading of this source for modelling purposes. The source does not say these things.

**Work-As-Imagined against Work-As-Done is a distinction `src/reconnaissance` needs and does not have.**
That module documents an existing system from its documentation, code, tests, screenshots and stakeholder
notes, and it records each piece of evidence with a source, a method and a capture time. **Those methods say
how the evidence was obtained. None of them says which of the two worlds the evidence is about.** A
specification and an observation of production behaviour can both be READ evidence; a stakeholder's account
of the intended process and a stakeholder's account of what they actually do are both TESTIMONY. **The
model can therefore hold a proposition about what should happen and a proposition about what does happen,
both well-attested, and has no way to say that they are not the same claim.** This is the clearest gap this
wave has found in a module that exists, and the source names both sides of it.

**"The happy path is quiet" is the Safety-I posture, written into this repository as a design principle.**
`AGENTS.md` principle 4 says a concept enters the model when a scenario's sentence becomes false or
unsayable, and that the happy path is quiet. `corpus/` records precedents where something broke;
`src/scenario`'s gap register records what a run could not answer; the assurance experiments record defects.
**Everything this repository learns from is a failure.** This source's recommendation — learn by frequency
rather than severity, study the middle of the distribution rather than the tails — is the direct contrary,
and it comes with its reason: the events at the tails are the ones that are easy to see and hard to explain.
**The repository has never recorded a run that went right and asked why.**

**A second attack on the aggregate-guarantee instinct, from a field unconnected to the first.** Morey and
colleagues, in the statistics cluster, produced the case where optimising a procedure's aggregate properties
made its individual outputs unreadable. This source makes the structural version of the same point about
constraint: "**failures cannot be prevented by eliminating [performance variability]; in other words, safety
cannot be managed by imposing constraints on normal work.**" `AGENTS.md` principle 8 puts deterministic
validation wherever an invariant can be enforced, and the machinery refuses rather than grades. **Two
unrelated traditions now say that the instinct to constrain has a cost that its own guarantee does not
show.** That is not a reason to stop refusing; it is a reason for a refusal to be able to say what it
forecloses.

**Same mechanism, different outcome — and the corpus's absences are typed the other way.** "Things basically
happen in the same way, regardless of the outcome"; a failure is "unexpected combinations of everyday
performance variability" rather than a distinct kind of event. `src/scenario` types an absence as NOT_YET,
MISSING or WITHHELD, and `src/normative` names what a closure closed. **All of that machinery distinguishes
kinds of not-working.** Nothing in it says that a working answer and a missing one were produced by the same
process. **A gap register that recorded the runs where the same view resolved would be the Safety-II
artefact**, and the register exists and does not do that.

**The human as resource rather than hazard, read against what the assurance experiment found.** That
experiment observed agents choosing a stance to control a standing and putting the reasoning in a note the
derivation cannot read — which is an argument for constraining the agent. **This source's frame suggests the
other half of the same observation**: the agent's adjustment to what a source actually said is also why any
entry gets written at all, and a machinery that removed the adjustment would remove the work. **The corpus
has recorded the hazard reading and has no record of the resource reading**, and this entry is not evidence
for adopting one; it is evidence that only one has been written down.

**Bimodality is named as a lapsed assumption, and this catalog is full of it.** The paper dates the
assumption that components either work or do not to systems of the 1960s to 1980s, and says it no longer
fits. **The legal tradition in this catalog insists on bimodality as a necessity** — item 101's "the law
operates a binary system in which the only values are zero and one" — **and the statistics tradition attacks
it as arbitrary.** This source supplies the third position: bimodality was a reasonable description of the
systems it was invented for and became wrong when the systems changed. **Neither true nor arbitrary:
dated.**

**"Get out from behind our desk" is a claim about where knowledge is, and the reconnaissance skill agrees
under a rule that forbids acting on it.** The skill treats a system under observation as strictly read-only,
its database included, and execution only on a copy. **That rule exists for good reasons and it guarantees
that the evidence available is Work-As-Imagined plus whatever the artefacts happen to record.** The tension
is real and is recorded here rather than resolved.

## Assurance questions

Questions this source makes it reasonable to ask of a system or an organisation. Ours, not its.

- Is there any record of an occasion when the process worked, kept for the purpose of learning from it?
- Where a description of a process exists, does the record say whether it describes intended or observed
  behaviour, and would a reader be able to tell?
- When an investigation is opened, does its terms of reference ask how the same activity normally succeeds?
- Are the cases selected for review chosen by severity, and if so, does anybody know how often the same
  activity runs without incident?
- Where a control constrains how work is performed, has anyone asked what that control also prevents?
- Does any cause code in use amount to "human error", and what proportion of records carry it?
- How far, in time and in organisational distance, is the person judging safety from the work being judged?

## Specialist questions

Questions that need a safety specialist, not a model.

- Whether a given system is decomposable enough for the older view to remain adequate, which the paper makes
  the deciding question and does not give a test for.
- Which methods for observing everyday work suit a given setting; the paper lists approaches and says a
  guidance document will follow.
- Whether a regulator will accept evidence of things going right in place of counts of things going wrong.
- Whether an apparent performance adjustment is an adaptation that should be learned from or a drift that
  should be corrected, which the paper does not separate.
- How to avoid the paper's own risk: that studying what goes right becomes an argument against acting on
  what goes wrong.

## Terminology

- **Safety-I.** Safety defined as a state where as few things as possible go wrong; reactive management;
  the human as a liability; investigation to find causes.
- **Safety-II.** Safety defined as a state where as many things as possible go right; proactive management;
  the human as a resource for flexibility and resilience; investigation to understand ordinary success. The
  paper insists the two are complementary.
- **Work-As-Imagined.** "An idealistic view of the formal task that disregards how task performance must be
  adjusted"; what should happen under nominal conditions.
- **Work-As-Done.** "What actually happens, how work unfolds over time in a concrete situation." The paper
  says safety thinking must correspond to this one.
- **Performance variability.** The everyday adjustment of work to conditions. Treated as the reason things
  go right and, in unexpected combinations, the reason they go wrong; therefore not a defect to be removed.
- **Failure.** Not a distinct mechanism. "Things basically happen in the same way, regardless of the
  outcome", so a failure is an outcome of the same process that produces successes. See
  `catalog/collisions.md` under failure.
- **Risk assessment.** Redefined as understanding "the conditions where performance variability can become
  difficult or impossible to monitor and control", rather than determining the likelihood of adverse
  outcomes.
- **Intractable system.** Defined in the paper's glossary as one where "it is difficult or impossible to
  follow and understand how they function", against a tractable system whose descriptions are simple and
  whose workings are easy to understand. The distinction that decides which view applies.
- **Human error.** Named as a dependency to be reduced rather than a category to be refined.
- **Efficiency-thoroughness trade-off.** Cited to the lead author's earlier work and used to explain why
  organisations count failures: there are fewer of them.

## Pack relationships

**The `safety-incident-learning` pack does not cite this paper and deliberately does not use its content.**
Its provenance records Hollnagel's 2014 book of nearly the same title as "learning from what goes right as
well as what goes wrong", and places it **in negative space as an unrepresented neighbour**, saying that no
fable adopts it. Its extraction-risks section names "Hollnagel's Safety-II as an unrepresented neighbour" in
the lineage bullet.

**That exclusion is deliberate, recorded, and now checkable against a text.** This entry exists so that a
future reader can see what was excluded rather than take the pack's one-line summary for it. Two things the
pack's summary does not convey:

- **The pack's summary is about what to learn from; the paper's claim is about what a failure is.** "Things
  basically happen in the same way, regardless of the outcome" is a claim about mechanism, not about the
  syllabus, and a pack built on latent conditions and inadequate control is built on the contrary claim.
- **The paper says the two views are complementary and that most existing methods survive.** A pack that
  excludes it as an alternative tradition is excluding something that describes itself as an addition. **The
  exclusion may still be right** — a pack has to pick a standpoint — **but the reason recorded for it does
  not match what the source says about itself.**

The catalog's `dekker-field-guide-2014` entry is the pack's nearest held neighbour on the same side of the
argument; the two are not the same position and this entry does not assert a relation between them beyond
the one the pack's own lineage bullet draws.

## Provenance

- Retrieved 2026-09-25 from the agency's own public knowledge repository: the record page at
  `https://skybrary.aero/bookshelf/safety-i-safety-ii-white-paper` (200) and the file it links (200,
  application/pdf, about 2.0 MB), extracted to text locally. **Free of charge, no account, no check, no
  third-party host.**
- **Read in full**: the executive summary, the prologue, the sections on looking at what goes wrong, on
  changing demands, on Work-As-Imagined and Work-As-Done, on the basis for safety, the comparison table and
  the way ahead, the epilogue, the glossary, the reference list, the author biographies, the
  acknowledgements and the agency's closing note on how to find out what goes right.
- **The date is established from the file's own production metadata**, which records creation on
  20 September 2013, and is consistent with its citations to press releases of 2013. **The record page gives
  no date and the paper carries no document number**, which is why the identifier field says so.
- The authorship is taken from the paper's own author pages: Erik Hollnagel and Jörg Leonhardt, "with" Tony
  Licu and Steven Shorrock. **The repository's record page credits the author as "EUROCONTROL"**, so a reader
  who took the citation from the record rather than the document would lose all four names.
- The figures were not viewed; every statement here comes from the running text, including the description
  of the distribution figures, which the text describes in words.
- Where the paper cites Hollnagel's earlier work, Bainbridge, Taylor, IATA, ICAO and the agency's own 2009
  white paper, **this entry reports the citation as the paper gives it** and did not check any of them.

## Known gaps

- **Hollnagel's 2014 book of nearly the same title, which is the row this entry neighbours and which is
  recorded as not obtainable.** How much of the book this paper represents is not established, and the paper
  does not say it is a summary of it.
- The agency's 2009 white paper on resilience engineering for ATM, named here as the predecessor in the
  same series and not held.
- The promised guidance document on approaches for finding out what goes right, and whether it was ever
  published.
- Whether any regulator has accepted a safety case argued on Safety-II lines, which the paper's own account
  of the regulatory level makes doubtful.
- The empirical basis for the claim that human performance "practically always goes right", which the paper
  asserts and does not source.
- Whether the distinction between an adaptation to be learned from and a drift to be corrected has been
  worked out anywhere; the paper does not draw it and the omission is the obvious objection to it.
