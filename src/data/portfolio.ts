export type ProjectCategory = "All" | "Full-Stack" | "AI-ML" | "3D & Hardware";

export interface ProjectItem {
  id: string;
  step: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  subtitle: string;
  description: string;
  impact: string;
  tech: string[];
  accent: "cyan" | "amber" | "indigo";
  githubUrl?: string;
  liveUrl?: string;
}

export interface ExperienceItem {
  id: string;
  step: string;
  period: string;
  role: string;
  organization: string;
  badge: string;
  description: string;
  highlights: string[];
  accent: "cyan" | "amber" | "indigo";
}

export interface TechGroup {
  id: string;
  title: string;
  subtitle: string;
  accent: "cyan" | "amber" | "indigo";
  items: string[];
}

export const PROFILE = {
  name: "Aniket Pal",
  brandMark: "AP.",
  tagline: "Full-Stack Web Developer • AI/ML Builder • DSA Solver",
  heroSubtitle:
    "Building scalable full-stack platforms, AI/ML engines & interactive 3D web experiences.",
  location: "Kolkata, India",
  availability: "Open to SWE, Full-Stack & AI/ML Internships",
  education: {
    degree: "B.Tech CSE (Networks), 2nd Year",
    institution: "University of Engineering and Management (UEM), Kolkata",
    expectedGraduation: "Expected 2029",
    sem1Sgpa: "8.61",
    sem2Sgpa: "7.95",
  },
  portraits: {
    heroCutout: "/assets/images/optimized/2.webp",
    aboutSecondary: "/assets/images/optimized/7.webp",
    contactAccent: "/assets/images/optimized/6.webp",
  },
  contact: {
    email: "aniketpal863@gmail.com",
    phone: "+91 9830813359",
    phoneHref: "tel:+919830813359",
    linkedin: "https://www.linkedin.com/in/aniket-pal-407639378",
    github: "https://github.com/aniketpal15",
    leetcode: "https://leetcode.com/u/Aniketfast/",
  },
};

export const KEY_METRICS = [
  {
    value: "100+",
    label: "LeetCode Problems",
    detail: "Handle: Aniketfast",
  },
  {
    value: "8.61 / 7.95",
    label: "Sem 1 & 2 SGPA",
    detail: "UEM Kolkata • B.Tech CSE (Networks)",
  },
  {
    value: "2x NPTEL",
    label: "C & Java Certified",
    detail: "IIT-backed Programming Credentials",
  },
  {
    value: "GCP Arcade",
    label: "Cloud Skills Badges",
    detail: "MERN & SQL Certified • AI/ML Prime",
  },
];

export const CERTIFICATIONS = [
  "2x NPTEL Certified (C & Java)",
  "Google Cloud Skills Boost Arcade Badges",
  "MERN & SQL Certified (Apna College)",
  "Enrolled in Apna College AI/ML Prime",
];

