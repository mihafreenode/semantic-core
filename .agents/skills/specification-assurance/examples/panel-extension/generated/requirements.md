# Requirement register

*Specification assurance*

A host implementing the Panel extension, which lets a plugin render an interactive panel inside a chat host (synthetic). Target edition: 2.0.

> Every clause the record holds, as its source states it. Derived from the assurance record; nothing in it is a decision unless the record holds a recorded acceptance, and nothing in it establishes conformance beyond the evidence it names. Candidate waits (blocked clauses and waiting cases) are advisory and need an independent reviewer's confirmation; they never prevent implementation by themselves. This is not a conformance oracle and not an implementation gate.

Classification: REQUIREMENT, RECOMMENDATION and OPTION come only from a source holding normative authority. MUST, MUST_NOT, SHALL, SHALL_NOT and INDICATIVE (a binding statement without a keyword) read as REQUIREMENT. An example is ILLUSTRATIVE unless its source declares examples normative. NOT_NORMATIVE marks what an SDK, reference, design or vendor says; SILENCE records that a searched text says nothing on a matter; AMBIGUOUS, that the obligation cannot be read from the words.

## 2.0 (target)

| id | concern | source | form | as written | classification | binds | scope | condition | variation | anchor | standing |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| S-DISPLAY | panel.display-mode | spec-stable | PROSE | MAY (keyword meaning not declared) | OPTION | host | SINGLE_RUN | — | — | E-S-DISPLAY (spec-stable/Section/6.1:L790 @ 2.0) | ASSERTED, TARGET |
| S-ERROR-SILENT | panel.error-result | spec-stable | PROSE | SILENT | SILENCE | host | SINGLE_RUN | — | — | E-S-ERROR (spec-stable/Document/panel-2.0:error-flag @ 2.0) | INFERRED, TARGET |
| S-HANDSHAKE | panel.handshake-method | spec-stable | PROSE | DESCRIPTIVE | DESCRIPTIVE | panel | SINGLE_RUN | — | — | E-S-HANDSHAKE (spec-stable/Section/4.1:L756 @ 2.0) | ASSERTED, UNRESOLVED |
| S-HANDSHAKE-EX | panel.handshake-method | spec-stable | EXAMPLE | DESCRIPTIVE | ILLUSTRATIVE | panel | SINGLE_RUN | — | — | E-S-HANDSHAKE-EX (spec-stable/Example/transport:L461 @ 2.0) | ASSERTED, UNRESOLVED |
| S-METHODS | protocol.methods | spec-stable | PROSE | DESCRIPTIVE | DESCRIPTIVE | — | STATIC | — | — | E-S-METHODS (spec-stable/Section/4:L380 @ 2.0) | ASSERTED, UNRESOLVED |
| S-NO-EARLY-SEND | panel.send-before-initialized | spec-stable | PROSE | MUST_NOT (keyword meaning not declared) | REQUIREMENT | host | SINGLE_RUN | — | — | E-S-NO-EARLY (spec-stable/Section/3.4:L485 @ 2.0) | ASSERTED, TARGET |
| S-POLICY-DEFAULT | frame.default-policy | spec-stable | PROSE | MUST (keyword meaning not declared) | REQUIREMENT | host | STATIC | the panel declares no content policy | — | E-S-POLICY (spec-stable/Section/3.2:L275-293 @ 2.0) | ASSERTED, UNRESOLVED |
| S-POLICY-SAMPLE | frame.default-policy | spec-stable | EXAMPLE | DESCRIPTIVE | ILLUSTRATIVE | host | STATIC | — | — | E-S-POLICY-SAMPLE (spec-stable/Example/sample-host:L1737 @ 2.0) | ASSERTED, UNRESOLVED |
| S-RESTORE | panel.state-restore | spec-stable | PROSE | MUST (keyword meaning not declared) | REQUIREMENT | host | SINGLE_RUN | — | — | E-S-RESTORE (spec-stable/Section/5.6:L1240 @ 2.0) | ASSERTED, TARGET |
| S-RESULT | panel.tool-result | spec-stable | PROSE | MUST (keyword meaning not declared) | REQUIREMENT | host | SINGLE_RUN | the panel is displayed during tool execution | — | E-S-RESULT (spec-stable/Section/5.2:L1155 @ 2.0) | ASSERTED, TARGET |
| S-RESULT-TYPE | panel.result-payload | spec-stable | SCHEMA | DESCRIPTIVE | DESCRIPTIVE | host | STATIC | — | the structured data field is optional | E-S-RESULT-TYPE (spec-stable/Section/5.2:L1150 @ 2.0) | ASSERTED, TARGET |
| S-SANDBOX | frame.sandbox | spec-stable | PROSE | MUST (keyword meaning not declared) | REQUIREMENT | host | STATIC | — | — | E-S-SANDBOX (spec-stable/Section/7:L1698 @ 2.0) | ASSERTED, TARGET |
| S-TEARDOWN | panel.teardown-notice | spec-stable | PROSE | MUST (keyword meaning not declared) | REQUIREMENT | host | SINGLE_RUN | — | — | E-S-TEARDOWN (spec-stable/Section/5.4:L1201 @ 2.0) | ASSERTED, TARGET |
| S-TYPES | message.types | spec-stable | SCHEMA | DESCRIPTIVE | DESCRIPTIVE | — | STATIC | — | — | E-S-TYPES (spec-stable/Section/4:L400-520 @ 2.0) | ASSERTED, TARGET |

