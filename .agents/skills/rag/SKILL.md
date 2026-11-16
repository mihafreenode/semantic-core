---
name: rag
description: Use when a question is to be answered by retrieval over a corpus that Semantic Core has never seen, and Semantic Core's general knowledge of the domain (terminology, distinctions, applicability, what sources expect) is to improve how the question is understood and what is retrieved, without ever standing in for what the corpus says. Plans retrieval, records what was found, and answers with each sentence grounded.
---

# Retrieval over an independent corpus

Semantic Core helps you understand the question before deciding what to search for, and keeps what it knows about the domain apart from what the corpus turns out to say. Load `.agents/skills/inquiry/SKILL.md` and follow it; this file adds only what retrieval needs.

## When this applies

- A question is asked and the answer lives in a corpus Semantic Core has not modelled: a wiki, a document set, a knowledge base, a ticket history, a manual.
- The corpus is independent and previously unseen. This entry point assumes **no reconnaissance model of the target exists**, and it does not build one; that is the experiment it preserves. A mode guided by a working model of the target is a separate entry point, to be tried separately, later.
- Not for understanding a system from its own code (`reconnaissance`), for examining material against requirements (`audit`), or for answering from Semantic Core alone (that is a question about the domain, not about a corpus).

## Load order

1. `.agents/skills/inquiry/SKILL.md`, and through it `core.md` and `inquiry/method.md`. Always.
2. `docs/inquiry/example/rag.json` and `rag.md` once, for the shape of a complete record and its document. Synthetic; nothing in it is about any real corpus.

## What retrieval adds to the method

**The asker's turn is evidence, and it is the asker's.** Record each turn as TESTIMONY under an asker role (`asker/Turn/1`) with the text as excerpt. What the turn states about the target is a TARGET proposition the turn supports: CLAIMED, grounding ASKER. What you take the turn to mean is a TARGET proposition nothing bears on: INFERENCE, to be tested. Never let a turn support your interpretation of it.

**Interpretations are propositions to test, not premises.** Where the question admits more than one reading, or where you have a hunch about how the corpus handles the matter, write the reading as a TARGET proposition and a TEST procedure for it. A retrieved passage that contradicts it is a CONTRADICTS bearing and a correction, not an embarrassment; the record is better for it.

**Knowledge enters before retrieval, and only where it materially helps.** A term the asker used that the domain defines with a distinction the question runs together; an applicability condition the question assumes; a relationship the sources state. Record each as a DOMAIN proposition with knowledge evidence. Do not use knowledge to widen the query; use it to decide what the query is for. If direct retrieval is sufficient, say so in the record and retrieve.

**A retrieval query is a procedure.** Purpose, referent, the query as issued. TRANSLATE finds the corpus's word for the asker's concept and records it as a TARGET proposition the corpus bears on. LOCATE and SETTLE are for questions; TEST and EVIDENCE for propositions; DISAMBIGUATE for a conflict or a question. Few and focused.

**A retrieved passage is target evidence.** Kind DOCUMENTATION (the corpus asserts), anchored `corpus-role/Document-or-Page/stable-id` at the corpus's revision or snapshot date, with the passage as excerpt, linked to the query by a yield. A query that returned nothing relevant is a SEARCH record with its enumeration (which part of the corpus, searched how), yielded by the same procedure. A retrieved passage that states a domain matter may bear on a DOMAIN proposition; that is the corpus speaking about the domain, and the document shows it as such.

**The answer is grounded sentence by sentence.** State what the corpus establishes with the passage behind it; attribute what only the asker said; say what a term means as knowledge, never as what the corpus does; hedge or omit what nothing bears on or what the evidence contradicts; list what remains open with who or what could settle it. The machinery refuses a sentence that states an inference, a contradiction or the asker's word as a fact.

## Refusals you will meet, and what they mean

| refusal | it is telling you |
| --- | --- |
| knowledge evidence bears on a proposition about the target | you let the domain stand in for the corpus; record the domain proposition apart and retrieve |
| a procedure's purpose does not fit what it is for | you are not sure what the query is for; say what it is for, or drop it |
| a procedure yields knowledge or the asker's word | knowledge is consulted, not retrieved; the yield is the corpus's passage |
| a question is answered by a proposition nothing bears on | you closed an unknown by assumption; retrieve, or leave it open |
| an answer claim states an inference or the asker's word as a fact | say so in the sentence, or leave it out |

## Success criterion

Semantic Core was useful when it changed a query, exposed an ambiguity the question had, or turned an assumption into a tested proposition. A record in which knowledge added nothing, said so, and the corpus answered the question directly is a successful retrieval, not a failed enrichment.
