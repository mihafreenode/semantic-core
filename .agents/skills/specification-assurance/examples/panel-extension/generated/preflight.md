# Implementation preflight

*Specification assurance*

A host implementing the Panel extension, which lets a plugin render an interactive panel inside a chat host (synthetic). Target edition: 2.0.

> What you can build now, what must wait, and why. Derived from the assurance record; nothing in it is a decision unless the record holds a recorded acceptance, and nothing in it establishes conformance beyond the evidence it names. Candidate waits (blocked clauses and waiting cases) are advisory and need an independent reviewer's confirmation; they never prevent implementation by themselves. This is not a conformance oracle and not an implementation gate.

## Summary

10 extracted clause(s) of the target edition are held by no candidate wait; 1 are named as candidate waits (advisory: an independent reviewer confirms or dismisses each); 1 decision(s) await their owners; 7 item(s) are not to be copied or relied on.

The governing sources say nothing on the following, so nothing about them is authorized or required by the text:

- Edition 2.0 says nothing about what a host does with a tool result marked as an error. (S-ERROR-SILENT; nothing in the record decides it)

## Clauses no candidate wait holds

The extracted clauses of the target edition that no finding names as a candidate wait, as their sources state them, under the condition shown. This is a register of what was extracted, not a judgement that it is complete or correct; a warning beside a clause is worth reading.

| clause | what it says | binds | condition | anchor | warnings |
| --- | --- | --- | --- | --- | --- |
| S-DISPLAY | Edition 2.0 says a host MAY decline a panel's request to change display mode. | host | — | E-S-DISPLAY (spec-stable/Section/6.1:L790 @ 2.0) | — |
| S-HANDSHAKE | Edition 2.0's message definitions name the panel's first request panel/initialize. | panel | — | E-S-HANDSHAKE (spec-stable/Section/4.1:L756 @ 2.0) | D-EXAMPLES-spec-stable, X-HANDSHAKE |
| S-METHODS | Edition 2.0 defines the methods listed in its section 4, which do not include a download method. | — | — | E-S-METHODS (spec-stable/Section/4:L380 @ 2.0) | X-METHODS |
| S-NO-EARLY-SEND | Edition 2.0 says the host MUST NOT send any request or notice to a panel before it receives the panel's initialized notice. | host | — | E-S-NO-EARLY (spec-stable/Section/3.4:L485 @ 2.0) | D-COVERAGE |
| S-POLICY-DEFAULT | Edition 2.0 says that when a panel declares no content policy the host MUST apply a default that allows no network connections (connect-src none). | host | the panel declares no content policy | E-S-POLICY (spec-stable/Section/3.2:L275-293 @ 2.0) | D-COVERAGE, D-EXAMPLES-spec-stable, X-POLICY, X-POLICY-SAMPLE |
| S-RESULT | Edition 2.0 says the host MUST forward the tool result to the panel when execution completes, if the panel is displayed during execution. | host | the panel is displayed during tool execution | E-S-RESULT (spec-stable/Section/5.2:L1155 @ 2.0) | D-COVERAGE, X-ERRORS, DEC-1 |
| S-RESULT-TYPE | Edition 2.0 types the forwarded result as the base protocol's result, whose structured data field is optional. | host | — | E-S-RESULT-TYPE (spec-stable/Section/5.2:L1150 @ 2.0) | X-STRUCT |
| S-SANDBOX | Edition 2.0 says the host MUST render every panel in a sandboxed frame. | host | — | E-S-SANDBOX (spec-stable/Section/7:L1698 @ 2.0) | D-COVERAGE |
| S-TEARDOWN | Edition 2.0 says the host MUST send a teardown notice before removing a panel. | host | — | E-S-TEARDOWN (spec-stable/Section/5.4:L1201 @ 2.0) | D-COVERAGE, D-EDITION-panel.teardown-notice |
| S-TYPES | Edition 2.0 defines the message types inline in its text. | — | — | E-S-TYPES (spec-stable/Section/4:L400-520 @ 2.0) | D-PRECEDENCE-message.types |

