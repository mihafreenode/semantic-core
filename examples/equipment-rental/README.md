# Equipment rental: the first forward witness

A synthetic domain, public and neutral, written to run the founding loop forward: a narrative becomes executable steps, the run is inspected at every moment, the story is told from the run, a screen has to earn every label from it, and the gaps it cannot earn are registered.

| file | what it is |
| --- | --- |
| `model.ts` | the domain: state, six business events through the library's envelope, the acts a step may perform, a forecast projector that explains itself, and the views the model can answer |
| `scenarios.ts` | two stories about one Monday morning: a late, damaged return with no decision recorded; the same morning with a replacement decided |
| `screens.ts` | the reservation desk, declared as labels, including two the model cannot say |
| `index.ts` | the assembly, and `runAll()` |
| `generated/` | the stories, the desk at the last moment for two viewers, and the gap register; `npm run scenario` fails if stale |

What the runs show, and the tests assert:

- before the return, the return time is **not yet** known, not missing;
- the employee's report and the technician's confirmation are both recorded facts that somebody said something, and the condition view never upgrades the first into the second;
- the expected delay is a **forecast** of forty-five minutes with its arithmetic beside it; a projector that claimed a derived fact resting on it is refused (R1);
- in the first story the decision labels are **missing**, and in the second they **resolve**: a fixture gap, not a modelling gap;
- the customer's telephone is missing in both: a modelling gap, authored as a missing domain fact;
- the photograph is **withheld** from the customer and shown to the employee, and the model enforces neither;
- and one the author did not plan: after the replacement, the expected delay is **missing** again, because nothing has been recorded about the replacement mixer's readiness. The register files it as a fixture gap of the second story, unclassified because the screen did not say what kind it would be. That is the loop finding something, and it is left as found.

Nothing here comes from any system this repository has been pointed at. The corpus registers both scenarios as one family, designed to exercise the concepts they exercise, which is the weakest kind of witness and is recorded as such.
