import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  reactjs,
  tailwind,
  nodejs,
  mongodb,
  docker,
  java,
  spring,
  postgresql,
  redis,
  nextjs,
  aws,
  skyworld,
  chumz,
  poahelpLogo,
  mmarau,
  poahelp,
  drivingschool,
  calabash,
  inventory,
  mmarautech,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

export const socialLinks = [
  {
    name: "Email",
    url: "mailto:mainajames16972@gmail.com",
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/james-maina-4a9abb280",
  },
  {
    name: "GitHub",
    url: "https://github.com/toshmaina",
  },
];

const services = [
  {
    title: "Backend Engineer",
    icon: backend,
  },
  {
    title: "Full-Stack Web Developer",
    icon: web,
  },
  {
    title: "React Native Developer",
    icon: mobile,
  },
  {
    title: "AI & LLM Integrations",
    icon: creator,
  },
];

// Each technology renders its own WebGL canvas in Tech.jsx. Keep this list
// around 13 items so the page stays under the browser's WebGL context limit.
const technologies = [
  {
    name: "Java",
    icon: java,
  },
  {
    name: "Spring Boot",
    icon: spring,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Next JS",
    icon: nextjs,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "PostgreSQL",
    icon: postgresql,
  },
  {
    name: "Redis",
    icon: redis,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Docker",
    icon: docker,
  },
  {
    name: "AWS",
    icon: aws,
  },
];

const experiences = [
  {
    title: "Software Engineering Intern",
    company_name: "Sky World Limited · Nairobi, Kenya",
    company_url: "https://www.skyworld.co.ke",
    icon: skyworld,
    iconBg: "#BAE4FA",
    date: "July 2026 - Present",
    points: [
      "Built and maintain an inventory system (54 tables, 70 REST endpoints) in vanilla Java, SQL, and Undertow, with PostgreSQL on the highest-traffic paths.",
      "Cut query response times 30% by using PMM to find slow queries on unindexed columns, then indexing the highest-frequency query paths.",
      "Reduced API latency 25% with HikariCP connection pooling and a further 23% by fronting PostgreSQL with PgBouncer.",
      "Designed normalized PostgreSQL schemas from ERDs for three platforms, secured them with RBAC and SSL/TLS, and documented them for senior review.",
      "Configured logical replication across two networked machines to validate a resilient database design.",
      "Built a framework-free TypeScript staff UI for bulk member onboarding against an XML REST API and OpenAPI spec, with resumable SHA-256-verified chunked uploads and SSE-driven validation progress.",
      "Prototyped a SACCO USSD service in Figma and built a TypeScript browser emulator (English/Kiswahili, session timeouts, IndexedDB session log) to validate the flow with the technical lead before implementation.",
    ],
  },
  {
    title: "Full-Stack Engineer (Personal Project)",
    company_name: "PoaHelp",
    icon: poahelpLogo,
    iconBg: "#BAC8D3",
    date: "Sep 2025 - Apr 2026",
    points: [
      "Architected and shipped a teletherapy platform: a Node.js/TypeScript REST API, a Next.js web dashboard live in production, and a React Native patient app in user acceptance testing.",
      "Implemented M-Pesa payments with the Safaricom Daraja API (STK Push and B2C disbursements with escrow logic), achieving a 98% webhook confirmation success rate with atomic PostgreSQL updates.",
      "Built an AI-powered conversational triage agent with LangChain and the OpenAI API, using PostgreSQL session memory and structured JSON output for PHQ-9/GAD-7 scoring.",
      "Added Redis session caching, real-time chat with Socket.io, WebRTC video calls, Docker containerisation, GitHub Actions CI/CD, and Jest unit/integration tests.",
    ],
  },
  {
    title: "Software Engineering Intern",
    company_name: "Chumz.io · Nairobi, Kenya",
    company_url: "https://chumz.io",
    icon: chumz,
    iconBg: "#FFFFFF",
    date: "May 2025 - Sep 2025",
    description:
      "Calabash: a standalone financial literacy app built as a customer-retention initiative in Chumz's marketing funnel. Team of 3.",
    stack: [
      "TypeScript",
      "React Native",
      "Expo",
      "EAS",
      "Firebase",
      "TailwindCSS",
      "GitHub Actions",
    ],
    points: [
      "Shipped Calabash to Android and iOS with React Native and Expo, handling builds and releases through EAS.",
      "Automated Android and iOS builds and releases with GitHub Actions, replacing manual local builds and running on every merge to main.",
      "Kept releases stable across a three-stage pipeline (development, staging, production) by building and testing builds with EAS at each stage before rollout.",
      "Used Firebase for real-time data sync across the app.",
      "Delivered iterative releases in a three-person team through Git, code reviews, and sprint planning.",
    ],
  },
  {
    title: "BSc Computer Science",
    company_name: "Maasai Mara University · Narok, Kenya",
    company_url: "https://www.mmarau.ac.ke",
    icon: mmarau,
    iconBg: "#FFFFFF",
    date: "Aug 2022 - Apr 2026",
    points: [
      "Coursework: Advanced Database Systems, Data Structures, Design & Analysis of Algorithms, Operating Systems, Computer Networks, Artificial Intelligence, and Machine Learning.",
      "Open-source contributor to the Maasai Mara University Tech web app.",
      "Member of Google Developer Student Clubs (GDSC).",
      "AWS EKS Cluster certificate from AWS Skill Builder.",
    ],
  },
];

