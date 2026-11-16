# The working agreement: skeleton

The project's `AGENTS.md`. Process, never product content. Where semantic-core is pinned, the first section carries the routing into the pin and the statement of where the project's own material lives (`docs/adoption.md`, "Pinned mode"); the rest is the method's.

```markdown
# AGENTS.md

## Purpose
## Where meaning lives                (with a pin: the project's model, evidence, questions and precedents
                                       are ours and live at …; the method is in `semantic-core/`, read and run,
                                       never written; anything a skill says to record belongs above the pin)
## Default workflow                    (Orient → Plan → Execute → Validate → Report)
## Source of truth                     (which file governs which question; the working model for what the
                                       system means, the spec and the pages derived from it in that order;
                                       the register for decisions; the backlog for task status; external
                                       references and their limits)
### Machine-local paths live in `paths.local.md`, never in a committed file
## Planning conventions                (plans/, naming, session logs with initials)
## Plan lifecycle
## Scope control
## Decision rules                      (ask · proceed with a stated assumption · stop and surface)
## File and change safety
## Implementation rules
## Testing and validation
## Documentation alignment             (name the documents a change affects; never leave code and documents
                                       inconsistent silently; user-facing documents change on request)
### Wiki documentation sync
## Commit messages
### Branch names
### Rebase before merging
## Communication
## Planning threshold                  (read-only work needs no trace; a file-changing task persists one)
## Escalation                          (data deletion or migration, authentication, payment or security
                                       logic, production infrastructure: always a human first)
## Repository consistency
## Output expectations
## Precedence                          (a more specific AGENTS.md wins; direct instructions win over everything)
## Revisions
```

Two sentences belong in it from the first day, because each was written after the failure:

- If code and documents disagree, do not silently choose one; surface it and propose the smallest safe step.
- When documents are not updated, note the documentation impact clearly; deferring is fine, hiding the deferral is not.
