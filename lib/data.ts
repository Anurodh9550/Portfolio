import type { LucideIcon } from "lucide-react";
import { Award, Cloud, Code2 } from "lucide-react";

export const siteConfig = {
  name: "Anurodh Kumar",
  titles: [
    "Python Developer",
    "Full Stack Developer",
    "AI Engineer",
    "Django Developer",
    "Next.js Developer",
  ],
  headline:
    "Building Intelligent Digital Products with Python, AI and Modern Web Technologies.",
  tagline:
    "Helping businesses transform ideas into scalable web applications, AI-powered solutions, automation systems and digital products.",
  about:
    "I am a B.Tech Computer Science graduate and software engineer focused on building scalable web applications, intelligent systems, business automation tools and AI-powered solutions using modern technologies.",
  career:
    "Technology consultant and full stack developer helping teams ship reliable products — from Django backends and Next.js interfaces to AI assistants and cloud deployment.",
  summary:
    "Focused on building scalable web applications, intelligent systems, business automation tools and AI-powered solutions using modern technologies.",
  location: "India",
  email: "anurodhkumar843320@gmail.com",
  phone: "+91 91358 95389",
  whatsapp: "https://wa.me/919135895389",
  resume: "/resume.pdf",
  url: "https://anurodhkumar.dev",
  available: true,
  githubUsername: "Anurodh9550",
  social: {
    github: "https://github.com/Anurodh9550",
    linkedin: "https://linkedin.com/in/anurodh-kumar",
    email: "mailto:anurodhkumar843320@gmail.com",
  },
};

export const navItems = [
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Stack", href: "#stack" },
  { name: "Projects", href: "#projects" },
  { name: "Process", href: "#process" },
  { name: "Contact", href: "#contact" },
];

export const commandItems = [
  ...navItems,
  { name: "Achievements", href: "#achievements" },
  { name: "GitHub", href: "#github" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "Certifications", href: "#certifications" },
];

export const heroStats = [
  { value: "5+", label: "Years of Learning & Development" },
  { value: "10+", label: "Projects Delivered" },
  { value: "25+", label: "Technologies Mastered" },
];

export const aboutTraits = [
  "B.Tech Computer Science Graduate",
  "Software Engineer",
  "AI Enthusiast",
  "Full Stack Developer",
  "Problem Solver",
  "Technology Consultant",
];

export const services = [
  {
    title: "Full Stack Web Development",
    points: ["Business Websites", "Portals", "Dashboards", "SaaS Platforms"],
  },
  {
    title: "Django Development",
    points: ["REST APIs", "Backend Systems", "Authentication", "Admin Panels"],
  },
  {
    title: "Next.js Development",
    points: ["SEO Optimized Websites", "Landing Pages", "Company Portals"],
  },
  {
    title: "AI Solutions",
    points: ["Chatbots", "AI Assistants", "RAG Systems", "AI Agents"],
  },
  {
    title: "Automation Solutions",
    points: ["Lead Management", "CRM Automation", "Reporting Systems"],
  },
  {
    title: "Database Design",
    points: ["PostgreSQL", "MySQL", "MongoDB", "Firebase"],
  },
  {
    title: "Cloud Deployment",
    points: ["AWS", "Vercel", "Render"],
  },
];

export const techGroups = [
  { title: "Languages", items: ["Python", "JavaScript", "SQL", "C++", "HTML", "CSS"] },
  { title: "Frontend", items: ["React", "Next.js", "Tailwind CSS"] },
  { title: "Backend", items: ["Django", "Django REST Framework", "Flask"] },
  { title: "Database", items: ["PostgreSQL", "MySQL", "MongoDB", "Firebase"] },
  { title: "Cloud", items: ["AWS", "Vercel", "Render"] },
  { title: "AI", items: ["Machine Learning", "Pandas", "NumPy", "Scikit-Learn", "LangChain", "RAG", "AI Agents"] },
  { title: "Tools", items: ["Git", "GitHub", "VS Code", "Cursor AI"] },
];

export const skillCharts = [
  { name: "Python & Django", level: 92 },
  { name: "Next.js & React", level: 88 },
  { name: "PostgreSQL & APIs", level: 86 },
  { name: "AI & Automation", level: 80 },
  { name: "Cloud Deployment", level: 78 },
];

