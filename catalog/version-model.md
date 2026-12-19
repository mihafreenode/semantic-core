# Standards are versioned evidence

A standard, a regulation and a framework are not timeless. Each said something at a date, under an
identifier, and may since have been amended, replaced or withdrawn. The catalog records editions, not
sources, so that a future reader can tell which of our cached conclusions may have gone stale without
rereading any of them.

## The rule

Never write `ISO 9001 says`. Write `ISO 9001:2015`, and say when we read it.

`ISO 9001` is a **lineage**: a field shared by every edition entry. `ISO 9001:2015` is an **entry**: one
file, one edition, one cached reading, two dates.

## The two dates

| field | dates what | how expensive to refresh |
| --- | --- | --- |
| `status_checked` | the claim that the edition is current, amended, superseded or withdrawn | cheap: one catalogue page or official-journal check |
| `researched` | the cached reading of what the source addresses and asks about | expensive: the source must be read again |

They are separate because they decay at different rates and are repaired by different work. A
maintenance pass sorts on `status_checked` first and reads nothing.

## Status values

| status | meaning | obligations on the entry |
| --- | --- | --- |
| `current` | the issuer presents this edition as the one in force | none beyond the dates |
| `amended` | in force, with amendments or corrigenda that the entry lists in `versions` | each amendment listed with its own date |
| `superseded` | a later edition has replaced it | `superseded_by` and `still_relevant_for` are required |
| `withdrawn` | the issuer has withdrawn it without replacement | `still_relevant_for` is required |
| `evolving` | a revision is in progress or an exposure draft is open, and the current text still stands | the `versions` list names the project and what is open |
| `unknown` | we could not establish the status | `## Known gaps` says what would establish it, and no verdict in the entry rests on currency |

`evolving` exists because several of the sources the packs lean on are being revised right now. Treating
an in-progress revision as if it were in force, or ignoring it, are both wrong; naming it is right.

### Statuses a versions line may use that an entry may not

A line in the `versions` list describes a document in the lineage, which is not always an edition of the
source. Ten further tokens are allowed there and nowhere else: `original`, `consolidated`,
`corrigendum`, `amending`, `adopted`, `repealed`, `in-development`, `proposed`, `completed` and
`ongoing`. The last two are for a source published in phases, where a phase is not an edition of the
others and supersedes none of them: a multi-phase research project is the case that forced them. An
amending regulation
is not a status of the instrument it amends, a consolidated text produced by a publisher is not an
edition at all, and a repealed directive is repealed rather than withdrawn. Flattening those into the six
entry statuses would lose the information this model exists to keep.

## Supersession can cross a lineage

The first draft of this model assumed that what replaces a source is a later edition of it. Four
superseded entries written to test the model showed that assumption is wrong half the time.

- `iso-iec-27001-2013` to `iso-iec-27001-2022`, and `iso-31000-2009` to `iso-31000-2018`, are clean
  supersessions inside one lineage: a later edition of the same standard, by the same committee.
- `ohsas-18001-2007` to `iso-45001-2018` is not. A private project group's document was withdrawn by its
  publisher and its role was taken over by an international standard that is not an edition of it.
- `directive-95-46-ec` to `gdpr-2016-679` is not either. A directive was repealed and a regulation, a
  different kind of instrument with a different legal mechanism, took its place.

So `lineage` and `superseded_by` answer different questions and must not be collapsed. The lineage says
what this source is a version of. The supersession says what a reader should now look at instead. When
they disagree, the disagreement is the fact: a project migrating from the withdrawn document to the
standard that replaced it is doing more than adopting a new edition, and an entry that hid that behind a
shared lineage would have said the migration was routine.

`status: withdrawn` with a `superseded_by` therefore means withdrawn and replaced by something that is
not an edition of it. `status: withdrawn` alone means withdrawn with nothing put in its place.

## The supersession chain

`supersedes` and `superseded_by` carry entry ids. When the neighbour in the chain has not been
researched, the field carries `external:` and the identifier, so that the end of our knowledge is
visible rather than implied:

```
supersedes: external:ISO/IEC 27017:2015
```

Where both editions are held, follow the link from [ISO 9001:2015](sources/iso-9001-2015.md)
to [ISO 9001:2026](sources/iso-9001-2026.md). Record the edition a scheme or agreement adopted
separately from the publisher's current edition. A dated citation can still govern earlier work.

A chain that silently stops is the failure this rule exists to prevent. A reader must always be able to
tell the difference between "this is the last edition" and "this is the last edition we looked at".

## Why superseded editions are kept

A decision taken in 2019 was taken under the text then in force. Deleting that text to tidy the catalog
would make the decision unauditable and would quietly rewrite history, which is the same mistake as
overwriting a correction.

A superseded entry therefore carries `still_relevant_for`, one line saying who still needs it: an audit
of an earlier period, a contract that named the edition, a certificate issued under it, a dispute about
what was required at the time. An entry that cannot answer that question should not have been written.

## What a version change can invalidate

When an edition is replaced, these cached parts of an entry become suspect, in this order:

1. clause numbers and any quotation keyed to them, which renumbering breaks first;
2. defined terms, which revisions move between standards more often than readers expect;
3. the obligation families, where a revision adds or merges a requirement area;
4. our semantic reading, which may survive, since it is about distinctions rather than clauses;
5. the applicability conditions, which change only when scope changes, and then completely.

An entry updated to a new edition does not silently overwrite the old one. A new entry is written for
the new edition, the old one moves to `superseded`, and the two sit side by side in the lineage, which
is the same discipline the corpus applies to corrections.

## Regulations, amendments and consolidation

For Union law the same model applies with different vocabulary. The entry records the instrument's own
identifier and its official-journal reference, lists amending instruments in `versions`, and says
whether the reading was made against the original text or a consolidated version. A consolidated text
is a convenience produced by a publisher and is not itself the legal text, and an entry that read one
says so in `## Provenance` rather than implying it read the instrument.

Implementing and delegated acts, technical standards made under an instrument, and guidance issued by a
supervisory body are separate sources with their own entries and their own dates. They are linked
through `related_sources`, never merged into the parent instrument's entry, because they change on
their own schedule.
