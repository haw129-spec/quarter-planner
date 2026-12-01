// First-year-entry curricula, checked against each college's 2026–27 advising
// materials. Option lists are the supported subset of officially approved courses.
function course(
  id,
  title,
  units = 4,
  prerequisites = [],
  review = "",
  aliases = [],
) {
  return {
    id,
    title,
    units,
    group: "College GE",
    requires: prerequisites.map((prerequisite) => [prerequisite]),
    review,
    aliases,
  };
}

const ercWriting = "ERC students take MMW at UC San Diego for a letter grade.";
const sixthWriting =
  "Sixth College students may take CAT for a letter grade (D or higher) or pass/no pass (C− or higher for a pass).";
const seventhWriting =
  "Seventh College students must take Synthesis for a letter grade.";
const eighthWriting =
  "Eighth College requires a letter grade of D or higher in CCE.";
const languagePlacement =
  "Instructor consent is an alternative to the previous course. Students with prior experience should check placement with Japanese Studies.";

export const EAST_COURSES = [
  course("MMW 11", "Prehistory and Ancient Foundations", 4, [], ercWriting, [
    "MMW 11R",
  ]),
  course(
    "MMW 12",
    "Transforming Traditions and Emerging World Communities",
    6,
    [],
    ercWriting +
      " Complete the Entry Level Writing Requirement before enrolling.",
    ["MMW 12R"],
  ),
  course(
    "MMW 13",
    "A Globalizing World",
    6,
    ["MMW 12"],
    ercWriting +
      " Complete the Entry Level Writing Requirement and earn at least a D in MMW 12.",
    ["MMW 13R"],
  ),
  course(
    "MMW 14",
    "Divergent Paths to the Modern World",
    4,
    ["MMW 12", "MMW 13"],
    ercWriting + " Both prerequisites require a D or higher.",
    ["MMW 14R", "MMW 14GS"],
  ),
  course(
    "MMW 15",
    "The Contemporary Era",
    4,
    ["MMW 12", "MMW 13"],
    ercWriting + " Both prerequisites require a D or higher.",
    ["MMW 15R", "MMW 15GS"],
  ),
  course(
    "CAT 1",
    "Culture, Art, and Technology 1",
    4,
    [],
    sixthWriting + " Complete the Entry Level Writing Requirement first.",
  ),
  course("CAT 2", "Culture, Art, and Technology 2", 6, ["CAT 1"], sixthWriting),
  course("CAT 3", "Culture, Art, and Technology 3", 6, ["CAT 2"], sixthWriting),
  course(
    "CAT 125",
    "Public Rhetoric and Practical Communication",
    4,
    ["CAT 1", "CAT 2", "CAT 3"],
    sixthWriting +
      " Upper-division standing is required. The Global Seminar version requires program admission.",
    ["CAT 125R", "CAT 125GS"],
  ),
  course(
    "SYN 1",
    "Communicating for a Changing Planet",
    4,
    [],
    seventhWriting + " Complete the Entry Level Writing Requirement first.",
    ["SYN 1R"],
  ),
  course(
    "SYN 2",
    "Inquiring about a Changing Planet",
    4,
    ["SYN 1"],
    seventhWriting,
    ["SYN 2R"],
  ),
  course(
    "SYN 100",
    "Engaging with a Changing Planet",
    4,
    ["SYN 1", "SYN 2"],
    seventhWriting +
      " Upper-division standing is required. The Global Seminar version requires program admission.",
    ["SYN 100GS"],
  ),
  course(
    "CCE 1",
    "Critical Approaches in Community Practice",
    4,
    [],
    eighthWriting + " Complete the Entry Level Writing Requirement first.",
  ),
  course(
    "CCE 2",
    "Cultivating Community-Informed Practices",
    4,
    ["CCE 1"],
    eighthWriting,
  ),
  course(
    "CCE 3",
    "Elements of Community-Engaged Collaborative Research",
    4,
    ["CCE 2"],
    eighthWriting,
  ),
  course(
    "CCE 120",
    "Community Partnership and Project Design",
    4,
    ["CCE 3"],
    eighthWriting +
      " The first-year pathway follows CCE 1–3. Attend both the seminar and fieldwork sections.",
  ),
  course("VIS 1", "Introduction to Art Making: Two-Dimensional Practices"),
  course("VIS 2", "Introduction to Art Making: Motion and Time-Based Art"),
  course("AAS 10", "Introduction to African American Studies", 4, [], "", [
    "AAS 10R",
  ]),
  course("HILD 7A", "Race and Ethnicity in the United States"),
  course("ASTR 1", "Stars and Black Holes"),
  course("SOCI 1", "Introduction to Sociology"),
  course(
    "PHIL 136",
    "Philosophy of Mind",
    4,
    [],
    "Upper-division standing or instructor consent is required.",
  ),
  course(
    "JAPN 10A",
    "First-Year Japanese I",
    5,
    [],
    "Students with previous Japanese study or home language experience should check placement.",
  ),
  course(
    "JAPN 10B",
    "First-Year Japanese II",
    5,
    ["JAPN 10A"],
    languagePlacement,
  ),
  course(
    "JAPN 10C",
    "First-Year Japanese III",
    5,
    ["JAPN 10B"],
    languagePlacement,
  ),
  course(
    "JAPN 20A",
    "Second-Year Japanese I",
    5,
    ["JAPN 10C"],
    languagePlacement,
  ),
];

