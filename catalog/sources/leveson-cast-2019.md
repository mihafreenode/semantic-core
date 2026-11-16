---
id: leveson-cast-2019
lineage: leveson-cast
title: CAST Handbook, How to Learn More from Incidents and Accidents, 2019
issuer: Nancy G. Leveson, Massachusetts Institute of Technology
identifier: no ISBN assigned; distributed by the author at http://sunnyday.mit.edu/CAST-Handbook.pdf
edition: 2019, distributed as a free PDF by the author
status: current
status_checked: 2026-09-13
type: literature
type_confidence: ambiguous
obligation_basis:
  - scholarly | it carries the authority of argument and of a body of systems-theoretic work behind it
  - voluntary-guidance | where an organisation adopts CAST as its investigation method, the handbook becomes the method description and nothing follows from declining it
jurisdiction: [international]
text_availability: public
url: https://psas.scripts.mit.edu/home/materials/
packs:
  - safety-incident-learning | supplied accidents as the result of inadequate control rather than a chain of events, the rejection of a unique root cause, and the control-structure analysis that the pack's fable 7 uses as its second model | not stated
topics: [incident-investigation, causal-model, systems-safety, root-cause, safety-control-structure, hindsight-bias]
applicability:
  - LIKELY RELEVANT | incident-investigation, intellectual-lineage-only | the handbook is the method description for CAST, and any investigation method that describes itself as systems-theoretic is describing this lineage rather than a chain-of-events one
  - MAY APPLY | safety-related-control-system, systems-engineering, voluntary-adoption | the method models a safety control structure, so it reaches an organisation that has engineered protective functions and wants to explain why they did not act
  - MAY APPLY | software-development, incident-investigation | the lineage treats software as a component of a control structure whose specified behaviour can be unsafe without being faulty, which is the case a component-failure method handles worst
  - REQUIRES SPECIALIST DETERMINATION | incident-investigation | whether a given occurrence is better explained as inadequate control or as a chain of component failures is a methodological judgement that decides the shape of the answer, and the handbook argues for one side of it
versions:
  - CAST Handbook | current | 2019 | the version cited by the pack and by the secondary literature; no revision was found
supersedes:
superseded_by:
related_sources: [icao-annex-13, reason-managing-risks-1997, dekker-field-guide-2014]
researched: 2026-09-13
research_depth: partial
---

# CAST Handbook, How to Learn More from Incidents and Accidents, 2019

## Source fact

SOURCE FACT. The CAST Handbook, subtitled How to Learn More from Incidents and Accidents, is by Nancy G. Leveson, professor at the Massachusetts Institute of Technology. It is dated 2019 in the citation used by the pack and in the secondary literature, and it is distributed as a free PDF by the author rather than by a publisher. It carries no ISBN so far as this session could establish, and its stable identifier is the distribution URL at the author's MIT site.

SOURCE FACT. MIT's Partnership for Systems Approaches to Safety and Security, which is Leveson's own laboratory site, states on its materials page that the STPA and CAST handbooks are freely available to the community as the definitive guides to understanding and implementing STPA and CAST. That is the author's institution describing this document's status.

SOURCE FACT. CAST stands for Causal Analysis based on System Theory. It is the accident-analysis method of the STAMP family, whose other member is STPA, the hazard-analysis method described in a separate handbook by Leveson and John P. Thomas dated March 2018. The underlying model, STAMP, is set out in Leveson's Engineering a Safer World, MIT Press, 2011, which the citing pack names alongside the handbook and which is not researched here.

SOURCE FACT. The handbook was not read. The author's distribution host refused every connection attempt made in this session, and no copy at another location could be reached. Everything below that describes the method's content is either secondary or labelled as prior familiarity.

## Source summary

SOURCE SUMMARY. CAST treats an accident as the result of inadequate control rather than as a chain of failure events. The system is modelled as a hierarchy of controllers, each with a control action it can take, a process model of the thing it is controlling, and feedback that keeps that process model accurate. A loss happens when the control structure fails to enforce the safety constraints on the system's behaviour, which can happen with no component broken and every person doing what their training told them to do. This paragraph is a summary from secondary accounts and from prior familiarity with the lineage, not from the handbook.

SOURCE SUMMARY. The analysis is described in the secondary literature as a sequence of steps: assemble the basic information, including the system, the loss, the hazards and the safety constraints; model the existing safety control structure; analyse each component's part in the loss, including its process model and why its behaviour made sense to it at the time; identify the flaws in the control structure that span components; and create an improvement programme with a way of checking that the changes worked.

SOURCE SUMMARY. Two refusals are constitutive of the method. It refuses a root cause, on the ground that an accident has many interacting causes and that stopping at one is a choice about where to stop rather than a discovery. And it refuses blame, on the ground that asking who did it stops the analysis at the point where the learning begins. The secondary summaries put the second as asking why and how rather than who.

