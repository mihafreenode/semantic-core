# Source-type taxonomy

Authoritative for the `type` field of every catalog entry. The validator enumerates the tokens in the
first column of the table below and refuses any other value.

A type says what kind of thing a source **is**, not what force it has over a particular reader. Force
is the separate `obligation_basis` axis, further down this page, because one source can be voluntary to
one reader, contractual to another and presumptive evidence of compliance to a third without changing
its nature.

## Types

| token | what it is | test that distinguishes it | examples of the kind |
| --- | --- | --- | --- |
| `law-or-regulation` | an instrument enacted by a legislature or regulator that binds its addressees | it has addressees and a competent authority that enforces it | an EU regulation, a directive, a national act, a delegated or implementing act |
| `harmonised-or-referenced-standard` | a standard that a legal instrument names, cites or harmonises, so that following it carries a legal consequence | the legal consequence is stated somewhere other than the standard, usually in an official journal listing or an annex | a standard cited to give presumption of conformity |
| `certifiable-management-system-standard` | a standard written in requirements language against which an organisation can be audited and certified | it has a clause structure with requirements, and an accredited certification scheme exists for it | a management-system standard with an accompanying accreditation requirement |
| `technical-standard` | a specification of how something is measured, built, described or exchanged | it specifies method, structure or interface rather than organisational process | a vocabulary, a data-exchange specification, a test method, a protocol |
| `professional-standard` | a pronouncement issued by a professional body that binds its members in their professional work | its force runs through membership, licensing or a professional code rather than through general law | an auditing standard, a code of ethics, an internal-audit standard |
| `framework` | a structured way of organising a problem, published to be adopted in part and adapted | it offers categories, outcomes or maturity rather than pass or fail requirements | a security framework, a privacy framework, an architecture |
| `guidance` | explanatory or interpretive material published by a body with standing on the subject but not written as requirements | it interprets or advises on something else that is normative | a regulator's guideline, an opinion, an application note, a technical report |
| `literature` | academic or professional writing that explains, motivates, criticises, compares or evidences | it argues rather than prescribes, and it is attributable to authors | a journal article, a monograph, a consensus study report |
| `historical-intellectual-source` | a document whose importance is that a tradition began or turned there, whatever its present status | current practice cites it for lineage rather than for content in force | a founding report, a first statement of a principle |

## Ambiguity is recorded, not resolved

`type_confidence: ambiguous` is a legitimate answer and forces a paragraph in the entry naming the two
readings and what would settle the question. Cases that genuinely sit on a boundary:

- a technical report published by a standards body that reads like guidance but is sold as a standard;
- a framework that a regulator later names in supervisory expectations, moving it toward harmonised;
- a professional body's guidance that its own disciplinary process treats as binding in practice;
- a standard withdrawn as a standard but still used contractually by an industry.

Forcing one of these into a single token would destroy the information that made it worth cataloguing.

## Obligation basis

A separate list-valued field. A source may carry several at once, and each value in an entry is written
with the condition under which it holds.

| token | when it holds |
| --- | --- |
| `mandatory-by-law` | an instrument binds an addressee directly, within its jurisdiction and scope |
| `conditionally-applicable` | it binds only when a trigger is met: a role, a threshold, a product placed on a market, a designation |
| `contractual-or-certification` | it binds because a contract, a customer, a scheme or a certification commitment adopted it |
| `presumption-or-safe-harbour` | following it produces a legal presumption or recognised assurance, without being compulsory |
| `voluntary-guidance` | it advises, and nothing follows from declining it |
| `professional-obligation` | it binds a member of a profession through membership, licence or code |
| `scholarly` | it carries the authority of argument and evidence only |
| `historical` | it carries the authority of lineage only |

The distinction between `mandatory-by-law` and `conditionally-applicable` is where most mistakes about
applicability are made. Almost every regulation is conditionally applicable to a given organisation.
An entry claiming `mandatory-by-law` without a jurisdiction and an addressee in its applicability lines
is overstating what it knows.

## What this taxonomy refuses

- A token called `compliance`, `governance` or `knowledge`. Each would hide the distinction the
  catalog exists to keep.
- A ranking of types by strength. A regulation outranks a framework for a reader inside its scope and
  is irrelevant to a reader outside it, and no field can carry that without knowing the reader.
- A type that depends on our own use of the source. What we do with a source belongs to the entry's
  semantic reading, never to its type.