export type ProjectCategory = "All" | "Marketplace" | "IoT" | "Business" | "AI";

export interface Project {
  title: string;
  category: Exclude<ProjectCategory, "All">;
  summary: string;
  problem: string;
  solution: string;
  results: string[];
  tags: string[];
  href?: string;
  github: string;
}

export const projects: Project[] = [
  {
    title: "Old Car Bazar",
    category: "Marketplace",
    summary: "Marketplace platform for used-car discovery, dealer profiles and buyer inquiries.",
    problem:
      "Buyers and dealers needed a single place to publish vehicles, verify users and capture loan interest without a scattered workflow.",
    solution:
      "A full marketplace with car listings, dealer profiles, OTP login, loan inquiries, location search, Cloudinary media and SEO-ready pages.",
    results: [
      "Dealers can publish and manage vehicle listings",
      "OTP login keeps accounts verified",
      "Loan inquiries and location search sit in the same product",
    ],
    tags: ["Next.js", "Django REST", "PostgreSQL", "Cloudinary", "SEO"],
    href: "https://oldcarbazar.com/",
    github: "https://github.com/Anurodh9550",
  },
  {
    title: "Smart Air Pollution Detection System",
    category: "IoT",
    summary: "IoT and machine learning system for live air-quality monitoring and AQI prediction.",
    problem:
      "Air quality changes quickly, and manual checks cannot show what a sensor network is seeing in real time.",
    solution:
      "ESP32 nodes with an MQ135 sensor and GPS feed Firebase, while machine learning models estimate AQI for monitoring.",
    results: [
      "Sensor readings stream into a live monitoring flow",
      "Location stays attached to each reading",
      "AQI prediction sits on top of the collected data",
    ],
    tags: ["ESP32", "MQ135", "GPS", "Firebase", "Machine Learning", "Python"],
    github: "https://github.com/Anurodh9550",
  },
  {
    title: "SPARS Electric Digital Ecosystem",
    category: "Business",
    summary: "EV business platform for dealer acquisition, catalogs and lead generation.",
    problem:
      "An EV business needed dealer onboarding, product catalogs and inbound leads in one operating system.",
    solution:
      "A digital ecosystem covering dealer acquisition, catalog management and lead generation for the electric vehicle business.",
    results: [
      "Dealer onboarding is structured instead of ad hoc",
      "Catalog and lead capture live in one product",
      "Teams can follow acquisition from first interest to follow-up",
    ],
    tags: ["Next.js", "Django", "PostgreSQL", "Lead Generation"],
    github: "https://github.com/Anurodh9550",
  },
  {
    title: "AI Lead Management Assistant",
    category: "AI",
    summary: "AI workflow for lead intelligence, reporting and an analytics dashboard.",
    problem:
      "Leads, follow-ups and reports were split across manual updates, so teams lost context.",
    solution:
      "An assistant that organizes lead intelligence, automates reporting and surfaces activity on an analytics dashboard.",
    results: [
      "Lead context stays in one workflow",
      "Reports are generated from the same data",
      "The dashboard shows what needs attention next",
    ],
    tags: ["Python", "AI Automation", "Analytics", "Next.js"],
    github: "https://github.com/Anurodh9550",
  },
];

export const processSteps = [
  { step: "01", title: "Requirement Analysis", text: "Clarify the business goal, users, constraints and the outcome that defines success." },
  { step: "02", title: "UI/UX Planning", text: "Shape the information architecture, flows and interface before a line of production code." },
  { step: "03", title: "Development", text: "Build the product with Django, Next.js, typed APIs and a database model that can grow." },
  { step: "04", title: "Testing", text: "Check critical paths, permissions, forms and performance before anything reaches users." },
  { step: "05", title: "Deployment", text: "Ship to Vercel, Render or AWS with environment config, domains and a clean release." },
  { step: "06", title: "Support & Optimization", text: "Watch real usage, tighten SEO and speed, and keep the product improving." },
];

export const achievements = [
  "Full Stack Development",
  "AI Integration",
  "REST API Development",
  "Cloud Deployment",
  "Database Architecture",
  "IoT Solutions",
  "Machine Learning Projects",
  "Business Automation Systems",
];

