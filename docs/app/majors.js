// Degree requirements use the 2026–27 UCSD General Catalog. Department pages
// supply additional enrollment instructions for newer Business Data Science courses.
const upperStanding = "Requires upper-division standing.";
const calculusIII = ["MATH 10C", "MATH 20C", "MATH 31BH"];
const introductoryMicro = ["ECON 2", "ECON 100A"];
const businessStatistics = [
  "BENG 100",
  "COGS 14B",
  "ECE 109",
  "ECON 120A",
  "MAE 108",
  "MATH 11",
  "MATH 180A",
  "MATH 183",
  "MATH 186",
  "MGT 3",
  "PSYC 60",
  "SIO 187",
];
const experimentStatistics = [...businessStatistics, "BIEB 100", "MATH 181A"];
const managementCore = ["MGT 100", "MGT 127", "MGT 160", "MGT 168", "MGT 180"];

function course(
  id,
  title,
  requirements = [],
  review = "",
  aliases = [],
  units = 4,
) {
  const requires = requirements.map((option) =>
    Array.isArray(option) ? option : [option],
  );
  return {
    id,
    title,
    units,
    group: "Major courses",
    requires,
    review,
    aliases,
  };
}

export const MAJOR_COURSES = [
  course(
    "MATH 10A",
    "Calculus I",
    [],
    "Check math placement or qualifying AP or prior math coursework.",
  ),
  course(
    "MATH 11",
    "Calculus-Based Introductory Probability and Statistics",
    [["MATH 10B", "MATH 20B"]],
    "AP Calculus BC scores of 3, 4 or 5 are another route.",
    [],
    5,
  ),
  course(
    "MATH 181B",
    "Introduction to Mathematical Statistics II",
    ["MATH 181A"],
    "Instructor consent is an alternative. Check credit restrictions with ECON 120B.",
  ),
  course("MGT 3", "Quantitative Methods in Business"),
  course("MGT 4", "Financial Accounting", [], "", ["ECON 4"]),
  course("MGT 5", "Managerial Accounting"),
  course("MGT 16", "Personal Ethics at Work"),
  course("MGT 71", "Operating a Successful Business", [], "", ["MGT 71R"]),
  course(
    "MGT 164",
    "Business and Organizational Leadership",
    [],
    upperStanding,
  ),
  course("PSYC 60", "Introduction to Statistics"),
  course(
    "SIO 187",
    "Statistical Methods in Marine Biology",
    ["BILD 3"],
    "Instructor consent is an alternative. Credit overlaps with BIEB 100.",
  ),
  course(
    "BIEB 100",
    "Biostatistics",
    [],
    "Check the biology department's enrollment rules for this statistics prerequisite. Credit overlaps with SIO 187.",
  ),
  course("DSC 31", "Introduction to R Programming", ["DSC 20"]),
  course("MGT 45", "Principles of Accounting", [], "", ["MGT 45R"]),
  course("MGT 100", "Customer Analytics", [businessStatistics], upperStanding),
  course("MGT 103", "Product Marketing and Management", [], upperStanding),
  course("MGT 127", "AI and Technology Strategy", [], upperStanding, [
    "MGT 127R",
  ]),
  course(
    "MGT 160",
    "Experiments in Firms",
    [experimentStatistics, ["MATH 10A", "MATH 18", "MATH 20A", "MATH 31AH"]],
    "",
    ["MGT 160R"],
  ),
  course("MGT 168", "Managerial Decision Making"),
  course(
    "MGT 180",
    "Business Finance",
    [
      [
        "ECE 109",
        "ECON 100A",
        "ECON 120A",
        "MAE 108",
        "MATH 180A",
        "MATH 183",
        "MATH 186",
      ],
    ],
    "",
    ["MGT 180R"],
  ),
  {
    ...course(
      "DSC 181",
      "Business Data Science Project",
      ["DSC 100", "DSC 40A", "DSC 140A", "MGT 45"],
      "HDSI recommends scheduling the business capstone near graduation.",
      ["MGT 191"],
    ),
    minimumPrior: { count: 3, options: managementCore },
  },
  course(
    "MGT 104",
    "Strategic Customer Insight",
    [["MGT 100", "MGT 103"]],
    upperStanding,
  ),
  course("MGT 108R", "Applied Market Research", [], upperStanding),
  course("MGT 162", "Negotiations", [], upperStanding, ["MGT 162R"]),
  course("MGT 171", "Operations Management", [], upperStanding, ["MGT 171R"]),
  course("MGT 172", "Business Project Management", [], upperStanding, [
    "MGT 172R",
  ]),
  course(
    "MGT 175",
    "Supply Chain Management",
    [],
    upperStanding + " Credit overlaps with MGT 174.",
  ),
  course("ECON 2", "Market Imperfections and Policy", ["ECON 1"]),
  course("ECON 100A", "Microeconomics A", ["ECON 1", calculusIII]),
  course("ECON 100B", "Microeconomics B", ["ECON 100A"]),
  course("ECON 100C", "Microeconomics C", ["ECON 100B"]),
  course("ECON 110A", "Long Run Macroeconomics", [
    "ECON 1",
    "ECON 3",
    calculusIII,
  ]),
  course(
    "ECON 110B",
    "Short Run Macroeconomics",
    ["ECON 1", "ECON 3", calculusIII],
    "Economics B.A. students plan the 110A–B sequence. The Business Economics B.S. requires only 110B.",
  ),
  course("ECON 120C", "Econometrics C", [["ECON 120B", "MATH 181B"]]),
  course("ECON 111", "Monetary Economics", ["ECON 110B"]),
  course("ECON 117", "Economic Growth", ["ECON 100A"]),
  course("ECON 130", "Public Policy", [introductoryMicro]),
  course("ECON 131", "Economics of the Environment", [introductoryMicro]),
  course(
    "ECON 134",
    "US Budget Policy",
    ["ECON 100A"],
    "Enrollment is limited to economics department majors.",
  ),
  course("ECON 136", "Human Resources", ["ECON 100B"]),
  course("ECON 144", "Economics of Conservation", [introductoryMicro]),
  course("ECON 145", "Economics of Ocean Resources", [introductoryMicro]),
  course("ECON 146", "Economic Stabilization", ["ECON 110B"]),
];

