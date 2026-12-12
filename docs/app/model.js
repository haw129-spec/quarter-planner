import { COURSES } from "./programs.js";
import { COLLEGES, MAJORS, canonical, majorFor } from "./programs.js";
import { matchCourses } from "./matching.js";

export const byId = new Map(COURSES.map((course) => [course.id, course]));
export const GROUPS = [
  "Foundations",
  "Mathematics",
  "Domain",
  "Core",
  "Capstone",
  "Electives",
];
const slots = {
  Foundations: [
    "COGS 9",
    "DSC 10",
    "DSC 20",
    "DSC 30",
    "DSC 40A",
    "DSC 40B",
    "DSC 80",
  ],
  Mathematics: [
    ["MATH 18", "MATH 31AH"],
    "MATH 20A",
    "MATH 20B",
    ["MATH 20C", "MATH 31BH"],
  ],
  Core: [
    ["ECON 120A", "MATH 183", "MATH 181A"],
    ["MATH 189", "DSC 152"],
    "DSC 100",
    "DSC 102",
    "DSC 106",
    ["DSC 140A", "CSE 150A"],
    ["DSC 140B", "CSE 151A"],
    ["DSC 148", "CSE 158", "CSE 158R"],
  ],
  Capstone: ["DSC 180A", "DSC 180B"],
};
const domains = [
  ["Business analytics", ["ECON 1", "ECON 3"]],
  ["Machine learning & AI", ["COGS 14A", "COGS 14B"]],
  ["Science", ["BILD 1", "BILD 3"]],
  [
    "Social sciences I",
    [
      ["POLI 5", "POLI 5D", "ECON 5"],
      ["POLI 30", "POLI 30D"],
    ],
  ],
  ["Social sciences II", ["SOCI 60", "USP 4"]],
];
export const targets = {
  Foundations: 28,
  Mathematics: 16,
  Domain: 8,
  Core: 32,
  Capstone: 8,
  Electives: 20,
};
// Existing plans use three integer quarter IDs per year. Intermediate IDs keep
// both summer sessions chronologically ordered without renumbering saved courses.
const seasons = [
  "Fall",
  "Winter",
  "Spring",
  "Summer Session I",
  "Summer Session II",
];
const regularOffsets = [0, 1, 2],
  summerOffsets = [...regularOffsets, 2.25, 2.5];
export function yearTerms(year, summer = false) {
  return (summer ? summerOffsets : regularOffsets).map(
    (offset) => year * 3 + offset,
  );
}
export function planTerms(plan) {
  return Array.from({ length: plan.years }, (_, y) =>
    yearTerms(y, plan.summer),
  ).flat();
}
export function termName(start, term) {
  if (term === -1) return "Prior credit";
  const offset = term % 3;
  return (
    seasons[summerOffsets.indexOf(offset)] +
    " " +
    (start + Math.floor(term / 3) + (offset === 0 ? 0 : 1))
  );
}
function validTerm(q, p) {
  return (
    typeof q === "number" &&
    q >= 0 &&
    q < p.years * 3 &&
    (p.summer ? summerOffsets : regularOffsets).includes(q % 3)
  );
}
export function sample(full = false, major = "dsc") {
  const years = MAJORS[major].example ?? [
    ["DSC 10", "MATH 20A", "COGS 9"],
    ["DSC 20", "MATH 20B"],
    ["DSC 30", "MATH 20C", "MATH 18"],
    ["DSC 40A", "BILD 1"],
    ["DSC 40B", "DSC 80", "BILD 3"],
    ["DSC 100", "MATH 183", "DSC 106"],
    ["DSC 102", "DSC 140A", "DSC 152"],
    ["DSC 140B", "DSC 148", "DSC 104"],
    ["DSC 120", "DSC 160"],
    ["DSC 180A", "DSC 167"],
    ["DSC 180B", "DSC 170"],
    [],
  ];
  return {
    version: 1,
    major,
    college: "",
    reservations: [],
    start: 2026,
    years: 4,
    entries: Object.fromEntries(
      years
        .slice(0, full ? 12 : 3)
        .flatMap((ids, q) => ids.map((id) => [id, q])),
    ),
  };
}
export function validPlan(p) {
  return (
    p?.version === 1 &&
    (p.summer === undefined || typeof p.summer === "boolean") &&
    (p.major === undefined || Object.hasOwn(MAJORS, p.major)) &&
    (p.college === undefined ||
      p.college === "" ||
      Object.hasOwn(COLLEGES, p.college)) &&
    (p.reservations === undefined ||
      (Array.isArray(p.reservations) &&
        p.reservations.every(
          (r) =>
            r &&
            Object.hasOwn(COLLEGES, r.college) &&
            COLLEGES[r.college].areas.some((a) => a.id === r.area) &&
            typeof r.note === "string" &&
            validTerm(r.term, p),
        ))) &&
    Number.isInteger(p.start) &&
    p.start >= 2000 &&
    p.start <= 2100 &&
    Number.isInteger(p.years) &&
    p.years >= 1 &&
    p.years <= 8 &&
    p.entries &&
    typeof p.entries === "object" &&
    !Array.isArray(p.entries) &&
    Object.entries(p.entries).every(
      ([id, q]) => byId.has(id) && (q === -1 || validTerm(q, p)),
    )
  );
}
function alternatives(slot) {
  return Array.isArray(slot) ? slot : [slot];
}
export function conflicts(plan, id) {
  const q = plan.entries[id];
  if (q === -1 || q === undefined) return [];
  const c = byId.get(id);
  const missing = c.requires.filter(
    (group) => !group.some((alt) => plan.entries[canonical(alt)] < q),
  );
  if (c.minimumPrior) {
    const { options, count } = c.minimumPrior;
    if (
      options.filter((code) => plan.entries[canonical(code)] < q).length < count
    )
      missing.push([`${count} of ${options.join(", ")}`]);
  }
  return missing;
}
const extraElectives = new Set([
  "ECON 120C",
  "MGT 103",
  "MGT 153",
  "COGS 109",
  "PHIL 174",
  "PSYC 106",
  "SIO 132",
  "BICD 100",
  "BIEB 174",
]);
const isDataElective = (c) =>
  c.group === "Electives" || extraElectives.has(c.id);
