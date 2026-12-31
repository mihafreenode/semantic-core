# Testing an intermittent failure

*When a test fails intermittently, does timing determine whether the system reaches a particular state, whether the next operation fails in that state, or both?*

A flaky test may be an unreliable way of reaching a perfectly deterministic defect. At design time, ask where a test could pause a legitimate operation, observe what it owns and drive the next step without a sleep.

## Reduce the counterexample

1. Trace one failure back to the first broken postcondition. Name the operation and the smallest state that still explains it, including outstanding work and ownership. Show a permitted sequence that reaches it. Keep an integration test for that route and record whether it actually reached the state.
2. Replay the prefix with a barrier or construct an equivalent component fixture. Hold state and input fixed. Run the operation before and after the change. If outcomes still vary, look for a missing input or an interleaving **inside** the operation.
3. Derive the regression from the contract. Assert the resulting state, releases and retained obligations, then exercise the next use or recovery. Keep a neighbouring case that would catch a repair that simply skipped the work.

## Synthetic example

A queue reserves its only worker slot before dispatch. Cancellation is legal between these steps. Pause after reservation. The request owns the slot and has no running worker. A cancellation that returns immediately when there is no worker succeeds silently but strands the slot.

For every permitted cancellation that completes, the request must own no slot and have no worker left running. In the reduced test, assert one release, no stop call and successful dispatch of the next request. As a control, let dispatch finish first. Cancellation must now stop the worker before releasing the slot once. Unconditionally releasing the slot without stopping anything passes the first test and fails the control.

## Limits

An impossible fixture establishes no execution path. Where concurrent updates or elapsed time are essential, retain the ordering or clock in the test and explore alternatives. Repetition alone establishes neither determinism nor the frequency of reaching the state.

This is a candidate question illustrated by one constructed pair. The [admission criteria](../../../docs/architecture-skill-direction-2026-12-28.md#1-direction) still require evidence of consequential agent omissions and independent support.
