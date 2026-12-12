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
      "Primary end-to-end web automation framework used in production QA workflows at Gritstone Technologies.",
    usage:
      "Built 40+ Playwright automation scripts paired with the MCP Server across the Espacia HR Portal and Espace Employee Portal, cutting manual regression testing time by 35%.",
  },
  {
    id: "selenium",
    name: "Selenium WebDriver",
    shortLabel: "Selenium",
    legend: "W",
    category: "Test Automation",
    keyCode: "K-02",
    summary:
      "Cross-browser UI automation framework for functional and regression verification of web applications.",
    usage:
      "Developed Selenium WebDriver scripts during the Luminar Technolab QA internship to automate repetitive browser checks and improve regression efficiency.",
  },
  {
    id: "testng",
    name: "TestNG",
    shortLabel: "TestNG",
    legend: "E",
    category: "Test Automation",
    keyCode: "K-03",
    summary:
      "Structured test runner and assertion framework for organizing Java-based automation suites.",
    usage:
      "Used with Selenium WebDriver for test grouping, parameterization, execution ordering, and structured pass/fail reporting.",
  },
  {
    id: "appium",
    name: "Appium",
    shortLabel: "Appium",
    legend: "R",
    category: "Mobile Automation",
    keyCode: "K-04",
    summary:
      "Cross-platform mobile test automation framework for Android and iOS application testing.",
    usage:
      "Applied alongside manual mobile QA for validating the cross-platform HRMS Mobile Application across core user journeys.",
  },
  {
    id: "mcp-server",
    name: "MCP Server",
    shortLabel: "MCP",
    legend: "T",
    category: "AI-Assisted QA",
    keyCode: "K-05",
    summary:
      "Model Context Protocol tooling integrated directly into Playwright test authoring and browser inspection.",
    usage:
      "Combined with Playwright to accelerate selector discovery, script authoring, and coverage expansion across 40+ automated HRMS regression tests.",
  },
  {
    id: "azure-devops",
    name: "Azure DevOps",
    shortLabel: "Azure",
    legend: "Y",
    category: "QA & DevOps",
    keyCode: "K-06",
    summary:
      "Agile sprint planning, work item tracking, and test management platform for engineering collaboration.",
    usage:
      "Used daily in Agile sprints to track test execution cycles, release validation, and defect resolution with developers and business analysts.",
  },
  {
    id: "jira",
    name: "Jira",
    shortLabel: "Jira",
    legend: "U",
    category: "Defect Tracking",
    keyCode: "K-07",
    summary:
      "Issue and defect lifecycle management tool for clear bug triage and sprint visibility.",
    usage:
      "Logged reproducible defects with steps, severity, and verification evidence from manual, API, and regression test runs.",
  },
  {
    id: "postman",
    name: "Postman",
    shortLabel: "Postman",
    legend: "I",
    category: "API Testing",
    keyCode: "K-08",
    summary:
      "REST API client for inspecting endpoints, request payloads, status codes, and response contracts.",
    usage:
      "Executed functional REST API test suites and verified backend data integrity prior to UI integration.",
  },
  {
    id: "jmeter",
    name: "JMeter",
    shortLabel: "JMeter",
    legend: "O",
    category: "Performance Testing",
    keyCode: "K-09",
    summary:
      "Apache JMeter load and performance testing tool for measuring endpoint responsiveness under concurrent load.",
    usage:
      "Configured and ran baseline performance test plans to evaluate response times and stability on web endpoints.",
  },
  {
    id: "java",
    name: "Java",
    shortLabel: "Java",
    legend: "P",
    category: "Programming",
    keyCode: "K-10",
    summary:
      "Object-oriented programming language powering Selenium WebDriver and TestNG automation suites.",
    usage:
      "Used to author maintainable page-object test scripts, assertions, and reusable QA utilities.",
  },
  {
    id: "sql",
    name: "SQL",
    shortLabel: "SQL",
    legend: "A",
    category: "Database Validation",
    keyCode: "K-11",
    summary:
      "Structured query language for verifying backend persistence, records, and data consistency.",
    usage:
      "Queried relational tables to cross-check UI/API mutations against stored database state during testing.",
  },
  {
    id: "python",
    name: "Python",
    shortLabel: "Python",
    legend: "S",
    category: "Programming",
    keyCode: "K-12",
    summary:
      "General-purpose scripting language used across backend integrations, tooling, and automation tasks.",
    usage:
      "Applied in software engineering coursework and the AutoLib smart library management system.",
  },
  {
    id: "javascript",
    name: "JavaScript",
    shortLabel: "JS",
    legend: "D",
    category: "Programming",
    keyCode: "K-13",
    summary:
      "Web scripting language used for Playwright test automation and interactive frontend development.",
    usage:
      "Powers modern Playwright end-to-end test scripts as well as frontend applications like SunExp.",
  },
  {
    id: "c",
    name: "C",
    shortLabel: "C",
    legend: "F",
    category: "Programming",
    keyCode: "K-14",
    summary:
      "Foundational systems programming language from B.Tech Computer Science and Engineering.",
    usage:
      "Built core algorithmic and memory-level programming fundamentals during undergraduate engineering.",
  },
  {
    id: "git",
    name: "Git",
    shortLabel: "Git",
    legend: "G",
    category: "Version Control",
    keyCode: "K-15",
    summary:
      "Distributed version control system for managing test automation branches and commit history.",
    usage:
      "Used for clean feature-branch workflows, pull-request reviews, and maintaining automation script versions.",
  },
  {
    id: "github",
    name: "GitHub",
    shortLabel: "GitHub",
    legend: "H",
    category: "Version Control",
    keyCode: "K-16",
    summary:
      "Collaborative code hosting platform for repositories, reviews, and project versioning.",
    usage:
      "Hosts project source code, test automation scripts, and collaborative development workflows.",
  },
  {
    id: "manual-testing",
    name: "Manual Testing",
    shortLabel: "Manual",
    legend: "Z",
    category: "Testing Discipline",
    keyCode: "D-01",
    summary:
      "Structured exploratory and test-case-driven verification across UI, usability, compatibility, and security.",
    usage:
      "Designed and executed detailed test cases across Espacia HRMS, Espace Employee Portal, Mobile App, and Book Cart.",
  },
  {
    id: "automation-testing",
    name: "Automation Testing",
    shortLabel: "Auto QA",
    legend: "X",
    category: "Testing Discipline",
    keyCode: "D-02",
    summary:
      "Repeatable script-based verification reducing manual effort and catching regressions early in sprints.",
    usage:
      "Delivered 40+ Playwright scripts with MCP Server plus Selenium WebDriver suites across web workflows.",
  },
  {
    id: "api-testing",
    name: "API Testing",
    shortLabel: "API",
    legend: "C",
    category: "Testing Discipline",
    keyCode: "D-03",
    summary:
      "Validating REST endpoints, headers, status codes, schema payloads, and edge-case responses.",
    usage:
      "Verified RESTful services using Postman before UI regression cycles and release sign-offs.",
  },
  {
    id: "regression-testing",
    name: "Regression Testing",
    shortLabel: "Regress",
    legend: "V",
    category: "Testing Discipline",
    keyCode: "D-04",
    summary:
      "Ensuring new features and bug fixes never break existing production workflows.",
    usage:
      "Automated core HRMS regression paths with Playwright, cutting manual regression effort by 35%.",
  },
  {
    id: "functional-testing",
    name: "Functional Testing",
    shortLabel: "Func",
    legend: "B",
    category: "Testing Discipline",
    keyCode: "D-05",
    summary:
      "Verifying every user journey and business requirement against acceptance criteria.",
    usage:
      "Validated registration, login, search, cart, checkout, and HR portal workflows end to end.",
  },
  {
    id: "smoke-testing",
    name: "Smoke Testing",
    shortLabel: "Smoke",
    legend: "N",
    category: "Testing Discipline",
    keyCode: "D-06",
    summary:
      "Fast build-verification checks confirming critical paths work before deeper QA cycles.",
    usage:
      "Executed rapid smoke checks on new sprint builds across Espacia, Espace, and Mobile releases.",
  },
  {
    id: "sanity-testing",
    name: "Sanity Testing",
    shortLabel: "Sanity",
    legend: "M",
    category: "Testing Discipline",
    keyCode: "D-07",
    summary:
      "Targeted verification after bug fixes or minor releases to confirm stability in affected modules.",
    usage:
      "Verified resolved defects quickly in collaboration with developers and business analysts before release.",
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
