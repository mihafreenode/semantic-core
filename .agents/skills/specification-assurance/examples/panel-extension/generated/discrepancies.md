# Discrepancy and interoperability-risk register

*Specification assurance*

A host implementing the Panel extension, which lets a plugin render an interactive panel inside a chat host (synthetic). Target edition: 2.0.

> What disagrees, what is missing and what may differ between conforming implementations. Derived from the assurance record; nothing in it is a decision unless the record holds a recorded acceptance, and nothing in it establishes conformance beyond the evidence it names. Candidate waits (blocked clauses and waiting cases) are advisory and need an independent reviewer's confirmation; they never prevent implementation by themselves. This is not a conformance oracle and not an implementation gate.

Derived findings are computed from the record (authority claims, keyword conventions, unmarked examples, edition changes, precedence, normative coverage, test coverage, conformance claims). Recorded findings were entered by the assessor and checked for the shape their kind requires.

## Candidate waits (advisory): a reviewer confirms each before it holds work

| id | kind | defect in | origin | clauses | sources | interop risk | candidate wait for | what it is |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| X-RESTORE | AMBIGUITY | specification | recorded | S-RESTORE | spec-stable | yes | S-RESTORE | The edition never defines a reconnection. Restoring across a page reload needs persistent storage that restoring across a dropped transport does not, and a panel cannot tell which one its host chose. |

## Interoperability risks

| id | kind | defect in | origin | clauses | sources | interop risk | blocks | what it is |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| D-EDITION-panel.teardown-notice | EDITION_CHANGE | specification | derived | D-TEARDOWN, S-TEARDOWN | spec-draft, spec-stable | yes | — | "panel.teardown-notice" is MUST in 2.0 and SHOULD in next. Implement the target edition (2.0); code written to another edition differs here. |
| D-PRECEDENCE-message.types | MISSING_PRECEDENCE | other source | derived | S-TYPES, SDK-TYPES | sdk, spec-stable | yes | — | "message.types" is defined by sdk and spec-stable; only spec-stable is granted normative authority, and no text states the precedence. Follow the granted source; the other may be what implementers actually copy. |
| X-ERRORS | PERMITTED_VARIATION | other source | recorded | R-ERROR-DIVERGE, S-ERROR-SILENT, S-RESULT | issues, spec-stable | yes | — | Edition 2.0 requires forwarding a result only if the panel is displayed and says nothing about error results; hosts reportedly differ (remove, never show, show without the flag). Each conforms; a panel behaves differently on each. |
| X-HANDSHAKE | EXAMPLE_CONTRADICTS | specification | recorded | S-HANDSHAKE, S-HANDSHAKE-EX | spec-stable | yes | — | The body names the first request panel/initialize; the transport example sends initialize. Follow the body and do not copy the example; the text marks no example as non-normative, so report it to the maintainers (Q-HANDSHAKE). The SDK follows the body. |
| X-METHODS | DEVIATES | other source | recorded | S-METHODS, SDK-DRAFT-METHOD | sdk, spec-stable | yes | — | The SDK announces version 2.0 but offers the next edition's download method. A host built on the SDK may expose a method other 2.0 hosts do not have. |
| X-STRUCT | RELIES_ON_UNREQUIRED | other source | recorded | S-RESULT-TYPE, SDK-EXAMPLES-STRUCT | sdk, spec-stable | yes | — | Edition 2.0 makes the structured data field optional, and nothing requires a host to forward it unchanged; the SDK's examples render only from it. A host that drops the field breaks panels written like the examples. |

## Warnings

| id | kind | defect in | origin | clauses | sources | interop risk | blocks | what it is |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| D-CLAIM-example-host | AUTHORITY_CLAIM_NOT_GRANTED | other source | derived | — | example-host | no | — | "Example host in the SDK repository" says of itself that it is reference (E-HOST-README), but no designation or grant from a normative source gives it that authority (held: NONE). Treat what it says as an implementation choice, not as the specification. |
| D-CLAIM-sdk | AUTHORITY_CLAIM_NOT_GRANTED | other source | derived | — | sdk | no | — | "Panel SDK 3.1.0" says of itself that it is source of truth (E-SDK-TYPES), but no designation or grant from a normative source gives it that authority (held: NONE). Treat what it says as an implementation choice, not as the specification. |
| D-COVERAGE | NO_TEST_COVERAGE | specification | derived | S-NO-EARLY-SEND, S-POLICY-DEFAULT, S-RESTORE, S-RESULT, S-SANDBOX, S-TEARDOWN | sdk-tests | no | — | 6 mandatory requirement(s) in the target edition have no test in the supplied suites (sdk-tests) on the same concern for the same party. A recorded test says a test exists, not that it passes. |
| D-EXAMPLES-spec-stable | UNMARKED_EXAMPLES | specification | derived | S-HANDSHAKE-EX, S-POLICY-SAMPLE | spec-stable | no | — | "Panel extension, edition 2.0" does not mark its examples as normative or not (E-S-EXAMPLES). Examples are read as illustrations; where one disagrees with the prose, follow the prose and do not copy the example. |
| D-KEYWORDS-spec-draft | UNDECLARED_KEYWORDS | specification | derived | — | spec-draft | no | — | "Panel extension, next-edition draft" uses requirement keywords without declaring how they are to be read, and no governing text imposes a convention (E-D-KEYWORDS). Strengths below read them in their usual sense; that reading is an assumption, not the text's. |
| D-KEYWORDS-spec-stable | UNDECLARED_KEYWORDS | specification | derived | — | spec-stable | no | — | "Panel extension, edition 2.0" uses requirement keywords without declaring how they are to be read, and no governing text imposes a convention (E-S-KEYWORDS). Strengths below read them in their usual sense; that reading is an assumption, not the text's. |
| X-POLICY | DEVIATES | other source | recorded | HOST-POLICY, S-POLICY-DEFAULT | example-host, spec-stable | no | — | The example host, which its repository calls the reference host, applies a default policy that allows same-origin connections; edition 2.0 requires a default that allows none. Do not copy the example host's default. |
| X-POLICY-SAMPLE | EXAMPLE_CONTRADICTS | specification | recorded | S-POLICY-DEFAULT, S-POLICY-SAMPLE | spec-stable | no | — | The edition's own sample host code allows same-origin connections by default, against its MUST. Examples are unmarked; the requirement keyword is taken to govern. Ask the maintainers to correct the sample. |

---

Generated by .agents/skills/specification-assurance from a record with digest 55e4ae46581ae025. Where this document and the sources disagree, the sources win.

Rendered from model `55e4ae46581ae025010205e37b5813191fdc90e3d596fb319943df4ddd425d61` by an unpinned semantic-core tree.
