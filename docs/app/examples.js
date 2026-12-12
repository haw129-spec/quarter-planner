import { byId, conflicts, sample } from "./model.js";
import { collegeAudit, collegeTotals } from "./programs.js";
import { advisingRoute } from "./example-courses.js";

// Quarter 0 is the first fall. Anchor writing sequences and the beginning
// language route before distributing flexible breadth courses across the board.
const japanese = { "JAPN 10A": 6, "JAPN 10B": 7, "JAPN 10C": 8, "JAPN 20A": 9 };
const sequences = {
  revelle: {
    "HUM 1": 1,
    "HUM 2": 2,
    "HUM 3": 3,
    "HUM 4": 4,
    "HUM 5": 5,
    ...japanese,
  },
  muir: { "MCWP 40": 0, "MCWP 50": 1 },
  marshall: { "DOC 1": 0, "DOC 2": 1, "DOC 3": 2 },
  warren: { "WCWP 10A": 0, "WCWP 10B": 1, "PHIL 27": 4, "PHIL 28": 5 },
  erc: {
    "MMW 11": 0,
    "MMW 12": 1,
    "MMW 13": 2,
    "MMW 14": 3,
    "MMW 15": 5,
    ...japanese,
  },
  sixth: { "CAT 1": 0, "CAT 2": 1, "CAT 3": 2, "CAT 125": 8 },
  seventh: { "SYN 1": 1, "SYN 2": 3, "SYN 100": 8 },
  eighth: { "CCE 1": 0, "CCE 2": 1, "CCE 3": 3, "CCE 120": 8 },
};
const breadth = {
  revelle: [
    "BILD 1",
    "BILD 3",
    "CHEM 11",
    "ASTR 1",
    "SIO 1",
    "SOCI 1",
    "AAS 10",
    "VIS 1",
  ],
  muir: [
    "ETHN 1",
    "ETHN 2",
    "ETHN 3",
    "MUS 4",
    "MUS 5",
    "MUS 6",
    "HILD 7A",
    "HILD 7B",
    "HILD 7C",
  ],
  marshall: [
    "BILD 1",
    "CHEM 11",
    "ASTR 1",
    "ETHN 1",
    "ETHN 2",
    "VIS 1",
    "EDS 135",
  ],
  warren: [],
  erc: ["BILD 1", "BILD 3", "VIS 1", "PHIL 136"],
  sixth: [
    "COGS 18",
    "SOCI 1",
    "ETHN 1",
    "AAS 10",
    "HILD 7A",
    "BILD 1",
    "BILD 3",
    "VIS 1",
    "VIS 2",
    "COGS 108",
  ],
  seventh: [
    "VIS 1",
    "VIS 2",
    "AAS 10",
    "HILD 7A",
    "ASTR 1",
    "BILD 3",
    "SOCI 1",
    "ETHN 1",
    "MGT 108R",
  ],
  eighth: [
    "VIS 1",
    "VIS 2",
    "AAS 10",
    "HILD 7A",
    "BILD 1",
    "BILD 3",
    "SOCI 1",
    "ETHN 1",
  ],
};
function lightestEligibleQuarter(plan, id) {
  const loads = Array(12).fill(0);
  for (const [code, q] of Object.entries(plan.entries))
    loads[q] += byId.get(code).units;
  const upper = Number.parseInt(id.split(" ")[1], 10) >= 100;
  const quarters = loads
    .map((units, q) => ({ units, q }))
    .filter(({ q }) => !upper || q >= 6);
  // Place the programming prerequisite early enough to take experiential learning.
  if (id === "COGS 18") return 1;
  quarters.sort((a, b) => a.units - b.units || a.q - b.q);
  return quarters.find(
    ({ q }) =>
      !conflicts({ ...plan, entries: { ...plan.entries, [id]: q } }, id).length,
  )?.q;
}

export function fullExample(major, college, start, summer = false) {
  const plan = { ...sample(true, major), college, start, summer };
  Object.assign(plan.entries, sequences[college]);
  const matched = () => collegeTotals(collegeAudit(plan)).matched;
  for (const id of breadth[college]) {
    if (Object.hasOwn(plan.entries, id)) continue;
    const before = matched(),
      q = lightestEligibleQuarter(plan, id);
    if (q === undefined) continue;
    plan.entries[id] = q;
    // An existing major course may already fill this college requirement.
    if (matched() === before) delete plan.entries[id];
  }
  for (const id of Object.values(advisingRoute(college, major)).flat()) {
    if (!Object.hasOwn(plan.entries, id))
      plan.entries[id] = lightestEligibleQuarter(plan, id);
  }
  // Illustrate a lighter regular quarter with one flexible breadth course per summer.
  if (summer) {
    for (let year = 0; year < 3; year++) {
      const candidates = breadth[college].concat(
        Object.values(advisingRoute(college, major)).flat(),
      );
      const id = candidates.find((code) => {
        const q = plan.entries[code];
        if (Math.floor(q / 3) !== year) return false;
        const entries = {
          ...plan.entries,
          [code]: year * 3 + (year % 2 ? 2.5 : 2.25),
        };
        return Object.keys(entries).every(
          (c) => !conflicts({ ...plan, entries }, c).length,
        );
      });
      if (id) plan.entries[id] = year * 3 + (year % 2 ? 2.5 : 2.25);
    }
  }
  return plan;
}
