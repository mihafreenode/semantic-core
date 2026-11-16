---
id: rfc-6749-oauth-2-0
lineage: rfc-6749
title: RFC 6749, The OAuth 2.0 Authorization Framework
issuer: Internet Engineering Task Force
identifier: RFC 6749
edition: October 2012, Proposed Standard, updated by RFC 8252, RFC 8996 and RFC 9700
status: amended
status_checked: 2026-09-13
type: technical-standard
type_confidence: clear
obligation_basis:
  - voluntary-guidance | as an IETF Proposed Standard it binds nobody by itself
  - contractual-or-certification | when an interface contract, an API provider's terms or a certification programme requires conformance
  - conditionally-applicable | when a sector profile or a regulator's technical standard incorporates it, which those instruments do and this one does not
jurisdiction: [international]
text_availability: public
url: https://www.rfc-editor.org/info/rfc6749
packs: []
topics: [identity-and-access, authorization, delegated-access, tokens, scope, api-security, oauth]
applicability:
  - LIKELY RELEVANT | identity-and-access, software-development | Section 1.1 defines four roles, among them a client making protected resource requests on behalf of a resource owner and with that owner's authorization, which is the interaction the specification exists to govern
  - MAY APPLY | software-producer, service-provider, identity-and-access | Section 2.1 makes client type, confidential or public, a property of how the client is deployed and of its ability to keep credentials confidential, so which parts of the specification bind a given client is a deployment fact
  - REQUIRES SPECIALIST DETERMINATION | identity-and-access, network-and-information-security | RFC 9700, BCP 240, updates this document and deprecates modes of operation that it defines, so what current practice requires is a reading of the BCP against a particular deployment
  - MAY APPLY | personal-data-processing, processor | Section 1.4 says additional authentication credentials and token attributes are beyond the scope of the specification, and Section 1.1 puts the authorization server to resource server interaction out of scope, so what a client may then do with the data is settled elsewhere
versions:
  - RFC 6749 | current | 2012-10 | Proposed Standard, IETF stream, editor D. Hardt
  - RFC 9700 | current | 2025-01 | BCP 240, Best Current Practice for OAuth 2.0 Security, updates RFC 6749
  - RFC 8252 | current | 2017-10 | OAuth 2.0 for Native Apps, updates RFC 6749
  - RFC 8996 | current | 2021-03 | Deprecating TLS 1.0 and TLS 1.1, updates RFC 6749
  - draft-ietf-oauth-v2-1-16 | evolving | 2026-09-03 | OAuth 2.1, Internet-Draft, not an RFC
  - RFC 5849 | superseded | 2010-04 | The OAuth 1.0 Protocol, obsoleted by RFC 6749
supersedes: external:RFC 5849
superseded_by:
related_sources: [external:openid-connect-core-1-0, external:nist-sp-800-63-digital-identity, nist-sp-800-207-zero-trust, external:RFC 9700, external:RFC 6750, external:RFC 6819, external:RFC 8252, external:draft-ietf-oauth-v2-1]
researched: 2026-09-13
research_depth: full
---

# RFC 6749, The OAuth 2.0 Authorization Framework

## Source fact

SOURCE FACT. RFC 6749, The OAuth 2.0 Authorization Framework, was published in October 2012 on the IETF
stream as a Standards Track document with the maturity level Proposed Standard. The editor named on the
front page is D. Hardt, then at Microsoft. It obsoletes RFC 5849, The OAuth 1.0 Protocol. The full text
is published free by the RFC Editor and was read in this session.

SOURCE FACT. It has never advanced beyond Proposed Standard. Fourteen years after publication it is
still a Proposed Standard, which in IETF terms means it is a stable, reviewed specification and not an
Internet Standard. The datatracker records it as updated by three documents: RFC 8252, OAuth 2.0 for
Native Apps; RFC 8996, Deprecating TLS 1.0 and TLS 1.1; and RFC 9700.

