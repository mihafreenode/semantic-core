# The inquiry slice: design record

Date: 2026-09-19. Subject: the first executable slice of semantic inquiry, `src/inquiry/`, the shared method in `.agents/skills/inquiry/`, the two thin entry points `.agents/skills/rag/` and `.agents/skills/audit/`, and the two synthetic witnesses under `docs/inquiry/example/`. Written after the slice ran end to end, its mutations died and its witnesses rendered.

## 1. What was asked, and what was decided before building

Two skills were drafted in prose, one for retrieval over an independent corpus with Semantic Core improving the interpretation of the question, one for examining supplied material against an applicable body of expectations. The assessment before this slice said three things and the direction accepted them: the two drafts run one loop and should share one method with two thin entry points; each draft introduced a state vocabulary where the reconnaissance model already derives the same distinctions, and the repository's own rule is not to invent a third; the refusals that matter most in the drafts are the kind guidance fails to hold and should be executable.

Three constraints bound the slice. No large framework: the smallest coherent executable draft that a first real experiment can be plugged into. No new vocabulary unless the existing model genuinely cannot express a required concept, with the gap documented first. And the retrieval entry point must not require a reconnaissance model of the target: Semantic Core knows only the domain, the corpus is unseen, and a model-guided mode is a later, separate experiment.

## 2. What was built

**Machinery, `src/inquiry/`.** One module over the reconnaissance model. The working model, its evidence, propositions, bearings, conflicts, resolutions and acceptances are built by `buildWorkingModel` and graded by `standing`, unchanged; every refusal the reconnaissance model carries holds here. The inquiry adds two things the model cannot say and derives the rest:

- **parties**: every evidence anchor's system role is placed with the ASKER, KNOWLEDGE or the TARGET; a role placed with nobody or with two parties is refused;
- **scope**: every proposition is about the DOMAIN or about the TARGET; a proposition without a scope is refused;
- **the evidence boundary**: knowledge evidence never bears on a TARGET proposition, in either stance;
- **questions**: what is not established, about what, exposed by what, settled by whom; closed only by a proposition something bears on;
- **procedures**: a query or a verification step with a purpose from a closed list, and a referent whose kind the purpose fixes (LOCATE and SETTLE for a question, TRANSLATE for a concept, EVIDENCE and TEST for a proposition, DISAMBIGUATE for a conflict or a question); a yield links a procedure to the target evidence it produced, and only target evidence;
- **claims**: each sentence of the answer cites one proposition; its grounding (ASKER, KNOWLEDGE, TARGET, INFERENCE, UNRESOLVED) is derived from the standing and the parties of the evidence, never written; a claim whose grounding is an inference or unresolved, or whose standing is only a person's word or a name, must carry one of the draft check's qualifiers or an attribution, unless someone with standing settled the proposition;
- **derivations**: grounding per proposition, the trace from claim to evidence to procedure to question, open questions, superseded procedures (a test of a contradicted proposition; anything for an answered question), and a digest of the whole record.

One perspective, `inquiryDocument`, builds a `Document` for the presentation deliverers: understood, uncertain, done, found, disagreements, the answer with grounding, the trace. One command, `tools/inquiry.mjs`, validates, renders and keeps the witnesses current.

**Method, `.agents/skills/inquiry/`.** The loop, the two worlds and the boundary, the working model with the table that maps every word of the two drafted vocabularies onto standing, scope, grounding or a question, how knowledge enters and when not to force it, procedures, questions, the answer, correction, what machinery does. **Entry points**, `.agents/skills/rag/` and `.agents/skills/audit/`, each a router that loads the shared method and adds only what its purpose needs: for retrieval, that the asker's turn is testimony, that interpretations are propositions to test, that a passage is target DOCUMENTATION and an empty query a SEARCH; for examination, that an expectation is a DOMAIN proposition, that applicability is a TARGET proposition unsettled until accepted, that a procedure asserts and a register demonstrates, that absence is a question, and that the word nonconformity does not appear.

**Witnesses, `docs/inquiry/example/`.** Two synthetic inquiries over a fictional rental business, one per entry point, with their rendered documents, and tests that prove the flow and the refusals for each.

## 3. The one gap, documented