// No testimonials yet. The Feedbacks section is hidden in App.jsx until
// entries are added here.
const testimonials = [];

const projects = [
  {
    name: "PoaHelp",
    description:
      "Full-stack teletherapy platform with M-Pesa escrow payments, an AI triage agent for PHQ-9/GAD-7 screening, live chat, and WebRTC video sessions.",
    tags: [
      {
        name: "nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "nodejs",
        color: "green-text-gradient",
      },
      {
        name: "langchain",
        color: "pink-text-gradient",
      },
      {
        name: "mpesa",
        color: "orange-text-gradient",
      },
    ],
    image: poahelp,
    live_demo_link: "https://poahelp-web-hub.vercel.app",
  },
  {
    name: "Inventory Management System",
    description:
      "Enterprise inventory backend at Sky World Limited with 54 tables and 70 endpoints. Connection pooling, indexing, and PgBouncer cut API latency significantly.",
    tags: [
      {
        name: "java",
        color: "blue-text-gradient",
      },
      {
        name: "postgresql",
        color: "green-text-gradient",
      },
      {
        name: "pgbouncer",
        color: "pink-text-gradient",
      },
    ],
    image: inventory,
  },
  {
    name: "Calabash",
    description:
      "Cross-platform financial literacy app for Android and iOS, built at Chumz.io with React Native, Expo, and a Firebase real-time backend.",
    tags: [
      {
        name: "reactnative",
        color: "blue-text-gradient",
      },
      {
        name: "expo",
        color: "green-text-gradient",
      },
      {
        name: "firebase",
        color: "pink-text-gradient",
      },
    ],
    image: calabash,
  },
  {
    name: "Driving School Management",
    description:
      "Management system for students, staff, vehicles, branches, and courses, with authentication, payment gateways, and transaction handling.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "springboot",
        color: "green-text-gradient",
      },
      {
        name: "postgresql",
        color: "pink-text-gradient",
      },
    ],
    image: drivingschool,
    live_demo_link: "https://safelink-24fd8.web.app/#/login",
  },
  {
    name: "MMARAU Tech Website",
    description:
      "Open-source contributions to the Maasai Mara University tech community web app, maintained by the university's Google Developer Group on Campus.",
    tags: [
      {
        name: "opensource",
        color: "blue-text-gradient",
      },
      {
        name: "gdg",
        color: "green-text-gradient",
      },
    ],
    image: mmarautech,
    source_code_link:
      "https://github.com/gdgoc-mmarau1/Mmarau-tech-website/graphs/contributors",
  },
];

export { services, technologies, experiences, testimonials, projects };
