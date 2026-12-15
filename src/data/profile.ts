export interface ProfileData {
  name: string;
  shortName: string;
  role: string;
  tagline: string;
  location: string;
  phone: string;
  email: string;
  linkedinUrl: string;
  linkedinDisplay: string;
  githubUrl: string;
  githubDisplay: string;
  bio: string[];
  highlights: {
    label: string;
    value: string;
    detail: string;
  }[];
  resumePath: string;
}

export const profileData: ProfileData = {
  name: "Shibin K K",
  shortName: "Shibin",
  role: "SDET | QA Automation Engineer",
  tagline:
    "Engineering reliable software through Playwright automation, structured manual testing, API validation, and end-to-end quality assurance.",
  location: "Kannur, Kerala",
  phone: "9072765136",
  email: "shibinkk17@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/shibinkk",
  linkedinDisplay: "linkedin.com/in/shibinkk",
  githubUrl: "https://github.com/shibinkk",
  githubDisplay: "github.com/shibinkk",
  bio: [
    "QA Engineer with hands-on experience in Manual Testing, Playwright and Selenium WebDriver automation, API Testing using Postman, and Performance Testing using JMeter.",
    "Currently working as an SDET at Gritstone Technologies, ensuring quality across a three-product HRMS platform (Espacia HR Portal, Espace Employee Portal, and a cross-platform Mobile Application). Experienced in designing test cases, executing functional and regression suites, reporting defects through Jira and Azure DevOps, and collaborating closely within Agile teams.",
  ],
  highlights: [
    {
      label: "Automation Scripts",
      value: "40+",
      detail: "Playwright scripts built with MCP Server integration",
    },
    {
      label: "Regression Efficiency",
      value: "35%",
      detail: "Reduction in manual regression testing time",
    },
    {
      label: "Platform Coverage",
      value: "3 Apps",
      detail: "Espacia HR, Espace Employee Portal & Mobile App",
    },
    {
      label: "B.Tech CSE",
      value: "7.91",
      detail: "CGPA — Government Engineering College Idukki",
    },
  ],
  resumePath: "/resume.pdf",
};