## Applicability hints

APPLICABILITY HINT. The handbook has no trigger of its own. It is a method, and it reaches a reader when the reader adopts it or when somebody compares a completed investigation against it.

APPLICABILITY HINT. What decides whether it is worth investigating is the kind of occurrence, not the industry. Where a loss happened with no component broken, where the people involved were following their procedures, where two organisations each did their part correctly and the interaction between them produced the harm, the chain-of-events methods have little to say and this lineage has a lot.

APPLICABILITY HINT. Adopting CAST is not a neutral act. It changes what counts as an answer, because it asks for a control structure and a set of safety constraints that most organisations have never written down. A reader who wants only to satisfy an investigation form will find the method demanding in a way that is not an accident of style.

## What it asks about

- **Distinctions it insists on.** Inadequate control against component failure, as two different explanations of a loss; hazard against loss, and safety constraint against requirement; a controller's process model against the actual process state, the gap between them being where many losses live; the control structure as designed against the control structure as operating; why a behaviour made sense at the time against why it looks wrong afterwards; systemic flaws that span components against local flaws inside one; and a stopping point in an explanation against a root cause in the world.
- **The tradition it founded.** Systems-theoretic accident analysis, as a named alternative to the chain-of-events and barrier families. Its claim is that safety is a control problem, not a reliability problem, and that a system built entirely of reliable components can still be unsafe. Engineering a Safer World is the foundational statement and this handbook is the practical method, which is why the pair are usually cited together.
- **Actors and responsibilities.** Every level of a control structure, from an operator to a regulator, is a controller with a control action, a process model and feedback, so the analysis reaches management, procurement, regulators and designers as a matter of method rather than as a matter of ambition.
- **Evidence and records.** The method needs the safety control structure, the safety constraints each controller was meant to enforce, the process model each controller held, and the feedback it actually received. Most of that is not in an ordinary incident record, which is the practical objection to the method and also its point.
- **Review, correction and reassessment.** The final step is an improvement programme with a feedback mechanism, so the method does not treat a recommendation as the end.

## Semantic reading

SEMANTIC READING, on the recorded type ambiguity. The frontmatter carries `type_confidence: ambiguous` and the two readings are these. On the first, this is `literature`: it argues a position about causation, it is attributable to a named author, and nothing follows from disagreeing with it. On the second, it is `guidance`: it is written as a procedure with steps, published by a body with standing on the subject, and an organisation that adopts CAST is held to this document as the description of the method it claims to follow. What would settle it for a given reader is whether anything in that reader's world points at the handbook, a contract, a management system procedure, or an assessor's expectation. Where nothing does, it is literature. We record the ambiguity rather than picking, because the same file is both things to different readers.

SEMANTIC READING. The idea this lineage contributes to a semantic model is that a controller's belief about the state of the world is a first-class object with its own identity and history, distinct from the state of the world and from the record of either. Our reading is that what a method like this needs recorded, and what most incident systems do not record, is the process model: what the person or the automation believed at the time, on what feedback, and when that belief stopped matching. That is a provenance and a time problem, not a causal one.

SEMANTIC READING. The refusal of a root cause is a claim about the model, not about the investigation's diligence. Our reading is that a schema with a single cause field forces a conclusion the source denies is available, and a schema with an ordered list of causes only softens the same error. The safety-incident-investigation pack reached the same position independently of this source, since it names no source, and called root cause a stopping rule. Both packs are declared one family, so that is one agreement, not two.

SEMANTIC READING. Constraint rather than requirement is a real difference and a useful one. A safety constraint is a statement about behaviour that must not occur, enforced by a controller, and it is not the same object as a functional requirement. The requirements-verification pack in this library holds a requirement concept from a different lineage, and a model that maps safety constraints onto requirements will lose the enforcement relation.

## Assurance questions

ASSURANCE QUESTION. For an occurrence your organisation has investigated, can you produce the control structure that was in place, and can you say for each controller in it what it was meant to prevent?

ASSURANCE QUESTION. Does your incident record hold what the people and the automation involved believed about the state of the process at the time, separately from what was actually true, and separately from what was later established?

ASSURANCE QUESTION. If your method produces a root cause, can you show what decided where to stop asking why, and would a different mandate have stopped somewhere else?

ASSURANCE QUESTION. After a recommendation is implemented, what feedback tells you that the control structure now enforces the constraint it failed to enforce, and is that check recorded against the original occurrence?

## Specialist questions

SPECIALIST QUESTION. For a safety engineer trained in this lineage: for this occurrence, what were the safety constraints, which controller was responsible for enforcing each, and where did the control structure fail to enforce them? This is theirs because identifying constraints and controllers is a modelling activity that takes training and knowledge of the plant, and it cannot be derived from an incident record.

