export type TechIconKey =
  | "java"
  | "typescript-js"
  | "python"
  | "c"
  | "react-nextjs"
  | "tailwind-scss"
  | "threejs-blender"
  | "motion-ui"
  | "node-express"
  | "fastapi"
  | "postgres-neo4j"
  | "mongodb-mysql"
  | "xgboost-shap"
  | "pandas-tf"
  | "llm-apis"
  | "git-github"
  | "vercel-gcp"
  | "arduino-iot";

export const DEFAULT_GITHUB_PROFILE_URL = "https://github.com/aniketpal15";

export interface TechProject {
  name: string;
  detail: string;
  badge?: string;
  deployUrl?: string;
  deployLabel?: string;
  repoUrl?: string;
}

export interface TechItem {
  id: string;
  label: string;
  domainId: string;
  domainLabel: string;
  iconKey: TechIconKey;
  tagline: string;
  usage: string;
  projects: TechProject[];
  tags: string[];
}

export interface TechDomain {
  id: string;
  label: string;
  items: TechItem[];
}

export const TECH_DOMAINS: TechDomain[] = [
  {
    id: "languages",
    label: "Languages",
    items: [
      {
        id: "java",
        label: "Java",
        domainId: "languages",
        domainLabel: "Languages",
        iconKey: "java",
        tagline: "DSA, OOP & Desktop Tooling",
        usage:
          "Primary language for algorithmic problem-solving, OOP design, multithreading, JDBC, and internship deliverables.",
        projects: [
          {
            name: "DSA-java-",
            detail:
              "100+ LeetCode problems solved in Java with structured DSA implementations",
            repoUrl: "https://github.com/aniketpal15/DSA-java-",
          },
          {
            name: "CodeAlpha Java Internship",
            detail:
              "Built AI Chatbot (TF-IDF NLP + GUI), Stock Trading Platform, and Student Grade Tracker",
            badge: "Internship",
          },
        ],
        tags: ["OOP", "DSA", "JDBC", "Multithreading"],
      },
      {
        id: "typescript-js",
        label: "TypeScript / JS",
        domainId: "languages",
        domainLabel: "Languages",
        iconKey: "typescript-js",
        tagline: "Full-Stack & Interactive Web",
        usage:
          "Powers modern UI state, async API workflows, 3D browser interactions, and full-stack web apps.",
        projects: [
          {
            name: "UBOTRAX",
            detail:
              "Type-safe multi-tenant compliance dashboard and UI workflows",
            deployUrl: "https://www.ubotrax.cv/",
            deployLabel: "ubotrax.cv",
            repoUrl: "https://github.com/aniketpal15/UBO",
          },
          {
            name: "Currency Converter",
            detail: "Responsive real-time currency conversion web app",
            deployUrl: "https://currency-converter-nu-flax.vercel.app",
            deployLabel: "currency-converter-nu-flax.vercel.app",
          },
          {
            name: "Photography Portfolio",
            detail: "Minimalist editorial gallery showcase deployed on Vercel",
            deployUrl: "https://advphotography.vercel.app",
            deployLabel: "advphotography.vercel.app",
            repoUrl: "https://github.com/aniketpal15/Photography-portfolio",
          },
          {
            name: "Chamber of Secrets",
            detail:
              "5-level 2D browser escape game built for an offline event",
          },
        ],
        tags: ["TypeScript", "ES6+", "Async UI", "DOM"],
      },
      {
        id: "python",
        label: "Python",
        domainId: "languages",
        domainLabel: "Languages",
        iconKey: "python",
        tagline: "AI/ML, APIs & Automation",
        usage:
          "Used for backend REST services, ML pipelines, explainability workflows, and daily algorithmic practice.",
        projects: [
          {
            name: "RNA-Seq Cancer Subtype Predictor",
            detail:
              "End-to-end TCGA gene-expression classification pipeline",
            deployUrl: "https://oncologyaieng.streamlit.app/",
            deployLabel: "oncologyaieng.streamlit.app",
            repoUrl:
              "https://github.com/aniketpal15/RNA-Seq-Cancer-Subtype-Predictor",
          },
          {
            name: "Autonomous QA Inspector",
            detail:
              "Backend API orchestration with FastAPI and Gemini API",
          },
          {
            name: "AI-ML-journey",
            detail: "Structured ML notebooks and experiments",
            repoUrl: "https://github.com/aniketpal15/AI-ML-journey",
          },
        ],
        tags: ["Python", "APIs", "ML Pipelines", "LeetCode"],
      },
      {
        id: "c",
        label: "C",
        domainId: "languages",
        domainLabel: "Languages",
        iconKey: "c",
        tagline: "Core CS & Memory Fundamentals",
        usage:
          "Used for low-level coursework, pointers, memory layouts, and foundational Data Structures & Algorithms.",
        projects: [
          {
            name: "UEM Kolkata Core DSA",
            detail:
              "Implemented linked lists, trees, sorting, and graph basics in C during 3rd-semester coursework",
          },
        ],
        tags: ["Pointers", "DSA", "Memory", "Systems"],
      },
    ],
  },
  {
    id: "frontend-3d",
    label: "Frontend & 3D",
    items: [
      {
        id: "react-nextjs",
        label: "React & Next.js",
        domainId: "frontend-3d",
        domainLabel: "Frontend & 3D",
        iconKey: "react-nextjs",
        tagline: "Production SPAs & SSR Apps",
        usage:
          "Core framework stack for recruiter-facing web apps, reusable component architectures, and multi-tenant SaaS UIs.",
        projects: [
          {
            name: "UBOTRAX",
            detail:
              "B2B compliance platform frontend built with Next.js and React",
            deployUrl: "https://www.ubotrax.cv/",
            deployLabel: "ubotrax.cv",
            repoUrl: "https://github.com/aniketpal15/UBO",
          },
          {
            name: "Blue Mug Cafe",
            detail:
              "Dark-themed cafe showcase built with React 19 & Vite 6",
            deployUrl: "https://blue-mug-cafe.vercel.app",
            deployLabel: "blue-mug-cafe.vercel.app",
            repoUrl: "https://github.com/aniketpal15/Blue-Mug-Cafe",
          },
          {
            name: "Autonomous QA Inspector",
            detail: "Interactive React inspection UI",
          },
        ],
        tags: ["Next.js", "React 19", "Vite 6", "App Router"],
      },
      {
        id: "tailwind-scss",
        label: "Tailwind & SCSS",
        domainId: "frontend-3d",
        domainLabel: "Frontend & 3D",
        iconKey: "tailwind-scss",
        tagline: "Dark Glassmorphic Design Systems",
        usage:
          "Crafting responsive, pitch-black glassmorphic layouts with clean typography, fluid breakpoints, and custom theming.",
        projects: [
          {
            name: "Personal 3D Portfolio",
            detail:
              "Modular SCSS design tokens, dark surfaces, and mobile-first layouts",
          },
          {
            name: "UBOTRAX",
            detail:
              "Utility-first responsive compliance layouts built with Tailwind CSS",
            deployUrl: "https://www.ubotrax.cv/",
            deployLabel: "ubotrax.cv",
            repoUrl: "https://github.com/aniketpal15/UBO",
          },
          {
            name: "Blue Mug Cafe",
            detail:
              "Dark atmospheric cafe UI styled with Tailwind CSS",
            deployUrl: "https://blue-mug-cafe.vercel.app",
            deployLabel: "blue-mug-cafe.vercel.app",
            repoUrl: "https://github.com/aniketpal15/Blue-Mug-Cafe",
          },
          {
            name: "IoT in Agriculture",
            detail: "Responsive HTML5/CSS3 informational web app",
          },
        ],
        tags: ["Tailwind CSS", "SCSS", "HTML5", "Responsive UI"],
      },
      {
        id: "threejs-blender",
        label: "Three.js & Blender 5",
        domainId: "frontend-3d",
        domainLabel: "Frontend & 3D",
        iconKey: "threejs-blender",
        tagline: "Real-Time WebGL & 3D Assets",
        usage:
          "Blending interactive physics/shaders in the browser with custom 3D modeling for standout web hero experiences.",
        projects: [
          {
            name: "Personal 3D Portfolio",
            detail:
              "Interactive 3D Lanyard ID card, custom WebGL shaders, and depth lighting",
          },
          {
            name: "Blender 5.x Assets",
            detail:
              "Modeled and rendered custom visual elements for web scenes",
          },
        ],
        tags: ["Three.js", "WebGL", "Shaders", "Blender 5.x"],
      },
      {
        id: "motion-ui",
        label: "Framer Motion & GSAP",
        domainId: "frontend-3d",
        domainLabel: "Frontend & 3D",
        iconKey: "motion-ui",
        tagline: "Scroll Choreography & Micro-UX",
        usage:
          "Building tactile hover highlights, physics-backed reveals, and silky smooth scroll timelines across sections.",
        projects: [
          {
            name: "Personal 3D Portfolio",
            detail:
              "GSAP + Framer Motion section reveals paired with Lenis smooth scrolling",
          },
          {
            name: "Blue Mug Cafe",
            detail:
              "Fluid menu reveals and interactive section transitions",
            deployUrl: "https://blue-mug-cafe.vercel.app",
            deployLabel: "blue-mug-cafe.vercel.app",
            repoUrl: "https://github.com/aniketpal15/Blue-Mug-Cafe",
          },
        ],
        tags: ["Framer Motion", "GSAP", "Lenis", "Micro-UX"],
      },
    ],
  },
  {
    id: "backend-db",
    label: "Backend & Databases",
    items: [
      {
        id: "node-express",
        label: "Node.js & Express",
        domainId: "backend-db",
        domainLabel: "Backend & Databases",
        iconKey: "node-express",
        tagline: "MERN APIs & Server Rendering",
        usage:
          "Building REST routes, middleware, templating, and full-stack MERN backend integrations.",
        projects: [
          {
            name: "PinFlora",
            detail:
              "Pinterest-inspired full-stack app with Node.js, Express, MongoDB/Mongoose, and EJS",
          },
          {
            name: "Blue Mug Cafe",
            detail:
              "Express.js backend layer supporting ordering & site workflows",
            deployUrl: "https://blue-mug-cafe.vercel.app",
            deployLabel: "blue-mug-cafe.vercel.app",
            repoUrl: "https://github.com/aniketpal15/Blue-Mug-Cafe",
          },
        ],
        tags: ["Node.js", "Express.js", "REST API", "EJS"],
      },
      {
        id: "fastapi",
        label: "FastAPI & SQLAlchemy",
        domainId: "backend-db",
        domainLabel: "Backend & Databases",
        iconKey: "fastapi",
        tagline: "High-Speed Python Backends",
        usage:
          "Designing typed async APIs, ORM models, and AI-powered inspection endpoints with clean validation.",
        projects: [
          {
            name: "UBOTRAX",
            detail:
              "Compliance intelligence backend APIs and data orchestration",
            deployUrl: "https://www.ubotrax.cv/",
            deployLabel: "ubotrax.cv",
            repoUrl: "https://github.com/aniketpal15/UBO",
          },
          {
            name: "Autonomous QA Inspector",
            detail:
              "FastAPI + SQLAlchemy service integrating Google Gemini API",
          },
        ],
        tags: ["FastAPI", "SQLAlchemy", "Pydantic", "REST"],
      },
      {
        id: "postgres-neo4j",
        label: "PostgreSQL & Neo4j",
        domainId: "backend-db",
        domainLabel: "Backend & Databases",
        iconKey: "postgres-neo4j",
        tagline: "Relational + Graph Data Modeling",
        usage:
          "Combining structured multi-tenant relational storage with graph databases for ownership-chain traversal.",
        projects: [
          {
            name: "UBOTRAX",
            detail:
              "Stores compliance records in PostgreSQL and models beneficial-ownership networks in Neo4j",
            deployUrl: "https://www.ubotrax.cv/",
            deployLabel: "ubotrax.cv",
            repoUrl: "https://github.com/aniketpal15/UBO",
          },
        ],
        tags: ["PostgreSQL", "Neo4j", "Graph DB", "Multi-Tenant"],
      },
      {
        id: "mongodb-mysql",
        label: "MongoDB & MySQL",
        domainId: "backend-db",
        domainLabel: "Backend & Databases",
        iconKey: "mongodb-mysql",
        tagline: "Document & Relational Storage",
        usage:
          "Schema design, Mongoose modeling, SQL querying, and full-stack CRUD persistence across web projects.",
        projects: [
          {
            name: "PinFlora",
            detail:
              "Persistent pin, board, and user schemas via MongoDB & Mongoose",
          },
          {
            name: "SQL & MERN Stack",
            detail:
              "Relational query practice, MySQL setup, and schema modeling",
          },
        ],
        tags: ["MongoDB", "Mongoose", "MySQL", "SQL"],
      },
    ],
  },
  {
    id: "ai-ml-data",
    label: "AI, ML & Data",
    items: [
      {
        id: "xgboost-shap",
        label: "XGBoost & SHAP",
        domainId: "ai-ml-data",
        domainLabel: "AI, ML & Data",
        iconKey: "xgboost-shap",
        tagline: "Explainable ML Classification",
        usage:
          "Feature selection, multi-class gradient boosting, and interpretable prediction dashboards.",
        projects: [
          {
            name: "RNA-Seq Cancer Subtype Predictor",
            detail:
              "Oncology AI Engine using ANOVA SelectKBest, XGBoost, SHAP explainability, and Streamlit to classify 5 cancer subtypes from TCGA data",
            deployUrl: "https://oncologyaieng.streamlit.app/",
            deployLabel: "oncologyaieng.streamlit.app",
            repoUrl:
              "https://github.com/aniketpal15/RNA-Seq-Cancer-Subtype-Predictor",
          },
        ],
        tags: ["XGBoost", "SHAP", "Streamlit", "TCGA"],
      },
      {
        id: "pandas-tf",
        label: "Pandas, Matplotlib & TF",
        domainId: "ai-ml-data",
        domainLabel: "AI, ML & Data",
        iconKey: "pandas-tf",
        tagline: "Data Science & Deep Learning",
        usage:
          "Structured preprocessing, exploratory visualization, and model-building foundations from coursework.",
        projects: [
          {
            name: "AI-ML-journey",
            detail:
              "Documented hands-on Python notebooks covering Pandas, Matplotlib, and TensorFlow workflows",
            repoUrl: "https://github.com/aniketpal15/AI-ML-journey",
          },
        ],
        tags: ["Pandas", "Matplotlib", "TensorFlow", "EDA"],
      },
      {
        id: "llm-apis",
        label: "Gemini & AI APIs",
        domainId: "ai-ml-data",
        domainLabel: "AI, ML & Data",
        iconKey: "llm-apis",
        tagline: "Applied AI & Tooling Proxies",
        usage:
          "Integrating LLM inference into full-stack apps and building quota-monitoring utilities for AI dev workflows.",
        projects: [
          {
            name: "Autonomous QA Inspector",
            detail:
              "Automated inspection powered by Google Gemini API",
          },
          {
            name: "OrbitHub / Aether",
            detail:
              "Dark glassmorphism utility tracking Gemini & Claude token quotas",
          },
        ],
        tags: ["Gemini API", "OpenRouter", "NVIDIA NIM", "AI Tooling"],
      },
    ],
  },
  {
    id: "cloud-tools-iot",
    label: "Cloud, Tools & IoT",
    items: [
      {
        id: "git-github",
        label: "Git & GitHub",
        domainId: "cloud-tools-iot",
        domainLabel: "Cloud, Tools & IoT",
        iconKey: "git-github",
        tagline: "Version Control & Collaboration",
        usage:
          "Clean repository structure, branching workflows, public documentation, and cloud dev with Codespaces.",
        projects: [
          {
            name: "Public Portfolio Repos",
            detail:
              "Maintains UBO, DSA-java-, AI-ML-journey, RNA-Seq Predictor, and CodeAlpha projects",
          },
          {
            name: "GitHub Codespaces",
            detail: "Cloud-based development environments",
          },
        ],
        tags: ["Git", "GitHub", "Codespaces", "Docs"],
      },
      {
        id: "vercel-gcp",
        label: "Vercel & Google Cloud",
        domainId: "cloud-tools-iot",
        domainLabel: "Cloud, Tools & IoT",
        iconKey: "vercel-gcp",
        tagline: "Deployment & Cloud Foundations",
        usage:
          "Continuous frontend hosting on Vercel paired with hands-on cloud labs and BigQuery foundations.",
        projects: [
          {
            name: "Blue Mug Cafe (Vercel)",
            detail: "Live dark-themed cafe web app deployed on Vercel",
            deployUrl: "https://blue-mug-cafe.vercel.app",
            deployLabel: "blue-mug-cafe.vercel.app",
            repoUrl: "https://github.com/aniketpal15/Blue-Mug-Cafe",
          },
          {
            name: "Currency Converter (Vercel)",
            detail: "Live currency conversion app hosted on Vercel",
            deployUrl: "https://currency-converter-nu-flax.vercel.app",
            deployLabel: "currency-converter-nu-flax.vercel.app",
          },
          {
            name: "Photography Portfolio (Vercel)",
            detail: "Editorial photography showcase hosted on Vercel",
            deployUrl: "https://advphotography.vercel.app",
            deployLabel: "advphotography.vercel.app",
            repoUrl: "https://github.com/aniketpal15/Photography-portfolio",
          },
          {
            name: "GCP Study Jams 2025",
            detail:
              "Tier 1 Nationally finisher; Arcade labs & BigQuery",
          },
        ],
        tags: ["Vercel", "GCP", "BigQuery", "CI/CD"],
      },
      {
        id: "arduino-iot",
        label: "Arduino & Electronics",
        domainId: "cloud-tools-iot",
        domainLabel: "Cloud, Tools & IoT",
        iconKey: "arduino-iot",
        tagline: "Embedded Prototyping & Hardware",
        usage:
          "Sensor integration, actuator logic, LCD interfaces, and hands-on hardware repair/modding.",
        projects: [
          {
            name: "Smart Parking System",
            detail:
              "Arduino Uno prototype with 16x2 I2C LCD, servo gate, and 6 IR slot sensors",
          },
          {
            name: "Display & Hardware Mods",
            detail:
              "Repurposed Zebronics LCD panel via SMPS + HDMI decoder",
          },
        ],
        tags: ["Arduino Uno", "IR Sensors", "I2C LCD", "DIY Hardware"],
      },
    ],
  },
];

export const ALL_TECH_ITEMS: TechItem[] = TECH_DOMAINS.flatMap(
  (domain) => domain.items
);
