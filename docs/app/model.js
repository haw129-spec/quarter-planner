import { COURSES } from "./catalog.js";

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
export function termName(start, term) {
  if (term === -1) return "Prior credit";
  return (
    ["Fall", "Winter", "Spring"][term % 3] +
    " " +
    (start + Math.floor((term + 2) / 3))
  );
}
export function sample(full = false) {
  const years = [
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
      ([id, q]) =>
        byId.has(id) && Number.isInteger(q) && q >= -1 && q < p.years * 3,
    )
  );
}
function alternatives(slot) {
  return Array.isArray(slot) ? slot : [slot];
}
function canonical(id) {
  if (byId.has(id)) return id;
  return COURSES.find((c) => c.aliases?.includes(id))?.id ?? id;
}
export function conflicts(plan, id) {
  const q = plan.entries[id];
  if (q === -1 || q === undefined) return [];
  return byId
    .get(id)
    .requires.filter(
      (group) => !group.some((alt) => plan.entries[canonical(alt)] < q),
    );
}
export function audit(plan) {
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
  const electives = COURSES.filter((c) => c.group === "Electives" && has(c.id));
  result.Electives = {
    items: electives.map((c) => ({ label: c.id, hit: c.id })),
    units: Math.min(
      20,
      electives.reduce((a, c) => a + c.units, 0),
    ),
  };
  return result;
}