export function majorOptions(plan) {
  if (majorFor(plan).groups)
    return new Set(
      majorFor(plan)
        .groups.flatMap((g) => [
          ...g.slots.flat(),
          ...Object.values(g.bundleAlternatives || {}).flat(2),
        ])
        .map(canonical),
    );
  return new Set(
    [
      ...Object.values(slots).flat(2),
      ...domains.flatMap(([, sequence]) => sequence.flat()),
      ...COURSES.filter(isDataElective).map((c) => c.id),
    ].map(canonical),
  );
}
export function majorTargets(plan) {
  const major = majorFor(plan);
  return major.groups
    ? Object.fromEntries(
        major.groups.map((g) => [g.key, g.units ?? g.slots.length * 4]),
      )
    : targets;
}
function addedMajorAudit(plan, groups) {
  const areas = groups.flatMap((g) =>
    g.slots.map((options, index) => ({
      id: g.key + ":" + index,
      need: 1,
      options: [...new Set(options.map(canonical))],
    })),
  );
  const hits = matchCourses(areas, new Set(Object.keys(plan.entries)));
  return Object.fromEntries(
    groups.map((g) => {
      const items = g.slots.map((options, i) => {
        const bundles = g.bundleAlternatives?.[i] || [];
        const matched = hits.get(g.key + ":" + i)[0];
        const bundle = bundles.find((ids) =>
          ids.every((id) => Object.hasOwn(plan.entries, canonical(id))),
        );
        return {
          label: [...options, ...bundles.map((ids) => ids.join(" + "))].join(
            " or ",
          ),
          hit: matched || bundle?.join(" + "),
          units: matched ? byId.get(matched).units : bundle ? 4 : 0,
        };
      });
      return [
        g.key,
        {
          items,
          units: items.reduce((sum, item) => sum + item.units, 0),
        },
      ];
    }),
  );
}
export function audit(plan) {
  if (majorFor(plan).groups)
    return addedMajorAudit(plan, majorFor(plan).groups);
  const has = (id) => Object.hasOwn(plan.entries, canonical(id));
  const match = (slot) => {
    const ids = [...new Set(alternatives(slot).map(canonical))];
    return { label: ids.join(" or "), hit: ids.find(has) };
  };
  const result = {};
  for (const [group, requirements] of Object.entries(slots)) {
    const items = requirements.map(match);
    result[group] = { items, units: items.filter((i) => i.hit).length * 4 };
  }
  const sequences = domains.map(([name, requirements]) => {
    const items = requirements.map(match);
    return { name, items, units: items.filter((i) => i.hit).length * 4 };
  });
  result.Domain = {
    ...sequences.reduce((best, seq) => (seq.units > best.units ? seq : best)),
    sequences,
  };
  const electives = COURSES.filter((c) => isDataElective(c) && has(c.id));
  result.Electives = {
    items: electives.map((c) => ({ label: c.id, hit: c.id })),
    units: Math.min(
      20,
      electives.reduce((a, c) => a + c.units, 0),
    ),
  };
  return result;
}