export const TECH_STACK_GROUPS: TechGroup[] = [
  {
    id: "fullstack",
    title: "Full-Stack",
    subtitle: "Production web apps, APIs & multi-tenant SQL/NoSQL architectures",
    accent: "cyan",
    items: [
      "Next.js",
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "EJS",
      "SQL",
      "PostgreSQL",
      "FastAPI",
      "PHP",
    ],
  },
  {
    id: "aiml",
    title: "AI/ML & Data",
    subtitle: "Interpretable ML pipelines, genomic classifiers & LLM tooling",
    accent: "amber",
    items: ["Python", "NumPy", "XGBoost", "SHAP", "Streamlit"],
  },
  {
    id: "3d-motion",
    title: "3D, Shaders & Motion",
    subtitle: "Real-time WebGL scenes, GLSL shaders & 60fps scroll choreography",
    accent: "indigo",
    items: [
      "Three.js",
      "React Three Fiber",
      "GLSL Shaders",
      "GSAP",
      "Lenis",
      "Framer Motion",
      "Blender",
      "SCSS",
    ],
  },
  {
    id: "languages-cloud",
    title: "Languages & Cloud",
    subtitle: "Core DSA languages, version control & edge/cloud deployments",
    accent: "cyan",
    items: [
      "Java",
      "C",
      "JavaScript",
      "TypeScript",
      "Git",
      "Vercel",
      "Cloudflare Pages",
      "Supabase",
    ],
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Full-Stack",
  "AI-ML",
  "3D & Hardware",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "ubo-compliance",
    step: "01",
    title: "UBO Compliance & Entity Registry (MVP)",
    category: "Full-Stack",
    subtitle: "Software Development Intern Project • Multi-Tenant B2B SaaS",
    description:
      "Multi-tenant B2B SaaS platform in SQL integrating GLEIF, SEC EDGAR, and OFAC sanctions data for automated beneficial ownership verification.",
    impact: "Deployed across Supabase, Vercel & Render with strict tenant isolation.",
    tech: ["SQL", "PostgreSQL", "Supabase", "Next.js", "Vercel", "Render", "GLEIF / SEC EDGAR / OFAC"],
    accent: "cyan",
    githubUrl: "https://github.com/aniketpal15",
  },
  {
    id: "rnaseq-cancer-predictor",
    step: "02",
    title: "RNA-Seq Cancer Subtype Predictor",
    category: "AI-ML",
    subtitle: "Oncology AI Engine • TCGA Genomic Classification",
    description:
      "Streamlit ML application combining ANOVA SelectKBest feature selection, XGBoost classification, and SHAP TreeExplainer to classify five cancer subtypes from TCGA RNA-Seq data.",
    impact: "Delivers transparent gene-level explainability for clinical research workflows.",
    tech: ["Python", "XGBoost", "SHAP", "SelectKBest", "Streamlit", "NumPy"],
    accent: "amber",
    githubUrl: "https://github.com/aniketpal15",
  },
  {
    id: "orbithub-aether",
    step: "03",
    title: "OrbitHub / Aether",
    category: "Full-Stack",
    subtitle: "Dark Glassmorphic Desktop Utility",
    description:
      "Sleek desktop command center tracking Gemini & Claude token quotas across multiple accounts with real-time telemetry and minimal glassmorphic UI.",
    impact: "Built for multi-account AI workflows with fluid micro-interactions.",
    tech: ["React", "Tailwind CSS", "Framer Motion", "Electron / Tauri", "TypeScript"],
    accent: "indigo",
    githubUrl: "https://github.com/aniketpal15",
  },
  {
    id: "pinflora",
    step: "04",
    title: "PinFlora",
    category: "Full-Stack",
    subtitle: "Full-Stack Social Image-Sharing Platform",
    description:
      "Pinterest-inspired visual discovery and curation platform featuring authentication, boards, image uploads, and responsive masonry feeds.",
    impact: "End-to-end MVC architecture with persistent MongoDB collections.",
    tech: ["Node.js", "Express.js", "MongoDB", "Mongoose", "EJS"],
    accent: "cyan",
    githubUrl: "https://github.com/aniketpal15",
  },
  {
    id: "autonomous-qa-inspector",
    step: "05",
    title: "Autonomous QA Inspector",
    category: "AI-ML",
    subtitle: "AI-Powered Quality Assurance Platform",
    description:
      "Intelligent QA inspection platform pairing a React frontend with FastAPI, PostgreSQL, and the Google Gemini API to automate test analysis and defect triage.",
    impact: "Production-deployed on Vercel with structured AI diagnostics.",
    tech: ["React", "FastAPI", "PostgreSQL", "Google Gemini API", "Vercel"],
    accent: "amber",
    githubUrl: "https://github.com/aniketpal15",
  },
  {
    id: "blue-mug-cafe",
    step: "06",
    title: "Blue Mug Cafe",
    category: "3D & Hardware",
    subtitle: "Dark-Themed 3D Showcase Website",
    description:
      "Atmospheric dark-mode 3D web experience crafted for a specialty cafe brand with interactive spatial visuals and edge-fast delivery.",
    impact: "Deployed globally on Cloudflare Pages edge network.",
    tech: ["Three.js", "WebGL", "JavaScript", "SCSS", "Cloudflare Pages"],
    accent: "indigo",
    githubUrl: "https://github.com/aniketpal15",
  },
  {
    id: "codealpha-java-suite",
    step: "07",
    title: "CodeAlpha Java Suite",
    category: "Full-Stack",
    subtitle: "AI Chatbot, Stock Trading & Grade Tracker",
    description:
      "Three-application Java engineering suite built during the CodeAlpha internship: an interactive AI Chatbot, a simulated Stock Trading Platform, and a Student Grade Tracker.",
    impact: "Earned Internship Certificate & Letter of Recommendation (LOR).",
    tech: ["Java", "OOP", "Data Structures", "Swing / Console UI"],
    accent: "cyan",
    githubUrl: "https://github.com/aniketpal15",
  },
  {
    id: "arduino-smart-parking",
    step: "08",
    title: "Arduino Uno Smart Car Parking System",
    category: "3D & Hardware",
    subtitle: "Embedded IoT Automation System",
    description:
      "Real-time smart parking controller integrating 8 IR sensors for slot occupancy detection, an automated servo barrier gate, and a live 16x2 I2C LCD status display.",
    impact: "End-to-end hardware-software integration with zero-latency gate control.",
    tech: ["Arduino Uno", "C / C++", "8x IR Sensors", "Servo Motor", "16x2 I2C LCD"],
    accent: "amber",
    githubUrl: "https://github.com/aniketpal15",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-ubo-intern",
    step: "01",
    period: "2026",
    role: "Software Development Intern",
    organization: "UBO B2B Compliance SaaS MVP",
    badge: "Industry Internship",
    description:
      "Architected and shipped a multi-tenant B2B compliance and entity registry MVP in SQL integrating global regulatory datasets.",
    highlights: [
      "Integrated GLEIF, SEC EDGAR & OFAC pipelines",
      "Deployed full stack on Supabase, Vercel & Render",
    ],
    accent: "cyan",
  },
  {
    id: "exp-codealpha",
    step: "02",
    period: "Sep – Oct 2026",
    role: "Java Programming Intern",
    organization: "CodeAlpha",
    badge: "Certificate + LOR",
    description:
      "Engineered core Java applications including an AI Chatbot, Stock Trading simulator, and Student Grade Tracker with clean OOP architecture.",
    highlights: [
      "Awarded Completion Certificate & Letter of Recommendation",
      "Delivered 3 production-tested Java modules on schedule",
    ],
    accent: "amber",
  },
  {
    id: "exp-wadhwani",
    step: "03",
    period: "2026",
    role: "Venture Founder & Proposer",
    organization: "Wadhwani Foundation Ignite Venture",
    badge: "Entrepreneurship",
    description:
      "Developed and pitched an autonomous Drone Parcel Delivery Venture Proposal addressing last-mile logistics efficiency.",
    highlights: [
      "Structured unit economics, safety & routing feasibility",
      "Presented under Wadhwani Ignite entrepreneurship track",
    ],
    accent: "indigo",
  },
  {
    id: "exp-organizer",
    step: "04",
    period: "2026",
    role: "Event Organizer & Technical Lead",
    organization: "UEM Kolkata",
    badge: "Campus Leadership",
    description:
      "Organized flagship campus tech and esports competitions including the UEM Kolkata Online Free Fire Tournament & DriveBlaze / Orion Web Dev Challenge.",
    highlights: [
      "Led bracket operations, judging workflows & participant outreach",
      "Coordinated Orion Web Dev Challenge for student builders",
    ],
    accent: "cyan",
  },
];