SOURCE FACT, the errata position. The RFC Editor errata database lists 31 errata against RFC 6749 as at
13 September 2026. Five are Verified and all five are editorial: EID 3446, 3500, 3904, 5708 and 6613.
Two are Held for Document Update, EID 3780, technical, and EID 4206, editorial. One is Rejected, EID
3880, technical. The remaining 23 sit in Reported status, unadjudicated. Eighteen of those carry the
Technical classification: EID 4679, 4745, 4749, 4819, 5234, 5332, 5793, 5873, 6017, 7429, 7631, 7642,
7715, 7716, 7823, 8722, 8790 and 8791. The other five are editorial: EID 4697, 4945, 5379, 6614 and
6615. No technical erratum against this document has ever been verified. The position is therefore that
eighteen technical objections to the text stand unresolved in the database, some of them for more than a
decade, and a reader working from the published text is working from text that has not been corrected
for them.

SOURCE FACT, the current best-current-practice situation. RFC 9700, Best Current Practice for OAuth 2.0
Security, was published in January 2025 as BCP 240, by T. Lodderstedt, J. Bradley, A. Labunets and D.
Fett. It updates RFC 6749, RFC 6750 and RFC 6819. Its abstract states that it updates and extends the
earlier threat model and security guidance, takes account of practical experience since the original
publication, addresses the use of OAuth in regulated settings such as banking and healthcare and in
dynamic trust relationships between participants, and deprecates some modes of operation. RFC 9700 was
established from the RFC Editor and datatracker pages; its own text was not read.

SOURCE FACT, OAuth 2.1. draft-ietf-oauth-v2-1 is an active Internet-Draft of the IETF OAuth working
group by D. Hardt, A. Parecki and T. Lodderstedt. Revision 16 is dated 3 September 2026. The datatracker
state is that an Internet-Draft exists; it has not been published as an RFC, and the working group
milestone targets December 2026 for submission to the IESG. The draft consolidates RFC 6749 and RFC 6750
and folds in the security best current practice. An Internet-Draft is a work in progress and citing it
as anything else would be an error; it is recorded here in `versions` as `evolving` for that reason.

SOURCE FACT. The document is structured in eleven numbered sections with appendices. Section 1
Introduction carries the roles, the protocol flow, the authorization grant types, access tokens and
refresh tokens. Section 2 covers client registration and client types. Section 3 defines the protocol
endpoints, the authorization endpoint, the token endpoint and access token scope. Section 4 gives the
four grant flows. Section 5 gives the token responses, Section 6 refreshing, Section 7 accessing
protected resources, Section 8 extensibility, Section 9 native applications, Section 10 security
considerations in sixteen subsections, and Section 11 the IANA registries.

## Source summary

SOURCE SUMMARY. Section 1.1 defines four roles and the definitions are short enough to matter. The
resource owner is "An entity capable of granting access to a protected resource", called an end-user
when it is a person. The resource server hosts the protected resources and accepts requests bearing
access tokens. The client is "An application making protected resource requests on behalf of the
resource owner and with its authorization", with an explicit note that the term implies nothing about
where the application runs. The authorization server issues access tokens after authenticating the
resource owner and obtaining authorization. Section 1.1 then draws a boundary: the interaction between
the authorization server and the resource server is beyond the scope of the specification, and the two
may be the same server or separate entities.

SOURCE SUMMARY. Section 1.3 defines the authorization grant as a credential representing the resource
owner's authorization, and gives four types in subsections 1.3.1 to 1.3.4: authorization code, implicit,
resource owner password credentials, and client credentials. Section 4 gives the corresponding flows.

SOURCE SUMMARY. Section 1.4 makes the access token a string representing an authorization issued to the
client, usually opaque to the client, and says that tokens "represent specific scopes and durations of
access, granted by the resource owner, and enforced by the resource server and authorization server". It
notes that a token may be an identifier used to retrieve the authorization information or may self-
contain it verifiably, and that the abstraction allows issuing access tokens more restrictive than the
grant used to obtain them.

SOURCE SUMMARY. Section 1.5 makes the refresh token a credential used to obtain access tokens, issued at
the authorization server's discretion, used when the access token expires or becomes invalid, or to
obtain additional access tokens with identical or narrower scope. It notes in passing that access tokens
may have a shorter lifetime and fewer permissions than the resource owner authorised.

