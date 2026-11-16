---
id: nowlan-heap-1978
lineage: nowlan-heap-rcm
title: F. Stanley Nowlan and Howard F. Heap, Reliability-Centered Maintenance, 1978
issuer: F. Stanley Nowlan and Howard F. Heap, United Airlines, prepared for the Office of the Assistant Secretary of Defense (Manpower, Reserve Affairs and Logistics)
identifier: AD-A066579; contract MDA 903-75-C-0349
edition: report dated 29 December 1978; the copy read is the scanned reproduction carrying the National Technical Information Service front matter, 476 numbered pages in 520 scanned images
status: current
status_checked: 2026-09-19
type: historical-intellectual-source
type_confidence: clear
obligation_basis:
  - historical | the reliability-centred maintenance tradition dates its own founding to this report, and SAE JA1011's publisher rationale names it as the origin and as the process from which later practice deviated
  - scholarly | it argues from actuarial analysis of airline reliability data and from stated definitions, and nothing follows from declining its conclusions
jurisdiction: [international]
text_availability: public
url: https://apps.dtic.mil/sti/citations/ADA066579
packs:
  - reliability-maintenance | named in the pack's header as one of the two sources it adopts for what failed means, alongside SAE JA1011 | not fetched by the pack, which reached the tradition through SAE JA1012; read in full for this entry
topics: [reliability-centred-maintenance, failure, functional-failure, potential-failure, hidden-function, failure-consequences, age-reliability, age-exploration, default-answer, maintenance-decision, condition-monitoring]
applicability:
  - MAY APPLY | intellectual-lineage-only, maintenance-and-reliability | the report is the origin of the RCM tradition and is cited for lineage rather than for anything in force; SAE JA1011 states the criteria that a present-day process must meet
  - MAY APPLY | maintenance-and-reliability, safety-related-activity | the report's account of hidden functions, multiple failure and the four consequence categories is the source of the reasoning that later standards codify, and it is stated here at length rather than as criteria
  - MAY APPLY | manufacturer, maintenance-and-reliability | the report's central claim is that the consequences of failure are established by the design and can be altered only by changing the design, which places the argument with the designer rather than with the maintainer
  - DOES NOT APPEAR RELEVANT | software-producer, software-development | the subject is scheduled maintenance of complex physical equipment, chiefly aircraft, and the actuarial argument rests on parts that wear; ISO 14224, which this catalog holds, records that the failure concept as defined does not apply to items consisting of software only
  - REQUIRES SPECIALIST DETERMINATION | maintenance-and-reliability, voluntary-adoption | whether a present-day process is RCM is settled by SAE JA1011 and not by this report, which predates the criteria by twenty-one years and is not written as requirements
versions:
  - AD-A066579, report dated 1978-12-29 | original | 1978-12-29 | prepared by United Airlines under contract MDA 903-75-C-0349 for the Office of the Assistant Secretary of Defense; approved for public release with unlimited distribution
supersedes:
superseded_by:
related_sources: [sae-ja1011, sae-ja1012, iec-60050-192-2015, iso-14224-2016]
researched: 2026-09-19
research_depth: full
---

# Nowlan and Heap, Reliability-Centered Maintenance, 1978

## Source fact

SOURCE FACT. This is the first source in this tradition that could be read, and it could be read because it
is a United States Government work. The report was prepared by United Airlines under contract MDA
903-75-C-0349 for the Office of the Assistant Secretary of Defense (Manpower, Reserve Affairs and
Logistics), is dated 29 December 1978, carries the accession number AD-A066579, and is approved for public
release with unlimited distribution. The two SAE documents that codify the same tradition, JA1011 and
JA1012, are sold, and neither could be read for the two entries preceding this one.

SOURCE FACT. How it was obtained, and why the route differs from the two entries before it. The official
repository, the Defense Technical Information Center, was serving a scheduled maintenance page on
2026-09-19 and a direct download from it returned HTTP 403. The report was therefore read from a mirror.
That is a different act from the one declined for SAE JA1012: this is a public-domain government work
approved for unlimited distribution, so a mirror carries the same text with no question of authorisation,
whereas the SAE documents are copyrighted commercial products. The distinction is recorded because two
consecutive entries declined a mirror and this one used one.

