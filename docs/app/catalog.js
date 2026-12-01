// UC San Diego 2026–27 General Catalog, departmental course listings and HDSI.
// Each prerequisite group is required; any one course in a group satisfies it.
// Aliases share one record so remote and cross-listed versions cannot earn duplicate credit.
const linear = ["MATH 18", "MATH 31AH"];
const linearWithLegacy = [...linear, "MATH 20F"];
const calculus = ["MATH 20C", "MATH 31BH"];
const probability = [
  "MATH 183",
  "ECON 120A",
  "MATH 180A",
  "ECE 109",
  "MAE 108",
  "MATH 186",
];
const miningProbability = [...probability, "MATH 180B", "MATH 181A", "CSE 103"];
const cseProbability = [...miningProbability, "COGS 118D"];
const algorithms = ["DSC 40B", "CSE 12"];
const practice = ["DSC 80", "CSE 15L", "CSE 29"];
const upper = "Requires upper-division standing.";
const consent =
  "Instructor consent can substitute for the listed prerequisites.";

function course(
  group,
  id,
  title,
  prerequisites = [],
  review = "",
  aliases = [],
  units = 4,
) {
  const requires = prerequisites.map((option) =>
    Array.isArray(option) ? option : [option],
  );
  return { id, title, units, group, requires, review, aliases };
}