SOURCE SUMMARY. Section 2.1 divides clients into confidential and public by their capability to maintain
the confidentiality of their credentials. Section 2.3 covers client authentication. Section 2.4 allows
unregistered clients.

SOURCE SUMMARY. Section 3.3 defines scope and it is the part of the specification that says least and
implies most. Scope is expressed as a list of space-delimited, case-sensitive strings, and the strings
"are defined by the authorization server". Order does not matter and each string adds an additional
access range. The authorization server may fully or partially ignore the scope the client requested, on
its own policy or on the resource owner's instructions, and if the issued scope differs from the one
requested it must say so in the response. If the client omits scope, the server either applies a
pre-defined default or fails the request.

SOURCE SUMMARY. Section 10 lists sixteen security considerations by name, among them client
impersonation (10.2), access tokens (10.3), refresh tokens (10.4), authorization codes (10.5),
authorization code redirection URI manipulation (10.6), resource owner password credentials (10.7),
cross-site request forgery (10.12), clickjacking (10.13), open redirectors (10.15) and misuse of an
access token to impersonate a resource owner in the implicit flow (10.16). Several of these are the
sections that RFC 9700 revisits.

SOURCE SUMMARY. What the specification does not define is as important as what it does. Token
introspection, token revocation and the format of an access token are all outside it and were later
given their own RFCs. Section 1.4 says that additional authentication credentials needed for a client to
use a token are beyond its scope. Section 1.1 puts the authorization server to resource server
interaction out of scope. The document is a framework in the honest sense: it specifies the obtaining of
authorization and leaves the checking of it largely to others.

## Applicability hints

APPLICABILITY HINT. The specification's own trigger is the shape described in Section 1.1: a third
party wants limited access to something the resource owner controls, and the answer is not to give the
third party the owner's credentials. Any project in which one application acts against another's data on
a user's behalf is in that shape. A project where the application is the resource owner is in a
different part of the specification, the client credentials grant, and most of Section 10 is about the
first case.

APPLICABILITY HINT. Which requirements bind a given client depends on a fact the specification does not
know: whether the client can keep a credential confidential. Section 2.1 makes that the dividing line
between confidential and public clients. A single-page web application and a server-side service can run
the same protocol and sit on opposite sides of that line, and a software model reading the codebase
cannot always tell which is which.

APPLICABILITY HINT. Reading RFC 6749 alone in 2026 would be a mistake and the specification does not say
so, because it could not. RFC 9700 updates it and deprecates modes of operation it defines. RFC 8252
constrains native applications. RFC 8996 removes TLS versions it permitted. A reader must know which of
the updating documents reaches their deployment, and that determination is the specialist line above.

APPLICABILITY HINT. Sector profiles are where obligations usually live. Open banking regimes, health
data exchanges and national identity schemes commonly incorporate OAuth 2.0 through a profile that
narrows it, and the profile is the thing with addressees. RFC 6749 is not. A reader should look for the
profile rather than for the RFC.

## What it asks about

- **Obligation families.** Registering clients and establishing their type. Authenticating clients.
  Obtaining the resource owner's authorization through one of four grants. Issuing, scoping and
  expiring access tokens. Issuing and using refresh tokens. Protecting redirection endpoints. The
  sixteen security considerations of Section 10.

- **Distinctions it insists on.** Resource owner against client: the whole point of the specification is
  that the client acts on the owner's behalf without becoming the owner. Authorization server against
  resource server, kept apart even where one machine does both. Authorization grant against access
  token: the grant represents the owner's authorization, the token represents an authorization issued to
  the client, and Section 1.4 lets the second be narrower than the first. Confidential client against
  public client. Requested scope against issued scope, kept apart in Section 3.3. Access token against
  refresh token, with different lifetimes and different exposure.

- **Actors and responsibilities.** The four roles of Section 1.1. The authorization server carries most
  of the discretion: it defines what the scope strings mean, may ignore a requested scope, decides
  whether to issue a refresh token at all, and authenticates the resource owner. The resource server
  enforces. The client requests and holds credentials it may or may not be able to protect. The resource
  owner grants and, in this document, has almost no defined ability to take back.

