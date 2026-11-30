# Language policy

Established: 2026-09-12, by the repository's directing instruction ("the current repository itself may remain English unless instructed otherwise").

| choice | language(s) | notes |
| --- | --- | --- |
| working language | English | prompts, reviews, open questions, commit messages |
| canonical semantic-model language | English | concept names and descriptions in `src/`, `corpus/` and the skill |
| presentation language(s) | English | the generated site and any future perspective |

## Consequences for the machinery

- Identifiers in code are English, camelCase or PascalCase as TypeScript convention requires; vocabularies are UPPER_SNAKE_CASE.
- The generated site renders in English. The inquiry perspective additionally has complete English and Slovenian configurations, independently selected from the canonical language; see `docs/inquiry/language-design.md`. The Slovenian reference inquiry deliberately establishes Slovenian canonical and presentation languages for its synthetic world.
- Evidence from the source corpora that was bilingual (the Situation Room design record mentions *zadeva*/case, *rokovnik*/waiting register, *dopolnitev*/completeness amendment) is recorded here in its English canonical form, which the source itself chose early to avoid a later rename.

## What this policy does not decide

Nothing about the language of any project that uses semantic-core. A new project establishes its own three choices before its first model, using `.agents/skills/semantic-modeling/templates/language-policy.md`, and its agent must not assume English because this repository is English.
