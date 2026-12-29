// In reading order. Each entry supplies both the welcome page and explorer tabs.
// Only these articles and their named illustrations are published.
import { render, json } from "./design-for-incrementality/build.mjs";

const [runs, , seconds] = json("evidence/measurement.json").rows.at(-1);

export const articles = [
  {
    href: "articles/design-for-incrementality/index.html",
    label: "Design for incrementality",
    title: "The cost of starting over",
    introduction: `Every successful run left a record. After ${runs.toLocaleString("en-US")} runs, the readiness check alone took ${seconds} seconds on one development setup. How much of yesterday’s work can we safely keep?`,
    illustration: {
      file: "hero.png", width: 2172, height: 724,
      alt: "A warehouse clerk follows a ribbon of old printouts to a mountain of folded paper.",
    },
    render,
  },
];