SOURCE FACT. The report is 476 numbered pages in three parts. Part One, Theory and Principles, is chapters
one to five; Part Two, Applications, is chapters six to twelve and works through systems, powerplants and
structures; Part Three is four appendices, on auditing an RCM programme, the history of RCM programmes,
actuarial analysis, and a bibliographic review, followed by a glossary and an index.

SOURCE FACT. The report's central empirical finding contradicts the assumption the field had been working
from, and the report says so. Of the items analysed, 89 percent had no wearout zone, so their performance
could not be improved by imposing an age limit; a further 5 percent had no well-defined wearout zone but
became steadily more likely to fail as age increased; and 6 percent showed pronounced wearout. Of the six
age-reliability patterns, just 4 percent of items fell into the bathtub curve, and the report notes that the
bathtub curve is often assumed to be representative of most items.

SOURCE FACT. The report defines failure in terms of a user rather than of a state of the world. Its
definition is that a failure is an unsatisfactory condition, glossed as any identifiable deviation from the
original condition which is unsatisfactory to a particular user, with the determination depending on the
consequences of failure in a given operating context. It states that the dividing line between satisfactory
and unsatisfactory will depend on the function of the item, on the equipment in which it is installed and on
the operating context, and that the determination will therefore vary from one operating organization to
another.

SOURCE FACT. The report requires a recognition rule alongside every definition. Having given the three
factors on which the ability to identify a functional or a potential failure depends, it concludes that we
must not only define the failure but also specify the precise evidence by which it can be recognized.

SOURCE FACT. The report names a mechanism for deciding under acknowledged ignorance. Its glossary defines a
default answer as, in a binary decision process, the answer to be chosen in case of uncertainty, employed in
the development of an initial scheduled-maintenance programme to arrive at a course of action in the absence
of complete information.

SOURCE FACT. The report states that the information needed to complete the decision does not exist when the
decision is first made. At the time an initial programme is developed, information is available to determine
the tasks necessary to protect safety and operating capability; but the information required to determine
optimum task intervals and the applicability of age limits can be obtained only from age exploration after
the equipment enters service.

## Source summary

SOURCE SUMMARY. The definitions of failure, in the report's own sequence. A failure is an unsatisfactory
condition. Failures are then classified for maintenance purposes as functional or potential. A functional
failure is the inability of an item, or of the equipment containing it, to meet a specified performance
standard; the report notes that a complete loss of function is clearly a functional failure but that the
definition also covers the inability to function at the level of performance specified as satisfactory. A
potential failure is an identifiable physical condition which indicates that a functional failure is
imminent. The report states that units are removed or repaired at the potential-failure stage, so that
potential failures preempt functional failures.

SOURCE SUMMARY. Where functional failures come from, and the braking example that shows it. The report says
that to define a functional failure for any item we must have a clear understanding of its functions, and
that this is not a trivial consideration. If the function of an aircraft braking system is said to be to
stop the plane, then only one functional failure is possible, the inability to stop the plane. But the
system also has the functions of providing modulated stopping capability, of providing differential braking
for manoeuvring on the ground, of providing antiskid capability, and others; with the expanded list it
becomes clear that the braking system is subject to a number of different functional failures. The report
concludes that it is extremely important to determine all the functions of an item that are significant in a
given operating context, since it is only in those terms that its functional failures can be defined.

SOURCE SUMMARY. The three factors on which identification depends. Clear definitions of the functions of an
item as they relate to the equipment or operating context in which it is to be used; a clear definition of
the conditions that constitute a functional failure in each case; and a clear definition of the conditions
that indicate the imminence of that failure.

