# Language policy

Record this before the first semantic model is created in an uninitialised project. Once recorded, respect it and do not ask again. Do not assume English because semantic-core is distributed in English.

Copy into the project (for example as `docs/language-policy.md`) and fill in.

```markdown
# Language policy

Established: <date>, with <who decided>.

| choice | language(s) | notes |
| --- | --- | --- |
| working language | <how humans and agents talk about the work: prompts, reviews, commit messages, open questions> | |
| canonical semantic-model language | <the language of concept names, descriptions and scenario text in the model itself> | one language; the model is not bilingual |
| presentation language(s) | <what generated perspectives show to users; may be several> | perspectives translate from the canonical language; translations are generated, never authoritative |

## Consequences for the machinery

- Concept identifiers in code follow <convention>, derived from the canonical language.
- Generated perspectives render in <presentation language(s)>; where a term has no agreed translation, the canonical term is shown and the gap is recorded.
- Evidence arrives in any language and is recorded verbatim with its source; interpretation into the canonical language is a derivation and says so.

## Terms with agreed translations

| canonical | <presentation language> | notes |
| --- | --- | --- |
```

Why three choices: the language used to work with an agent, the language of canonical model concepts, and the language shown to users are separate decisions. Situation Room's own design record notes a bilingual thread (case/zadeva, waiting register/rokovnik) and chose one canonical language early to avoid a later rename; that is the cost this template exists to avoid.
