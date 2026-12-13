export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName: "shield-check" | "bot" | "wrench" | "code-2" | "git-branch";
  items: string[];
}

export interface QaKeyItem {
  id: string;
  name: string;
  shortLabel: string;
  legend: string;
  category: string;
  summary: string;
  usage: string;
  keyCode: string;
}

export const qaKeyboardKeys: QaKeyItem[] = [
  {
    id: "playwright",
    name: "Playwright",
    shortLabel: "Playwright",
    legend: "Q",
    category: "Test Automation",
    keyCode: "K-01",
    summary:
      "My primary E2E automation framework at Gritstone Technologies for production web regression.",
    usage:
      "I built 40+ Playwright automation scripts integrated with the MCP Server across Espacia (HR Portal) and Espace (Employee Portal), cutting manual regression time by 35%.",
  },
  {
    id: "selenium",
    name: "Selenium WebDriver",
    shortLabel: "Selenium",
    legend: "W",
    category: "Test Automation",
    keyCode: "K-02",
    summary:
      "Where I first learned browser UI automation during my Software Tester internship at Luminar Technolab.",
    usage:
      "I practiced element locators, waits, and cross-browser scripts with Selenium WebDriver to automate repetitive web checks and speed up regression runs.",
  },
  {
    id: "testng",
    name: "TestNG",
    shortLabel: "TestNG",
    legend: "E",
    category: "Test Automation",
    keyCode: "K-03",
    summary:
      "Used alongside Selenium WebDriver and Java to structure and organize my automation test suites.",
    usage:
      "I learned to configure annotations, assertions, test grouping, and execution sequencing so automated Selenium runs produce clean pass/fail reports.",
  },
  {
    id: "appium",
    name: "Appium",
    shortLabel: "Appium",
    legend: "R",
    category: "Mobile Automation",
    keyCode: "K-04",
    summary:
      "Applied in cross-platform mobile QA while testing the HRMS Mobile Application.",
    usage:
      "I worked with Appium alongside structured manual mobile testing to validate core employee journeys across mobile builds before sprint releases.",
  },
  {
    id: "mcp-server",
    name: "MCP Server",
    shortLabel: "MCP",
    legend: "T",
    category: "AI-Assisted QA",
    keyCode: "K-05",
    summary:
      "Integrated directly into my Playwright workflow to accelerate script authoring and selector inspection.",
    usage:
      "I combined the MCP Server with Playwright to inspect live DOM states, find resilient selectors faster, and scale our HRMS suite to 40+ automated tests.",
  },
  {
    id: "azure-devops",
    name: "Azure DevOps",
    shortLabel: "Azure",
    legend: "Y",
    category: "QA & DevOps",
    keyCode: "K-06",
    summary:
      "My daily platform for Agile sprint planning, test execution tracking, and release sign-offs.",
    usage:
      "I use Azure DevOps in every sprint to manage test cycles, track defects, and collaborate closely with developers and business analysts on timely fixes.",
  },
  {
    id: "jira",
    name: "Jira",
    shortLabel: "Jira",
    legend: "U",
    category: "Defect Tracking",
    keyCode: "K-07",
    summary:
      "Learned structured bug reporting and defect life-cycle management in Jira during my QA internship.",
    usage:
      "I logged reproducible defects with clear reproduction steps, severity, and test evidence, tracking issues from initial triage through final verification.",
  },
  {
    id: "postman",
    name: "Postman",
    shortLabel: "Postman",
    legend: "I",
    category: "API Testing",
    keyCode: "K-08",
    summary:
      "Learned REST API validation with Postman during my Luminar Technolab internship and backend checks.",
    usage:
      "I tested API endpoints, request payloads, status codes, and response contracts in Postman to catch backend data issues prior to UI testing.",
  },
  {
    id: "jmeter",
    name: "JMeter",
    shortLabel: "JMeter",
    legend: "O",
    category: "Performance Testing",
    keyCode: "K-09",
    summary:
      "Learned performance and load testing fundamentals with Apache JMeter during my QA internship.",
    usage:
      "I set up test plans with thread groups and listeners to run baseline load tests and evaluate web endpoint response times under concurrent traffic.",
  },
  {
    id: "java",
    name: "Java",
    shortLabel: "Java",
    legend: "P",
    category: "Programming",
    keyCode: "K-10",
    summary:
      "Core OOP language I learned in B.Tech CSE and applied in Selenium WebDriver & TestNG automation.",
    usage:
      "I used Java to build structured browser automation scripts, reusable test helpers, and clean TestNG assertions during my QA training and practice.",
  },
  {
    id: "sql",
    name: "SQL",
    shortLabel: "SQL",
    legend: "A",
    category: "Database Validation",
    keyCode: "K-11",
    summary:
      "Learned relational querying in my CSE degree and used it to validate backend data persistence.",
    usage:
      "I write SQL queries to verify that actions triggered in the UI or API are stored accurately and consistently in relational database tables.",
  },
  {
    id: "python",
    name: "Python",
    shortLabel: "Python",
    legend: "S",
    category: "Programming",
    keyCode: "K-12",
    summary:
      "Used for backend integrations and scripting starting from my B.Tech engineering projects.",
    usage:
      "I used Python in the AutoLib smart library system and coursework to connect application workflows, cloud databases, and hardware-side logic.",
  },
  {
    id: "javascript",
    name: "JavaScript",
    shortLabel: "JS",
    legend: "D",
    category: "Programming",
    keyCode: "K-13",
    summary:
      "Powers both my Playwright automation scripts at work and interactive frontend projects.",
    usage:
      "I write asynchronous Playwright E2E scripts in JavaScript daily and previously built the SunExp route-sunlight web application with it.",
  },
  {
    id: "c",
    name: "C",
    shortLabel: "C",
    legend: "F",
    category: "Programming",
    keyCode: "K-14",
    summary:
      "My first programming language, learned during B.Tech Computer Science & Engineering.",
    usage:
      "Learning C gave me a solid grounding in algorithms, control flow, and low-level debugging that still sharpens how I investigate software defects.",
  },
  {
    id: "git",
    name: "Git",
    shortLabel: "Git",
    legend: "G",
    category: "Version Control",
    keyCode: "K-15",
    summary:
      "Used across my SDET work and projects to manage branches and keep test suites cleanly versioned.",
    usage:
      "I use Git daily for feature-branch workflows, clean commits, and syncing Playwright automation updates with ongoing sprint releases.",
  },
  {
    id: "github",
    name: "GitHub",
    shortLabel: "GitHub",
    legend: "H",
    category: "Version Control",
    keyCode: "K-16",
    summary:
      "Where I host, maintain, and collaborate on my software projects and test automation code.",
    usage:
      "I manage repositories—including SunExp, AutoLib, and this portfolio—on GitHub using pull requests and structured version control.",
  },
  {
    id: "manual-testing",
    name: "Manual Testing",
    shortLabel: "Manual",
    legend: "Z",
    category: "Testing Discipline",
    keyCode: "D-01",
    summary:
      "The core foundation of my QA work—practiced across production HRMS builds and Book Cart.",
    usage:
      "I design and execute detailed test cases covering functional, usability, compatibility, and security checks across Espacia, Espace, Mobile App, and Book Cart.",
  },
  {
    id: "automation-testing",
    name: "Automation Testing",
    shortLabel: "Auto QA",
    legend: "X",
    category: "Testing Discipline",
    keyCode: "D-02",
    summary:
      "My primary focus as an SDET: turning repetitive checks into fast, dependable test suites.",
    usage:
      "I built 40+ Playwright scripts with the MCP Server in production and Selenium WebDriver suites during my internship, cutting manual regression time by 35%.",
  },
  {
    id: "api-testing",
    name: "API Testing",
    shortLabel: "API",
    legend: "C",
    category: "Testing Discipline",
    keyCode: "D-03",
    summary:
      "Learned and practiced to catch backend contract issues early before they reach the UI.",
    usage:
      "Using Postman, I test REST endpoints, request headers, status codes, and response schemas to verify service reliability prior to regression cycles.",
  },
  {
    id: "regression-testing",
    name: "Regression Testing",
    shortLabel: "Regress",
    legend: "V",
    category: "Testing Discipline",
    keyCode: "D-04",
    summary:
      "Executed every sprint so new HRMS features and fixes never break existing workflows.",
    usage:
      "I maintain structured regression suites and 40+ automated Playwright scripts across web and mobile builds, reducing manual regression effort by 35%.",
  },
  {
    id: "functional-testing",
    name: "Functional Testing",
    shortLabel: "Func",
    legend: "B",
    category: "Testing Discipline",
    keyCode: "D-05",
    summary:
      "Practiced across web and mobile releases to verify every flow against business requirements.",
    usage:
      "I validated end-to-end journeys across HR/employee portals as well as Book Cart's registration, login, search, cart, and checkout features.",
  },
  {
    id: "smoke-testing",
    name: "Smoke Testing",
    shortLabel: "Smoke",
    legend: "N",
    category: "Testing Discipline",
    keyCode: "D-06",
    summary:
      "My first verification gate on new sprint builds to confirm core paths work before deeper QA.",
    usage:
      "I run rapid smoke checks on fresh Espacia, Espace, and Mobile builds so unstable deployments are flagged early without wasting full QA cycles.",
  },
  {
    id: "sanity-testing",
    name: "Sanity Testing",
    shortLabel: "Sanity",
    legend: "M",
    category: "Testing Discipline",
    keyCode: "D-07",
    summary:
      "Focused re-testing after bug fixes to confirm affected modules are stable for release.",
    usage:
      "After developers push fixes in Azure DevOps or Jira, I run targeted sanity checks alongside devs and business analysts to sign off on releases.",
  },
];