SOURCE SUMMARY. Evident and hidden functions, defined from the vantage point of the operating crew. An
evident function is one whose failure will be evident to the operating crew during the performance of normal
duties; a hidden function is one whose failure will not be. The report states that an item may have several
functions, any one of which can fail, and that if the loss of one of them would not be evident the item must
be classified from the maintenance standpoint as a hidden-function item. It distinguishes two kinds of
hidden function: one normally active that gives no indication to the crew if it ceases, and one normally
inactive, so that the crew cannot know whether it will be available when needed, the demand usually
following some other failure.

SOURCE SUMMARY. The four consequence categories, from the report's summary of RCM precepts. Safety
consequences, involving possible loss of the equipment and its occupants. Operational consequences,
involving an indirect economic loss as well as the direct cost of repair. Nonoperational consequences,
involving only the direct cost of repair. Hidden-failure consequences, involving exposure to a possible
multiple failure as a result of the undetected failure of a hidden function. The report states that the
consequences of a functional failure determine the priority of maintenance effort.

SOURCE SUMMARY. What follows from each category. Scheduled maintenance is required for any item whose loss
of function or mode of failure could have safety consequences, and if preventive tasks cannot reduce the
risk to an acceptable level the item must be redesigned to alter its failure consequences. Scheduled
maintenance is required for any item whose functional failure will not be evident to the operating crew and
therefore reported for corrective action. In all other cases the consequences are economic and tasks
directed at preventing such failures must be justified on economic grounds.

SOURCE SUMMARY. Consequences belong to the design. The report states that all failure consequences,
including economic ones, are established by the design characteristics of the equipment and can be altered
only by basic changes in the design; that safety consequences can in nearly all cases be reduced to economic
consequences by the use of redundancy; that hidden functions can usually be made evident by instrumentation
or other design features; and that the feasibility and cost effectiveness of scheduled maintenance depend on
the inspectability of the item while the cost of corrective maintenance depends on its failure modes and
inherent reliability.

SOURCE SUMMARY. The age-reliability patterns. The report presents six conditional-probability curves, in
each case with the conditional probability of failure on the vertical axis and operating age since
manufacture, overhaul or repair on the horizontal, derived from reliability analyses conducted over a number
of years at United Airlines, and states that all the items analysed were characterised by one or another of
them. Two of the six show a pronounced wearout region and are associated with many single-celled or simple
items, which the report instances as tires, reciprocating-engine cylinders, brake pads, turbine-engine
compressor blades and all parts of the airplane structure. The distribution among the six is given in the
source facts above.

SOURCE SUMMARY. The two tests a proposed task must pass, from the glossary. Applicability criteria are the
specific set of conditions that must characterise the failure behaviour of an item for a given type of
maintenance task to be capable of improving its reliability. The effectiveness criterion is the criterion
for judging whether a specific task would be capable of reducing the failure rate to the required level for
the appropriate consequence branch of the decision diagram.

SOURCE SUMMARY. Two of the four basic tasks, as the glossary defines them. An on-condition task is a
scheduled inspection to detect potential failures. A failure-finding task is a scheduled inspection of a
hidden-function item to find functional failures that have already occurred but were not evident to the
operating crew.

SOURCE SUMMARY. Other defined terms the glossary carries. A failure mode is the specific manner of failure,
the circumstances or sequence of events which leads to a particular functional failure. A failure observer
is the person who is in a position to observe a failure, recognize it as such, and report it for correction.
The consequences of failure are the results of a given functional failure at the equipment level and for the
operating organization. The inherent reliability level is the level of reliability attainable with an
effective scheduled-maintenance programme, established by design. A decision diagram is a graphic display of
the decision process in which the answers to an ordered sequence of yes or no questions lead to an
identification of the appropriate maintenance action.

SOURCE SUMMARY. The hierarchy of operating information, in the report's order of importance. Failures that
could affect operating safety; failures that have operational consequences; the failure modes of units
removed as a result of failures; the general condition of unfailed parts in units that have failed; and the
general condition of serviceable units inspected as samples.

