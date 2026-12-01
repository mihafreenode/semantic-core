# The inquiry method

Everything in this file is a worked consequence of `core.md` for one situation: a question is asked about something Semantic Core has never seen, and the answer must say what it rests on.

## The loop

```
question / scope, with the facts the asker supplied
  -> asker evidence      (the turn or the scope note as TESTIMONY under an asker role; what it states as TARGET propositions, CLAIMED)
  -> interpretations     (what you think the asker means and what the target probably holds: TARGET propositions nothing bears on yet)
  -> knowledge           (what the terms mean, what the sources expect: DOMAIN propositions, borne on by knowledge evidence)
  -> questions           (what is material and not established, each with who or what could settle it)
  -> procedures          (queries or verification steps, each with a purpose and the thing it is for)
  -> yields              (what each procedure found, as evidence from the target; what it found absent, as a SEARCH)
  -> working model again (standing derived; interpretations demonstrated, asserted, contradicted or still bare)
  -> answer              (sentences, each citing one proposition; grounding derived and said aloud where weak)
  -> document            (mechanical: understood, uncertain, done, found, disagreements, answer, trace)
```

Run it as many times as the question deserves, not until the target is exhausted. Stop when the directly requested information is located or shown absent, the interpretations that matter are tested, the material unknowns are recorded with their settlers, and another round is unlikely to change a sentence of the answer.

## Two worlds and the boundary

An inquiry has two worlds where a reconnaissance has one. The **domain** is what a term means and what a source expects, and Semantic Core can speak to it: the catalog's router and entries, the packs, a glossary, a precedent. The **target** is the corpus or the supplied material the question is about, and Semantic Core knows nothing of it. Every proposition is scoped to one world (`scopes`, DOMAIN or TARGET), and every evidence record's anchor system is placed with one **party**: the ASKER, KNOWLEDGE, or the TARGET.

The boundary is one sentence and the machinery enforces it: knowledge evidence never bears on a target proposition. "The source expects this control to be performed and recorded" is a DOMAIN proposition borne on by a catalog entry. "The organisation performs and records this control" is a TARGET proposition, and only the organisation's own procedure, records, people or the asker's word may bear on it. "The source applies to the organisation" is a TARGET proposition too: applicability is a fact about the target, and until someone with standing accepts it, it is CLAIMED at best.

Anchor knowledge under roles that say what it is (`knowledge/Entry/...`, `knowledge/Pack/...`, `knowledge/Glossary/...`) and place them with KNOWLEDGE. Anchor the asker's material under a role of its own (`asker/Turn/1`, `reviewer/Note/scope`) and place it with ASKER. Anchor the target's material under roles that name its sources or layers (`corpus/Page/...`, `organisation/Procedure/...`, `organisation/Register/...`, `organisation/Interview/...`) and place them with TARGET. A role placed with nobody is refused; a role placed with two parties is refused.

## The working model, and the vocabularies that map onto it

The model is the reconnaissance model, unchanged: `.agents/skills/reconnaissance/method.md`, "Epistemics you must keep", holds the standings and the refusals. Evidence is what was read, run, seen or said; an inference is a proposition; a proposition cannot be its own evidence; a contradiction is data; standing is derived from bearings and never written.

The two purposes were first drafted with vocabularies of their own. Each maps onto what the model already derives, and the mapping is the whole of the translation. Do not add a field for any of the words on the left.