The reconnaissance model describes one system. Its propositions are all about that system; its evidence is anchored under that system's layers; documentation asserts, tests demonstrate, code implements, and a person's word claims, all about the same thing. An inquiry has two worlds: what the domain means, which Semantic Core can speak to, and what the target says or does, which it cannot. The rule the two drafted skills cared most about, that knowledge never establishes a fact about the target, cannot be stated without saying which world a proposition belongs to, and the model had no place to say it.

The slice adds that place as `scope`, one of two values, on every proposition of an inquiry, kept in the inquiry record and never in the reconnaissance model. It is a partition, not a state; it is recorded as Q47 in `corpus/open-questions.md`, with what would settle whether it belongs one layer down. Nothing else was added: the states the drafts named are all read off standing, scope and grounding, and the mapping table in the method is the proof.

Two other candidates for a gap were examined and did not need one. The provenance of a material inference (the draft's "retain provenance for material inferences") is the bearing structure itself: an inference is a proposition nothing bears on, the asker's turn that prompted it is evidence in the record, and the trace shows both; a `basis` field on propositions would have duplicated what the trace derives. The link from a retrieved passage to the query that found it is a `Yield`, inquiry-level bookkeeping, rather than a `basis` on the kernel's provenance, because the kernel's `basis` is what a value was extracted from and the query is not that.

## 4. Where the shared abstraction held, and where a stance was set aside

The user asked that, if implementation showed the shared inquiry abstraction to be premature, it be demonstrated with a concrete model conflict. None arose. The same record type, the same refusals and the same document served both witnesses without a branch on purpose; the entry points differ in what they tell an agent to record, not in what the machinery accepts.

One reconnaissance stance is deliberately not consumed. `accepted` says whether propagation treats a proposition as current meaning, and includes ASSERTED because a software system's documentation is its specification. An inquiry propagates nothing, and for a reviewed organisation its own documentation is what it says of itself, which the standing already keeps apart as ASSERTED from DEMONSTRATED. The inquiry document therefore renders the answer as a list rather than as `rule` blocks, whose standing line would print "accepted" or "candidate"; the deliverers were not changed, and the reconnaissance outputs are byte-identical.

## 5. Deliberately not built

An evaluation framework: no baseline, no blind runs, no adjudication; the success criterion is stated in the method and is not yet measurable. Any assurance profile. A model-guided retrieval mode. A retrieval connector of any kind; the record is JSON an agent writes, and the corpus is whatever the agent can read. A concept-level scope; propositions carry it, and the first real run will say whether concepts need one. A correction that invalidates plans mechanically beyond listing the superseded procedures. Any change to the kernel, the library, the reconnaissance model or the presentation deliverers.

## 6. Validation

`npm run check` passes, with the two witnesses current. `npm run mutate:inquiry`: 12 mutations, 0 survived, 0 no-ops: the boundary dropped, a purpose unconstrained, knowledge yielded as retrieved, a question closed by fiat, a flat claim on an inference, a contradiction ignored in grounding, the asker outranking the target, an unplaced role accepted, a person's word needing no qualifier, a superseded test listed as current, a proposition without a scope, a role placed twice. `npm run mutate:recon` and `npm run mutate:scenario` are unaffected: nothing they cover changed.

## 7. What the first real experiment should try to break

- Whether a real corpus's passages fit DOCUMENTATION, or whether a corpus of tickets, chat logs or transaction records forces a kind the reconnaissance vocabulary lacks; a ticket is somebody's word about an event, and the record has TESTIMONY and OBSERVATION but not a class for a claim (Q15).
- Whether the purpose list is the right size. Six purposes fit both witnesses; a real retrieval may want a purpose for checking the corpus's currency or its coverage, and a real review may want one for corroboration between two independent sources.
- Whether the asker's facts should be scoped: an asker stating a domain matter ("in our industry, X means Y") is CLAIMED about the DOMAIN today, and whether that is a useful reading or a place where the two-world partition is too coarse.
- Whether the qualifier list borrowed from the draft check is the right list for an answer read by an asker rather than by a product owner; "you said" and "as you described" were added for attribution and nothing else.
- Whether the boundary is too strict in one direction: a knowledge source that quotes the very target (a published audit report about the organisation) is knowledge by party and target by content, and the record can only hold it as one.