export const whyPoints = [
  { title: "Clean Code", text: "Readable modules, clear names and structure another developer can extend." },
  { title: "Scalable Architecture", text: "Backends, data models and APIs designed for the next feature, not only the first release." },
  { title: "Modern Technologies", text: "Python, Django, Next.js, PostgreSQL and current AI tooling — not a legacy stack." },
  { title: "SEO Friendly Development", text: "Semantic pages, metadata and fast loads so the product can be found." },
  { title: "Performance Optimized", text: "Lean interfaces, sensible data fetching and deployments that stay responsive." },
  { title: "Business-Focused Solutions", text: "Features mapped to leads, operations and revenue — not demos for their own sake." },
  { title: "AI-Powered Applications", text: "Assistants, agents and automation where they remove real manual work." },
  { title: "Reliable Communication", text: "Clear updates, honest scope and a product you can actually hand to a team." },
];

export const testimonials = [
  {
    quote:
      "The marketplace finally gave dealers a proper place to list vehicles, verify logins and collect loan inquiries without chasing spreadsheets.",
    role: "Marketplace operator",
    focus: "Old Car Bazar",
  },
  {
    quote:
      "We needed air-quality data we could trust in the moment. The sensor flow and AQI prediction made the readings usable.",
    role: "IoT project stakeholder",
    focus: "Air pollution system",
  },
  {
    quote:
      "Dealer onboarding, the catalog and incoming leads stopped living in separate tools. The team could finally follow one process.",
    role: "EV business owner",
    focus: "SPARS Electric",
  },
];

export const credentials = [
  { kind: "Internship", title: "Python Django Intern", org: "Indvibe Infotech Pvt Ltd", period: "Jul 2024 – Aug 2024" },
  { kind: "Internship", title: "C++ Intern", org: "Internsflow", period: "Jul 2023 – Aug 2023" },
  { kind: "Certification", title: "Cloud Computing", org: "IIT Kharagpur", period: "Aug 2023 – Nov 2023" },
  { kind: "Certification", title: "Data Processing & Business Analysis", org: "Anudeep Foundation × Axis Bank", period: "Mar 2023 – Apr 2023" },
  { kind: "Course", title: "Full Stack Java Development", org: "Udemy" },
  { kind: "Course", title: "Android Studio App Development", org: "Udemy", period: "Dec 2022 – Jan 2023" },
  { kind: "Certification", title: "Introduction to Cloud", org: "AWS" },
  { kind: "Workshop", title: "Data Structures & Algorithms", org: "Practice track" },
];

export const experiences = [
  {
    role: "Python Django Intern",
    company: "Indvibe Infotech Pvt Ltd",
    period: "Jul 2024 – Aug 2024",
    highlights: ["Django Development", "REST API Development", "Database Management", "Backend Development"],
  },
  {
    role: "C++ Intern",
    company: "Internsflow",
    period: "Jul 2023 – Aug 2023",
    highlights: ["C++ Programming", "Data Structures", "Problem Solving"],
  },
];

export const techStack = [
  "Python",
  "Django",
  "Next.js",
  "PostgreSQL",
  "LangChain",
  "AWS",
  "React",
  "Firebase",
];

export const positions = [
  "Python Developer",
  "Full Stack Developer",
  "AI Engineer",
  "Technology Consultant",
];

export const heroTags = ["Python", "Django", "Next.js", "AI", "PostgreSQL"];

export const aiStack = ["LangChain", "RAG", "Pandas", "NumPy", "Scikit-Learn"];

export const aiServices = [
  { icon: Code2, title: "AI Assistants" },
  { icon: Cloud, title: "Automation" },
];

export const futureProjects = [
  {
    title: "AI Sales Agent",
    description: "Lead qualification and follow-up workflows for sales teams.",
  },
];

export interface Education {
  degree: string;
  institute: string;
  location?: string;
  period: string;
  score: string;
}

export const education: Education[] = [
  {
    degree: "Bachelor of Technology — Computer Science Engineering",
    institute: "Malwa Institute of Technology",
    location: "Indore, M.P.",
    period: "Aug 2021 — May 2025",
    score: "CGPA 7.4",
  },
];

export const certificates: { title: string; issuer: string; period?: string; icon: LucideIcon }[] = [
  { title: "Cloud Computing", issuer: "IIT Kharagpur", period: "2023", icon: Cloud },
  { title: "Introduction to Cloud", issuer: "AWS", icon: Award },
];