SOURCE SUMMARY. What happens on the first unanticipated failure. The report states that with any new
equipment there is always the possibility of unanticipated failure modes, and that the first occurrence of
any serious unanticipated failure sets in motion a product-improvement cycle: an on-condition task is
developed to prevent recurrences while the item is being redesigned; the operating fleet is modified to
incorporate the redesigned part; and after the modification has proved successful the special task is
eliminated from the maintenance programme.

## Applicability hints

APPLICABILITY HINT. Nothing here is in force and the report is not written as requirements. It is the origin
of a tradition whose present-day criteria are SAE JA1011, and it should be read for why the criteria are
what they are rather than for what an organisation must do.

APPLICABILITY HINT. The empirical result is the part most often repeated and most often misdescribed. The
finding is that 89 percent of the items analysed had no wearout zone and that only 4 percent matched the
bathtub curve, in one airline's fleet, over a period ending in 1978. It is a finding about aircraft
components analysed by one operator, not a law of nature, and the report presents it as the reason an
age-limit policy could not have worked for most items.

APPLICABILITY HINT. An organisation adopting the definition of failure adopts a determination that varies by
organisation. The report is explicit that the dividing line between satisfactory and unsatisfactory depends
on the operating context and will differ between operators, and equally explicit that within an organisation
the boundaries must be defined for each item in clear and unmistakable terms. The second half is the
obligation; the first half is why it cannot be inherited from anyone else.

APPLICABILITY HINT. The report puts the remedy for an intolerable consequence with the designer. If
preventive tasks cannot reduce the risk of a safety-consequence failure to an acceptable level, the item
must be redesigned. An organisation that can only choose maintenance tasks has been handed half the
decision.

APPLICABILITY HINT. The report expects the initial programme to be wrong about intervals and to be corrected
by operating. Age exploration is the named activity for that, and a programme without it is a programme that
cannot learn what the report says can only be learned in service.

## What it asks about

- **Obligation families.** None; it is not a requirements document. What it structures is a decision
  process: identify significant items, define their functions and functional failures, identify failure
  modes and consequences, test candidate tasks for applicability and effectiveness, and revise the programme
  from operating information.
- **Distinctions it insists on.** A failure against a functional failure against a potential failure. An
  evident function against a hidden one, from the vantage point of the operating crew during normal duties.
  Hidden functions that are normally active against those that are normally inactive. The four consequence
  categories, and in particular operational against nonoperational, which differ only by whether there is an
  indirect economic loss beyond the cost of repair. Applicability against effectiveness. The functions of an
  item against the item, since the failure space is generated by the function list.
- **Actors and responsibilities.** The operating crew, who report functional failures and to whom evidence is
  or is not evident. The maintenance crew, who discover potential failures. The failure observer, defined as
  a person with three capacities at once. The designer, who fixes the consequence category and alone can
  change it. The operating organization, whose satisfaction determines what is a failure at all.
- **Decisions it expects.** Which functions are significant in a given operating context. What constitutes a
  functional failure of each. What condition indicates its imminence. Which consequence category applies.
  Whether a task is applicable and whether it is effective. What the default answer is where information is
  absent. What age exploration should look for.
- **Evidence and records.** The report's demand is that the evidence by which a failure can be recognised be
  specified alongside the definition. The information hierarchy is its account of what operating experience
  is worth recording, and it ranks the condition of unfailed parts in failed units above samples of
  serviceable units.
- **Lifecycle and time.** Age is measured from manufacture, overhaul or repair. The initial programme is
  provisional by design; age exploration supplies what was missing; the product-improvement cycle removes a
  task once redesign has succeeded.
- **Review, correction and reassessment.** Chapter eleven is about modifying the programme from operating
  information and includes purging it. Appendix A is about auditing the decision process, which the glossary
  defines as systematic review by an independent observer.
- **External dependencies.** None; it predates the standards that codify it. Downstream, SAE JA1011 states
  the criteria a process must meet to be called RCM and names this report as the origin, and SAE JA1012 is
  the implementation guide. IEC 60050-192 and ISO 14224, which this catalog holds, supply a different and
  incompatible definition of failure.