| drafted word | what it is in the model |
| --- | --- |
| stated (rag) | a TARGET proposition supported by the asker's TESTIMONY: standing CLAIMED, grounding ASKER |
| inferred (rag) | a proposition nothing bears on yet: standing UNSUPPORTED, grounding INFERENCE |
| supported (rag) | a DOMAIN proposition knowledge bears on: standing ASSERTED, grounding KNOWLEDGE; or a TARGET proposition the corpus bears on: grounding TARGET |
| unknown (rag), needs verification (audit) | a `Question`: text, what it is about, what exposed it, who or what could settle it; open until a proposition with evidence answers it |
| conflict (both) | a CONTRADICTS bearing, and where two propositions cannot both hold, a `Conflict` closed only by a `Resolution` naming a refined proposition |
| expectation (audit) | a DOMAIN proposition supported by knowledge evidence (the source's own words, under the fetch policy) |
| claim (audit) | a TARGET proposition supported by the reviewed party's DOCUMENTATION (asserts) or TESTIMONY (claims): standing ASSERTED or CLAIMED |
| evidence (audit) | a TARGET proposition supported by an OBSERVATION, a record, a test or a reconciliation (demonstrates): standing DEMONSTRATED, for the proposition that says what the artefact covered; a wider proposition (the population, the period, the property a one-sided check is run for) is a second proposition the same artefact does not lift |
| supported (audit) | DEMONSTRATED without contradiction |
| partially supported (audit) | ASSERTED or CLAIMED: written or said, not shown; or DEMONSTRATED with a contradiction recorded and refined |
| not evidenced (audit) | UNSUPPORTED: grounding INFERENCE, whichever way the sentence is phrased; the question that would settle it is a `Question` |
| applicability unresolved (audit) | the TARGET proposition "the expectation applies here" not settled by an `Acceptance` from someone with standing |
| verify (audit) | a `Procedure` with purpose EVIDENCE, TEST, SETTLE or DISAMBIGUATE, whose text says what kind of evidence would resolve it |

The one distinction the model could not make, and now does, is the scope: a reconnaissance describes one system, and an inquiry keeps two worlds apart. That is recorded as a gap and a question (`docs/inquiry-slice-2026-09-19.md`; `corpus/open-questions.md`, Q47), not as a vocabulary.

## Institutional records: content, assertions and acts

When a record reports a decision and also quotes reasons, testimony or predictions,
write separate propositions for what was inspected, what somebody asserted, and
what institutional act has effect. An OBSERVATION of the inspected revision can
demonstrate that it contains the words "motion adopted". It does not, by that
bearing alone, demonstrate that the authorised body adopted a valid or effective
decision, or that a participant's prediction will come true. A DOCUMENTATION
bearing on the prediction records the assertion. The shared document does not
transfer authority between these propositions.

For the institutional proposition, record the question that would establish the
applicable conferring rule, authorised role, subject-matter scope, relevant time,
conditions and authenticated record. Name the competent settler and the evidence
they would need. Until those matters are evidenced, retain the uncertainty; do
not infer either validity or invalidity from an official-looking document or a
missing procedural record. Adoption and present effect may need separate
propositions, since publication, suspension or reversal can change the latter.
A disputed procedure may leave an act effective pending review.

This is a bearing-review discipline, not an enforced conferral mechanism. The
current factory will accept an observation borne on the institutional act and
grade it DEMONSTRATED; it does not check that the observation licenses that
proposition. An `Acceptance` records an affirmation and can mark a proposition
settled, but does not verify the affirmer's authority or change its evidence
standing. Neither operation supplies the missing conferral. Explicit-language
answers preserve the required qualification for an unsupported or contradicted
proposition even after acceptance. The legacy path without a `language` policy
does not: an acceptance by an arbitrary affirmer can let an unsupported
institutional proposition be stated flat. Its unchanged raw standing does not
protect the legacy answer wording. Use an explicit policy for this qualification
protection; that still does not verify authority. See
`docs/inquiry/conferred-standing.md` and its executable counterexamples; Q16 and
Q58 remain open.

## Knowledge: what Semantic Core actually offers, and how it enters

Before retrieving or examining anything, ask whether knowledge materially improves the interpretation of the request: a term the asker used that the domain defines differently, a distinction the request runs together, an applicability condition the request assumes, a relationship the sources state, an unknown the request does not know it has. Where it does, record it: one DOMAIN proposition per thing knowledge says, borne on by a knowledge evidence record whose anchor names the entry, pack section or glossary line, with the retrieval date and an excerpt.

Where knowledge does not materially improve the interpretation, do not force it. A request whose direct retrieval is sufficient still gets a record (the asker's turn, the query as a procedure, the passage as evidence, the answer claim), and the record is small. Using more knowledge is not success.

Knowledge is never used to produce keywords. A TRANSLATE procedure may be informed by what a glossary says a term means; the corpus's own word is then found in the corpus and recorded as a TARGET proposition the corpus bears on.

Use the catalog through its router (`catalog/ROUTER.md`, `npm run route -- <tokens>`) and follow `catalog/fetch-policy.md` before reading a source: the router's verdicts are worth investigating, never determinations, and a source enters as evidence, not as commandment.

## Procedures: each with a purpose

A procedure is a retrieval query or a verification step. Each names a purpose and what it is for, and the purpose fixes what kind of thing that must be:

| purpose | for | what it is |
| --- | --- | --- |
| LOCATE | a question | find the directly requested information |
| TRANSLATE | a concept | learn what the target calls what the asker named |
| DISAMBIGUATE | a conflict or a question | resolve an ambiguity or a recorded disagreement |
| EVIDENCE | a proposition | find what bears on a claim, a capability, a process |
| TEST | a proposition | test an interpretation you proposed and nothing yet bears out |
| SETTLE | a question | find what is needed to answer an open question |

Prefer a few focused procedures over expansion. Write the query as issued, or the verification step as it would be carried out and what kind of evidence it would produce (a record, a sample, an interview, an observation, system evidence, a transaction history, a test, a reconciliation, an external confirmation).

What a procedure finds is recorded as evidence from the target and linked to the procedure by a `Yield`; a procedure yields target evidence only. What it finds absent is a SEARCH record with its enumeration (what set, delimited how), because an absence is exactly as strong as what was searched. A procedure that yields nothing at all has not been run or has not been recorded; say which.

## Questions: preserve the uncertainty

Record a `Question` when something materially relevant is not established: what is unknown, what it is about, which evidence exposed it, and who or what could settle it. Name `answeredBy` only when that proposition's evidence answers the question. The factory refuses an UNSUPPORTED proposition and any declared analytical conclusion as `answeredBy`. It checks references and those standing constraints, not whether the answer is relevant to `about` or settles the question. An unrelated evidenced premise can still be accepted as `answeredBy`, including for a question about an analytical conclusion. A contradicted non-analytical proposition also passes the existing closure check. Review the relevance and remaining uncertainty before closing; a structurally closed question is not a verified settlement.

Whether to ask the asker before proceeding is `core.md`, 3 and `.agents/skills/semantic-modeling/examples/deciding-when-to-ask.md`: ask when the answer would materially change the plan or the answer and only the asker can give it; otherwise record the question and continue under a stated assumption. Do not manufacture a fact to make retrieval easier.

## The answer

### Analyst comparisons over recorded premises

When the sources supply premises but the comparison is yours, keep the source
propositions separate from the conclusion. With an explicit language policy, an
optional `analyses` entry names the conclusion, its premise proposition ids and
the authored rationale (including the comparison rule and assumptions). Bear the
source evidence on the premises. Direct SUPPORTS bearings on a declared analytical
conclusion are refused. This records reasoning, not new evidence or an executed rule.

The conclusion's standing does not inherit its premises' standings. When every
premise is DEMONSTRATED, ASSERTED or INFERRED and none is in open conflict, its answer
uses ANALYST_INFERENCE; otherwise it uses NOT_ESTABLISHED. The sentence and its
separate label explicitly attribute the inference to the analyst; they do not
certify the reasoning. A contradiction
of the conclusion itself still requires DISPUTED. The document shows the rationale
as unverified and traces each premise with its own standing, evidence and party.
A declared analytical conclusion cannot be named as `answeredBy`; the relevance
of other propositions used to close a question is not checked. Acceptance cannot
remove these qualifications or supply a missing premise. Self-reference, chained
analyses and mixed DOMAIN/TARGET premises are refused in this bounded first slice;
their deferred semantics are recorded as Q62 in `corpus/open-questions.md`.

This support test is deliberately narrow. ASSERTED documentation supplied by the
ASKER can qualify a TARGET premise, and INFERRED support can qualify without an
observation. Each keeps its own standing and party. Resolving a conflict removes
the open-conflict restriction on its participants; it does not withdraw either
participant's support. A former participant can therefore qualify as a premise
unless contrary evidence or another open conflict still restricts it. Review
these readings; the boolean does not mean independently verified, prevailing or
accepted as true.

This is not an entailment check: false reasoning and misclassified evidence can
still be recorded. Assumptions that require evidence belong among the premises,
not only in the rationale. See `docs/inquiry/analytical-conclusions.md` and the
neutral retention-schedule fixture for the precise limits and migration shape.

The answer is a list of claims, each a sentence citing one proposition. The machinery derives the grounding of each from the standing and the parties of the evidence:

| grounding | means |
| --- | --- |
| ASKER | only the asker's word bears on it; the sentence attributes it ("you said", "as you described") or hedges it |
| KNOWLEDGE | domain meaning, nothing from the target; the sentence says what a term means or a source expects, never what the target does |
| TARGET | evidence from the target bears on it; if that evidence only claims (an interview) or suggests (a name), the sentence says so |
| INFERENCE | nothing bears on it; the sentence says it is not established, or is left out |
| UNRESOLVED | contradicted, or one side of an open conflict; the sentence says so, or is left out |

With an explicit inquiry `language` policy, a sentence whose grounding is INFERENCE or UNRESOLVED, or whose standing is CLAIMED or SUSPECTED, must use the complete canonical qualification sentence or a structured `qualification` from which that sentence is generated. The speech act is checked against derived grounding; it never creates a standing or a bearing. Canonical and presentation languages are independent. Omitted policy preserves the legacy English qualifier/attribution check, which is a lexical heuristic. See `docs/inquiry/language-design.md` for configurations, migration, examples and assurance limits. Only legacy omitted-policy inquiries exempt a proposition settled by an `Acceptance`. Explicit policy keeps required qualification even after acceptance, and binds all answer text to the exact canonical proposition or controlled qualification. Presentation separates the original proposition from its derived qualification. This is reference/wording assurance, not natural-language entailment or verification of evidence or authority.

The open questions are part of the answer: what remains uncertain, with who could settle it. Expose the interpretation where useful (what was understood, what was inferred, what remains open); the document's first three sections are that, and nothing in them is hidden reasoning.

## Correction

When new evidence contradicts an interpretation:

1. record the evidence and a CONTRADICTS bearing; the proposition's standing becomes CONTRADICTED and its grounding UNRESOLVED;
2. where two propositions now cannot both hold, record a `Conflict`; close it only by a `Resolution` naming a refined proposition;
3. re-read the DOMAIN propositions the interpretation rested on; a knowledge reading that led you wrong is a question for the catalog, recorded upstream as a neutral scenario;
4. the machinery lists the procedures that are now superseded (a TEST of a contradicted proposition; anything for a question since answered); do not re-run them out of habit;
5. run the procedures the correction now calls for, and rewrite the answer claims that cited the contradicted proposition or leave them out.

Nothing is deleted. The contradicted interpretation stays in the record with its standing, which is how a reader later sees what was tried.

## What machinery does, and what you do

| deterministic, done for you | interpretive, yours |
| --- | --- |
| every reconnaissance refusal over the model; the parties placed and disjoint; every proposition scoped; the boundary between knowledge and the target | deciding what the asker's turn states, what you infer from it, and which knowledge bears |
| a procedure's purpose fits its referent; a yield is target evidence; a question's references and the standing restrictions on `answeredBy` are checked | writing the queries and verification steps; choosing what to search and how to delimit it; checking whether the proposed answer actually settles the question |
| standing, grounding, open questions, superseded procedures, the trace from claim to question | the sentences of the answer; what to hedge; what to leave out |
| the document, byte-identical across runs, with the digest of the record | handing the right part to the right reader |

If you find yourself writing a standing, a grounding or a state word into a record, stop and record the bearing or the question that would derive it.

## Success criterion

The inquiry succeeds when the answer's sentences rest on what the document says they rest on, the material unknowns are recorded with their settlers, and knowledge changed a query, an interpretation or a question rather than adding words. Using more of Semantic Core is not itself success; an inquiry in which knowledge added nothing and said so is a good inquiry.
