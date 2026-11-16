# Deciding when to ask

Load when you are about to guess a rule, or about to interrupt the user with a question.

## Not every unknown is a question for the user

Three outcomes for an unknown, in order of preference:

1. **Resolve it from evidence.** Read the code, the documents, the scenarios. Most unknowns are answered by looking.
2. **Preserve it in the model.** When evidence conflicts or is silent and the work can proceed either way, record an open question (see `templates/open-question.md`) and continue under a stated assumption. The model can hold the uncertainty; a perspective can show it.
3. **Ask.** Only when proceeding under any assumption would be unsafe or would make the work useless if wrong, or when the answer is a decision that belongs to a person (a product choice, a business rule, an interpretation of a contract).

## What a good open question records

- What is unknown or conflicting, in one sentence.
- Which evidence exposed it (a scenario, a document, a disagreement between two sources).
- Which parts of the model depend on it.
- Whether it currently blocks useful work, and what you assumed to continue.
- Who or what has the authority or expertise to resolve it: a customer, vendor, domain expert, senior engineer, product owner, executive, lawyer, auditor, security specialist, or an authoritative external system.
- What the answer will change in the model, the scenarios and the perspectives.

## The principle

Do not use AI to guess what somebody else has the authority or expertise to answer. Use it to work out what needs to be asked, why it matters, and what the answer will change.

## Batching

Open questions accumulate. Do not ask them one at a time as they arise. Group them by authority (everything for the customer, everything for the vendor) so each becomes focused workshop material or a technical enquiry that carries the relevant scenario, current interpretation, provenance and the concrete question. The answer becomes new evidence; the model is reconciled; affected scenarios and perspectives are regenerated.

## Anti-patterns

- Inventing a plausible business rule so a scenario passes. The scenario should instead show the gap.
- Asking the user something the repository already answers.
- Asking the user something only their customer can answer, as if the user were the authority.
- Recording an uncertainty and then quietly resolving it in code anyway.
