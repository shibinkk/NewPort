const FILE_LOGO_MAP: Record<string, { src: string; alt: string }> = {
  // Automation & QA Tools
  Playwright: { src: "/logos/playwright.svg", alt: "Playwright logo" },
  "Selenium WebDriver": { src: "/logos/selenium.svg", alt: "Selenium logo" },
  Selenium: { src: "/logos/selenium.svg", alt: "Selenium logo" },
  TestNG: { src: "/logos/testng.svg", alt: "TestNG logo" },
  Appium: { src: "/logos/appium.svg", alt: "Appium logo" },
  "Azure DevOps": { src: "/logos/azuredevops.svg", alt: "Azure DevOps logo" },
  Jira: { src: "/logos/jira.svg", alt: "Jira logo" },
  Postman: { src: "/logos/postman.svg", alt: "Postman logo" },
  JMeter: { src: "/logos/jmeter.svg", alt: "Apache JMeter logo" },
  "MCP Server": { src: "/logos/mcp.svg", alt: "Model Context Protocol logo" },

  // Programming & Databases
  Java: { src: "/logos/java.svg", alt: "Java logo" },
  SQL: { src: "/logos/mysql.svg", alt: "SQL database logo" },
  Python: { src: "/logos/python.svg", alt: "Python logo" },
  C: { src: "/logos/c.svg", alt: "C language logo" },
  JavaScript: { src: "/logos/javascript.svg", alt: "JavaScript logo" },

  // Version Control
  Git: { src: "/logos/git.svg", alt: "Git logo" },
  GitHub: { src: "/logos/github.svg", alt: "GitHub logo" },

  // Web, Mobile & IoT
  HTML: { src: "/logos/html5.svg", alt: "HTML5 logo" },
  CSS: { src: "/logos/css3.svg", alt: "CSS3 logo" },
  "Android Studio": {
    src: "/logos/androidstudio.svg",
    alt: "Android Studio logo",
  },
  Kotlin: { src: "/logos/kotlin.svg", alt: "Kotlin logo" },
  MongoDB: { src: "/logos/mongodb.svg", alt: "MongoDB logo" },
  Firebase: { src: "/logos/firebase.svg", alt: "Firebase logo" },
  ESP32: { src: "/logos/espressif.svg", alt: "Espressif ESP32 logo" },

  // Testing Methodologies & Project Tags
  "Manual Testing": {
    src: "/icons/manual-test.svg",
    alt: "Manual testing icon",
  },
  "Automation Testing": {
    src: "/icons/automation.svg",
    alt: "Automation testing icon",
  },
  "API Testing": { src: "/icons/api-test.svg", alt: "API testing icon" },
  "Regression Testing": {
    src: "/icons/regression.svg",
    alt: "Regression testing icon",
  },
  "Functional Testing": {
    src: "/icons/functional.svg",
    alt: "Functional testing icon",
  },
  "Smoke Testing": { src: "/icons/smoke.svg", alt: "Smoke testing icon" },
  "Sanity Testing": { src: "/icons/sanity.svg", alt: "Sanity testing icon" },
  "E2E Testing": { src: "/icons/workflow.svg", alt: "E2E testing icon" },
  "Test Case Design": {
    src: "/icons/functional.svg",
    alt: "Test case design icon",
  },
  "Bug Reporting": { src: "/icons/tools.svg", alt: "Bug reporting icon" },
  Compatibility: { src: "/icons/layers.svg", alt: "Compatibility icon" },
  "Security Checks": { src: "/icons/shield.svg", alt: "Security checks icon" },
  "Open-Source Maps": {
    src: "/logos/google-maps.svg",
    alt: "Maps icon",
  },
  Navigation: { src: "/logos/google-maps.svg", alt: "Navigation icon" },

  // Contact / Social
  LinkedIn: { src: "/logos/linkedin.svg", alt: "LinkedIn logo" },
  Gmail: { src: "/logos/gmail.svg", alt: "Gmail logo" },
};

const COLOR_ICON_MAP: Record<string, { src: string; alt: string }> = {
  briefcase: { src: "/icons/briefcase.svg", alt: "" },
  graduation: { src: "/icons/graduation.svg", alt: "" },
  diploma: { src: "/icons/diploma.svg", alt: "" },
  document: { src: "/icons/document.svg", alt: "" },
  pdf: { src: "/icons/pdf.svg", alt: "" },
  phone: { src: "/icons/phone.svg", alt: "" },
  location: { src: "/icons/location.svg", alt: "" },
  check: { src: "/icons/check.svg", alt: "" },
  shield: { src: "/icons/shield.svg", alt: "" },
  automation: { src: "/icons/automation.svg", alt: "" },
  tools: { src: "/icons/tools.svg", alt: "" },
  code: { src: "/icons/code.svg", alt: "" },
  "git-branch": { src: "/icons/git-branch.svg", alt: "" },
  workflow: { src: "/icons/workflow.svg", alt: "" },
  layers: { src: "/icons/layers.svg", alt: "" },
  terminal: { src: "/icons/terminal.svg", alt: "" },
  gmail: { src: "/logos/gmail.svg", alt: "" },
  linkedin: { src: "/logos/linkedin.svg", alt: "" },
};

export function TechLogo({
  name,
  size = 15,
  className = "",
  invertInDark = true,
}: {
  name: string;
  size?: number;
  className?: string;
  invertInDark?: boolean;
}) {
  const fileLogo = FILE_LOGO_MAP[name];
  const fallback = fileLogo ?? { src: "/icons/check.svg", alt: `${name} icon` };

  if (name === "MCP Server") {
    return (
      <span
        className={`inline-flex shrink-0 items-center justify-center rounded-sm bg-[#0F766E] p-[2px] ${className}`}
        style={{ width: size + 2, height: size + 2 }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={fallback.src}
          alt={fallback.alt}
          width={size - 2}
          height={size - 2}
          loading="eager"
          className="h-full w-full object-contain invert"
        />
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={fallback.src}
      alt={fallback.alt}
      width={size}
      height={size}
      loading="eager"
      className={`shrink-0 object-contain ${
        name === "GitHub" && invertInDark ? "dark:invert" : ""
      } ${className}`}
    />
  );
}

export function ColorIcon({
  name,
  size = 16,
  className = "",
}: {
  name: keyof typeof COLOR_ICON_MAP;
  size?: number;
  className?: string;
}) {
  const icon = COLOR_ICON_MAP[name];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={icon.src}
      alt={icon.alt}
      aria-hidden="true"
      width={size}
      height={size}
      loading="eager"
      className={`shrink-0 object-contain ${className}`}
    />
  );
}
