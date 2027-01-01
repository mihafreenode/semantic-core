import { expect, test } from "vitest";

// Synthetic observations from the booking example. Every case starts with a
// full session and a cancellation request. The page is read after it catches up.
type Inputs = { confirmed: boolean; waiting: "none" | "here" | "elsewhere" };
type Rule = (input: Inputs) => boolean;

const observations = [
  { id: "A", input: { confirmed: true, waiting: "none" }, listed: true },
  { id: "B", input: { confirmed: false, waiting: "none" }, listed: false },
  { id: "C", input: { confirmed: true, waiting: "here" }, listed: false },
] as const;

function misses(rule: Rule) {
  return observations.filter(({ input, listed }) => rule(input) !== listed).map(({ id }) => id);
}

const onRequest: Rule = () => true;
const onConfirmation: Rule = ({ confirmed }) => confirmed;

test("B separates two rules that fit A, while C defeats both", () => {
  expect(misses(onRequest)).toEqual(["B", "C"]);
  expect(misses(onConfirmation)).toEqual(["C"]);
});

test("checking only the newest case would hide a regression", () => {
  const emptyList: Rule = ({ waiting }) => waiting === "none";
  expect(misses(emptyList)).toEqual(["B"]);
});

test("two repairs agree on every replayed case and disagree on D", () => {
  const course: Rule = ({ confirmed, waiting }) => confirmed && waiting === "none";
  const session: Rule = ({ confirmed, waiting }) => confirmed && waiting !== "here";
  expect(misses(course)).toEqual([]);
  expect(misses(session)).toEqual([]);

  const d: Inputs = { confirmed: true, waiting: "elsewhere" };
  expect(course(d)).toBe(false);
  expect(session(d)).toBe(true);
});

test("a correct final roster can hide a temporary cancellation of the wrong booking", () => {
  const start = ["Ada", "Bea"];
  const intended = [start, ["Ada"]];
  const corrected = [start, ["Bea"], start, ["Ada"]];
  const keptAda = (history: string[][]) => history.every((roster) => roster.includes("Ada"));
  expect(corrected.at(-1)).toEqual(intended.at(-1));
  expect(keptAda(intended)).toBe(true);
  expect(keptAda(corrected)).toBe(false);
});