- **Assurance implications.** The question this report supports is why a maintenance programme contains what
  it contains, and it answers it by consequence category rather than by criticality or by cost alone.

## Semantic reading

SEMANTIC READING. The founding definition of failure is a condition judged unsatisfactory by a user, and
that is incompatible with the definition the same repository holds from IEC 60050-192 and ISO 14224. There a
failure is an event, the loss of ability to perform as required, and a fault is the state that follows. Here
a failure is a condition, and what makes it one is that a particular user finds it unsatisfactory in a given
operating context, with the determination varying between operators. Our reading is that these are not two
wordings of one concept: one is an objective transition in an item's ability, the other is a relation
between a condition and somebody's tolerance of it. A model that stores failure as a typed event with a
timestamp can hold the first and cannot hold the second, because in the second the same physical condition
is a failure at one operator and not at another, and nothing about the item changed. The reliability pack
already marries the RCM sense of failed to IEC record shapes; this entry is the evidence that the marriage
joins two different objects, and the collisions page now records all three sides.

SEMANTIC READING. The failure space is generated by an authored list of functions, and the report shows the
mechanism rather than asserting it. One function for a braking system yields one functional failure; the
real function list, with modulated stopping, differential braking and antiskid, yields several. Our reading
is that the number of things that can go wrong with an item is not a property of the item but an output of
the enumeration somebody performed, and that the enumeration is a recorded decision with an author and a
scope, namely the functions significant in a given operating context. A model that holds failure modes
against an item, without holding the function enumeration that generated them, has hidden the decision that
determined what can count as a failure at all. This is the same shape as ISA 600's component, which is a
partition the auditor constructs for a purpose, met in a tradition that has no contact with auditing.

SEMANTIC READING. The report requires a recognition rule with every definition, in one sentence: we must not
only define the failure, we must also specify the precise evidence by which it can be recognized. Our
reading is that this is the founding text of an engineering tradition stating the discipline this repository
applies to itself, that a concept is worth having only if there is something that would count as observing
it. The three factors it gives are the operational form of that rule: the functions in context, the
conditions constituting failure, and the conditions indicating imminence. It is worth recording that the
demand arrives here as a practical necessity for writing a maintenance programme rather than as a
philosophical commitment.

SEMANTIC READING. Potential failure is an observable state defined by what it predicts, and no tradition in
this wave has one. It is an identifiable physical condition which indicates that a functional failure is
imminent, and it exists so that units can be removed before the functional failure occurs. Our reading is
that it is neither a degraded severity level nor a probability: it is a present, inspectable condition whose
identity is fixed by a future event it is evidence for, and it is defined relative to one particular
functional failure rather than to the item. A model with a health or condition scale cannot express it,
because the scale has no place to record which functional failure the condition is a precursor to. The
nearest thing traditions one and two produced is the audit tradition's suspected fraud, which is also a
state defined by something other than the facts, but that one is triggered by arrival at an observer and
this one by a physical condition standing in an inferential relation to a future event.

SEMANTIC READING. Detectability is a property of a pairing, and it propagates to the item by an any rule.
Evident and hidden are defined from the vantage point of the operating crew during the performance of normal
duties, so the classification depends on a function, an observer role and a defined set of activities; and
an item with several functions is a hidden-function item if the loss of any one of them would not be
evident. Our reading is that this is a three-place relation flattened into a one-place label by an explicit
rule, and that both the relation and the rule need recording. The failure observer definition reinforces it:
a person in a position to observe a failure, to recognize it as such, and to report it for correction, which
is three capacities conjoined. A model with a detected-by field holds none of the three, and a model that
marks an item as monitored holds neither the function nor the duties against which evidence was judged.