- S-DISPLAY: Edition 2.0 says a host MAY decline a panel's request to change display mode.
- S-ERROR-SILENT: Edition 2.0 says nothing about what a host does with a tool result marked as an error.
- S-HANDSHAKE: Edition 2.0's message definitions name the panel's first request panel/initialize.
- S-HANDSHAKE-EX: Edition 2.0's transport example sends a first request named initialize.
- S-METHODS: Edition 2.0 defines the methods listed in its section 4, which do not include a download method.
- S-NO-EARLY-SEND: Edition 2.0 says the host MUST NOT send any request or notice to a panel before it receives the panel's initialized notice.
- S-POLICY-DEFAULT: Edition 2.0 says that when a panel declares no content policy the host MUST apply a default that allows no network connections (connect-src none).
- S-POLICY-SAMPLE: Edition 2.0's sample host code builds a default policy that allows same-origin connections (connect-src self).
- S-RESTORE: Edition 2.0 says the host MUST restore a panel's state after a reconnection.
- S-RESULT: Edition 2.0 says the host MUST forward the tool result to the panel when execution completes, if the panel is displayed during execution.
- S-RESULT-TYPE: Edition 2.0 types the forwarded result as the base protocol's result, whose structured data field is optional.
- S-SANDBOX: Edition 2.0 says the host MUST render every panel in a sandboxed frame.
- S-TEARDOWN: Edition 2.0 says the host MUST send a teardown notice before removing a panel.
- S-TYPES: Edition 2.0 defines the message types inline in its text.

## (unversioned)

