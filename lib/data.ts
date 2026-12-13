import type { LucideIcon } from "lucide-react";
import { Award, Cloud, Code2 } from "lucide-react";

export const siteConfig = {
  name: "Anurodh Kumar",
  role: "Python Full Stack Developer",
  titles: ["Python Full Stack Developer", "Django Developer", "Next.js Developer"],
  headline: "I build ERP, CRM and web platforms with Next.js, Django and PostgreSQL.",
  tagline: "Full Stack Developer at Kalpna Traders since March 2026. B.Tech CSE, 2025.",
  about:
    "I develop business applications and web platforms with Next.js, React, Tailwind CSS, Python, Django, Django REST Framework and PostgreSQL. That work covers ERP and CRM workflows, REST APIs, database integrations, and client sites for education, commerce and organisations, including a used-car marketplace and an OTT application. I can build and connect the frontend, backend and database, then deploy the application.",
  career:
    "I have been doing this full time at Kalpna Traders since March 2026, and I am open to full-time Python and full stack roles.",
  summary:
    "Python Full Stack Developer at Kalpna Traders. Next.js, Django, Django REST Framework and PostgreSQL. B.Tech CSE, Malwa Institute of Technology, CGPA 7.4.",
  location: "Delhi, India",
  email: "anurodhkumar843320@gmail.com",
  phone: "+91 91358 95389",
  whatsapp: "https://wa.me/919135895389",
  resume: "/resume",
  url: "https://portfolio-nine-zeta-1edznsht9j.vercel.app",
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
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#stack" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

export const commandItems = [
  ...navItems,
  { name: "Resume", href: "/resume" },
  { name: "GitHub", href: "https://github.com/Anurodh9550" },
];

export const heroStats = [
  { value: "2025", label: "B.Tech CSE graduate" },
  { value: "2", label: "Internships" },
  { value: "Live", label: "oldcarbazar.com" },
];

export const profileFacts = [
  { label: "Current role", value: "Full Stack Developer, Kalpna Traders" },
  { label: "Since", value: "March 2026 – Present" },
  { label: "Education", value: "B.Tech CSE · CGPA 7.4 · 2025" },
  { label: "Based in", value: "Delhi, India" },
];

export const aboutTraits = [
  "ERP and CRM workflows",
  "REST APIs",
  "PostgreSQL",
  "Next.js and React",
  "Vercel and Render",
  "Independent delivery",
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
  { title: "Programming", items: ["Python", "JavaScript", "SQL", "C", "C++"] },
  { title: "Backend", items: ["Django", "Django REST Framework", "Flask", "REST APIs"] },
  { title: "Frontend", items: ["Next.js", "React", "HTML5", "CSS3", "Tailwind CSS"] },
  { title: "Database", items: ["PostgreSQL", "MySQL", "Firebase", "MongoDB"] },
  { title: "Tools & Platforms", items: ["Git", "GitHub", "Vercel", "Render", "Cloudinary"] },
  { title: "Core areas", items: ["API Integration", "Database Design", "ERP/CRM Workflows", "DSA", "Basic ML"] },
];

export const exposure = [
  { title: "IoT & Sensors", items: ["ESP32", "MQ135", "DHT11/DHT22", "GPS"] },
  { title: "Mobile & Maps", items: ["Flutter", "Firebase Realtime Database", "Google Maps", "Mapbox"] },
  {
    title: "Machine Learning",
    items: ["pandas", "NumPy", "Matplotlib", "Seaborn", "scikit-learn", "Data cleaning", "Data preparation", "Linear Regression"],
  },
  { title: "Data tools", items: ["Excel", "Power BI"] },
];

export const learningNote = "AI agents: preparation is in progress. Not listed as a completed skill.";

export const skillCharts = [
  { name: "Python & Django", level: 92 },
  { name: "Next.js & React", level: 88 },
  { name: "PostgreSQL & APIs", level: 86 },
  { name: "AI & Automation", level: 80 },
  { name: "Cloud Deployment", level: 78 },
];

export type ProjectCategory = "All" | "ERP" | "Education" | "Commerce" | "Community" | "OTT" | "Academic";

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  title: string;
  category: Exclude<ProjectCategory, "All">;
  summary: string;
  ownership: string;
  problem: string;
  solution: string;
  results: string[];
  tags: string[];
  links: ProjectLink[];
}