SEMANTIC READING. The consequence category is engineered, and the remedy for an unacceptable one is to
change the thing that produces it. The report states that all failure consequences are established by the
design characteristics of the equipment and can be altered only by basic changes in design; that safety
consequences can in nearly all cases be reduced to economic consequences by redundancy; that hidden
functions can usually be made evident by instrumentation; and that where preventive tasks cannot reduce a
safety risk to an acceptable level the item must be redesigned to alter its failure consequences. Our
reading is that no tradition in this wave so far has made this move. Audit, quality and conformity all take
the subject matter as given and vary the conclusion or the procedure; here an unacceptable verdict is
answered by redesigning the subject so that the verdict changes class. A model in which consequences are
derived from an event cannot represent them as an attribute of a design that a designer chooses.

SEMANTIC READING. A candidate intervention faces two tests that fail in different ways. Applicability asks
whether the failure behaviour of the item is such that a task of that type could improve reliability at all;
effectiveness asks whether the task would reduce the failure rate to the level required for that consequence
branch. Our reading is that these produce two different negatives, not applicable and applicable but not
worth it, and that the second is relative to a threshold that differs by consequence category while the
first is not. A model that records whether a control or a task is required collapses both into one, and
loses the information that would tell an engineer whether to look for a different task type or to argue about
the threshold.

SEMANTIC READING. The default answer is the wave's clearest answer yet to how a tradition decides under
acknowledged ignorance, and it is a different answer from the ones already collected. It is defined as the
answer to be chosen in case of uncertainty in a binary decision process, adopted so that an initial
programme can arrive at a course of action in the absence of complete information. Our reading is that this
is a pre-committed tie-break attached to the decision structure rather than to any particular case, and that
it guarantees the process terminates. Audit handles missing information by qualifying the conclusion, in ISA
705's inability-to-obtain-evidence row, or by requiring more work. Quality handles it, in IATF 16949, by
requiring a verification that may be impossible and saying nothing about what to record when it is. Here the
decision is made anyway, by a rule fixed in advance, and the incompleteness is carried forward rather than
reported.

SEMANTIC READING. What makes the default answer defensible is the second half of the mechanism, and the two
belong together. The report states that the information needed to determine optimum task intervals and the
applicability of age limits can be obtained only from age exploration after the equipment enters service.
Our reading is that the tradition's account of deciding under ignorance is complete in a way the others are
not: choose a conservative default, act on it, and design the action so that operating it produces the
evidence that was missing. That is a relationship between evidence and decision in which the decision is the
instrument that generates the evidence, and it is the concept this wave was asked to look for. Traditions
one and two have nothing of the kind, because an audit and a certification both end before the subject
matter has had time to answer back.

SEMANTIC READING. The tradition was founded on a measured refutation of its own prior practice, and that is
worth recording as a fact about how a discipline can turn. The prevailing policy was scheduled overhaul at
an age limit, which presupposes a wearout region; the analysis found that 89 percent of items had none and
that only 4 percent matched the bathtub curve the field assumed to be typical. Our reading is that the
report's authority in the tradition comes from having measured the assumption rather than argued with it,
and that this is the opposite of how the standards downstream of it acquired their authority, which was by
committee and, in JA1011's case, by fixing a contested name.

## Assurance questions

- For each item your organisation maintains, has anyone written down what its functions are in your
  operating context, and does the list of things that can go wrong follow from that list rather than from a
  parts breakdown?
- Where a condition is called a failure in your records, can anyone state the performance standard it failed
  to meet, and who decided that standard was the boundary between satisfactory and unsatisfactory?
- Which of your items have functions whose failure would not be evident to the people operating them during
  normal duties, and what finds those failures if nothing is scheduled to look for them?
- For each scheduled task, can anyone say both why a task of that type could work on that item's failure
  behaviour, and what level of failure rate it is supposed to achieve given the consequences?
- Where your programme's intervals came from, did they come from operating experience or from an initial
  assumption that was never revisited? The report says the second is all that is available at the start and
  that only the first can settle it.
- If a failure with safety consequences cannot be prevented to an acceptable level by any task, does anyone
  in your organisation have the standing to require a redesign, which is what the report says the answer is?
- When your organisation cannot decide because it lacks information, is there a default it has agreed in
  advance, or does each case get argued separately?

## Specialist questions