export interface ShowcaseProject {
  id: string;
  step: string;
  title: string;
  category: string;
  language: string;
  description: string;
  stack: string[];
  deployUrl: string;
  githubUrl: string;
  iframeSupported: boolean;
  previewImage?: string;
  highlights: string[];
}

export const FEATURED_SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: "ubotrax",
    step: "01",
    title: "UBOTRAX",
    category: "B2B COMPLIANCE SAAS",
    language: "TypeScript",
    description:
      "Multi-tenant Ultimate Beneficial Ownership (UBO) compliance & entity registry platform integrating GLEIF, SEC EDGAR, and OFAC sanctions pipelines.",
    stack: ["TypeScript", "Next.js", "PostgreSQL", "Supabase", "Vercel"],
    deployUrl: "https://www.ubotrax.cv/",
    githubUrl: "https://github.com/aniketpal15/UBO",
    iframeSupported: false,
    previewImage: "/assets/images/optimized/ubotrax-preview.webp",
    highlights: [
      "Real-time GLEIF, SEC EDGAR & OFAC entity resolution",
      "Multi-tenant compliance dashboard & audit trail",
    ],
  },
  {
    id: "blue-mug-cafe",
    step: "02",
    title: "Blue-Mug-Cafe",
    category: "DARK 3D HOSPITALITY WEB",
    language: "JavaScript",
    description:
      "Atmospheric dark-mode specialty cafe showcase built with rich interactive motion, custom product storytelling, and edge deployment on Vercel.",
    stack: ["JavaScript", "Three.js", "GSAP", "CSS3", "Vercel"],
    deployUrl: "https://blue-mug-cafe.vercel.app/",
    githubUrl: "https://github.com/aniketpal15/Blue-Mug-Cafe",
    iframeSupported: false,
    previewImage: "/assets/images/optimized/blue-mug-cafe-preview.webp",
    highlights: [
      "Interactive dark-roast aesthetic & smooth scroll choreography",
      "Live production deployment on Vercel (SAMEORIGIN protected)",
    ],
  },
  {
    id: "photography-portfolio",
    step: "03",
    title: "Photography-portfolio",
    category: "EDITORIAL VISUAL SHOWCASE",
    language: "HTML",
    description:
      "Minimalist high-contrast photography portfolio designed for full-bleed gallery storytelling, responsive grid framing, and instant edge loading.",
    stack: ["HTML5", "CSS3", "JavaScript", "Vercel"],
    deployUrl: "https://advphotography.vercel.app/",
    githubUrl: "https://github.com/aniketpal15/Photography-portfolio",
    iframeSupported: true,
    highlights: [
      "Full-bleed editorial gallery with curated dark contrast",
      "Zero-bloat static architecture deployed on Vercel",
    ],
  },
  {
    id: "rna-seq-cancer-predictor",
    step: "04",
    title: "RNA-Seq-Cancer-Subtype-Predictor",
    category: "EXPLAINABLE ONCOLOGY AI",
    language: "Python",
    description:
      "Machine learning oncology engine classifying 5 TCGA cancer subtypes from high-dimensional RNA-Seq gene expression using ANOVA SelectKBest, XGBoost, and SHAP.",
    stack: ["Python", "XGBoost", "SHAP", "ANOVA SelectKBest", "Streamlit"],
    deployUrl: "https://oncologyaieng.streamlit.app/",
    githubUrl:
      "https://github.com/aniketpal15/RNA-Seq-Cancer-Subtype-Predictor",
    iframeSupported: true,
    highlights: [
      "5-class TCGA cancer subtype classification pipeline",
      "Per-sample SHAP TreeExplainer biomarker attribution",
    ],
  },
  {
    id: "weather-vista",
    step: "05",
    title: "Weather-Vista",
    category: "REAL-TIME FORECAST APP",
    language: "JavaScript",
    description:
      "Live atmospheric weather dashboard fetching real-time conditions, multi-city telemetry, humidity/wind metrics, and forecast visuals.",
    stack: ["JavaScript", "REST APIs", "CSS3", "Vercel"],
    deployUrl: "https://weather-vista-vert.vercel.app/",
    githubUrl: "https://github.com/aniketpal15/Weather-Vista",
    iframeSupported: true,
    highlights: [
      "Real-time city search & live atmospheric telemetry",
      "Clean responsive forecast cards deployed on Vercel",
    ],
  },
  {
    id: "aichatbot",
    step: "06",
    title: "AIChatbot",
    category: "JAVA NLP CONVERSATION ENGINE",
    language: "Java",
    description:
      "Rule-based & intent-matching Java AI Chatbot built during the CodeAlpha internship with modular OOP response pipelines and interactive console/UI flow.",
    stack: ["Java", "OOP", "NLP Intent Matching", "Swing / Console"],
    deployUrl: "https://github.com/aniketpal15/CodeAlpha_AIChatbot",
    githubUrl: "https://github.com/aniketpal15/CodeAlpha_AIChatbot",
    iframeSupported: false,
    highlights: [
      "Modular Java intent parser & contextual FAQ engine",
      "Built for CodeAlpha Java Programming Internship (LOR)",
    ],
  },
  {
    id: "stock-trading-platform",
    step: "07",
    title: "StockTradingPlatform",
    category: "JAVA MARKET SIMULATOR",
    language: "Java",
    description:
      "Simulated stock trading platform in Java supporting live-style market quotes, buy/sell order execution, portfolio valuation, and transaction history.",
    stack: ["Java", "OOP", "Collections", "Portfolio Ledger"],
    deployUrl:
      "https://github.com/aniketpal15/CodeAlpha_StockTradingPlatform",
    githubUrl:
      "https://github.com/aniketpal15/CodeAlpha_StockTradingPlatform",
    iframeSupported: false,
    highlights: [
      "Buy/sell order matching & real-time P&L ledger",
      "Object-oriented market & portfolio state architecture",
    ],
  },
  {
    id: "student-grade-tracker",
    step: "08",
    title: "StudentGradeTracker",
    category: "JAVA ANALYTICS UTILITY",
    language: "Java",
    description:
      "Academic performance tracker in Java computing GPA/averages, highest/lowest score distributions, and structured student grade summaries.",
    stack: ["Java", "Data Structures", "OOP", "Analytics"],
    deployUrl:
      "https://github.com/aniketpal15/CodeAlpha_StudentGradeTracker",
    githubUrl:
      "https://github.com/aniketpal15/CodeAlpha_StudentGradeTracker",
    iframeSupported: false,
    highlights: [
      "Automated score aggregation, min/max & average analytics",
      "Clean Java CLI & data-structure-driven grade storage",
    ],
  },
  {
    id: "across-the-street",
    step: "09",
    title: "ACROSS THE STREET",
    category: "RESTAURANT WEB EXPERIENCE",
    language: "JavaScript",
    description:
      "Modern restaurant & dining web application showcasing curated menus, ambiance storytelling, and responsive reservation/order navigation.",
    stack: ["JavaScript", "HTML5", "CSS3", "Vercel"],
    deployUrl: "https://restaurant-website-five-mu.vercel.app/",
    githubUrl: "https://github.com/aniketpal15/Restaurant-Website",
    iframeSupported: true,
    highlights: [
      "Curated menu showcase & responsive hospitality layout",
      "Fast edge deployment on Vercel",
    ],
  },
];
