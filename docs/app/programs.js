import { COURSES as DSC_COURSES } from "./catalog.js";
import { ADDITIONAL_MAJORS, MAJOR_COURSES } from "./majors.js";
import { WEST, WEST_COURSES } from "./colleges-west.js";
import { EAST, EAST_COURSES } from "./colleges-east.js";
import { EXAMPLE_COURSES, advisingRoute } from "./example-courses.js";
import { matchCourses } from "./matching.js";

export const MAJORS = {
  dsc: {
    name: "Data Science B.S.",
    source: "https://catalog.ucsd.edu/curric/DSC-ug.html",
    notes:
      "Five approved upper-division electives supply 20 units. Courses in either half of a subject-domain pair must come from the same sequence.",
  },
  ...ADDITIONAL_MAJORS,
};
export const COLLEGES = { ...WEST, ...EAST };
export const COURSES = [];
const aliases = new Map();
for (const c of [
  ...DSC_COURSES,
  ...MAJOR_COURSES,
  ...WEST_COURSES,
  ...EAST_COURSES,
  ...EXAMPLE_COURSES,
]) {
  if (aliases.has(c.id)) continue;
  COURSES.push(c);
  for (const id of [c.id, ...c.aliases]) aliases.set(id, c.id);
}
export const canonical = (id) => aliases.get(id) || id;

export function collegeAreas(college) {
  const config = COLLEGES[college];
  if (!config) return [];
  const areas = config.areas;
  return areas.map((a) => ({
    ...a,
    options: [...new Set(a.options.map(canonical))],
  }));
}
export function collegeAudit(plan, college = plan.college) {
  const areas = collegeAreas(college);
  // DSC 180A/B enrollment is restricted to Data Science majors. Credit a
  // previously completed capstone even if the student is exploring a new major.
  const eligible = new Set(
    Object.entries(plan.entries)
      .filter(([id, term]) => term === -1 || !capstoneRestricted(plan, id))
      .map(([id]) => id),
  );
  const hits = matchCourses(areas, eligible);
  const route = advisingRoute(college, plan.major);
  const used = new Set([...hits.values()].flat());
  return areas.map((a) => ({
    ...a,
    hits: hits.get(a.id),
    pending: (route[a.id] || [])
      .filter((id) => eligible.has(id) && !used.has(id))
      .slice(0, a.need - hits.get(a.id).length),
  }));
}
export function collegeTotals(areas) {
  return {
    matched: areas.reduce((n, a) => n + a.hits.length, 0),
    total: areas.reduce((n, a) => n + a.need, 0),
  };
}
export function majorFor(plan) {
  return MAJORS[plan.major || "dsc"];
}

export function capstoneRestricted(plan, id) {
  return (
    (plan.major || "dsc") !== "dsc" && ["DSC 180A", "DSC 180B"].includes(id)
  );
}
