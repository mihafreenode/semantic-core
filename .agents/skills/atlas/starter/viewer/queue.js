/* The decision queue: findings grouped into questions that a person answers once.

   A group joins findings (and measured patterns) that share one cause, convention or
   product question. A verdict given to the group is the verdict of every finding in it
   that has none of its own; a finding's own verdict always wins. Nothing here decides:
   a group that the project's evidence already answers is still a proposal until a person
   confirms it.

   Kept free of the page so that the checks in build/ use the same rules as the viewer. */

export const SEEN = {
  drawing: "a static drawing",
  code: "code or documents read",
  running: "the running application",
};

/* What a finding was checked against: one value or several. Unknown when absent. */
export const seenOf = (finding) => [].concat(finding?.seen ?? []).filter(Boolean);

/* finding id -> group, for the groups of a queue */
export function groupIndex(queue) {
  const of = new Map();
  for (const g of queue?.groups || []) for (const id of g.findings || []) if (!of.has(id)) of.set(id, g);
  return of;
}

/* The verdict that applies to a finding: its own, else its group's (marked `via`). */
export function verdictFor(finding, verdicts = {}, index = new Map()) {
  const own = verdicts[finding.id];
  if (own) return own;
  const g = index.get(finding.id);
  const v = g && verdicts[g.id];
  return v ? { ...v, via: g.id } : null;
}

/* A group is open until it has a verdict. `answered` says whether the project's own
   evidence answers it (it then needs a confirmation, not a decision). */
export function groupState(group, verdicts = {}) {
  if (verdicts[group.id]) return "answered";
  return (group.answeredBy || []).length ? "confirm" : "decide";
}

/* Structural problems of a queue against the findings and scenes it names.
   Returns { errors, gaps }; open questions are never errors. */
export function checkQueue(queue, { findings = [], sceneExists = () => true, pathExists = () => true } = {}) {
  const errors = [], gaps = [];
  if (!queue) return { errors, gaps };
  const ids = new Set(findings.map((f) => f.id)), seenGroups = new Set(), placed = new Map();
  for (const g of queue.groups || []) {
    if (!g.id || seenGroups.has(g.id)) errors.push(`queue: group ${g.id || "(no id)"}: missing or duplicate id`);
    seenGroups.add(g.id);
    if (ids.has(g.id)) errors.push(`queue: group ${g.id} has the id of a finding; verdicts would collide`);
    if (!g.question) errors.push(`queue: group ${g.id}: no question`);
    if (!(g.findings || []).length && !(g.patterns || []).length && !(g.questions || []).length) errors.push(`queue: group ${g.id}: joins no finding, measured pattern or open question`);
    for (const id of g.findings || []) {
      if (!ids.has(id)) errors.push(`queue: group ${g.id}: finding ${id} does not exist`);
      if (placed.has(id)) errors.push(`queue: finding ${id} is in ${placed.get(id)} and ${g.id}; a finding is decided once`);
      placed.set(id, g.id);
    }
    for (const s of g.scenes || []) if (!sceneExists(s)) errors.push(`queue: group ${g.id}: scene ${s} is not in the atlas`);
    for (const e of [...(g.evidence || []), ...(g.answeredBy || [])]) if (e.path && !pathExists(e.path)) errors.push(`queue: group ${g.id}: evidence ${e.path} does not exist`);
    if (!g.recommendation && !(g.options || []).length) gaps.push(`queue: group ${g.id} offers neither options nor a recommendation`);
  }
  const loose = findings.filter((f) => !placed.has(f.id)).length;
  if (loose) gaps.push(`queue: ${loose} finding(s) are in no group and are answered one by one`);
  return { errors, gaps };
}