SPECIALIST QUESTION. For an investigator or a quality manager: if your organisation changed to this method, which of your existing closed investigations would have reached a different conclusion, and what would you do about them? This is theirs because it is a question about the organisation's own record, and because the answer has consequences the method does not address.

## Terminology

- **Cause.** Rejected in the singular. The lineage holds that an accident arises from many interacting causes and that a root cause is a stopping point chosen by the analyst. Recorded here as this source's sense, against the root-cause-analysis traditions that treat a root cause as discoverable, and without reconciling them.
- **Control.** A control action taken by a controller on a process, within a hierarchical control structure, together with the feedback that informs it. This is neither the audit lineage's internal control nor the safety packs' barrier, and the difference is not cosmetic: a control here is a relationship with a feedback loop, not a device or a measure.
- **Constraint.** A safety constraint is a condition on system behaviour that a controller is meant to enforce. It is the lineage's central normative object and it is not the same as a requirement.
- **Finding.** The output of a CAST analysis is a set of explanations of why each controller's behaviour made sense, plus systemic flaws, rather than a list of findings against people. The word is used for the structure's flaws, not for anybody's conduct.
- **Confidence.** The method does not produce a confidence figure. Its answer is an explanation whose adequacy is judged by whether it accounts for the behaviour of every controller involved.

## Pack relationships

One pack cites this handbook: safety-incident-learning. It took from it, in the pack's own summary, accidents as the result of inadequate control rather than a chain of events, the rejection of a unique root cause, and the control-structure analysis that appears as its fable 7's second model, and it says this influenced its principle 4, its vocabulary entry for causal model, and fable 7. Its section H names Leveson's inadequate-control view as part of the systems standpoint the pack adopts, alongside Reason's latent conditions and Dekker's new view.

The pack cites Engineering a Safer World, 2011, in the same breath, so its reading of the lineage rests on two documents and the pack does not separate which idea came from which. It did not state how it obtained either.

The pack also records the terminological consequence honestly. It uses the word barrier, which comes from the bow-tie family, and its section H notes that fable 7 shows that a control-structure method would not describe the same occurrence in those terms. That is a pack recording a collision it created rather than hiding it, and it is the single most useful thing in the pack's relationship to this source.

The second safety pack, safety-incident-investigation, names systems-theoretic methods only to say it does not assume one, and names no author or publication at all. Its principle 4, that root cause is a stopping rule, is the same position this handbook argues, reached without citation. The two packs are declared one authorship family, F1, in docs/pack-library-analysis-2026-09-12.md, same author and same day, so the systems standpoint appearing in both is one commitment, not two independent arrivals at it.

## Provenance

Fetched in this session, 2026-09-13:
- https://psas.scripts.mit.edu/home/materials/, the materials page of MIT's Partnership for Systems Approaches to Safety and Security, which is the author's own laboratory site. It states that the STPA and CAST handbooks are freely available to the community as the definitive guides to understanding and implementing STPA and CAST. It did not give the handbook's direct URL or its date.
- https://psas.scripts.mit.edu/home/, the same site's home page, which links tutorials on STAMP, STPA and CAST and gave no handbook link.

Attempted and refused or unavailable:
- http://sunnyday.mit.edu/CAST-Handbook.pdf and its HTTPS form, the author's own distribution URL, refused every connection from this session, four attempts, at both schemes. The same host refused a request for its index page.
- https://psas.scripts.mit.edu/home/wp-content/uploads/2019/07/CAST-Handbook.pdf, a guessed mirror path, returned HTTP 404.
- An attempt to load the handbook through a browser was denied.
- web.archive.org is not reachable from this session.

Read only as a secondary summary:
- The five steps of a CAST analysis and the method's stated refusals of root cause and of blame, from a public repository summarising CAST at https://github.com/joelparkerhenderson/causal-analysis-based-on-system-theory and from search-result summaries of review articles. Labelled at the point of use.

Prior familiarity, unverified: the STAMP control-structure model, the controller with a process model and feedback, and the safety constraint concept. These are stated here as summary, are labelled, and nothing is quoted from the handbook.

The handbook itself was not read. The citing pack's account of it and the secondary accounts agree with each other, which is weaker corroboration than it looks, because both may descend from the same explanatory material.

## Known gaps

- The handbook's own text, its date as printed on its title page, its table of contents and any licence statement are not established. The PDF at the author's URL would establish all of them and is free.
- Whether a revision exists after 2019 is not established.
- Whether the handbook carries the five steps in the form the secondary accounts give is not established.
- Engineering a Safer World, MIT Press, 2011, which the citing pack treats as part of the same citation, is not researched and has no entry.
- The STPA Handbook, Leveson and Thomas, March 2018, was seen in this session only as a URL and is not researched.
