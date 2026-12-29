import {execFileSync} from "node:child_process";
import {createHash} from "node:crypto";
import assert from "node:assert/strict";
import {root,read} from "../build.mjs";

export const modules = ["Warehouse","Tickets"];
const lf = s => s.replaceAll("\r\n","\n");

// A theorem type can stay unchanged while a definition beneath it changes.
// Pin the complete source, including the anonymous examples and proofs.
export function checkSource(name, source) {
  const digest = createHash("sha256").update(lf(source)).digest("hex");
  assert.equal(digest, read("evidence/"+name+".sha256").trim(), name+".lean changed");
}

// Ask Lean for every named theorem's elaborated type and axiom dependencies,
// plus the concrete Machine used in the equation ledger. Keep #eval rows
// separate for the differential comparison against JavaScript.
export function inspect(name, source) {
  const declarations = [...source.matchAll(/^theorem (\w+)/gm)].map(m=>m[1]);
  if (name==="Warehouse") declarations.push("concrete");
  const marker = "# reviewed declarations";
  const checks = declarations.map(id =>
    "#check @"+name+"."+id+"\n#print axioms "+name+"."+id);
  const tail = name==="Tickets" ? lf(read("test/ticket-contracts.lean")) : "";
  const definitions = name==="Tickets" ? ["FirstFailure","restore","attempt","gap","replace","confirm","live","dashboard","correctView"] :
    ["Replay","before","matchesCut","valid"];
  checks.push(...definitions.map(id=>"#print "+name+"."+id));
  const input = [lf(source),tail,'#eval IO.println "'+marker+'"',...checks,""].join("\n");
  const output = execFileSync(process.env.LEAN || "lean",["-DwarningAsError=true","--stdin"],
    {input,cwd:root,windowsHide:true,encoding:"utf8",timeout:120000});
  const parts = lf(output).split(marker+"\n");
  assert.equal(parts.length,2);
  return {rows:parts[0],statements:parts[1]};
}

export function checkLean(name) {
  const source = read("proofs/"+name+".lean");
  checkSource(name,source);
  const {rows,statements} = inspect(name,source);
  assert.equal(statements,lf(read("evidence/"+name+".txt")),name+" Lean statements or axioms changed");
  return rows;
}
