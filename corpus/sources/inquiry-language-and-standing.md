---
id: inquiry-language-and-standing
title: Inquiry language and institutional-record scenarios
location: tests/inquiry/language.test.ts and tests/inquiry/conferred-standing.test.ts
domains: [inquiry, archives, institutional-records]
scenarios:
  - canonical-qualification
  - independent-presentation
  - conferred-record
families:
  - synthetic-archive: canonical-qualification, independent-presentation
  - neutral-assembly-record: conferred-record
designed:
  - canonical-qualification
  - independent-presentation
  - conferred-record
---

# Inquiry language and institutional records

Neutral, independently runnable scenarios abstracted from method-use reports.
No real record, participant, jurisdictional rule or case identifier is copied.
These reconstructions are designed tests, not independent empirical corroboration.

| id | forcing sentence | executable witness |
| --- | --- | --- |
| `canonical-qualification` | An unsupported proposition can be explicitly qualified in the canonical language without acquiring support. | `tools/reproduce-inquiry-language.mjs`, `tests/inquiry/language.test.ts` |
| `independent-presentation` | The same canonical record can produce a complete inquiry document in another presentation language without rewriting evidence. | `docs/inquiry/example/slovenian.json`, `tests/inquiry/language.test.ts` |
| `conferred-record` | Observing a record, reading an assertion inside it, and recognising an institutionally effective decision are different propositions. | `tests/inquiry/conferred-standing.test.ts` |

The archive has no law or parliamentary procedure. Its unsupported proposition
has no supporting bearing; adding a translated phrase must never create one.
A nearby wrong implementation lets any configured word count as a qualification,
or qualifies one proposition while asserting another. Exact templates reject both.
The record scenario records the nearby wrong models as current limitations.

See `docs/inquiry/language-design.md` for language assurance and
`docs/inquiry/conferred-standing.md` for the separate unresolved assessment.
