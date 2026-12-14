/**
 * Single source of truth for all site content.
 * Every fact here is drawn from Ibrahim Khan's CV — nothing is invented.
 * Fields marked PLACEHOLDER need a real value from Ibrahim before launch.
 */

export const profile = {
  name: "Ibrahim Khan",
  role: "Software Engineer & Full-Stack Developer",
  tagline: "I design, build and ship full-stack products end to end.",
  location: "Islamabad, Pakistan",
  available: true,
  email: "ik2258365@gmail.com",
  phone: "+92 310 1567403",
  github: "https://github.com/Ibrahimdev960",
  // PLACEHOLDER — no LinkedIn URL was present in the CV. Leave empty to hide the link.
  linkedin: "",
  cv: "/Ibrahim-Khan-CV.pdf",
  metaDescription:
    "Ibrahim Khan is a Software Engineer and Full-Stack Developer in Islamabad building production MERN, Next.js and Supabase applications — REST & GraphQL APIs, real-time features and responsive, SEO-friendly interfaces.",
  valueProp:
    "A Software Engineering graduate who works across the whole stack — designing database schemas, writing REST and GraphQL APIs, building responsive React interfaces and shipping real-time features. I turn business requirements into maintainable products that reach production.",
};

export const stats = [
  { value: "2+", label: "Years shipping production software" },
  { value: "10+", label: "Client & in-house projects delivered" },
  { value: "Full-stack", label: "Database → API → interface" },
];

export const about = {
  lead: "Software Engineering graduate and Full-Stack Developer who builds and ships real products — not just prototypes.",
  paragraphs: [
    "I completed my Bachelor of Science in Software Engineering at COMSATS University Islamabad, and I work across the whole stack with the MERN stack, Next.js and Supabase. Day to day that means designing database schemas, writing REST and GraphQL APIs, building responsive React interfaces, and adding real-time features such as in-app chat.",
    "At AlimcoSoft I've taken products from first concept through to deployment — including travel, government and corporate applications. I care about clean, maintainable code, solving real problems, and working closely with designers and stakeholders to turn requirements into production-ready software.",
    "I'm most interested in end-to-end feature ownership: understanding the problem, modelling the data, designing the API, and building an interface that feels fast and reliable for the people who use it.",
  ],
  approach: [
    {
      title: "End-to-end ownership",
      body: "I take features from database schema and API design through to the finished interface, so the pieces fit together instead of being handed off and hoping.",
    },
    {
      title: "Built for production",
      body: "Authentication, role-based access, performance tuning and debugging are part of the work — not an afterthought bolted on before launch.",
    },
    {
      title: "Real-time where it matters",
      body: "From in-app chat to live data views, I build responsive experiences that update as things happen, not on refresh.",
    },
    {
      title: "Team-first delivery",
      body: "I work directly with designers and stakeholders in an agile loop, translating business requirements into shippable, maintainable UI.",
    },
  ],
};

export type SkillGroup = { title: string; items: string[] };