const economicsElectives = [
  "ECON 100C",
  "ECON 111",
  "ECON 117",
  "ECON 130",
  "ECON 131",
  "ECON 134",
  "ECON 136",
  "ECON 144",
  "ECON 145",
  "ECON 146",
];
const dataElectives = [
  "DSC 102",
  "DSC 104",
  "DSC 106",
  "DSC 120",
  "DSC 123A",
  "DSC 123B",
  "DSC 140B",
  "DSC 152",
  "DSC 155",
  "DSC 160",
  "DSC 161",
  "DSC 167",
  "DSC 170",
  "DSC 190",
];
const managementElectives = [
  "MGT 104",
  "MGT 108R",
  "MGT 162",
  "MGT 171",
  "MGT 172",
  "MGT 175",
];

function group(key, label, requirements) {
  const slots = requirements.map((item) =>
    Array.isArray(item) ? item : [item],
  );
  return { key, label, slots, units: slots.length * 4 };
}

const businessEconElectives = [...economicsElectives, "ECON 110A", "ECON 120C"];
const businessManagementElectives = [
  "MGT 103",
  "MGT 104",
  "MGT 108R",
  "MGT 127",
  "MGT 168",
  "MGT 171",
  "MGT 172",
  "MGT 175",
];

export const ADDITIONAL_MAJORS = {
  busecon: {
    name: "Business Economics B.S.",
    source:
      "https://economics.ucsd.edu/undergraduate-program/major-minor-requirements/BusEcon.html",
    sources: [
      "https://rady.ucsd.edu/programs/undergraduate/majors/business-economics/",
      "https://catalog.ucsd.edu/curric/ECON-ug.html",
      "https://catalog.ucsd.edu/courses/MGT.html",
      "https://catalog.ucsd.edu/courses/ECON.html",
    ],
    notes:
      "The MGT 45 route covers 88 major units. Alternatively, MGT 4 (also ECON 4) and MGT 5 together fill the accounting requirement. Choose three distinct upper-division electives, including at least one ECON course and one MGT course. The library includes selected electives. Courses require letter grades of C− or higher and a 2.0 major GPA. The current program closes to new students in fall 2028.",
    groups: [
      group("buseconMath", "Calculus", [
        ["MATH 10A", "MATH 20A"],
        ["MATH 10B", "MATH 20B"],
        ["MATH 10C", "MATH 20C"],
      ]),
      group("buseconFoundation", "Economics and data analytics", [
        "ECON 1",
        "ECON 3",
        ["ECON 5", "POLI 5"],
      ]),
      {
        ...group("buseconAccounting", "Accounting", ["MGT 45"]),
        bundleAlternatives: { 0: [["MGT 4", "MGT 5"]] },
      },
      group("buseconManagement", "Ethics and operations", ["MGT 16", "MGT 71"]),
      group("buseconEconCore", "Economics core", [
        "ECON 100A",
        "ECON 100B",
        "ECON 110B",
        "ECON 120A",
        "ECON 120B",
      ]),
      group("buseconMgtCore", "Management core", [
        "MGT 100",
        "MGT 160",
        "MGT 162",
        "MGT 164",
        "MGT 180",
      ]),
      group("buseconElectives", "Economics and management electives", [
        businessEconElectives,
        businessManagementElectives,
        [...businessEconElectives, ...businessManagementElectives],
      ]),
    ],
    example: [
      ["MATH 20A", "ECON 1"],
      ["MATH 20B", "ECON 3"],
      ["MATH 20C", "POLI 5"],
      ["ECON 100A", "MGT 45"],
      ["ECON 100B", "MGT 16"],
      ["ECON 120A", "MGT 71"],
      ["ECON 120B", "MGT 100"],
      ["MGT 160", "MGT 162"],
      ["ECON 110B", "MGT 164"],
      ["MGT 180", "ECON 131"],
      ["MGT 108R"],
      ["ECON 144"],
    ],
  },
  business: {
    name: "Business Data Science B.S.",
    source:
      "https://datascience.ucsd.edu/current-students/business-major-requirements/",
    sources: [
      "https://catalog.ucsd.edu/curric/DSC-ug.html",
      "https://catalog.ucsd.edu/courses/DSC.html",
      "https://catalog.ucsd.edu/courses/MGT.html",
    ],
    notes:
      "The 96-unit major includes two upper-division DSC electives and two approved MGT electives. The library offers selected options. DSC 30 and DSC 40B in the example support course prerequisites and add no major units. Check letter grades (C− or higher), a 2.0 major GPA, standing, enrollment approvals, and the availability of the new business courses.",
    groups: [
      group("businessFoundations", "Data science foundations", [
        "DSC 10",
        "DSC 20",
        "DSC 40A",
        "DSC 80",
      ]),
      group("businessMath", "Mathematics", [
        ["MATH 18", "MATH 31AH"],
        "MATH 20A",
        "MATH 20B",
        ["MATH 20C", "MATH 31BH"],
      ]),
      group("businessDomain", "Business domain", ["DSC 31", "MGT 45"]),
      group("businessQuant", "Quantitative core", [
        "MATH 183",
        "DSC 100",
        "DSC 140A",
        ["DSC 148", "MATH 189"],
      ]),
      group("businessCore", "Management core", managementCore),
      group("businessProject", "Senior project", ["DSC 181"]),
      group("businessDSCElectives", "Data science electives", [
        dataElectives,
        dataElectives,
      ]),
      group("businessMGTElectives", "Management electives", [
        managementElectives,
        managementElectives,
      ]),
    ],
    example: [
      ["DSC 10", "MATH 20A", "MGT 45"],
      ["DSC 20", "MATH 20B", "MATH 18"],
      ["DSC 30", "MATH 20C", "DSC 31"],
      ["DSC 40A", "MATH 183"],
      ["DSC 80", "DSC 40B"],
      ["MATH 189"],
      ["DSC 100", "DSC 140A", "MGT 100"],
      ["MGT 127", "MGT 160", "DSC 106"],
      ["MGT 168", "MGT 180", "DSC 160"],
      ["MGT 104"],
      ["MGT 172"],
      ["DSC 181"],
    ],
  },
  econ: {
    name: "Economics B.A.",
    source:
      "https://economics.ucsd.edu/undergraduate-program/major-minor-requirements/economics-major-ba.html",
    sources: [
      "https://catalog.ucsd.edu/curric/ECON-ug.html",
      "https://catalog.ucsd.edu/courses/ECON.html",
      "https://catalog.ucsd.edu/courses/MATH.html",
    ],
    notes:
      "The B.A. requires 17 courses. Choose five distinct four-unit ECON electives numbered 100–199 beyond the required core. ECON 100C can be one of those five. This library offers selected electives. Major courses require letter grades of C− or higher. Confirm transfer credit, including the limit of four external upper-division courses, with the department.",
    groups: [
      group("econMath", "Calculus", [
        ["MATH 10A", "MATH 20A"],
        ["MATH 10B", "MATH 20B"],
        ["MATH 10C", "MATH 20C"],
      ]),
      group("econPrinciples", "Economic principles", ["ECON 1", "ECON 3"]),
      group("econMicro", "Microeconomics", ["ECON 100A", "ECON 100B"]),
      group("econMacro", "Macroeconomics", ["ECON 110A", "ECON 110B"]),
      group("econMetrics", "Econometrics", [
        "ECON 120A",
        "ECON 120B",
        "ECON 120C",
      ]),
      group(
        "econElectives",
        "Upper-division economics electives",
        Array(5).fill(economicsElectives),
      ),
    ],
    example: [
      ["ECON 1", "MATH 20A"],
      ["ECON 3", "MATH 20B"],
      ["MATH 20C"],
      ["ECON 100A", "ECON 120A"],
      ["ECON 100B", "ECON 120B"],
      ["ECON 120C"],
      ["ECON 110A", "ECON 131"],
      ["ECON 110B"],
      ["ECON 136"],
      ["ECON 111"],
      ["ECON 144"],
      ["ECON 145"],
    ],
  },
};
