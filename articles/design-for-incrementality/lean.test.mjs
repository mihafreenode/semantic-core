import test from "node:test";
import {read} from "./build.mjs";
import {checkSource,modules} from "./test/lean.mjs";

for (const name of modules) {
  test(name+" definitions, statements and proofs match the reviewed Lean source", () => {
    checkSource(name,read("proofs/"+name+".lean"));
  });
}