- **Decisions it expects.** Which grant type a client uses. Whether a client is confidential or public.
  What the scope strings mean and which the server will honour. Access token lifetime. Whether to issue
  refresh tokens and for how long. Whether to register the client at all, since Section 2.4 allows
  unregistered clients. How the redirection endpoint is validated.

- **Evidence and records.** Very little is required. The specification defines protocol messages, not a
  record. It does not say what an authorization server must log, what evidence exists afterwards that a
  resource owner consented, or how an access decision could be reconstructed. This absence is a finding,
  not an oversight: the document is a wire protocol.

- **Lifecycle and time.** Access token expiry, through the optional `expires_in` response field. Refresh
  token use when the access token expires or becomes invalid. Authorization code lifetime, which Section
  10.5 addresses. Section 1.4 notes access tokens may have a shorter lifetime than the authorization
  granted. There is no defined moment at which a resource owner's authorization ends.

- **Review, correction and reassessment.** Nothing. Token revocation is not in this document; it was
  specified separately in RFC 7009. Token introspection likewise, in RFC 7662. A reader who needs to
  know whether a token is still good will not find the mechanism here.

- **External dependencies.** TLS, as constrained by RFC 8996. RFC 6750 for bearer token usage. RFC 6819
  for the original threat model and RFC 9700 for the current one. RFC 8252 for native applications. The
  IANA registries defined in Section 11. OpenID Connect Core 1.0 builds an identity layer on top of it.

- **Assurance implications.** There is no IETF conformance regime. Conformance is tested by
  interoperability and, where a certification programme exists, it belongs to somebody else. The OpenID
  Foundation runs certification for OpenID Connect and for some OAuth profiles; the IETF does not.

## Semantic reading

SEMANTIC READING. The distinction in Section 1.4 between the authorization granted by the resource owner
and the access token issued to the client is the one that matters most to a model, because the
specification explicitly allows the second to be narrower than the first. That means a token is not the
authorization; it is a derived, bounded instrument with its own scope and duration. The zero-trust pack
makes exactly this separation when it says a token may carry a grant and is not the grant. Our reading
is that the two positions agree, and that RFC 6749 is the authoritative text the pack could have cited
for it.

SEMANTIC READING. Section 3.3's treatment of scope is where a model should be most careful. A scope is a
set of opaque strings whose meaning is defined by the authorization server, which may ignore what was
asked for and substitute what it chose. The consequence is that the same string means different things
at different servers, and that a record of a scope is meaningless without a record of the server that
defined it. Our reading is that scope is a namespaced value, never a global one, and that a model
storing scope strings without their issuer has lost the only thing that fixes their meaning.

SEMANTIC READING. On revocation, this document has a hole that is worth recording precisely because the
zero-trust pack builds its most important fable on it. RFC 6749 has no revocation mechanism. It gives an
access token an expiry and a refresh token a discretionary lifetime, and it never says what happens when
the resource owner changes their mind. The pack's fable 1 turns on a grant revoked at one instant,
recorded at another and learned by an enforcement point at a third. Nothing in RFC 6749 gives the first
of those three instants a place to live. Our reading is that the pack's temporal spine is a criticism of
this specification as much as a description of the discipline, and that the criticism is well founded.

SEMANTIC READING. On identity, the specification is deliberately silent and this is the gap OpenID
Connect fills. RFC 6749 authenticates a resource owner without saying who they are to the client. A
model that treats an OAuth access token as evidence of identity has made the error the specification
warns about in Section 10.16, where misuse of an access token to impersonate a resource owner in the
implicit flow is a named consideration.

SEMANTIC READING. On absence, the errata position deserves a semantic reading of its own. Twenty three
errata sit in Reported status, eighteen of them technical, unadjudicated for years. A model asked whether
this specification is correct would find no answer: not verified, not rejected, not held. This is a kind
of absence the semantic core's `kinds-of-absence` vocabulary should be able to express, and it is
different from both an unraised objection and a resolved one. Our reading is that a catalog which
recorded only status Proposed Standard would be telling a reader less than it knows.

## Assurance questions

ASSURANCE QUESTION. Which grant types does your authorization server actually enable, and for each, has
the position in RFC 9700 been read against it?

