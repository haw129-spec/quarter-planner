// First-year entrants in 2026–27. Course identifiers follow the UCSD General
// Catalog. Each college links to its complete list of approved alternatives.
function course(
  id,
  title,
  units = 4,
  requires = [],
  review = "",
  aliases = [],
) {
  return { id, title, units, group: "College GE", requires, review, aliases };
}

const revelleWriting =
  "Revelle students only. Satisfy the Entry Level Writing Requirement and take this course for a letter grade.";
const warrenWriting =
  "Warren students take this course at UC San Diego for a letter grade.";
const marshallWriting =
  "Marshall students take the DOC sequence at UC San Diego for a letter grade.";

const historyStanding =
  "Check upper-division standing, a completed HILD course or equivalent, or an accepted college writing course.";

export const WEST_COURSES = [
  course("HILD 2A", "United States", 4),
  course("HILD 2B", "United States", 4),
  course("HIEU 102", "Roman History", 4, [], historyStanding),
  course(
    "HIEU 103",
    "Decline and Fall of the Roman Empire",
    4,
    [],
    historyStanding,
  ),
  course("HIEU 104", "Byzantine Empire", 4, [], historyStanding),
  course(
    "EDS 135",
    "Working with Newcomer Communities in San Diego",
    6,
    [],
    "Requires department approval and fieldwork. Marshall’s public-service route accepts this standalone practicum for significant writing.",
  ),
  course(
    "HUM 1",
    "The Ancient Mediterranean World",
    6,
    [],
    revelleWriting + " Normally taken in winter.",
  ),
  course(
    "HUM 2",
    "Rome and the Medieval World",
    6,
    [],
    revelleWriting + " Normally taken in spring.",
  ),
  course(
    "HUM 3",
    "Renaissance, Reformation, and Early Modern Europe",
    4,
    [["HUM 1", "HUM 2"]],
    "Revelle students only. Usually taken in fall after HUM 1 and 2. Global Seminar enrollment has separate requirements.",
    ["HUM 3R", "HUM 3GS"],
  ),
  course(
    "HUM 4",
    "Enlightenment, Romanticism, Revolution",
    4,
    [],
    revelleWriting +
      " Normally taken in winter. Global Seminar admission is separate.",
    ["HUM 4R", "HUM 4GS"],
  ),
  course(
    "HUM 5",
    "Modern Culture (1848–present)",
    4,
    [],
    revelleWriting +
      " Normally taken in spring. Global Seminar admission is separate.",
    ["HUM 5R", "HUM 5GS"],
  ),
  course(
    "MCWP 40",
    "Critical Writing",
    4,
    [],
    "Satisfy the Entry Level Writing Requirement. Take Muir writing courses in order for letter grades.",
    ["MCWP 40R", "MCWP 40C", "MCWP 40CR"],
  ),
  course(
    "MCWP 50",
    "Critical Writing",
    4,
    [["MCWP 40"]],
    "The first-year route follows MCWP 40 or its approved variants.",
    ["MCWP 50R"],
  ),
  course(
    "DOC 1",
    "Dimensions of Culture: Diversity",
    4,
    [],
    marshallWriting +
      " Fall. Satisfy entry-level writing or enroll concurrently in AWP 3.",
  ),
  course(
    "DOC 2",
    "Dimensions of Culture: Justice",
    6,
    [["DOC 1"]],
    marshallWriting +
      " Winter. Entry-level writing clearance and department approval required.",
  ),
  course(
    "DOC 3",
    "Dimensions of Culture: Imagination",
    6,
    [["DOC 2"]],
    marshallWriting + " Spring. Entry-level writing clearance required.",
  ),
  course(
    "WCWP 10A",
    "The Writing Course A",
    4,
    [],
    warrenWriting + " Satisfy the Entry Level Writing Requirement first.",
  ),
  course("WCWP 10B", "The Writing Course B", 4, [["WCWP 10A"]], warrenWriting),
  course(
    "PHIL 27",
    "Ethics and Society",
    4,
    [["WCWP 10A"], ["WCWP 10B"]],
    "Warren students complete both Warren Writing courses first. Other college writing sequences may qualify for enrollment through the department.",
    ["POLI 27"],
  ),
  course(
    "PHIL 28",
    "Ethics and Society II",
    4,
    [["PHIL 27"]],
    "Warren accepts PHIL or POLI for each step of the ethics sequence.",
    ["POLI 28"],
  ),
  course(
    "CHEM 11",
    "The Periodic Table",
    4,
    [],
    "Intended for nonscience majors. CHEM 4 and CHEM 11 have overlapping credit.",
  ),
  course("PHIL 10", "Introduction to Logic"),
  course("SIO 1", "The Planets"),
  course("MUS 4", "Introduction to Western Music"),
  course("MUS 5", "Sound in Time"),
  course("MUS 6", "Electronic Music"),
  course(
    "HILD 7B",
    "Race and Ethnicity in the United States",
    4,
    [],
    "The 7B course focuses on Asian American and white ethnic groups.",
  ),
  course(
    "HILD 7C",
    "Race and Ethnicity in the United States",
    4,
    [],
    "The 7C course focuses on Mexican American history.",
  ),
  course(
    "ETHN 1",
    "Introduction to Ethnic Studies: Land and Labor",
    4,
    [],
    "",
    ["ETHN 1R"],
  ),
  course(
    "ETHN 2",
    "Introduction to Ethnic Studies: Circulations of Difference",
    4,
    [],
    "",
    ["ETHN 2R"],
  ),
  course(
    "ETHN 3",
    "Introduction to Ethnic Studies: Making Culture",
    4,
    [],
    "",
    ["ETHN 3R"],
  ),
];