| id | concern | source | form | as written | classification | binds | scope | condition | variation | anchor | standing |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| HOST-HANDSHAKE | panel.send-before-initialized | example-host | CODE | DESCRIPTIVE | NOT_NORMATIVE | host | SINGLE_RUN | — | — | E-HOST-SEQ (example-host/Source/host.ts:L228-233 @ 3.1.0) | INFERRED, TARGET |
| HOST-POLICY | frame.default-policy | example-host | CODE | DESCRIPTIVE | NOT_NORMATIVE | host | STATIC | — | — | E-HOST-POLICY (example-host/Source/serve.ts:L74-101 @ 3.1.0) | INFERRED, UNRESOLVED |
| PROTO-PATTERNS | panel.handshake-method | prototype | DESIGN | DESCRIPTIVE | NOT_NORMATIVE | — | STATIC | — | — | E-PROTO (prototype/Doc/README:L12 @ 1.4) | ASSERTED, TARGET |
| R-ERROR-DIVERGE | panel.error-result | issues | DESIGN | DESCRIPTIVE | NOT_NORMATIVE | host | SINGLE_RUN | — | — | E-R-694 (issues/Issue/694) | CLAIMED, TARGET |
| SDK-DRAFT-METHOD | protocol.methods | sdk | CODE | DESCRIPTIVE | NOT_NORMATIVE | — | STATIC | — | — | E-SDK-VERSION (sdk/Source/types.ts:L28 @ 3.1.0) | INFERRED, UNRESOLVED |
| SDK-EXAMPLES-STRUCT | panel.result-payload | sdk | CODE | DESCRIPTIVE | NOT_NORMATIVE | panel | SINGLE_RUN | — | — | E-SDK-EXAMPLES (sdk/Source/examples:render @ 3.1.0) | INFERRED, TARGET |
| SDK-TYPES | message.types | sdk | SCHEMA | DESCRIPTIVE | NOT_NORMATIVE | — | STATIC | — | — | E-SDK-TYPES (sdk/Source/types.ts:L1-11 @ 3.1.0) | INFERRED, TARGET |
| T-HANDSHAKE | panel.handshake-method | sdk-tests | TEST | DESCRIPTIVE | NOT_NORMATIVE | — | SINGLE_RUN | — | — | E-T-HANDSHAKE (sdk-tests/TestSource/panel.test.ts:L104 @ 3.1.0) | INFERRED, TARGET |
| T-SANDBOX | frame.sandbox | sdk-tests | TEST | DESCRIPTIVE | NOT_NORMATIVE | — | STATIC | — | — | E-T-SANDBOX (sdk-tests/TestSource/security.spec.ts:L40 @ 3.1.0) | INFERRED, TARGET |

- HOST-HANDSHAKE: The example host waits for the panel's initialized notice before sending it anything.
- HOST-POLICY: The example host's default content policy allows connections to its own origin (connect-src self).
- PROTO-PATTERNS: The prototype named by edition 2.0 uses message patterns that predate the specification.
- R-ERROR-DIVERGE: Users report that hosts differ on an error result: one removes the panel, one never shows it, one shows it without the error flag.
- SDK-DRAFT-METHOD: The SDK implements the next-edition download method while announcing protocol version 2.0.
- SDK-EXAMPLES-STRUCT: The SDK's example panels render only from the structured data field of the forwarded result.
- SDK-TYPES: The SDK defines the message types in its own types file.
- T-HANDSHAKE: The SDK's tests check that a panel built with the SDK sends panel/initialize first.
- T-SANDBOX: The SDK's tests check the sandbox attributes of the example host's frame.

## next

| id | concern | source | form | as written | classification | binds | scope | condition | variation | anchor | standing |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| D-DOWNLOAD | panel.download | spec-draft | PROSE | MAY (keyword meaning not declared) | OPTION | host | SINGLE_RUN | — | — | E-D-DOWNLOAD (spec-draft/Section/4.9:L1610 @ next) | ASSERTED, TARGET |
| D-TEARDOWN | panel.teardown-notice | spec-draft | PROSE | SHOULD (keyword meaning not declared) | RECOMMENDATION | host | SINGLE_RUN | — | — | E-D-TEARDOWN (spec-draft/Section/5.4:L1290 @ next) | ASSERTED, TARGET |

- D-DOWNLOAD: The next-edition draft says a host MAY offer a download method to panels.
- D-TEARDOWN: The next-edition draft says the host SHOULD send a teardown notice before removing a panel.

---

Generated by .agents/skills/specification-assurance from a record with digest 55e4ae46581ae025. Where this document and the sources disagree, the sources win.

Rendered from model `55e4ae46581ae025010205e37b5813191fdc90e3d596fb319943df4ddd425d61` by an unpinned semantic-core tree.
