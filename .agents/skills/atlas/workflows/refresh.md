# Refresh an atlas

The application, its mocks or its documents changed, and the atlas has to follow without losing what people said and decided.

## Before

1. Read the project's atlas README and its agent guide again; conventions change.
2. Run the check on the atlas as it stands. Start from green, or write down what was already red.
3. Note the counts: screens, scenes, scenarios, comments, marks, decisions. They are the before-picture.
4. If the review file is not under version control, copy it somewhere outside the atlas first.

## Refresh

1. Run the discovery script. It rewrites the derived inventory and nothing else. Confirm that with the version-control status: no curated file and no review file may show as changed.
2. Run the check.
3. Read the difference of the inventory. Each kind of change has one response:

| what changed | response |
| --- | --- |
| a new screen or state | nothing to repair; it appears on the map unreviewed. Consider whether a scenario should reach it. |
| a drawing changed | its digest changed; review marks on it show as stale by themselves. Do nothing else. |
| a screen or state was renamed | add old id to new id in the alias table; rename the curated scene if one was written for it. Comments, marks, steps, links and decisions follow. |
| a screen or state was removed | do not delete what points at it. Decide with the owner: alias to its successor, or keep the scene's records and say on them that the scene is gone. |
| a rendering disappeared | the scene shows it as missing. Record the reason if the project gives one. |
| a source file moved | fix the path in the curated file that names it, or in discovery if it is derived. |
| a placement no longer fits | correct the placement file; it is curated, so this is a deliberate edit. |

4. Run the check until it reports no errors. Never get there by deleting a comment, a mark or a decision, and never by making the check more tolerant.

## After

1. Compare the counts with the before-picture. Comments, marks and decisions may only have grown, or stayed.
2. Open the atlas. Visit one scene that had a comment and one that had a mark, and confirm both are there. Visit one whose drawing changed and confirm its mark reads as stale.
3. Walk one scenario end to end.
4. Add to the project's report what the refresh changed and what it left open.

## Carrying review into the application

When the owner wants reviewed changes built:

1. Export the open comments from the viewer. The export groups them by scene and lists each scene's sources.
2. For each accepted change, say what kind it is, because it is written down in a different place:
   - a different arrangement, wording or hierarchy of information: the scene's purpose and its drawings;
   - a different division of the task across screens, or different navigation: scenarios and links;
   - a different condition, permission or consequence of an action: not an atlas change at all; it goes to whatever in the project owns the product's rules, and the atlas follows once that is accepted.
3. Change the mock, look at it in the atlas, and only then change the application.
4. Keep the expectation apart from the implementation. If a check fails and the application, the expected result and the reference picture are all adjusted together, the difference disappears and the problem may not have.
5. When the change is in, resolve the comments, and record accepted ones as decisions.