export const COURSES = [
  course("Foundations", "DSC 10", "Principles of Data Science", [], "", [
    "DSC 10R",
  ]),
  course(
    "Foundations",
    "DSC 20",
    "Programming and Basic Data Structures for Data Science",
    ["DSC 10"],
    "",
    ["DSC 20R"],
  ),
  course(
    "Foundations",
    "DSC 30",
    "Data Structures and Algorithms for Data Science",
    ["DSC 20"],
    "",
    ["DSC 30R"],
  ),
  course(
    "Foundations",
    "DSC 40A",
    "Theoretical Foundations of Data Science I",
    ["DSC 10", calculus, linearWithLegacy],
    "",
    ["DSC 40AR"],
  ),
  course(
    "Foundations",
    "DSC 40B",
    "Theoretical Foundations of Data Science II",
    ["DSC 20", "DSC 40A"],
    "",
    ["DSC 40BR"],
  ),
  course(
    "Foundations",
    "DSC 80",
    "The Practice and Application of Data Science",
    ["DSC 30", "DSC 40A"],
    "",
    ["DSC 80R"],
  ),
  course("Foundations", "COGS 9", "Introduction to Data Science"),

  course(
    "Mathematics",
    "MATH 18",
    "Linear Algebra",
    [],
    "Check placement, qualifying AP Calculus credit, MATH 4C, 10A or 20A, or instructor consent.",
  ),
  course(
    "Mathematics",
    "MATH 20A",
    "Calculus for Science and Engineering I",
    [],
    "Check placement, qualifying AP credit, MATH 4C or MATH 10A.",
  ),
  course(
    "Mathematics",
    "MATH 20B",
    "Calculus for Science and Engineering II",
    [["MATH 20A", "MATH 10B", "MATH 10C"]],
    "Course route requires C− or better. AP Calculus AB 4–5 or BC 3 is an alternative to the course route.",
  ),
  course(
    "Mathematics",
    "MATH 20C",
    "Calculus and Analytic Geometry for Science and Engineering",
    ["MATH 20B"],
    "Course route requires C− or better. AP Calculus BC 4–5 is an alternative to MATH 20B.",
  ),
  course(
    "Mathematics",
    "MATH 31AH",
    "Honors Linear Algebra",
    [],
    "Check AP Calculus BC 5, grades of A or better in both MATH 20A and 20B, or instructor consent.",
  ),
  course(
    "Mathematics",
    "MATH 31BH",
    "Honors Multivariable Calculus",
    ["MATH 31AH"],
    "Requires B− or better in MATH 31AH or instructor consent.",
  ),

  course("Domain", "BILD 1", "The Cell"),
  course("Domain", "BILD 3", "Organismic and Evolutionary Biology"),
  course("Domain", "COGS 14A", "Introduction to Research Methods"),
  course("Domain", "COGS 14B", "Introduction to Statistical Analysis", [
    "COGS 14A",
  ]),
  course("Domain", "ECON 1", "Principles of Microeconomics"),
  course("Domain", "ECON 3", "Principles of Macroeconomics", ["ECON 1"]),
  course("Domain", "POLI 5", "Data Analytics for the Social Sciences", [], "", [
    "POLI 5D",
    "ECON 5",
    "ECON 5R",
    "POLI 5R",
    "POLI 5DR",
  ]),
  course("Domain", "POLI 30", "Political Inquiry", [], "", ["POLI 30D"]),
  course("Domain", "SOCI 60", "The Practice of Social Research"),
  course("Domain", "USP 4", "Introduction to Geographic Information Systems"),

  course(
    "Core",
    "DSC 100",
    "Introduction to Data Management",
    ["DSC 40B", "DSC 80"],
    upper +
      " HDSI accepts TEA requests after DSC 80 to waive the catalog’s DSC 40B prerequisite.",
  ),
  course(
    "Core",
    "DSC 102",
    "Systems for Scalable Analytics",
    ["DSC 100", "DSC 40B"],
    upper +
      " HDSI moves the DSC 40B check here for students who enter DSC 100 with a waiver.",
  ),
  course(
    "Core",
    "DSC 106",
    "Introduction to Data Visualization",
    ["DSC 80"],
    upper,
  ),
  course(
    "Core",
    "DSC 140A",
    "Probabilistic Modeling and Machine Learning",
    ["DSC 80", probability],
    upper,
  ),
  course("Core", "DSC 140B", "Representation Learning", [
    "DSC 80",
    probability,
  ]),
  course(
    "Core",
    "DSC 148",
    "Introduction to Data Mining",
    [algorithms, practice, miningProbability],
    "Credit overlaps with CSE 158 and 158R.",
  ),
  course("Core", "DSC 152", "Applied Statistical Data Analysis and Inference", [
    "DSC 80",
    [...probability, "SE 125"],
  ]),
  course(
    "Core",
    "MATH 183",
    "Statistical Methods",
    [calculus],
    consent + " Check credit restrictions if taking other probability courses.",
  ),
  course(
    "Core",
    "MATH 181A",
    "Introduction to Mathematical Statistics I",
    ["MATH 180A", linearWithLegacy, "MATH 20C"],
    consent,
  ),
  course(
    "Core",
    "MATH 189",
    "Exploratory Data Analysis and Inference",
    [
      linearWithLegacy,
      "MATH 20C",
      [...probability, "BENG 134", "CSE 103", "SE 125"],
    ],
    consent,
  ),
  course(
    "Core",
    "ECON 120A",
    "Econometrics A",
    ["ECON 1", [...calculus, "MATH 10C"]],
    "Check overlapping credit with other probability courses.",
  ),
  course(
    "Core",
    "CSE 150A",
    "Introduction to Artificial Intelligence: Probabilistic Reasoning and Decision-Making",
    [algorithms, practice, cseProbability, "MATH 20A", linear],
  ),
  course("Core", "CSE 151A", "Machine Learning: Learning Algorithms", [
    algorithms,
    practice,
    cseProbability,
    linear,
    calculus,
  ]),
  course(
    "Core",
    "CSE 158",
    "Recommender Systems and Web Mining",
    [algorithms, practice, [...cseProbability, "BENG 100", "BENG 134"]],
    "Credit overlaps with DSC 148.",
    ["CSE 158R"],
  ),

  course(
    "Capstone",
    "DSC 180A",
    "Data Science Project I",
    [
      "DSC 102",
      "DSC 106",
      ["MATH 189", "DSC 152"],
      [
        "DSC 140A",
        "CSE 150A",
        "DSC 140B",
        "CSE 151A",
        "DSC 148",
        "CSE 158",
        "COGS 188",
      ],
    ],
    upper +
      " HDSI normally offers the sequence in fall and winter. Check eligibility for a winter start.",
  ),
  course(
    "Capstone",
    "DSC 180B",
    "Data Science Project II",
    ["DSC 180A"],
    upper + " Continue in the section associated with your DSC 180A project.",
  ),

  course(
    "Electives",
    "DSC 104",
    "Beyond Relational Data Management",
    ["DSC 100"],
    upper,
  ),
  course(
    "Electives",
    "DSC 120",
    "Signal Processing for Data Analysis",
    [linear, calculus, "DSC 80"],
    upper,
  ),
  course(
    "Electives",
    "DSC 123A",
    "Optimization Methods for Data Science I",
    [calculus, linear],
    consent,
    ["MATH 173A"],
  ),
  course(
    "Electives",
    "DSC 123B",
    "Optimization Methods for Data Science II",
    ["DSC 123A"],
    consent,
    ["MATH 173B"],
  ),
  course(
    "Electives",
    "DSC 155",
    "Hidden Data in Random Matrices",
    ["MATH 180A", linear],
    "Credit overlaps with MATH 182.",
  ),
  course("Electives", "DSC 160", "Data Science and the Arts", ["DSC 80"]),
  course(
    "Electives",
    "DSC 161",
    "Text as Data",
    [["POLI 5", "POLI 30", "POLI 170A", "POLI 171"]],
    upper + " Credit overlaps with POLI 176.",
  ),
  course("Electives", "DSC 167", "Fairness and Algorithmic Decision-Making", [
    "DSC 80",
  ]),
  course("Electives", "DSC 170", "Spatial Data Science and Applications", [
    "DSC 80",
  ]),
  course(
    "Electives",
    "DSC 190",
    "Topics in Data Science",
    [],
    upper +
      " Confirm topic and department and instructor approval. This planner records one offering.",
  ),
  course("Electives", "COGS 108", "Data Science in Practice", [
    ["DSC 10", "CSE 11", "CSE 8A", "COGS 18", "MAE 8"],
  ]),
  course(
    "Electives",
    "COGS 118D",
    "Computational Modeling and Analysis of Human Behavior",
    [linear, probability],
    "Also requires an approved modeling course such as COGS 108, CSE 150A, CSE 151A, CSE 158 or DSC 148. Check the full COGS list.",
  ),
  course("Electives", "ECON 120B", "Econometrics B", [probability]),
  course(
    "Electives",
    "MATH 180A",
    "Introduction to Probability",
    [calculus],
    consent +
      " Check reduced credit when combined with ECON 120A, MATH 183 or MATH 186.",
  ),
  course(
    "Electives",
    "MATH 180B",
    "Introduction to Stochastic Processes I",
    ["MATH 20D", linearWithLegacy, "MATH 180A"],
    "Also requires MATH 109 or MATH 31CH, or instructor consent.",
  ),
  course(
    "Electives",
    "POLI 170A",
    "Applied Data Analysis for Political Science",
    ["POLI 30"],
    consent,
  ),
  course("Electives", "POLI 171", "Making Policy with Data", [
    "POLI 5",
    "POLI 30",
  ]),
  course(
    "Electives",
    "PHIL 174",
    "Data Ethics",
    [],
    "Requires upper-division standing or instructor consent.",
  ),

  // Additional courses can satisfy prerequisites without filling major requirement slots.
  course(
    "Supporting",
    "BENG 100",
    "Introduction to Probability and Statistics for Bioengineers",
    [linear, calculus],
    "Bioengineering majors or department consent.",
  ),
  course(
    "Supporting",
    "BENG 134",
    "Measurements, Statistics, and Probability",
    ["MATH 20D", linear, "BENG 100"],
    "Department consent can substitute for BENG 100.",
  ),
  course("Supporting", "COGS 18", "Introduction to Python"),
  course(
    "Supporting",
    "COGS 188",
    "Artificial Intelligence Algorithms",
    [],
    "Check completion of COGS 109, 118A or 118B.",
  ),
  course(
    "Supporting",
    "CSE 8A",
    "Introduction to Programming and Computational Problem-Solving I",
  ),
  course(
    "Supporting",
    "CSE 11",
    "Introduction to Programming and Computational Problem-Solving: Accelerated Pace",
  ),
  course(
    "Supporting",
    "CSE 12",
    "Basic Data Structures and Object-Oriented Design",
    [],
    "Check completion of CSE 8B or CSE 11.",
  ),
  course(
    "Supporting",
    "CSE 15L",
    "Software Tools and Techniques Laboratory",
    [],
    "Check completion of CSE 8B, CSE 11, CSE 12 or DSC 30.",
    [],
    2,
  ),
  course(
    "Supporting",
    "CSE 29",
    "Systems Programming and Software Tools",
    [],
    "Check completion of CSE 11, CSE 8B or ECE 15.",
  ),
  course(
    "Supporting",
    "CSE 103",
    "A Practical Introduction to Probability and Statistics",
    ["MATH 20B"],
    "Also check CSE 21, MATH 154, 158, 184 or 188, and major enrollment priority.",
  ),
  course("Supporting", "ECE 109", "Engineering Probability and Statistics", [
    "MATH 20A",
    "MATH 20B",
    calculus,
  ]),
  course(
    "Supporting",
    "MAE 8",
    "MATLAB Programming for Engineering Analysis",
    ["MATH 20A", "MATH 20B"],
    consent,
  ),
  course(
    "Supporting",
    "MAE 108",
    "Probability and Statistical Methods for Engineering",
    [["MATH 18", "MATH 20F"]],
  ),
  course(
    "Supporting",
    "MATH 10B",
    "Calculus II",
    [],
    "Check MATH 10A, MATH 20A or qualifying AP Calculus credit.",
  ),
  course(
    "Supporting",
    "MATH 10C",
    "Calculus III",
    [],
    "Check MATH 10A, MATH 20A or qualifying AP Calculus credit.",
  ),
  course(
    "Supporting",
    "MATH 20D",
    "Introduction to Differential Equations",
    [calculus, linear],
    "Check minimum grades or instructor consent.",
  ),
  course(
    "Supporting",
    "MATH 20F",
    "Legacy Linear Algebra",
    [],
    "Use for previously awarded credit. Verify how it appears on your degree audit.",
  ),
  course(
    "Supporting",
    "MATH 186",
    "Probability and Statistics for Bioinformatics",
    [calculus],
    consent,
  ),
  course(
    "Supporting",
    "SE 125",
    "Statistics, Probability and Reliability",
    [linear, "MATH 20D"],
    "Enrollment is restricted to designated structural engineering majors.",
  ),
];
