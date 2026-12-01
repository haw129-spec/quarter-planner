import test from "node:test";
import assert from "node:assert/strict";
import {
  COURSES,
  COLLEGES,
  MAJORS,
  collegeAudit,
  canonical,
} from "../docs/app/programs.js";
import {
  byId,
  audit,
  sample,
  conflicts,
  validPlan,
  majorTargets,
} from "../docs/app/model.js";
import { matchCourses } from "../docs/app/matching.js";

const board = (...ids) => ({
  ...sample(),
  entries: Object.fromEntries(ids.map((id) => [id, -1])),
});
const area = (ids, college, id) =>
  collegeAudit(board(...ids), college).find((a) => a.id === id).hits;
test("the existing v1 format loads without specifying a program", () => {
  const { major, college, reservations, ...v1 } = sample();
  assert.ok(validPlan(v1));
  assert.deepEqual(audit(v1), audit(sample()));
  assert.equal(validPlan({ ...v1, college: "invalid" }), false);
});
for (const [key, expected] of [
  ["dsc", 112],
  ["business", 96],
  ["econ", 68],
]) {
  test(
    MAJORS[key].name +
      " example satisfies its own slots with valid course order",
    () => {
      const p = sample(true, key);
      assert.ok(validPlan(p));
      assert.equal(
        Object.values(majorTargets(p)).reduce((sum, n) => sum + n, 0),
        expected,
      );
      assert.deepEqual(
        Object.fromEntries(
          Object.entries(audit(p)).map(([k, r]) => [k, r.units]),
        ),
        majorTargets(p),
      );
      for (const id of Object.keys(p.entries))
        assert.deepEqual(conflicts(p, id), [], id);
    },
  );
}
test("capstone threshold counts three distinct management prerequisites taken earlier", () => {
  const p = sample(true, "business");
  p.entries["DSC 181"] = 7;
  assert.ok(
    conflicts(p, "DSC 181")
      .flat()
      .some((s) => s.includes("3 of")),
  );
  p.entries["DSC 181"] = 8;
  assert.deepEqual(conflicts(p, "DSC 181"), []);
});
test("a single economics elective can fill one of the five slots", () => {
  const p = { ...board("ECON 100C"), major: "econ" };
  assert.equal(audit(p).econElectives.units, 4);
});
test("Sixth social analysis requires two departments; Seventh permits the ECON pair", () => {
  const econ = ["ECON 1", "ECON 3"];
  assert.equal(area(econ, "sixth", "social").length, 1);
  assert.equal(area([...econ, "SOCI 1"], "sixth", "social").length, 2);
  assert.equal(area(econ, "seventh", "social").length, 2);
});
test("college-specific capstone, computing and biology matches", () => {
  assert.deepEqual(area(["DSC 180A"], "sixth", "experiential"), []);
  assert.deepEqual(area(["DSC 180A"], "seventh", "impact"), ["DSC 180A"]);
  assert.deepEqual(area(["DSC 180B"], "sixth", "experiential"), ["DSC 180B"]);
  assert.deepEqual(area(["DSC 10"], "sixth", "computing"), ["DSC 10"]);
  assert.deepEqual(area(["BILD 1", "BILD 3"], "eighth", "science"), [
    "BILD 1",
    "BILD 3",
  ]);
  assert.deepEqual(area(["BILD 1", "BILD 3"], "seventh", "science"), [
    "BILD 3",
  ]);
});
test("Marshall uses distinct eligible courses for its two quantitative slots", () => {
  const count = (ids) =>
    collegeAudit(board(...ids), "marshall")
      .filter((a) => a.id.startsWith("math-"))
      .flatMap((a) => a.hits).length;
  assert.equal(count(["COGS 14A", "SOCI 60"]), 1);
  assert.equal(count(["COGS 14A", "CSE 11"]), 2);
});
test("matching can reassign a shared option to a constrained slot", () => {
  const a = [
    { id: "wide", need: 1, options: ["MATH 18", "DSC 10"] },
    { id: "narrow", need: 1, options: ["MATH 18"] },
  ];
  assert.deepEqual(
    [...matchCourses(a, new Set(["MATH 18", "DSC 10"])).values()],
    [["DSC 10"], ["MATH 18"]],
  );
});
test("all college profiles, majors, aliases and prerequisites reference catalog records", () => {
  assert.equal(Object.keys(COLLEGES).length, 8);
  const aliases = COURSES.flatMap((c) => [c.id, ...c.aliases]);
  assert.equal(new Set(aliases).size, aliases.length);
  for (const course of COURSES)
    for (const code of course.requires.flat())
      assert.ok(byId.has(canonical(code)), code);
  for (const [key, c] of Object.entries(COLLEGES)) {
    assert.match(c.source, /^https:\/\/[^/]*ucsd\.edu\//);
    const areas = collegeAudit(sample(), key);
    assert.equal(new Set(areas.map((a) => a.id)).size, areas.length);
    for (const a of areas)
      for (const id of [...a.options, ...(a.suggestions || [])])
        assert.ok(byId.has(id), key + " " + id);
  }
  for (const m of Object.values(MAJORS))
    for (const g of m.groups || [])
      for (const id of g.slots.flat()) assert.ok(byId.has(canonical(id)), id);
});
test("unconfirmed reservations add no academic credit", () => {
  const p = {
    ...board(),
    college: "warren",
    reservations: [
      {
        college: "warren",
        area: "pofc-1",
        note: "History concentration",
        term: 2,
      },
    ],
  };
  assert.ok(validPlan(p));
  assert.equal(collegeAudit(p).flatMap((a) => a.hits).length, 0);
  assert.equal(
    validPlan({
      ...p,
      years: 1,
      reservations: [{ ...p.reservations[0], term: 3 }],
    }),
    false,
  );
});

test("a Data Science-only capstone counts for other majors only as prior credit", () => {
  const p = { ...sample(true), college: "sixth", major: "econ" };
  assert.deepEqual(
    collegeAudit(p).find((a) => a.id === "experiential").hits,
    [],
  );
  p.entries["DSC 180B"] = -1;
  assert.deepEqual(collegeAudit(p).find((a) => a.id === "experiential").hits, [
    "DSC 180B",
  ]);
});