function area(id, label, need, options, detail) {
  return { id, label, need, options, detail };
}

function writing(codes, label) {
  return codes.map((code) =>
    area(code.toLowerCase().replace(" ", "-"), code, 1, [code], label),
  );
}

const calculus = [
  "MATH 10A",
  "MATH 10B",
  "MATH 10C",
  "MATH 20A",
  "MATH 20B",
  "MATH 20C",
];
const creative = ["VIS 1", "VIS 2"];
const humanities = [
  "AAS 10",
  "HILD 7A",
  "HILD 7B",
  "HILD 7C",
  "JAPN 10C",
  "JAPN 20A",
];
const social = [
  "ECON 1",
  "ECON 2",
  "ECON 3",
  "SOCI 1",
  "ETHN 1",
  "ETHN 2",
  "ETHN 3",
];
const natural = ["BILD 1", "BILD 3", "ASTR 1", "CHEM 11", "SIO 1"];
const computing = ["COGS 18", "CSE 8A", "CSE 11"];
const stats = [
  "COGS 14B",
  "POLI 5",
  "POLI 30",
  "SOCI 60",
  "MATH 11",
  "MGT 3",
  "PSYC 60",
];

export const EAST = {
  erc: {
    name: "Eleanor Roosevelt College",
    source: "https://roosevelt.ucsd.edu/academics/gen-ed/",
    sources: [
      "https://roosevelt.ucsd.edu/academics/gen-ed/udw/UDW_GE.html",
      "https://roosevelt.ucsd.edu/academics/gen-ed/all-regions/europe.html",
      "https://catalog.ucsd.edu/courses/MMW.html",
    ],
    notes:
      "Lower-division major courses can also cover ERC GEs. Upper-division major courses can overlap only with upper-division writing for a single major. Upper-division writing can also overlap another ERC GE.",
    areas: [
      ...writing(
        ["MMW 11", "MMW 12", "MMW 13", "MMW 14", "MMW 15"],
        ercWriting,
      ),
      area(
        "quantitative",
        "Quantitative and formal skills",
        2,
        [
          ...calculus,
          ...computing,
          ...stats,
          "COGS 9",
          "COGS 14A",
          "CSE 29",
          "PHIL 10",
        ],
        "Choose two courses on the ERC quantitative and formal skills list.",
      ),
      area(
        "science",
        "Natural sciences",
        2,
        natural,
        "Choose two approved natural science courses.",
      ),
      area(
        "language",
        "Language proficiency",
        1,
        ["JAPN 20A"],
        "Demonstrate fourth-quarter proficiency through an approved course or another college-recognized proficiency route. Courses used for language, including its prerequisites, cannot also cover regional specialization.",
      ),
      area(
        "arts",
        "Fine arts",
        1,
        [...creative, "MUS 4", "MUS 5", "MUS 6"],
        "Choose one approved course of at least four units. This course cannot also cover regional specialization.",
      ),
      area(
        "region",
        "Regional specialization",
        3,
        [],
        "Choose three approved courses in the same region. At least two must be upper division, and at least two must be letter graded. Check the region and course choices with ERC.",
      ),
      area(
        "writing",
        "Upper-division writing",
        1,
        ["PHIL 136"],
        "Choose an approved upper-division writing course or submit a qualifying English-language paper or portfolio for ERC approval. This requirement can overlap any other requirement.",
      ),
    ],
  },
  sixth: {
    name: "Sixth College",
    source: "https://sixth.ucsd.edu/academics/requirements/GERequirements.pdf",
    sources: [
      "https://sixth.ucsd.edu/elr/fulfillment-tracks/index.html",
      "https://sixth.ucsd.edu/cat/frequently-asked-questions.html",
      "https://catalog.ucsd.edu/courses/CAT.html",
    ],
    notes:
      "An eligible major course may also cover a Sixth GE. The lower-division CAT sequence is normally taken in fall, winter, and spring. The breadth examples below use the 2026–27 approved list.",
    areas: [
      ...writing(
        ["CAT 1", "CAT 2", "CAT 3"],
        "Complete the Sixth College core writing sequence in order.",
      ),
      area(
        "computing",
        "Information technology fluency",
        1,
        ["DSC 10", ...computing, "MAE 8"],
        "Complete one approved programming course worth four units.",
      ),
      {
        ...area(
          "social",
          "Social analysis",
          2,
          social,
          "Choose two four-unit courses from different academic departments.",
        ),
        distinctDepartments: true,
      },
      area(
        "humanities",
        "Narrative, aesthetic, and historical reasoning",
        2,
        [
          ...humanities,
          "JAPN 10A",
          "JAPN 10B",
          "HILD 2A",
          "HILD 2B",
          "MUS 4",
          "MUS 6",
        ],
        "Choose two approved humanities courses totaling at least eight units.",
      ),
      area(
        "science",
        "Analytic methodologies and scientific method",
        2,
        natural,
        "Choose two approved natural science courses totaling eight units.",
      ),
      area(
        "structured",
        "Structured reasoning",
        1,
        [...calculus, "PHIL 10"],
        "Choose an approved four-unit mathematics or logic course.",
      ),
      area(
        "data",
        "Exploring data",
        1,
        [
          ...stats,
          "BENG 100",
          "CSE 103",
          "ECON 120A",
          "ECE 109",
          "MATH 180A",
          "MATH 183",
          "MATH 186",
          "MAE 108",
          "SE 125",
          "SIO 187",
        ],
        "Choose an approved statistics course worth at least four units.",
      ),
      area(
        "making",
        "Art making",
        2,
        [...creative, "MUS 5"],
        "Complete eight approved units. Each listed course supplies four. Other approved art-making courses may carry different units.",
      ),
      area(
        "experiential",
        "Experiential learning",
        1,
        ["DSC 180B", "COGS 108", "EDS 135"],
        "Complete four units in an approved experiential learning option. Check proposal deadlines for options requiring advance approval.",
      ),
      ...writing(
        ["CAT 125"],
        "Complete upper-division writing after the lower-division sequence.",
      ),
    ],
  },
  seventh: {
    name: "Seventh College",
    source:
      "https://seventh.ucsd.edu/academics/degree-requirements/degree-requirements-first.html",
    sources: ["https://catalog.ucsd.edu/courses/SYN.html"],
    notes:
      "Alternatives and High-Impact can overlap major, minor, and university requirements. Synthesis requires a letter grade. Select two courses in each of the five Alternatives areas.",
    areas: [
      ...writing(["SYN 1", "SYN 2", "SYN 100"], seventhWriting),
      area(
        "arts",
        "Arts",
        2,
        [...creative, "MUS 5", "MUS 6"],
        "Choose two approved Arts alternatives.",
      ),
      area(
        "humanities",
        "Humanities",
        2,
        [...humanities, "PHIL 27", "PHIL 28"],
        "Choose two approved Humanities alternatives.",
      ),
      area(
        "science",
        "Natural sciences and engineering",
        2,
        ["ASTR 1", "BILD 3", "CHEM 11", "SIO 1"],
        "Choose two approved Natural Sciences and Engineering alternatives.",
      ),
      area(
        "quantitative",
        "Quantitative reasoning",
        2,
        [
          ...calculus,
          ...computing,
          ...stats,
          "DSC 10",
          "DSC 20",
          "DSC 30",
          "MATH 18",
          "COGS 9",
          "COGS 14A",
          "PHIL 10",
          "SIO 187",
        ],
        "Choose two approved Quantitative Reasoning alternatives.",
      ),
      area(
        "social",
        "Social sciences",
        2,
        social,
        "Choose two approved Social Sciences alternatives.",
      ),
      area(
        "impact",
        "High-Impact",
        1,
        ["DSC 180A", "DSC 160", "MGT 108R", "EDS 135"],
        "Complete an approved experiential course or program worth two to four units. Check approvals for other research, internships, or study abroad.",
      ),
    ],
  },
  eighth: {
    name: "Eighth College",
    source:
      "https://eighth.ucsd.edu/academics/degree-requirements/first-year.html",
    sources: [
      "https://eighth.ucsd.edu/engagement-program/cce-course-descriptions.html",
      "https://catalog.ucsd.edu/courses/CCE.html",
    ],
    notes:
      "Breadth courses may overlap major, minor, or university requirements. Each breadth course must carry at least four units. CCE courses require a letter grade and are completed at UC San Diego.",
    areas: [
      ...writing(["CCE 1", "CCE 2", "CCE 3", "CCE 120"], eighthWriting),
      area("arts", "Arts", 2, creative, "Choose two approved arts courses."),
      area(
        "humanities",
        "Humanities",
        2,
        [...humanities, "HILD 2A", "HILD 2B"],
        "Choose two approved humanities courses. Listed language courses at third-quarter level or higher also qualify.",
      ),
      area(
        "science",
        "Natural sciences",
        2,
        natural,
        "Choose two approved natural science courses.",
      ),
      area(
        "quantitative",
        "Quantitative methods and engineering",
        2,
        [
          ...calculus,
          ...computing,
          ...stats,
          "DSC 10",
          "MATH 18",
          "MATH 20D",
          "PHIL 174",
          "MGT 45",
        ],
        "Choose two courses from the Eighth College quantitative methods and engineering list.",
      ),
      area(
        "social",
        "Social sciences",
        2,
        [...social, "ECON 130", "EDS 135"],
        "Choose two approved social science courses.",
      ),
    ],
  },
};