function area(id, label, need, options, detail, suggestions = []) {
  return { id, label, need, options, detail, suggestions };
}
function required(id, label, detail) {
  return area(id.toLowerCase().replaceAll(" ", "-"), label, 1, [id], detail);
}
const music = ["MUS 4", "MUS 5", "MUS 6"];
const history = ["HILD 7A", "HILD 7B", "HILD 7C"];
const ethnicStudies = ["ETHN 1", "ETHN 2", "ETHN 3"];
const biology = ["BILD 1", "BILD 3"];
const advancedMath = [
  "MATH 20A",
  "MATH 20B",
  "MATH 20C",
  "MATH 180A",
  "MATH 181A",
];

export const WEST = {
  revelle: {
    name: "Revelle College",
    source: "https://revelle.ucsd.edu/academics/general-education/index.html",
    sources: [
      "https://revelle.ucsd.edu/_files/academics/rev-grad-req-nfrs-2026.pdf",
      "https://catalog.ucsd.edu/courses/HUM.html",
    ],
    notes:
      "The first-year path includes five humanities courses, three mathematics courses and five sciences. Humanities, math and social science require letter grades. Check the college guide for alternative courses and exam credit.",
    areas: [
      required("HUM 1", "Humanities 1", "Usually winter of the first year."),
      required("HUM 2", "Humanities 2", "Usually spring of the first year."),
      required("HUM 3", "Humanities 3", "Usually fall of the second year."),
      required("HUM 4", "Humanities 4", "Usually winter of the second year."),
      required("HUM 5", "Humanities 5", "Usually spring of the second year."),
      area(
        "calculus",
        "Calculus",
        1,
        ["MATH 20A", "MATH 10A"],
        "Choose one approved first-quarter calculus course.",
      ),
      area(
        "math",
        "Additional mathematics",
        2,
        ["MATH 20B", "MATH 20C", "MATH 18", "DSC 10", "PHIL 10"],
        "Choose two different approved options. The college also accepts 10-series calculus, honors linear algebra and selected statistics credit. Its list identifies equivalent options.",
      ),
      area(
        "biology",
        "Biology",
        1,
        biology,
        "Choose one course from Revelle’s biology list.",
      ),
      area(
        "chemistry",
        "Chemistry",
        1,
        ["CHEM 11"],
        "Choose one course from Revelle’s chemistry list.",
      ),
      area(
        "physics",
        "Physics",
        1,
        ["ASTR 1"],
        "Choose an approved astronomy or physics course.",
      ),
      area(
        "extra-sciences",
        "Additional natural sciences",
        2,
        ["SIO 1", ...biology, "ASTR 1", "CHEM 11"],
        "Two further approved sciences. Each course can fill one Revelle science slot.",
      ),
      area(
        "social-science",
        "Social science",
        2,
        [
          "ECON 1",
          "ECON 3",
          "SOCI 60",
          "USP 4",
          "POLI 30",
          "COGS 9",
          "COGS 14A",
          ...ethnicStudies,
          ...history,
          "AAS 10",
          "SOCI 1",
        ],
        "Two approved four-unit courses. Upper-division major courses cannot overlap here.",
      ),
      area(
        "fine-art",
        "Fine arts",
        1,
        [...music, "VIS 1", "VIS 2"],
        "Take a two- to four-unit approved course. Upper-division major courses cannot overlap here.",
      ),
      area(
        "language",
        "Language proficiency",
        1,
        ["JAPN 20A"],
        "Demonstrate fourth-quarter intermediate proficiency in a language other than English through an accepted course, exam, or approved proficiency documentation.",
      ),
    ],
  },
  muir: {
    name: "John Muir College",
    source: "https://muir.ucsd.edu/academics/degree.html",
    sources: [
      "https://muir.ucsd.edu/academics/ge-information/ge-themes.html",
      "https://catalog.ucsd.edu/courses/MCWP.html",
    ],
    notes:
      "Choose one three-course theme per area. Up to three courses may overlap with the major across all Muir GEs. The automatic matches below illustrate four compatible themes. Muir’s approved list has additional paths.",
    areas: [
      required(
        "MCWP 40",
        "Critical writing I",
        "MCWP 40, 40C, 40R or 40CR. Take for a letter grade.",
      ),
      required(
        "MCWP 50",
        "Critical writing II",
        "MCWP 50 or 50R follows the first writing course.",
      ),
      area(
        "math-science",
        "Math or natural sciences",
        3,
        [
          "DSC 10",
          "MATH 20A",
          "MATH 20B",
          "MATH 20C",
          "MATH 18",
          "COGS 14A",
          "COGS 14B",
          "SOCI 60",
          "POLI 30",
        ],
        "Matches use the Math & Statistics theme. Other routes include Biological Sciences, Computing and Logic, or Physical Sciences. Keep all three courses in one theme.",
      ),
      area(
        "social",
        "Social sciences",
        3,
        [...ethnicStudies, "AAS 10", "SOCI 1"],
        "These courses share the Culture, Society, & Social Justice theme. Other approved social science themes are also available.",
      ),
      area(
        "choice-a",
        "First arts, humanities or language area",
        3,
        music,
        "The example uses the Music theme in Fine Arts. Choose any approved theme in one of the three areas.",
      ),
      area(
        "choice-b",
        "Second arts, humanities or language area",
        3,
        history,
        "The example uses Historical Narratives in Humanities. Choose a different area from your first. A language route requires three approved courses in the same language.",
      ),
    ],
  },
  marshall: {
    name: "Thurgood Marshall College",
    source: "https://marshall.ucsd.edu/academics/first-year-ge.html",
    sources: [
      "https://catalog.ucsd.edu/courses/DOC.html",
      "https://marshall.ucsd.edu/_files/academics/sigwriting.pdf",
      "https://marshall.ucsd.edu/academics/academic-opportunities/index.html",
      "https://stark.ucsd.edu/public/tmc_breadth/",
    ],
    notes:
      "Complete DOC at UCSD in the first two years. Marshall classifies Business Economics (EN30) as Social Science for disciplinary breadth. History is an eligible department. Use distinct breadth courses outside your major requirements and check the college’s significant-writing list.",
    areas: [
      required("DOC 1", "Dimensions of Culture I", "Fall. Four units."),
      required("DOC 2", "Dimensions of Culture II", "Winter. Six units."),
      required("DOC 3", "Dimensions of Culture III", "Spring. Six units."),
      area("biology", "Biology", 1, biology, "One approved biology course."),
      area(
        "chemistry",
        "Chemistry",
        1,
        ["CHEM 11"],
        "One approved chemistry course.",
      ),
      area(
        "physics",
        "Physics",
        1,
        ["ASTR 1", "SIO 1"],
        "One approved course in physics, astronomy, or a listed Earth science.",
      ),
      area(
        "math-stat",
        "Math, advanced or introductory statistics",
        1,
        ["COGS 14A", "POLI 30", "SOCI 60", ...advancedMath],
        "Two math/advanced statistics courses work. Alternatives pair math with introductory statistics or programming, or pair introductory statistics with programming.",
      ),
      area(
        "math-logic",
        "Math, advanced statistics or programming",
        1,
        ["COGS 18", "CSE 11", "CSE 8A", "PHIL 10", ...advancedMath],
        "Use a different course for this half of the math, statistics and logic requirement.",
      ),
      area(
        "humanities",
        "Humanities and cultural studies",
        2,
        [...ethnicStudies, ...history, "AAS 10"],
        "Select two courses from Marshall’s approved list.",
      ),
      area(
        "arts",
        "Fine arts",
        1,
        [...music, "VIS 1", "VIS 2"],
        "Select an approved music, theatre, dance or visual arts course.",
      ),
      area(
        "breadth",
        "Disciplinary breadth",
        2,
        [],
        "Two four-unit breadth courses outside your major field, in addition to the two upper-division courses below. Check your major’s approved departments. Breadth cannot overlap the major. HILD 2A and 2B are examples to check if History is outside your discipline.",
        ["HILD 2A", "HILD 2B"],
      ),
      area(
        "ud-breadth",
        "Upper-division disciplinary breadth",
        1,
        [],
        "Choose a four-unit upper-division course from an eligible department. Check the History suggestions against Marshall’s breadth lookup for your declared major.",
        ["HIEU 102", "HIEU 103", "HIEU 104"],
      ),
      area(
        "ud-writing",
        "Upper-division breadth with significant writing",
        1,
        ["EDS 135"],
        "EDS 135 can fill one breadth slot through Marshall’s public-service option across major disciplines. It requires department approval and must be separate from a single major’s coursework. The listed History alternatives require confirmation that History is outside your major discipline.",
        ["HIEU 102", "HIEU 103", "HIEU 104"],
      ),
    ],
  },
  warren: {
    name: "Earl Warren College",
    source: "https://warren.ucsd.edu/academics/general-education/index.html",
    sources: [
      "https://warren.ucsd.edu/academics/general-education/programs-of-concentration.html",
      "https://catalog.ucsd.edu/archive/2026-27/courses/WARR.html",
      "https://blink.ucsd.edu/instructors/academic-info/majors/major-codes.html",
    ],
    notes:
      "Warren places Data Science in natural sciences/math and the Economics department in social sciences. UCSD lists Business Economics (ECON-BS-003) under Economics, so its example uses Humanities and Scripps Oceanography. Confirm both programs with Warren Advising. Business Data Science students should also confirm their major discipline.",
    areas: [
      required(
        "WCWP 10A",
        "Warren Writing A",
        "Take at UCSD for a letter grade after entry-level writing clearance.",
      ),
      required("WCWP 10B", "Warren Writing B", "Take at UCSD after WCWP 10A."),
      required(
        "PHIL 27",
        "Ethics and Society I",
        "PHIL 27 or POLI 27 follows Warren Writing. Take for a letter grade at UCSD.",
      ),
      required(
        "PHIL 28",
        "Ethics and Society II",
        "PHIL 28 or POLI 28. Ethics courses cannot also fill another Warren GE.",
      ),
      area(
        "formal-skills",
        "Formal skills",
        2,
        [
          "MATH 20A",
          "MATH 20B",
          "POLI 30",
          "SOCI 60",
          "COGS 14A",
          "COGS 14B",
          "CSE 11",
          "PHIL 10",
        ],
        "Two approved courses in calculus, programming, statistics or symbolic logic. Formal skills may overlap applicable major or GE requirements.",
      ),
      area(
        "pofc-1",
        "First program of concentration",
        3,
        [],
        "One possible program is Humanities. These four-unit Music and History courses are eligible candidates if you declare it. Take at least two courses per program at UCSD.",
        [...music, "HILD 2A", "HILD 2B"],
      ),
      area(
        "pofc-ud-1",
        "First program · upper division",
        3,
        [],
        "For a declared Humanities program, these three upper-division History courses complete a six-course example with MUS 4, 5 and 6. Upper-division courses used in a major or minor cannot also count here.",
        ["HIEU 102", "HIEU 103", "HIEU 104"],
      ),
      area(
        "pofc-2",
        "Second program of concentration",
        6,
        [],
        "Choose a six-course program in the remaining discipline. For example, Data Science students can explore Sociology. Economics and Business Economics students can explore Scripps Oceanography. Most programs need three upper-division courses. Scripps' approved route uses six four-unit lower-division SIO courses. Confirm your program, its specific course rules, UCSD residency, and overlap with Warren Advising.",
      ),
    ],
  },
};