export const skillGroups: SkillGroup[] = [
  { title: "Languages", items: ["JavaScript", "TypeScript", "HTML5", "CSS3"] },
  {
    title: "Frontend",
    items: ["React.js", "Next.js", "React Native", "Tailwind CSS", "Bootstrap"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express.js", "REST APIs", "GraphQL", "WebRTC"],
  },
  { title: "Databases", items: ["MongoDB", "PostgreSQL", "Supabase"] },
  {
    title: "Tools & Deployment",
    items: ["Git", "GitHub", "Docker", "Vercel", "TurboRepo", "VS Code"],
  },
  {
    title: "Engineering Focus",
    items: [
      "Authentication & RBAC",
      "Real-time features",
      "API design",
      "Responsive, SEO-friendly UI",
    ],
  },
];

export type Project = {
  slug: string;
  title: string;
  kind: string;
  year?: string;
  image: string;
  summary: string;
  problem: string;
  features: string[];
  tags: string[];
  live?: string;
  code?: string;
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "wonderlist",
    title: "Wonderlist",
    kind: "Travel Marketplace · Mobile App",
    year: "AlimcoSoft",
    image: "/projects/wonderlist.jpg",
    summary:
      "A mobile-first marketplace connecting travelers with verified travel agencies — curated packages, custom trip requests and real-time in-app chat.",
    problem:
      "Travelers had no trusted place to compare verified agencies and negotiate custom trips directly. Wonderlist gives both sides a single marketplace with messaging built in.",
    features: [
      "Verified-agency listings with curated travel packages",
      "Custom trip requests between travelers and agencies",
      "Real-time in-app chat for live negotiation",
      "Cross-platform iOS & Android build",
    ],
    tags: ["React Native", "Node.js", "Real-time Chat", "iOS & Android"],
    live: "https://wonderlist.co/",
    featured: true,
  },
  {
    slug: "neeca",
    title: "NEECA — EVCI & BSS Registration Portal",
    kind: "Government Web Portal",
    year: "AlimcoSoft",
    image: "/projects/neeca.jpg",
    summary:
      "A registration and forms portal for Pakistan's National Energy Efficiency & Conservation Authority, letting operators register and manage EV charging and battery-swap applications.",
    problem:
      "A government authority needed a structured, auditable way for operators to submit and track EV Charging Infrastructure (EVCI) and Battery Swap Station (BSS) applications — replacing manual paperwork.",
    features: [
      "Multi-step application forms with validation",
      "Authentication and application management",
      "Operator dashboards to track submission status",
      "Built to government requirements and review flow",
    ],
    tags: ["Full-Stack", "Forms & Auth", "Government Client"],
    live: "https://forms.neeca.pk/",
    featured: true,
  },
  {
    slug: "zephon",
    title: "Zephon LLC",
    kind: "Corporate Website · Cybersecurity",
    year: "AlimcoSoft",
    image: "/projects/zephon.jpg",
    summary:
      "A corporate website for a US-based cybersecurity firm offering Zero Trust architecture, identity & access management, and managed security services to federal and enterprise clients.",
    problem:
      "A security firm needed a credible, fast corporate presence to communicate complex services — Zero Trust, IAM, managed security — to federal and enterprise buyers.",
    features: [
      "Clear information architecture for complex services",
      "Responsive, performance-focused marketing site",
      "Content structured for enterprise and federal audiences",
    ],
    tags: ["Web Development", "Client Project"],
    live: "https://www.zephon.tech/",
    featured: true,
  },
  {
    slug: "artiha",
    title: "Artiha Jewelry",
    kind: "Storefront & Inventory System",
    image: "/projects/aritha-home.jpg",
    summary:
      "An online jewelry storefront with a built-in inventory management system, built on a modern typed stack.",
    problem:
      "A jewelry brand needed a storefront that also let the team manage stock — a single system for both the customer-facing shop and back-office inventory.",
    features: [
      "Customer-facing storefront",
      "Built-in inventory management",
      "Typed, maintainable Next.js + Supabase stack",
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    live: "https://artiha.vercel.app/",
    featured: false,
  },
  {
    slug: "oneanswer",
    title: "OneAnswer",
    kind: "Utility Web App",
    image: "/projects/oneAnswer.jpg",
    summary:
      "A free utility hub offering instant calculators, converters and live tools across everyday categories, with a search-first interface.",
    problem:
      "Everyday calculations are scattered across dozens of single-purpose sites. OneAnswer puts them behind one fast, searchable interface.",
    features: [
      "Search-first access to many tools",
      "Instant calculators and converters",
      "Responsive, lightweight UI",
    ],
    tags: ["Next.js", "Search-first UX", "Responsive UI"],
    live: "https://one-answer.vercel.app/",
    featured: false,
  },
  {
    slug: "dildar-welfare",
    title: "Dildar Welfare Foundation",
    kind: "Nonprofit / NGO Platform",
    image: "/projects/dildarwelfare.jpg",
    summary:
      "A bilingual, Urdu-first charity platform for donations, campaigns, volunteer onboarding and transparency reporting.",
    problem:
      "A local foundation needed an accessible, Urdu-first platform to run campaigns, take donations and report transparently to its community.",
    features: [
      "Bilingual, Urdu-first content",
      "Donation and campaign pages",
      "Volunteer onboarding and transparency reporting",
    ],
    tags: ["Next.js", "Localized Content", "Responsive UI"],
    live: "https://dildar-welfare-foundation.vercel.app/",
    featured: false,
  },
  {
    slug: "snapinsta",
    title: "SnapInsta",
    kind: "Social Media Tool",
    image: "/projects/snapinsta.jpg",
    summary:
      "A fast Instagram media downloader for reels, stories, photos, videos and IGTV — no login required.",
    problem:
      "People wanted a quick, no-friction way to save Instagram media without handing over account credentials.",
    features: [
      "Download reels, stories, photos, videos and IGTV",
      "No login required",
      "Fast delivery over a CDN",
    ],
    tags: ["Web App", "Responsive UI", "Cloudflare CDN"],
    live: "https://snapinsta.ink/",
    featured: false,
  },
  {
    slug: "ecommerce",
    title: "Full E-commerce Website",
    kind: "E-commerce · Open Source",
    image: "/projects/project-1-laptop.jpg",
    summary:
      "A complete e-commerce storefront with product browsing, cart and checkout flow.",
    problem:
      "A full shopping experience built to practice end-to-end commerce flows — catalog, cart and checkout.",
    features: ["Product catalog and browsing", "Cart and checkout flow", "Responsive storefront"],
    tags: ["React", "E-commerce", "Open Source"],
    live: "https://ecommerce-web-git-main-abdullah1139s-projects.vercel.app/",
    code: "https://github.com/Ibrahimk2258365/Full-Ecommerce-Website.git",
    featured: false,
  },
  {
    slug: "gencms",
    title: "GenCMS",
    kind: "Content Management · Open Source",
    image: "/projects/project-3-laptop.jpg",
    summary:
      "A content management interface for managing site content through a clean, structured dashboard.",
    problem:
      "A lightweight way to manage and publish site content without a heavyweight CMS.",
    features: ["Structured content management", "Dashboard-driven editing", "Deployed on Vercel"],
    tags: ["Next.js", "CMS", "Open Source"],
    live: "https://genesis-mega-tech.vercel.app/",
    code: "https://github.com/Ibrahimk2258365/GenesisMegatech",
    featured: false,
  },
];

export type Experience = {
  role: string;
  company: string;
  type: string;
  period: string;
  location: string;
  bullets: string[];
};

export const experience: Experience[] = [
  {
    role: "Full-Stack Developer (MERN Stack)",
    company: "AlimcoSoft",
    type: "Remote-first software agency",
    period: "2024 – 2026",
    location: "Islamabad, Pakistan",
    bullets: [
      "Build and maintain full-stack web applications with React.js, Next.js, Node.js, Express.js and MongoDB across multiple client and in-house projects in parallel.",
      "Took Wonderlist, a travel marketplace, from initial concept through full development — backend APIs, database design, app screens and real-time in-app chat.",
      "Moved core services from REST to GraphQL, reducing over-fetching on data-heavy client views and simplifying frontend–backend data flow.",
      "Work directly with designers and stakeholders to turn business requirements into responsive, production-ready UI for government, travel and cybersecurity clients.",
      "Own deployment, debugging and performance tuning across the stack, helping releases ship on time.",
    ],
  },
];

export const education = {
  degree: "Bachelor of Science in Software Engineering",
  school: "COMSATS University Islamabad",
  campus: "Abbottabad Campus",
  period: "2021 – 2025",
  status: "Graduate",
};

// Honest, CV-sourced strengths — not fabricated certificates.
export const highlights = [
  "End-to-end feature ownership",
  "Authentication & role-based access",
  "Real-time features (in-app chat)",
  "REST → GraphQL migration",
  "Responsive, SEO-friendly UI",
  "Agile teamwork with designers",
];

export type Service = {
  title: string;
  body: string;
  items: string[];
};

export const services: Service[] = [
  {
    title: "Full-Stack Web Development",
    body: "Complete products from database to interface — schema design, APIs and a polished front end, delivered to production.",
    items: ["MERN stack", "Next.js", "Supabase"],
  },
  {
    title: "Frontend Development",
    body: "Responsive, accessible and SEO-friendly interfaces in React and Next.js that stay fast as they grow.",
    items: ["React / Next.js", "Tailwind CSS", "Responsive UI"],
  },
  {
    title: "Backend & API Development",
    body: "REST and GraphQL APIs with authentication, role-based access and real-time features, built to be maintained.",
    items: ["Node.js / Express", "REST & GraphQL", "Auth & RBAC"],
  },
  {
    title: "Database Design",
    body: "Data models that match the product — relational or document — with the queries and indexes the app actually needs.",
    items: ["MongoDB", "PostgreSQL", "Supabase"],
  },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];