ASSURANCE QUESTION. For each client you operate or integrate, is it confidential or public under Section
2.1, and what does it actually do with its credentials?

ASSURANCE QUESTION. Who defines your scope strings, where is the definition written down, and what does
a consumer of a token do to discover what the scope it carries permits?

ASSURANCE QUESTION. When a resource owner withdraws authorization, what happens to access tokens already
issued, how long can one remain usable, and is that interval recorded anywhere?

ASSURANCE QUESTION. What does your authorization server log at the moment it issues a token, and could
you reconstruct from it who consented to what and when?

ASSURANCE QUESTION. Do any of the unadjudicated technical errata against RFC 6749 touch the parts of the
specification your implementation relies on, and has anyone checked?

## Specialist questions

SPECIALIST QUESTION. For a security professional: given your deployment, which of the practices
deprecated by RFC 9700 are present, and what is the migration position for each? The BCP updates this
RFC and the RFC cannot tell you; only somebody reading both against the deployment can.

SPECIALIST QUESTION. For a data protection officer: where an access token lets a third-party client read
personal data on a user's behalf, what is the lawful basis and the controller and processor relationship
between the resource server and the client? Section 1.1 puts that relationship out of scope and the
specification says nothing about it.

SPECIALIST QUESTION. For a lawyer or a compliance specialist: does any sector profile, open banking
scheme or national identity framework binding your organisation incorporate OAuth 2.0, and if so which
version of which profile? The obligation, where there is one, is in the profile.

SPECIALIST QUESTION. For an architect or an interoperability specialist: should a new deployment target
RFC 6749 with RFC 9700, or wait for OAuth 2.1? The draft is at revision 16 with an IESG submission
milestone in the future and is not citable as a standard.

## Terminology

- **authorization.** In RFC 6749 authorization is what the resource owner gives and what the access
  token represents. Section 1.4 makes an access token "an authorization issued to the client", so the
  word names a transferable instrument rather than a state. The zero-trust pack uses `authorization` for
  the question whether this principal may do this to this resource now, and holds that a valid credential
  is not an authorization. The senses point in opposite directions and are recorded apart.

- **grant.** In Section 1.3 an authorization grant is a credential representing the resource owner's
  authorization, in one of four defined types. In the zero-trust pack a grant is a bounded statement of
  authority naming issuer, principal, scope, conditions, validity window and revocation path. The RFC's
  grant has no revocation path at all. Same word, and the RFC's version is the thinner one.

- **scope.** Section 3.3 makes scope a list of space-delimited case-sensitive strings defined by the
  authorization server. The strings are opaque and their meaning is local to the server. The zero-trust
  pack's `scope` is the resources and actions a grant reaches, stated so a request can be matched against
  it, and it warns that a scope over a container is not a scope over what is later put in the container.
  The RFC says nothing about that problem.

- **client.** Section 1.1 makes the client an application making requests on behalf of the resource
  owner, and is explicit that the term implies nothing about where it runs. The word does not mean the
  customer, the user, or the front end. In a codebase where `client` also means an HTTP client library or
  a customer record, three senses will collide.

- **token.** A string. Section 1.4 says it is usually opaque to the client, and may either denote an
  identifier used to retrieve authorization information or self-contain that information verifiably.
  The word therefore covers two quite different objects, a reference and a self-describing assertion,
  and the specification does not name them separately.

- **credential.** Used for the client's secret, for the access token, for the refresh token and for the
  authorization grant, all in Section 1. The zero-trust pack narrows `credential` to the thing presented
  to prove an identity or carry a grant, and keeps it apart from the grant it carries. The RFC does not
  make that separation and uses the word for all of them.

- **expiration.** Access tokens expire. The resource owner's authorization does not, in this document.
  A model that reads token expiry as the end of authority will be wrong in both directions: a refresh
  token can extend access past an access token's expiry, and a withdrawn authorization leaves an
  unexpired token working.

## Pack relationships

No pack cites this specification. No pack in `docs/packs/` names RFC 6749 or OAuth, and none of the five
inventory files records a citation of it.

