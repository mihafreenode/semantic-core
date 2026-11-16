# Worked witnesses: one retrieval, one examination

Two synthetic inquiries over a fictional equipment-rental business, one per entry point. Nothing here is about a real corpus, organisation, standard or person; the "care code" is invented, the wiki pages and registers are invented, and the knowledge glossary is a stand-in for what the catalog or a pack would supply. These are the witnesses for `src/inquiry`, and the loop each demonstrates is the one `.agents/skills/inquiry/method.md` describes.

| file | what it is | authored or generated |
| --- | --- | --- |
| `rag.json` | the `rag` witness: a question about a corpus nobody has modelled; the asker's turn as testimony; a glossary line as knowledge about the domain; an interpretation proposed before retrieval so it could be tested; four queries with purposes; three passages and one empty search from the corpus; the answer with each sentence grounded. | authored (as an agent would record it) |
| `rag.md` | the inquiry document rendered from `rag.json`: what was understood, what remains uncertain, what was done, what was found, disagreements, the answer with its grounding, the trace. | **generated**; `npm run inquiry` fails if stale |
| `audit.json` | the `audit` witness: a reviewer's scope note; a fictional code's expectation as knowledge; the depot's procedure (documentation: asserts), a sampled register (observation: demonstrates) and a manager's interview (testimony: claims); applicability unsettled; four open questions with who could settle them; five verification procedures; the answer a reviewer would be handed. | authored |
| `audit.md` | the same document over `audit.json`. | **generated** |

Regenerate with `npm run inquiry:write`. Read what either holds, and what refuses, with:

```bash
node tools/inquiry.mjs validate docs/inquiry/example/rag.json
node tools/inquiry.mjs render docs/inquiry/example/audit.json --as html
```

What to notice:

- in `rag`, the asker's one stated fact grounds as ASKER and the answer attributes it ("You said"); the glossary grounds a DOMAIN proposition as KNOWLEDGE and never touches a proposition about the corpus; the interpretation that the invoice would be amended is UNSUPPORTED before retrieval, CONTRADICTED after, and appears in no answer sentence; the test query for it is listed as superseded, as is the query for the question the corpus answered; the pricing question stays open with who could settle it, and the search that found nothing carries what it searched;
- in `audit`, the expectation is ASSERTED by knowledge and scoped DOMAIN; the depot's procedure is ASSERTED (written) and the sampled register DEMONSTRATED (shown), so the two never merge; "every return was inspected" is CONTRADICTED by two sampled returns and the reason is a question, not a finding; retention is UNSUPPORTED and grounds as INFERENCE, so the answer says it is not established rather than that it is or is not met; the manager's word about training is CLAIMED and the answer says so; applicability rests on the depot's own declaration and is not settled, and the test suite shows what changes when an engagement partner accepts it;
- in both, the tests prove the refusals: knowledge bearing on the target, a purpose that does not fit its referent, knowledge yielded as if retrieved, a question closed by fiat, and an inference or a person's word stated as fact.