- Whether the age-reliability distribution found in one airline's fleet before 1978 holds for any other
  population is an empirical question about that population, and the report's own method, actuarial analysis
  of operating data, is the way to answer it.
- Whether a particular condition is unsatisfactory, and therefore a failure, is a judgment for the operating
  organization in its own context, and the report is explicit that it varies between operators.
- Whether a proposed task is applicable to an item's failure behaviour is an engineering judgment about that
  behaviour, and whether it is effective is a judgment against a threshold that differs by consequence
  category.
- What a present-day process must do to be called RCM is settled by SAE JA1011 and not by this report.
- Whether the tradition's account of age applies to an item that is repaired rather than replaced is a
  question the report's own appendix on actuarial analysis addresses and that the repairable-systems
  literature the citing pack names disputes; neither was read here.

## Terminology

- **Failure** A failure is an unsatisfactory condition: any identifiable deviation from the original
  condition which is unsatisfactory to a particular user, the determination depending on the consequences of
  failure in a given operating context and varying from one operating organization to another. A condition
  and a relation to a user, not an event and not a loss of ability.
- **Functional failure** The inability of an item, or of the equipment containing it, to meet a specified
  performance standard. Covers both complete loss of function and performance below the level specified as
  satisfactory.
- **Potential failure** An identifiable physical condition which indicates that a functional failure is
  imminent. Defined by the future event it is evidence for, and relative to one particular functional
  failure.
- **Evident function** and **hidden function** An evident function is one whose failure will be evident to
  the operating crew during the performance of normal duties; a hidden function is one whose failure will
  not be. A three-place relation among a function, an observer role and a set of normal duties.
- **Hidden-function item** Any item whose functions include a hidden function, so that one unobservable
  function among several classifies the whole item.
- **Failure mode** The specific manner of failure; the circumstances or sequence of events which leads to a
  particular functional failure. Note that this is the sequence leading to the failure, where ISO 14224
  clause 3.30 makes a failure mode the manner in which failure occurs, observed at the equipment boundary.
- **Failure observer** The person who is in a position to observe a failure, recognize it as such, and
  report it for correction. Three capacities conjoined in one definition.
- **Consequences of failure** The results of a given functional failure at the equipment level and for the
  operating organization, classified as safety, operational, nonoperational and hidden-failure consequences.
  Established by the design and alterable only by changing it.
- **Applicability criteria** The specific set of conditions that must characterise the failure behaviour of
  an item for a given type of maintenance task to be capable of improving its reliability.
- **Effectiveness criterion** The criterion for judging whether a specific task would be capable of reducing
  the failure rate to the required level for the appropriate consequence branch of the decision diagram.
- **Default answer** In a binary decision process, the answer to be chosen in case of uncertainty, employed
  in developing an initial programme to arrive at a course of action in the absence of complete information.
- **Age exploration** The activity by which the information needed to determine optimum task intervals and
  the applicability of age limits is obtained after the equipment enters service, that information being
  unavailable when the initial programme is written.
- **Inherent reliability level** The level of reliability attainable with an effective scheduled-maintenance
  programme, established by the design of the item and the manufacturing processes.
- **On-condition task** A scheduled inspection to detect potential failures. **Failure-finding task** A
  scheduled inspection of a hidden-function item to find functional failures that have already occurred but
  were not evident to the operating crew.
- **Decision diagram** A graphic display of the decision process, in which the answers to an ordered
  sequence of yes or no questions lead to an identification of the appropriate maintenance action.

## Pack relationships

One pack cites it, and names it first among the two sources it adopts for the meaning of failure.
`reliability-maintenance` states in its header that of the competing traditions it adopts
Reliability-Centred Maintenance, naming Nowlan and Heap and SAE JA1011, for what failed means, while taking
its record shapes from IEC 60050-192 as carried into ISO 14224. The pack did not fetch this report; it
reached the tradition through SAE JA1012, which the catalog has also not read.

