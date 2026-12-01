import test from "node:test";
import assert from "node:assert/strict";
import { COURSES } from "../docs/app/catalog.js";
import {
  sample,
  byId,
  audit,
  conflicts,
  validPlan,
  targets,
  termName,
} from "../docs/app/model.js";

test("four-year example fills every bucket and meets the modeled course order", () => {
  const p = sample(true);
  assert.ok(validPlan(p));
  for (const [group, r] of Object.entries(audit(p)))
    assert.equal(r.units, targets[group], group);
  for (const id of Object.keys(p.entries))
    assert.deepEqual(conflicts(p, id), [], id);
});
test("prerequisites must precede the course, including credit awarded before the plan", () => {
  const p = sample();
  p.entries["DSC 20"] = 0;
  assert.deepEqual(conflicts(p, "DSC 20"), [["DSC 10"]]);
  p.entries["DSC 10"] = -1;
  assert.deepEqual(conflicts(p, "DSC 20"), []);
});
test("a domain sequence cannot mix paths, and alternatives fill one slot", () => {
  const p = {
    ...sample(),
    entries: { "BILD 1": 1, "ECON 1": 0, "MATH 183": 3, "ECON 120A": 5 },
  };
  assert.equal(audit(p).Domain.units, 4);
  assert.equal(audit(p).Core.units, 4);
  assert.equal(audit(p).Electives.units, 0);
  p.entries["BILD 3"] = 2;
  assert.equal(audit(p).Domain.units, 8);
});
test("remote aliases are unique and all machine-checked prerequisite options exist", () => {
  const names = COURSES.flatMap((c) => [c.id, ...c.aliases]);
  assert.equal(new Set(names).size, names.length);
  for (const c of COURSES)
    for (const id of c.requires.flat()) assert.ok(byId.has(id), id);
});
test("winter and spring use the following calendar year, and saved terms must fit", () => {
  assert.deepEqual(
    [0, 1, 2, 3].map((q) => termName(2026, q)),
    ["Fall 2026", "Winter 2027", "Spring 2027", "Fall 2027"],
  );
  const p = sample();
  p.entries["DSC 10"] = 12;
  assert.equal(validPlan(p), false);
});
