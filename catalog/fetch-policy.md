# Fetch policy

What to do when a source turns out to matter, and you are about to go and read it.

The policy exists because of one failure mode. An agent reads a regulation, finds a sentence that sounds
decisive, and writes it into the model as a rule. The sentence then has the authority of law inside a
system that no lawyer has looked at, and the modelling decision it displaced is no longer visible. The
source should have entered as evidence and instead entered as commandment.

Eight rules, in order. They apply to a coding agent and to a person equally.

## 1. Route from cache first

Start at [ROUTER.md](ROUTER.md), or `npm run route -- <condition tokens>`. Read the entry before the
source. The entry says what the source addresses, which edition we read, what we could not read, and
who has to answer the parts we cannot. Most questions stop here, and a question that stops here has cost
one file instead of a hundred pages.

Fetch when the cache is not enough: the entry is `partial` or `stub` on the point you need, the entry
says the normative text was not read, the question turns on exact wording, or `status_checked` is old
enough that currency is itself in doubt.

## 2. Prefer the exact primary source and the exact version

The issuer's own text, at the edition the entry names. Not a summary, not a consultancy explainer, not a
training slide, not another model's recollection. For Union law, the Official Journal text or the
consolidated text on the official portal, and say which of the two you read: a consolidation is a
convenience produced by a publisher and is not itself the legal text.

If only a secondary source is reachable, that is a finding. Record what you could not reach and treat
what you did reach as a secondary reading, labelled as such at the point of use.

## 3. Fetch the relevant provision, not the document

Article 28(3), clause 8.7, paragraph A138. Not the whole regulation and not the whole standard. A
retrieval that brings a hundred pages into context has not answered the question; it has moved the
problem into a place where nobody can see it. The entry's `## Source summary` usually names the clause
you want, which is what it is for.

## 4. Distinguish exact quotation from paraphrase, at the point of use

A quotation goes in quotation marks, with the clause number, and stays under twenty five words. A
paraphrase says that it is a paraphrase. A reader must never have to guess which they are looking at.

Standards text is copyrighted and much of it is sold. Clause numbers, clause titles and structure are
facts and may be recorded freely. Requirement lists and definition sets may not be reproduced in bulk.
Where the normative text is not public, say so and do not reconstruct it from memory or from a summary.

## 5. Record the retrieval date and the version

What you fetched, from which URL, on what date, at which edition, and what failed. If it goes into a
catalog entry it goes in `## Provenance` and updates `researched` and `status_checked`. If it stays in a
conversation it still gets said out loud, because an unattributed sentence from a standard is worse than
no sentence at all: it cannot be checked, and it cannot be found again when the edition changes.

## 6. Never promote retrieved wording into the core

A sentence from a source is not a precedent and never becomes one. `corpus/` cites scenarios; a standard
saying a thing is evidence that an institution says it, and evidence of nothing else. No entry, no
quotation and no reading of a source may be cited as a witness, may justify a CORE or EARNED_LIBRARY
classification, or may be written into `src/` as a rule because the source says so.

A source can motivate a scenario. The scenario, if its sentence becomes unsayable without a concept, is
what earns the concept. That is the only route in, and it runs through our own executable model.

## 7. Turn it into an assurance question or a semantic challenge

The useful output of a fetch is not a requirement. It is one of two things:

- an **assurance question**, which a project team can answer with evidence: what does your system record
  about this, and could you show it to somebody who asked?
- a **semantic challenge**, which is a question about the model: does our model have enough semantics to
  express the distinction this source insists on, or would saying it require a concept we do not have?

The second is the more valuable. A source that makes a distinction our model cannot express has found a
gap, and the gap is worth more than the compliance conclusion we did not draw.

## 8. Preserve disagreement

If another source or another tradition says something different, both go in. The catalog's
[terminology collisions](collisions.md) exist because established disciplines use the same word for
different questions, and the collision is information rather than untidiness. Do not reconcile, do not
rank, do not pick a house definition. Record which tradition each sense comes from and which question it
answers.

The same holds against our own packs. A pack that disagrees with a source is not thereby wrong, and a
source that disagrees with a pack does not settle it. Record the disagreement and say what would settle
it, which is usually a person with standing that neither the pack nor the source has.

## What this sounds like in practice

> I see a possible purpose-limitation problem here. Before we settle the model I am going to check the
> current text of the provision and the guidance that reads it.

Then: route from the cache, read the entry, fetch Article 5(1)(b) and Article 6(4) and the paragraphs of
the opinion that read them, bring back a short sourced excerpt with its date and edition, and ask the
question that matters:

> Does our model have enough semantics to express this distinction, and if not, what would we have to
> record that we currently do not?

Not:

> The regulation requires purpose limitation, so I have added a `purpose` field.