What this entry establishes for the pack, for the first time from the source. The owner-defined,
function-relative and context-dependent character of failure that the pack attributes to this tradition is
in the report in those terms, including the statement that the determination varies from one operating
organization to another. The pack's reading is vindicated at first hand rather than through two
intermediaries.

Where the entry sharpens the pack's own recorded disagreement. The pack records a collision on failure mode
between the RCM sense and the IEC and ISO 14224 sense, and describes the RCM sense as a single event which
causes a functional failure, described at a chosen level of causation. The report's glossary gives the
specific manner of failure, the circumstances or sequence of events which leads to a particular functional
failure. Those are close but not identical, and the pack's phrase at a chosen level of causation is not in
this report; it comes from JA1012, which the pack read.

What this entry adds that the pack does not carry. The default answer, which is a named mechanism for
deciding under uncertainty and which the pack's vocabulary has no row for. Age exploration as the paired
mechanism that supplies the missing information afterwards. The applicability and effectiveness pair as two
different tests with different failure meanings. And the report's claim that consequences belong to the
design and that redesign is the remedy of last resort, which places part of the decision outside the
maintenance organisation entirely.

Where the entry supports a pack refusal. The pack refuses a final level of causation, citing JA1012 at 8.3.1
for the proposition that root cause implies a final and absolute level of causation which is usually neither
possible nor necessary. Nothing in this report contradicts that, and the report's own definition of failure
mode as a sequence of events leading to a functional failure is consistent with a chosen rather than an
ultimate level.

## Provenance

Read in this session. The full report, AD-A066579, Reliability-Centered Maintenance by F. Stanley Nowlan and
Howard F. Heap, dated 29 December 1978, downloaded on 2026-09-19 and converted to text locally. Five hundred
and twenty scanned pages covering 476 numbered pages. The text is an optical character recognition of a
scan and is noisy in places, particularly in figure captions and tables; every definition quoted or
paraphrased above was read in running prose, and the individual percentages printed on the age-reliability
exhibit were not legible and are therefore not reported. The distribution figures given in the source facts
are the ones the report states in prose.

On the copy used. The Defense Technical Information Center, which is the official repository, was serving a
scheduled maintenance page on the day of reading and a direct download returned HTTP 403. The report was
read from a mirror at `https://reliabilitywebfiles.s3.amazonaws.com`. This is a United States Government
work, approved for public release with unlimited distribution and reproduced by the National Technical
Information Service, so a mirror carries the same public-domain text. The `url` field records the DTIC
citation page as the authoritative location.

Read in this session, in the two preceding entries of this wave. The SAE catalogue pages for JA1011 and
JA1012, whose publisher rationales name this report as the origin of the RCM process and as the description
from which later practice deviated.

Prior familiarity, unverified. None relied on. In particular the six age-reliability patterns are widely
reproduced with per-curve percentages, and this entry reports only the aggregate figures the report states
in prose, because the exhibit's own figures were not legible in the scan.

The primary text was read, in full for Part One and the glossary, and selectively for Parts Two and Three.

## Known gaps

- Parts Two and Three were read selectively. Chapters six to twelve work the method through systems,
  powerplants and structures and contain the applied decision logic; Appendix C is the actuarial method
  behind the age-reliability finding, and Appendix A is the auditing scheme. None was read closely.
- The per-curve percentages on the age-reliability exhibit were not legible in the scanned text. The
  aggregate figures are from the report's prose and are sound; anyone needing the six individual figures
  should read the exhibit in a clean copy.
- The decision diagram itself, which is the operational core of the method, was not read. It is a figure and
  the scan's figures did not extract.
- The report's treatment of multiple failure, which underlies the hidden-failure consequence category, was
  identified and not read closely.
- Whether and how the report distinguishes repair from replacement for the purpose of age, which the citing
  pack combines with imperfect-repair theory to reach a per-component and per-failure-mode notion of age,
  was not established; Appendix C is where it would be.
- The relationship between this report and MSG-1 and MSG-2, the Air Transport Association documents that
  Appendix B describes, was not examined. The pack does not cite them and they are not in the register.