export const skillCategories: SkillCategory[] = [
  {
    id: "testing",
    title: "Testing Methodologies",
    subtitle: "Structured verification across the full STLC",
    iconName: "shield-check",
    items: [
      "Manual Testing",
      "Automation Testing",
      "API Testing",
      "Regression Testing",
      "Functional Testing",
      "Smoke Testing",
      "Sanity Testing",
    ],
  },
  {
    id: "automation",
    title: "Test Automation",
    subtitle: "Web and cross-platform mobile test frameworks",
    iconName: "bot",
    items: ["Playwright", "Selenium WebDriver", "TestNG", "Appium"],
  },
  {
    id: "tools",
    title: "QA & DevOps Tools",
    subtitle: "Defect tracking, API inspection, and load testing",
    iconName: "wrench",
    items: ["Azure DevOps", "Jira", "Postman", "JMeter"],
  },
  {
    id: "programming",
    title: "Programming & Data",
    subtitle: "Scripting, test harnesses, and database validation",
    iconName: "code-2",
    items: ["Java", "SQL", "Python", "C", "JavaScript"],
  },
  {
    id: "vcs",
    title: "Version Control",
    subtitle: "Branch workflows and collaborative code review",
    iconName: "git-branch",
    items: ["Git", "GitHub"],
  },
];
