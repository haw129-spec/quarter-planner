// Courses used by Warren concentration examples. Warren publishes the
// concentration rules and identifies each program's discipline:
// https://warren.ucsd.edu/academics/general-education/programs-of-concentration.html
// Course titles, units, and prerequisites are from the 2026–27 catalog:
// https://catalog.ucsd.edu/courses/SOC.html
// https://catalog.ucsd.edu/courses/SIO.html
const upperStanding = "Requires upper-division standing.";

function course(id, title, review = "", aliases = []) {
  return {
    id,
    title,
    units: 4,
    group: "College GE",
    requires: [],
    review,
    aliases,
  };
}

export const EXAMPLE_COURSES = [
  course("SOCI 20", "Social Change in the Modern World"),
  course("SOCI 100", "Classical Sociological Theory", upperStanding),
  course("SOCI 112", "Social Psychology", upperStanding),
  course("SOCI 115", "Social Problems", upperStanding),
  course("SIO 12", "History of the Earth and Evolution"),
  course("SIO 15", "Natural Disasters"),
  course("SIO 16", "Geology of the National Parks"),
  course("SIO 20", "The Atmosphere", "", ["SIO 20R"]),
  course("SIO 25", "Climate Change and Society"),
];

// Candidate routes that depend on an approved discipline, declaration, or
// regional specialization. These courses remain separate from automatic GE credit.
export function advisingRoute(college, major) {
  const europe = ["HIEU 102", "HIEU 103", "HIEU 104"];
  if (college === "erc") return { region: europe };
  if (college === "marshall")
    return { breadth: ["HILD 2A", "HILD 2B"], "ud-breadth": ["HIEU 102"] };
  if (college === "warren")
    return {
      "pofc-1": ["MUS 4", "MUS 5", "MUS 6"],
      "pofc-ud-1": europe,
      "pofc-2":
        major === "econ" || major === "busecon"
          ? ["SIO 1", "SIO 12", "SIO 15", "SIO 16", "SIO 20", "SIO 25"]
          : [
              "SOCI 1",
              "SOCI 20",
              "SOCI 60",
              "SOCI 100",
              "SOCI 112",
              "SOCI 115",
            ],
    };
  return {};
}