## Candidate waits (advisory; an independent reviewer confirms each)

Nothing in this section prevents implementation by itself. Each entry names a reason a clause may need to wait: an ambiguity, a contradiction or an open decision. Before any work is held, a reviewer independent of the assessment confirms or dismisses it against the source. In the evaluation, these were the conclusions most often wrong or unnecessary.

| clause | what it says | why it may wait |
| --- | --- | --- |
| S-RESTORE | Edition 2.0 says the host MUST restore a panel's state after a reconnection. | X-RESTORE: The edition never defines a reconnection. Restoring across a page reload needs persistent storage that restoring across a dropped transport does not, and a panel cannot tell which one its host chose. |

## Do not copy or rely on

Where an SDK, example, reference, design or report disagrees with the specification or goes beyond it, follow the specification and do not take their behaviour as required. Items marked "in the specification" are defects or doubts in the normative text itself (a stale statement, an example that disagrees with its prose): report them to the text's owners.

- D-CLAIM-example-host (AUTHORITY_CLAIM_NOT_GRANTED, in another source): "Example host in the SDK repository" says of itself that it is reference (E-HOST-README), but no designation or grant from a normative source gives it that authority (held: NONE). Treat what it says as an implementation choice, not as the specification.
- D-CLAIM-sdk (AUTHORITY_CLAIM_NOT_GRANTED, in another source): "Panel SDK 3.1.0" says of itself that it is source of truth (E-SDK-TYPES), but no designation or grant from a normative source gives it that authority (held: NONE). Treat what it says as an implementation choice, not as the specification.
- X-HANDSHAKE (EXAMPLE_CONTRADICTS, in the specification): The body names the first request panel/initialize; the transport example sends initialize. Follow the body and do not copy the example; the text marks no example as non-normative, so report it to the maintainers (Q-HANDSHAKE). The SDK follows the body.
- X-METHODS (DEVIATES, in another source): The SDK announces version 2.0 but offers the next edition's download method. A host built on the SDK may expose a method other 2.0 hosts do not have.
- X-POLICY (DEVIATES, in another source): The example host, which its repository calls the reference host, applies a default policy that allows same-origin connections; edition 2.0 requires a default that allows none. Do not copy the example host's default.
- X-POLICY-SAMPLE (EXAMPLE_CONTRADICTS, in the specification): The edition's own sample host code allows same-origin connections by default, against its MUST. Examples are unmarked; the requirement keyword is taken to govern. Ask the maintainers to correct the sample.
- X-STRUCT (RELIES_ON_UNREQUIRED, in another source): Edition 2.0 makes the structured data field optional, and nothing requires a host to forward it unchanged; the SDK's examples render only from it. A host that drops the field breaks panels written like the examples.

## Decisions or assumptions that need approval

| decision | question | who settles it | status | recommendation (not a decision) | candidate wait for | concerns |
| --- | --- | --- | --- | --- | --- | --- |
| DEC-1 | What does our host do with a tool result marked as an error: keep the panel and forward the flag, remove it, or never show it? | our product owner (a decision for this host; the specification is silent) | awaiting decision | Keep the panel displayed and forward the error flag; it is the behaviour that loses the least information and matches the base protocol's result type. | — | S-RESULT |

## Interoperability risks

- D-EDITION-panel.teardown-notice (EDITION_CHANGE): "panel.teardown-notice" is MUST in 2.0 and SHOULD in next. Implement the target edition (2.0); code written to another edition differs here.
- D-PRECEDENCE-message.types (MISSING_PRECEDENCE): "message.types" is defined by sdk and spec-stable; only spec-stable is granted normative authority, and no text states the precedence. Follow the granted source; the other may be what implementers actually copy.
- X-ERRORS (PERMITTED_VARIATION): Edition 2.0 requires forwarding a result only if the panel is displayed and says nothing about error results; hosts reportedly differ (remove, never show, show without the flag). Each conforms; a panel behaves differently on each.

