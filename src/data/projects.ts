export interface ProjectItem {
  id: string;
  index: string;
  category: string;
  title: string;
  period: string;
  problem: string;
  approach: string;
  outcome: string;
  tags: string[];
  image: string;
  imageAlt: string;
  highlights: string[];
}

export const projectsData: ProjectItem[] = [
  {
    id: "hrms-qa",
    index: "01",
    category: "Production QA Case Study",
    title: "HRMS Suite & Playwright MCP Automation",
    period: "Jul 2025 – Present",
    problem:
      "Maintaining release quality across three interconnected HRMS products—Espacia (HR Portal), Espace (Employee Portal), and a cross-platform Mobile Application—demanded faster, reliable regression cycles.",
    approach:
      "Developed 40+ Playwright automation scripts powered by the MCP Server alongside structured manual, functional, regression, and end-to-end test cases across web and mobile builds.",
    outcome:
      "Reduced manual regression testing time by 35%, expanded test coverage, and accelerated defect resolution with developers and business analysts in Agile sprints.",
    tags: [
      "Playwright",
      "MCP Server",
      "Appium",
      "Azure DevOps",
      "E2E Testing",
    ],
    image: "/projects/hrms-qa.jpg",
    imageAlt:
      "HRMS Suite multi-device web and mobile platform QA workflow illustration",
    highlights: [
      "Espacia (HR Portal) & Espace (Employee Portal)",
      "40+ Playwright scripts with MCP Server",
      "35% reduction in manual regression time",
    ],
  },
  {
    id: "book-cart",
    index: "02",
    category: "Manual Testing & QA",
    title: "BOOK CART",
    period: "Jun 2025",
    problem:
      "Validating functional stability, user experience, and edge-case resilience in an e-commerce online bookstore application prior to release.",
    approach:
      "Designed and executed comprehensive test cases covering functional, usability, interface, compatibility, and security checks across registration, login, book search, cart, and checkout workflows.",
    outcome:
      "Uncovered and documented UI and workflow defects, ensuring responsive layouts and reliable purchase flows across desktop and mobile devices.",
    tags: [
      "Manual Testing",
      "Test Case Design",
      "Bug Reporting",
      "Compatibility",
      "Security Checks",
    ],
    image: "/projects/book-cart.jpg",
    imageAlt:
      "Book Cart e-commerce application cross-device QA testing and bug inspection illustration",
    highlights: [
      "Registration, login, search, cart & checkout flows",
      "Functional, usability, compatibility & security checks",
      "Cross-device UI responsiveness evaluation",
    ],
  },
  {
    id: "sunexp",
    index: "03",
    category: "Web Application",
    title: "SUNEXP",
    period: "Sep – Oct 2024",
    problem:
      "Commuters and travelers lack an intuitive way to anticipate which side of a vehicle will receive direct sunlight along a chosen route.",
    approach:
      "Built a web application using HTML, CSS, and JavaScript integrated with open-source mapping tools to compute route navigation bearings and solar exposure vectors.",
    outcome:
      "Displayed live travel direction, calculated sun exposure percentages for both sides of the vehicle, and recommended the optimal side for minimal sunlight.",
    tags: ["HTML", "CSS", "JavaScript", "Open-Source Maps", "Navigation"],
    image: "/projects/sunexp.jpg",
    imageAlt:
      "SunExp vehicle sunlight exposure illustration showing passengers affected by direct sun along a route",
    highlights: [
      "Open-source mapping & route navigation",
      "Directional sun-exposure percentage calculation",
      "Optimal low-sunlight seating recommendation",
    ],
  },
  {
    id: "autolib",
    index: "04",
    category: "Mobile & IoT System",
    title: "AUTOLIB",
    period: "Jan – Jun 2023",
    problem:
      "Traditional library workflows suffer from manual inventory friction, slow book reservations, and limited physical anti-theft monitoring.",
    approach:
      "Engineered a smart library management system combining an Android application (Kotlin, Firebase, MongoDB, Python) with ESP32 and sensor-based hardware modules.",
    outcome:
      "Delivered seamless book search, reservation, and borrowing through a clean mobile interface backed by automated ESP32 anti-theft detection.",
    tags: ["Android Studio", "Kotlin", "Python", "MongoDB", "Firebase", "ESP32"],
    image: "/projects/autolib.jpg",
    imageAlt:
      "AutoLib smart library workflow illustration showing manual library queues and book security gates",
    highlights: [
      "Search, reserve & borrow via Android app",
      "Cloud sync with Firebase & MongoDB",
      "ESP32 sensor-based anti-theft integration",
    ],
  },
];
