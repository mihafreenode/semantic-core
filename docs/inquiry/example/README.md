# Worked inquiry witnesses

Two synthetic inquiries over a fictional equipment-rental business, one per entry point. Nothing here is about a real corpus, organisation, standard or person; the "care code" is invented, the wiki pages and registers are invented, and the knowledge glossary is a stand-in for what the catalog or a pack would supply. These are the witnesses for `src/inquiry`, and the loop each demonstrates is the one `.agents/skills/inquiry/method.md` describes.

The Slovenian archive and analytical schedule comparison add bounded language and
attribution witnesses. They are separate designed scenarios, not independent
empirical evidence that the method generalizes.

| file | what it is | authored or generated |
| --- | --- | --- |
| `rag.json` | the `rag` witness: a question about a corpus nobody has modelled; the asker's turn as testimony; a glossary line as knowledge about the domain; an interpretation proposed before retrieval so it could be tested; four queries with purposes; three passages and one empty search from the corpus; the answer with each sentence grounded. | authored (as an agent would record it) |
| `rag.md` | the inquiry document rendered from `rag.json`: what was understood, what remains uncertain, what was done, what was found, disagreements, the answer with its grounding, the trace. | **generated**; `npm run inquiry` fails if stale |
| `audit.json` | the `audit` witness: a reviewer's scope note; a fictional code's expectation as knowledge; the depot's procedure (documentation: asserts), a sampled register (observation: demonstrates) and a manager's interview (testimony: claims); applicability unsettled; four open questions with who could settle them; five verification procedures; the answer a reviewer would be handed. | authored |
| `audit.md` | the same document over `audit.json`. | **generated** |
| `slovenian.json` | a synthetic archive inquiry with an explicit Slovenian policy, grounded and qualified claims, questions, procedures and conflicting evidence. | authored |
| `slovenian.md`, `slovenian.html` | the complete Slovenian inquiry document. | **generated**; `npm run inquiry` fails if stale |
| `analysis.json` | two observed schedule statements and a separately recorded analyst comparison; premise evidence does not become direct support for the conclusion. | authored |
| `analysis.md`, `analysis.html` | the comparison's analyst attribution, rationale, premise readings and trace. | **generated**; `npm run inquiry` fails if stale |

Regenerate with `npm run inquiry:write`. Read what an inquiry holds, and what refuses, with:

```bash
node tools/inquiry.mjs validate docs/inquiry/example/rag.json
node tools/inquiry.mjs render docs/inquiry/example/audit.json --as html
node tools/inquiry.mjs validate docs/inquiry/example/analysis.json
```

What to notice:

- in `rag`, the asker's one stated fact grounds as ASKER and the answer attributes it ("You said"); the glossary grounds a DOMAIN proposition as KNOWLEDGE and never touches a proposition about the corpus; the interpretation that the invoice would be amended is UNSUPPORTED before retrieval, CONTRADICTED after, and appears in no answer sentence; the test query for it is listed as superseded, as is the query for the question the corpus answered; the pricing question stays open with who could settle it, and the search that found nothing carries what it searched;
- in `audit`, the expectation is ASSERTED by knowledge and scoped DOMAIN; the depot's procedure is ASSERTED (written) and the sampled register DEMONSTRATED (shown), so the two never merge; "every return was inspected" is CONTRADICTED by two sampled returns and the reason is a question, not a finding; retention is UNSUPPORTED and grounds as INFERENCE, so the answer says it is not established rather than that it is or is not met; the manager's word about training is CLAIMED and the answer says so; applicability rests on the depot's own declaration and is not settled, and the test suite shows what changes when an engagement partner accepts it;
- in both, the tests exercise refusals for knowledge bearing on the target, a purpose that does not fit its referent, knowledge yielded as if retrieved, an unsupported proposition named as a question's answer, and an unqualified inference or person's word. They do not prove that an evidenced proposition is relevant to the question it is used to close.
- in `analysis`, the conclusion stays UNSUPPORTED/INFERENCE while its supported
  premises permit the distinct ANALYST_INFERENCE qualification. The rationale is
  authored and unverified; premise standings and parties remain visible. Missing
  or disputed premises require NOT_ESTABLISHED, and a contradicted conclusion
  requires DISPUTED. See [the analytical contract](../analytical-conclusions.md)
  for the limits, including unchecked entailment and question-answer relevance.
