---
id: jain-2026-executable-specifications
lineage: jain-2026-executable-specifications
title: Synthesizing Executable Specifications to Improve AI Programming Agents, 2026
issuer: Naman Jain, doctoral dissertation, University of California, Berkeley, EECS; advisor Koushik Sen
identifier: Technical Report UCB/EECS-2026-158
edition: doctoral dissertation, dated 15 May 2026, issued as EECS technical report UCB/EECS-2026-158
status: current
status_checked: 2026-09-17
type: literature
type_confidence: clear
obligation_basis:
  - scholarly | in every use; a dissertation carries the authority of argument and evidence only
jurisdiction: [international, non-european]
text_availability: public
url: https://www2.eecs.berkeley.edu/Pubs/TechRpts/2026/EECS-2026-158.html
packs: []
topics: [executable-specification, coding-agents, tests-as-specification, runtime-behaviour, program-synthesis, evaluation]
applicability:
  - MAY APPLY | software-development, artificial-intelligence-system | the dissertation argues that programming agents learn from static code and textual plausibility and need runnable artefacts that reveal behaviour; a project that has agents build or change software from a model is the case it describes
  - DOES NOT APPEAR RELEVANT | personal-data-processing, financial-reporting, measurement-activity | nothing in the abstract bears on these
versions:
  - UCB/EECS-2026-158 | current | 2026-05-15 | the dissertation as issued in the EECS technical-report series
supersedes:
superseded_by:
related_sources: [morrey-siddiqi-1998-specification-animation, some-2006-use-case-requirements]
researched: 2026-09-17
research_depth: partial
---

# Synthesizing Executable Specifications to Improve AI Programming Agents, 2026

## Source fact

SOURCE FACT. The dissertation is by Naman Jain, supervised by Koushik Sen, at the Department of Electrical Engineering and Computer Sciences of the University of California, Berkeley, dated 15 May 2026, and issued as technical report UCB/EECS-2026-158. The PDF is public at the department's technical-report site. These facts come from the report's landing page, retrieved 2026-09-17.

SOURCE FACT. The abstract states the problem as language models learning programming from static code without observing runtime behaviour, and the contribution as synthesising executable specifications, runnable artefacts that reveal how programs behave, in three forms: tests and input generators, performance harnesses, and dynamic-analysis annotations. It describes three parts: using such specifications for evaluation, as training signal, and at inference time as verifiers, with quantitative results on named benchmarks. The abstract was read; the body was not.

## Source summary

SOURCE SUMMARY. The dissertation's claim, from its abstract, is that an agent given runnable artefacts about behaviour does better, in evaluation, in training and at inference, than one given code and text alone. The three forms of executable specification it names are all about a program's behaviour under execution rather than about its meaning.

## Applicability hints

Relevant to anybody having coding agents build software and wanting them to be judged, trained or guided by what runs rather than by what reads well. Relevant to this repository as the nearest contemporary statement of why an agent should be given a small world it can run.

## What it asks about

Whether, and how much, executable specifications improve programming agents when used to evaluate them, to train them and to verify their output.

## Semantic reading

OUR READING. The dissertation and this repository agree on the premise and differ on the object. Both hold that an agent should be given evidence about behaviour by running things rather than by reading plausible text. The dissertation's executable specifications are about a program's behaviour: tests, generators, harnesses. This repository's executable model is about a domain's meaning before there is a program: scenarios that run against a model of what the business means, screens that must earn their labels from that run, and gaps recorded where they cannot. The two are complementary, not the same; a model that runs is what a later program's tests would be written against, and this entry does not claim the dissertation says so.

## Assurance questions

ASSURANCE QUESTION. Does the dissertation treat a specification the agent itself synthesised as evidence of behaviour, and if so what stops the agent from writing the test that its code passes? This repository's rule that an agent's interpretation is never evidence bears on the same risk.

ASSURANCE QUESTION. Which of the three forms, if any, expresses an intended behaviour that no existing program has, as opposed to the behaviour of a program that exists?

ASSURANCE QUESTION. Do the reported benchmark results transfer to software whose correctness is a matter of domain meaning rather than of passing a held-out test?

## Specialist questions

SPECIALIST QUESTION. For a researcher in programming agents: which chapter, if any, addresses specifications written before the program exists, and is that the right place for this repository to compare its forward loop against?

## Terminology

TERMINOLOGY. "Executable specification": in the dissertation, a runnable artefact revealing a program's behaviour (a test, an input generator, a performance harness, a dynamic-analysis annotation). In this repository, an executable model is a domain's meaning made to run, and a scenario is a told sequence of steps against it. The phrase is shared; the referent is not, and this entry keeps them apart.

## Pack relationships

No opinionated pack cites this source. It is cited by `PHILOSOPHY.md` and by `docs/forward-slice-2026-09-17.md` as the contemporary argument for giving agents something to run, and this entry exists so that the argument is catalogued at its source rather than remembered.

## Provenance

Retrieved 2026-09-17: the technical report's landing page at the Berkeley EECS site (title, author, advisor, date, report number, abstract, PDF link). The PDF was not read. Search route: a web search on the author, year and "executable specifications", which also surfaced the department's 2026 dissertation list. The entry is `partial` because only the abstract was read.

## Known gaps

The body of the dissertation is unread; the chapter structure, the definitions and the exact benchmark figures are not recorded here on purpose, since an abstract's numbers quoted without their conditions would be worse than none. Whether the dissertation discusses specifications written before a program exists is not established.