## Other warnings

- D-COVERAGE (NO_TEST_COVERAGE): 6 mandatory requirement(s) in the target edition have no test in the supplied suites (sdk-tests) on the same concern for the same party. A recorded test says a test exists, not that it passes.
- D-EXAMPLES-spec-stable (UNMARKED_EXAMPLES): "Panel extension, edition 2.0" does not mark its examples as normative or not (E-S-EXAMPLES). Examples are read as illustrations; where one disagrees with the prose, follow the prose and do not copy the example.
- D-KEYWORDS-spec-draft (UNDECLARED_KEYWORDS): "Panel extension, next-edition draft" uses requirement keywords without declaring how they are to be read, and no governing text imposes a convention (E-D-KEYWORDS). Strengths below read them in their usual sense; that reading is an assumption, not the text's.
- D-KEYWORDS-spec-stable (UNDECLARED_KEYWORDS): "Panel extension, edition 2.0" uses requirement keywords without declaring how they are to be read, and no governing text imposes a convention (E-S-KEYWORDS). Strengths below read them in their usual sense; that reading is an assumption, not the text's.

## Proposed conformance checks

What evidence would establish bounded conformance for the clauses that are safe to implement, grouped by what they constrain. A passing suite establishes conformance for what it ran, in the environment it ran in; it does not establish universal correctness without a stated completeness assumption.

| clauses | check | what it can establish |
| --- | --- | --- |
| S-DISPLAY, S-NO-EARLY-SEND, S-RESULT, S-TEARDOWN | A test that drives one execution (under each clause's condition) and inspects the observable result. | A failing run shows a violation; passing runs show conformance for the inputs and environment run, nothing wider. |
| S-POLICY-DEFAULT, S-SANDBOX | Inspect the artefact (schema validation, configuration or code review) (under each clause's condition). | Shows the artefact as built at that revision; not its behaviour at run time. |

## Evidence limitations

- Coverage: 12 clause(s) on 12 concern(s) were extracted from the target edition's normative sources. Anything those sources say that is not in the register was not assessed, and is neither safe nor blocked here.
- Not assessed: Sections 8 (theming) and 10 (accessibility) of edition 2.0 were not extracted into clauses.
- 2 record(s) are reports or statements (TESTIMONY): they say what someone reported, not what was observed here: E-R-694, E-SCOPE.
- 7 record(s) are code or contracts that were read, not run: what they implement is inferred, not observed: E-HOST-POLICY, E-HOST-SEQ, E-SDK-EXAMPLES, E-SDK-TYPES, E-SDK-VERSION, E-T-HANDSHAKE, E-T-SANDBOX.
- No test or observation was run for this assessment; every statement about behaviour rests on reading.
- Open: Which name does a panel's first request carry in edition 2.0: panel/initialize (body) or initialize (example)? (settled by: the specification's maintainers (an erratum or a statement that examples are non-normative)).
- Open: What does our host do with a tool result marked as an error: keep the panel and forward the flag, remove it, or never show it? (settled by: our product owner (a decision for this host; the specification is silent)).
- Open: If the inline types of edition 2.0 and the SDK's types file differ, which do we follow? (settled by: the specification's maintainers; until then, the edition text).
- Open: Does a reconnection in section 5.6 include a reload of the host page, or only a dropped transport that comes back? (settled by: the specification maintainers (a definition of reconnection)).

---

Generated by .agents/skills/specification-assurance from a record with digest 55e4ae46581ae025. Where this document and the sources disagree, the sources win.

Rendered from model `55e4ae46581ae025010205e37b5813191fdc90e3d596fb319943df4ddd425d61` by an unpinned semantic-core tree.