export const projects: Project[] = [
  {
    title: "SPARS ERP",
    category: "ERP",
    summary: "Company ERP for operations, CRM, people, billing and administration at Kalpna Traders.",
    ownership: "Designed and developed independently as Full Stack Developer.",
    problem: "Company operations needed one system instead of separate tracks for sales, people, billing and dealers.",
    solution:
      "Built SPARS ERP with CRM and lead workflows, employee and attendance management, GPS location tracking, billing, invoices, quotations, and modules for sales, dealers, service and supply chain.",
    results: [
      "CRM covers lead handling, follow-ups and sales activity",
      "Attendance and GPS location sit with employee management",
      "Billing covers invoices, quotations and financial records",
    ],
    tags: ["Next.js", "Django", "PostgreSQL", "REST APIs"],
    links: [
      { label: "Live site", href: "https://company-pi-iota.vercel.app/" },
      { label: "GitHub", href: "https://github.com/Anurodh9550/sparselectric" },
    ],
  },
  {
    title: "Old Car Bazar",
    category: "Commerce",
    summary: "Used-car marketplace for discovery, dealer profiles and buyer inquiries.",
    ownership: "Full stack product built at Kalpna Traders.",
    problem: "Buyers and dealers needed a single place to publish vehicles and collect inquiries.",
    solution:
      "Developed the Next.js interface and Django REST backend, connected them to PostgreSQL, and used Cloudinary for media.",
    results: ["Live at oldcarbazar.com", "Listings, dealer profiles and buyer inquiries in one marketplace"],
    tags: ["Next.js", "Django REST", "PostgreSQL", "Cloudinary"],
    links: [
      { label: "Live site", href: "https://oldcarbazar.com/" },
      { label: "Frontend", href: "https://github.com/Anurodh9550/oldcarbazar" },
      { label: "Backend", href: "https://github.com/Anurodh9550/backend_oldcarbazar" },
    ],
  },
  {
    title: "GBET Online",
    category: "Education",
    summary: "Education portal.",
    ownership: "Full stack product built at Kalpna Traders.",
    problem: "The education work needed its own portal, separate from the ERP and the marketplace.",
    solution: "Developed GBET Online as an education portal, with a Next.js frontend and a Python backend.",
    results: ["Education portal is live"],
    tags: ["Next.js", "Python", "REST APIs"],
    links: [
      { label: "Live site", href: "https://gbet-online.vercel.app/" },
      { label: "Frontend", href: "https://github.com/Anurodh9550/GBET_online" },
      { label: "Backend", href: "https://github.com/Anurodh9550/GBET-online-Backend" },
    ],
  },
  {
    title: "Gautam Buddha College of Education",
    category: "Education",
    summary: "College site for programmes and admissions at Gautam Buddha College of Education, Jalaun.",
    ownership: "Built at Kalpna Traders.",
    problem: "The college needed a public site for its programmes and the 2026–27 admission counseling.",
    solution:
      "Built the college website with programme pages for BDS, D-Pharma, paramedical, veterinary, commerce and management, plus the admission counseling entry.",
    results: ["Programmes and session 2026–27 counseling are on the public site"],
    tags: ["Next.js", "Vercel"],
    links: [{ label: "Live site", href: "https://gbt-am8k.vercel.app/" }],
  },
  {
    title: "Gautam Buddha Educational Trust",
    category: "Education",
    summary: "Public site for Gautam Buddha Technical Education Group, under the educational trust.",
    ownership: "Built at Kalpna Traders.",
    problem: "The trust needed one site for programmes, the admission path, and student and faculty entry.",
    solution:
      "Built the GBTE site around apply, learn and succeed, with diploma, degree and certificate programmes, plus student and faculty login entry points.",
    results: ["Programme catalogue and login entry points are public"],
    tags: ["Next.js", "Vercel"],
    links: [{ label: "Live site", href: "https://gbte-gamma.vercel.app/" }],
  },
  {
    title: "Book My Global",
    category: "Education",
    summary: "Admission counseling site for study-abroad programmes.",
    ownership: "Built at Kalpna Traders.",
    problem: "Counseling for overseas admissions needed its own site, separate from the college pages.",
    solution: "Built a counseling site covering medical, engineering and business study options, with university listings and a contact path.",
    results: ["Medical, engineering and business counseling paths are on the live site"],
    tags: ["Next.js", "Vercel"],
    links: [{ label: "Live site", href: "https://counslling.vercel.app/" }],
  },
  {
    title: "Kila Energy",
    category: "Commerce",
    summary: "Ecommerce catalogue for Kila Energy lithium cells, packs and related parts.",
    ownership: "Built at Kalpna Traders.",
    problem: "Kila needed a public catalogue for cells, BMS boards, packs and accessories.",
    solution: "Built the storefront with product lines for NMC and LFP cells, BMS, EV packs, solar and inverter batteries, and pack-building parts.",
    results: ["Product lines are browsable on the live store"],
    tags: ["Next.js", "Vercel"],
    links: [{ label: "Live site", href: "https://kila-f3b7.vercel.app/" }],
  },
  {
    title: "Kila Massage Chair",
    category: "Commerce",
    summary: "Product site for Kila massage chairs.",
    ownership: "Built at Kalpna Traders.",
    problem: "The massage-chair range needed a public catalogue separate from the battery store.",
    solution: "Built a product site for the chair range, with categories, feature highlights and a contact number.",
    results: ["Chair catalogue is live"],
    tags: ["Next.js", "Vercel"],
    links: [{ label: "Live site", href: "https://message-chair-cg7l.vercel.app/" }],
  },
  {
    title: "Rashtriya Gau Seva",
    category: "Community",
    summary: "Organisation site for Rashtriya Gau Seva Sangh.",
    ownership: "Built at Kalpna Traders.",
    problem: "The sangh needed a public site for its gaushala work, volunteers and contact details.",
    solution: "Built the organisation website with the mission, volunteer call and contact details.",
    results: ["Public site is live with contact and volunteer information"],
    tags: ["Next.js", "Vercel"],
    links: [{ label: "Live site", href: "https://gau-seva-seven.vercel.app/" }],
  },
  {
    title: "OTT Platform",
    category: "OTT",
    summary: "Streaming application with a web client and a Django API.",
    ownership: "Full stack product built at Kalpna Traders.",
    problem: "Video browsing needs accounts, a catalog and an API, not only a player.",
    solution: "Developed the platform with Next.js on the frontend and Django REST Framework with PostgreSQL on the backend.",
    results: ["Streaming site is live", "Code is public on GitHub"],
    tags: ["Next.js", "Django REST", "PostgreSQL"],
    links: [
      { label: "Live site", href: "https://ott-6v3r.vercel.app/" },
      { label: "GitHub", href: "https://github.com/Anurodh9550/OTT" },
    ],
  },
  {
    title: "Smart Air Pollution Monitoring System",
    category: "Academic",
    summary: "Major project. IoT monitoring with an AQI estimate and a Flutter app.",
    ownership: "College major project.",
    problem: "Air-quality readings and location had to be collected, stored and shown in one flow.",
    solution:
      "ESP32 nodes used MQ135 and DHT sensors with GPS. Firebase Realtime Database stored the readings. A Flask API ran the machine-learning AQI prediction, and a Flutter app showed the monitoring data.",
    results: [
      "Sensor and location data land in Firebase",
      "Flask API serves the AQI prediction",
      "Flutter app is the monitoring interface",
    ],
    tags: ["ESP32", "Firebase", "Flask", "Flutter"],
    links: [],
  },
  {
    title: "Smart Bus Tracking System",
    category: "Academic",
    summary: "Minor project. Bus location for students.",
    ownership: "College minor project.",
    problem: "Students needed a digital way to see where a college bus was and how it was moving.",
    solution: "Built a project that tracks bus location and presents movement information in a digital interface.",
    results: ["Students can see bus location and movement in a digital interface"],
    tags: ["Location tracking"],
    links: [],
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
  { kind: "Certification", title: "Data Processing & Business Analysis", org: "Anudeep Foundation (with Axis Bank)", period: "Sep 2025 – Dec 2025" },
  { kind: "Certification", title: "Cloud Computing", org: "IIT Kharagpur", period: "Jan 2024 – Apr 2024" },
  { kind: "Certification", title: "Full Stack Java Development", org: "Udemy", period: "Aug 2023 – Nov 2023" },
  { kind: "Certification", title: "Android Studio App Development", org: "Udemy", period: "Mar 2023 – Apr 2023" },
  { kind: "Certification", title: "Introduction to Cloud", org: "AWS", period: "Dec 2022 – Jan 2023" },
];

export const experiences = [
  {
    type: "job" as const,
    role: "Full Stack Developer",
    company: "Kalpna Traders",
    period: "March 2026 – Present",
    summary: "Independent full stack work on the company ERP and on client websites and product platforms.",
    highlights: [
      "Independently designed and developed SPARS ERP for centralized company operations and business management.",
      "Built CRM and lead management workflows for multiple business verticals, including lead handling, follow-ups and sales activities.",
      "Developed employee management, attendance management and GPS-based location tracking.",
      "Implemented billing and invoicing workflows, including company billing, invoice generation, quotations and financial records.",
      "Worked on sales, dealer management, service, supply chain and other administration modules inside the ERP.",
      "Developed client sites and products, including Old Car Bazar, GBET Online, Gautam Buddha College and Trust sites, Kila storefronts, Rashtriya Gau Seva, an admission counseling site and an OTT platform.",
      "Built responsive interfaces with Next.js, React and Tailwind CSS, and REST APIs with Python, Django and Django REST Framework.",
      "Designed and integrated PostgreSQL databases, connected the frontend to those APIs, and deployed with Vercel and Render.",
      "Integrated Cloudinary for media the applications needed.",
    ],
  },
  {
    type: "internship" as const,
    role: "Django Intern",
    company: "Indvibe Infotech Pvt. Ltd., Indore",
    period: "July 2024 – August 2024",
    summary: "Internship focused on Django and practical web application development.",
    highlights: ["Worked on Django framework development and practical web application development."],
  },
  {
    type: "internship" as const,
    role: "C++ Intern",
    company: "Internsflow, Indore",
    period: "July 2023 – August 2023",
    summary: "Internship focused on C++ fundamentals and problem-solving.",
    highlights: ["Practiced C++ programming fundamentals and problem-solving."],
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

export const positions = ["Python Developer", "Full Stack Developer", "Django Developer", "Next.js Developer"];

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
  score?: string;
}

export const education: Education[] = [
  {
    degree: "B.Tech — Computer Science Engineering",
    institute: "Malwa Institute of Technology",
    location: "Indore, Madhya Pradesh",
    period: "2021 – 2025",
    score: "CGPA 7.4",
  },
  {
    degree: "Higher Secondary (12th)",
    institute: "L.C.S. College",
    location: "Darbhanga, Bihar",
    period: "2018 – 2020",
    score: "74%",
  },
  {
    degree: "Secondary (10th)",
    institute: "S.L.N.S.U.M.S.",
    location: "Charout, Bihar",
    period: "2017 – 2018",
  },
];

export const certificates: { title: string; issuer: string; period?: string; icon: LucideIcon }[] = [
  { title: "Data Processing & Business Analysis", issuer: "Anudeep Foundation (with Axis Bank)", period: "Sep–Dec 2025", icon: Award },
  { title: "Cloud Computing", issuer: "IIT Kharagpur", period: "Jan–Apr 2024", icon: Cloud },
  { title: "Introduction to Cloud", issuer: "AWS", period: "Dec 2022–Jan 2023", icon: Cloud },
];