The zero-trust pack is nevertheless full of it. The batch 5 inventory records the pack's second allusion
as "allusion: policy decision point / enforcement point architecture", and the pack's own section H
concedes that "The fables assume tokens, a policy decision point, enforcement points, revocation lists
and posture services, which is the vocabulary of one family of architectures." Tokens are the first item
in that list. The pack's fable 1 turns on a 24-hour access token issued at 08:00 by an identity provider,
and its vocabulary table distinguishes a credential that "can be held by someone it was not issued to"
from the grant it carries. The token in that fable behaves exactly like an OAuth bearer access token,
and the pack names no specification for it. The inventory records `issuer_or_author`, `identifier` and
`edition_or_year` as blank and `why_this_source: not stated`.

This matters concretely rather than pedantically. The pack's central insight is that an access token can
outlive the authority it represents, and RFC 6749 is where that gap is made: it defines token expiry and
defines no revocation. A reader who knew the pack was arguing against this specification would read the
pack's fable 1 as a critique with a target. Without the citation, it reads as a description of how
things generally are. A pack whose lineage is unattributed loses the ability to be checked against the
document it is objecting to, and loses the force of the objection.

Why this source rather than a neighbour: RFC 6749 is the base specification that everything the pack
assumes sits on. RFC 6750 defines bearer token usage, RFC 7009 revocation and RFC 7662 introspection,
and any of those could have been cited for a narrower point. None of them would give the pack the
resource owner, the client and the grant, which is where the pack's separation of principal from actor
comes from whether or not the pack knows it. The choice recorded here is ours, not the pack's.

## Provenance

Fetched in this session, 13 September 2026:

- `https://www.rfc-editor.org/info/rfc6749`, the RFC Editor information page. Gave the title, October
  2012 date, Proposed Standard status, IETF stream, editor, the obsoletes and updated-by fields.
- `https://datatracker.ietf.org/doc/rfc6749/`, the IETF datatracker page. Confirmed the status line, the
  updating documents and the responsible area director.
- `https://www.rfc-editor.org/rfc/rfc6749.txt`, the full specification text, read directly in a browser.
  Sections 1.1, 1.4, 1.5, 3.3 and the tables of contents for Sections 1 to 4 and Section 10 were read in
  full. Sections 5 to 9 and 11 and the appendices were read through the table of contents only.
- `https://errata.rfc-editor.org/search/?rfc_number=6749`, the errata database. Gave the 31 errata, their
  identifiers, their status and their technical or editorial classification.
- `https://www.rfc-editor.org/info/rfc9700` and `https://datatracker.ietf.org/doc/rfc9700/`, for RFC
  9700's title, January 2025 date, BCP 240 designation, authors, updated documents and abstract.
- `https://datatracker.ietf.org/doc/draft-ietf-oauth-v2-1/`, for the OAuth 2.1 draft name, revision 16
  dated 3 September 2026, its working group, its authors, its datatracker state and the December 2026
  IESG submission milestone.

Read only as a secondary summary: RFC 9700's abstract was read on the RFC Editor and datatracker pages.
The body of RFC 9700 was not read, so no statement in this entry says which specific practices it
deprecates. The OAuth 2.1 draft body was likewise not read.

Prior familiarity, unverified: the statement that token revocation and introspection were specified in
RFC 7009 and RFC 7662 rests on prior familiarity. Those documents were not fetched. The load-bearing
half of that statement, that RFC 6749 itself contains no revocation mechanism, is established from the
table of contents and section text that were read.

Attempted and refused or unavailable: none. The normative text was read.

## Known gaps

- RFC 9700 was not read. It is the document that says what current practice is, and everything this
  entry says about deprecated modes of operation comes from its abstract rather than its body. Reading
  it is the single most valuable next step for anyone using this entry.
- RFC 6750, bearer token usage, was not researched and is where the token is actually presented.
- The fifteen or more unadjudicated technical errata were counted but not read. Which parts of the
  specification they touch is not established, and the assurance question about them cannot be answered
  from this entry.
- Which sector profiles incorporate OAuth 2.0, and how they narrow it, was not established. Open banking
  and health profiles would each need their own entry.
- Whether OAuth 2.1 will obsolete RFC 6749 and when is not knowable from here. The milestone date is
  recorded as a fact about the working group's plan, not as a prediction.
