export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  type: "work" | "education";
  summary: string[];
  badge?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  image: string;
  verifyUrl?: string;
}

export const experienceData: ExperienceItem[] = [
  {
    id: "gritstone",
    role: "SDET (Software Development Engineer in Test)",
    organization: "Gritstone Technologies",
    location: "Government Cyberpark, Kozhikode, Kerala",
    period: "Jul 2025 – Present",
    type: "work",
    badge: "Current Role",
    summary: [
      "Working on testing and quality assurance of an HRMS platform consisting of three products: Espacia (HR Portal), Espace (Employee Portal), and a cross-platform Mobile Application.",
      "Designing, executing, and maintaining manual and automated test cases for functional, regression, and end-to-end testing across web and mobile applications.",
      "Developed 40+ Playwright automation scripts with the MCP Server, reducing manual regression testing time by 35% and improving test coverage.",
      "Identifying, documenting, and tracking defects, collaborating with developers and business analysts to ensure timely issue resolution and high software quality.",
      "Participating in Agile development processes including sprint planning, testing cycles, and release validation.",
    ],
  },
  {
    id: "luminar",
    role: "Software Tester Intern",
    organization: "Luminar Technolab",
    location: "Kozhikode, Kerala",
    period: "Apr – Jul 2025",
    type: "work",
    summary: [
      "Designed and executed manual test cases for web applications, validating functional and regression requirements.",
      "Developed Selenium WebDriver automation scripts to verify application functionality and improve regression testing efficiency.",
      "Performed REST API testing using Postman, reported and tracked defects in Jira, and conducted basic performance testing using JMeter.",
      "Collaborated with mentors to understand the Software Testing Life Cycle (STLC), defect life cycle, and industry-standard QA practices.",
    ],
  },
  {
    id: "gec-idukki",
    role: "B.Tech – Computer Science and Engineering",
    organization: "Government Engineering College Idukki",
    location: "Idukki, Kerala",
    period: "2020 – 2024",
    type: "education",
    badge: "CGPA 7.91",
    summary: [
      "Completed undergraduate degree in Computer Science and Engineering with a CGPA of 7.91.",
      "Built foundational expertise in software engineering, programming (Java, Python, C, SQL, JavaScript), networking, and applied hardware-software projects.",
    ],
  },
];

export const workExperienceData = experienceData.filter(
  (item) => item.type === "work"
);

export const educationData = experienceData.filter(
  (item) => item.type === "education"
);

export const certificationsData: CertificationItem[] = [
  {
    id: "microsoft-genai",
    title: "Career Essentials in Generative AI",
    issuer: "Microsoft & LinkedIn Learning",
    date: "Jun 21, 2024",
    image: "/certifications/microsoft.png",
  },
  {
    id: "udemy-cyber",
    title: "Cyber Security Cadet – Ethical Hacking",
    issuer: "Udemy",
    date: "Oct 8, 2023",
    image: "/certifications/udemy.png",
    verifyUrl: "https://ude.my/UC-d25626bc-3f68-4deb-abeb-931d337dcadc",
  },
  {
    id: "coursera-ml",
    title: "Supervised Machine Learning: Regression and Classification",
    issuer: "DeepLearning.AI & Stanford via Coursera",
    date: "Oct 6, 2023",
    image: "/certifications/coursera.png",
    verifyUrl: "https://coursera.org/verify/P62MHVR47DW4",
  },
  {
    id: "mindluster-editing",
    title: "Luminar Image Editing",
    issuer: "MindLuster",
    date: "Sep 20, 2023",
    image: "/certifications/mindluster.png",
  },
  {
    id: "nptel-networking",
    title: "Demystifying Networking (Elite)",
    issuer: "NPTEL · IIT Bombay",
    date: "Jul – Aug 2023",
    image: "/certifications/nptel.png",
  },
  {
    id: "techmagi-autocad",
    title: "Basics of AutoCAD & SketchUp",
    issuer: "Techmaghi · Kshitij, IIT Kharagpur",
    date: "Jan 14, 2023",
    image: "/certifications/techmagi.png",
  },
  {
    id: "iitbhu-automotive",
    title: "Automotive Diagnostics and Tuning",
    issuer: "Techmaghi · IIT (BHU) Varanasi",
    date: "May 2022",
    image: "/certifications/iitbhu.png",
  },
  {
    id: "nit-web",
    title: "Web Development and Design (Tathva '21)",
    issuer: "NIT Calicut",
    date: "Feb 2022",
    image: "/certifications/nit.png",
  },
];
