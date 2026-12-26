export type ProjectCategory = 'All' | 'Full-Stack' | 'AI-ML' | '3D & Hardware';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  description: string;
  impact: string;
  stack: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface TechGroup {
  id: string;
  index: string;
  title: string;
  accent: 'cyan' | 'amber';
  items: string[];
}

export interface TimelineItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  type: 'Internship' | 'Venture' | 'Leadership';
  summary: string;
  highlights: string[];
}

export const PORTFOLIO_DATA = {
  profile: {
    name: 'Aniket Pal',
    monogram: 'AP.',
    tagline: 'Full-Stack Web Developer • AI/ML Builder • DSA Solver',
    heroSubtitle:
      'Building scalable full-stack platforms, AI/ML engines & interactive 3D web experiences.',
    location: 'Kolkata, India',
    availability: 'Open to Software Engineering & AI/ML Internships',
    education: {
      degree: 'B.Tech CSE (Networks), 2nd Year',
      institution: 'University of Engineering and Management (UEM), Kolkata',
      expected: 'Expected 2029',
      sgpa: 'Sem 1 SGPA: 8.61 | Sem 2 SGPA: 7.95',
    },
    portraits: {
      heroCutout: '/assets/images/5.png',
      aboutCutout: '/assets/images/4.png',
    },
  },
  metrics: [
    { label: 'LeetCode Solved', value: '100+', detail: 'Handle: Aniketfast' },
    { label: 'Academic SGPA', value: '8.61 / 7.95', detail: 'UEM Kolkata (Sem 1 & 2)' },
    { label: 'NPTEL Certified', value: '2x', detail: 'C & Java Programming' },
    { label: 'Cloud & Full-Stack', value: 'Google Cloud', detail: 'Arcade Badges • MERN & SQL' },
  ],
  credentials: [
    '100+ LeetCode Problems Solved (Aniketfast)',
    '2x NPTEL Certified (C & Java)',
    'Google Cloud Skills Boost Arcade Badges',
    'MERN & SQL Certified (Apna College)',
    'Enrolled in Apna College AI/ML Prime',
  ],
  socials: {
    email: 'aniketpal863@gmail.com',
    phone: '+91 9830813359',
    linkedin: 'https://www.linkedin.com/in/aniket-pal-407639378',
    github: 'https://github.com/aniketpal15',
    leetcode: 'https://leetcode.com/u/Aniketfast/',
  },
  techStack: [
    {
      id: 'fullstack',
      index: '01',
      title: 'Full-Stack',
      accent: 'cyan',
      items: [
        'Next.js',
        'React',
        'Node.js',
        'Express.js',
        'MongoDB',
        'Mongoose',
        'EJS',
        'SQL',
        'PostgreSQL',
        'FastAPI',
        'PHP',
      ],
    },
    {
      id: 'aiml',
      index: '02',
      title: 'AI/ML & Data',
      accent: 'amber',
      items: ['Python', 'NumPy', 'XGBoost', 'SHAP', 'Streamlit'],
    },
    {
      id: 'three-motion',
      index: '03',
      title: '3D, Shaders & Motion',
      accent: 'cyan',
      items: [
        'Three.js',
        'React Three Fiber',
        'GLSL Shaders',
        'GSAP',
        'Lenis',
        'Framer Motion',
        'Blender',
        'SCSS',
      ],
    },
    {
      id: 'languages-cloud',
      index: '04',
      title: 'Languages & Cloud',
      accent: 'amber',
      items: [
        'Java',
        'C',
        'JavaScript',
        'TypeScript',
        'Git',
        'Vercel',
        'Cloudflare Pages',
        'Supabase',
      ],
    },
  ] satisfies TechGroup[],
  projects: [
    {
      id: 'ubo-compliance',
      index: '01',
      title: 'UBO Compliance & Entity Registry',
      subtitle: 'Multi-Tenant B2B SaaS MVP',
      category: 'Full-Stack',
      description:
        'Software Development Intern project: architected a multi-tenant B2B compliance and beneficial-ownership registry in SQL, automating entity verification across GLEIF, SEC EDGAR, and OFAC sanctions datasets.',
      impact: 'Production multi-tenant SQL pipeline deployed across Supabase, Vercel & Render.',
      stack: ['SQL', 'PostgreSQL', 'Supabase', 'Vercel', 'Render', 'GLEIF / SEC EDGAR / OFAC'],
      githubUrl: 'https://github.com/aniketpal15',
      featured: true,
    },
    {
      id: 'rnaseq-oncology',
      index: '02',
      title: 'RNA-Seq Cancer Subtype Predictor',
      subtitle: 'Oncology AI Engine',
      category: 'AI-ML',
      description:
        'End-to-end Streamlit machine learning application classifying five cancer subtypes from high-dimensional TCGA gene expression profiles using ANOVA SelectKBest feature selection, XGBoost, and SHAP TreeExplainer.',
      impact: 'Interpretable multi-class genomic classification with per-patient SHAP explanations.',
      stack: ['Python', 'XGBoost', 'SHAP', 'ANOVA SelectKBest', 'Streamlit', 'NumPy'],
      githubUrl: 'https://github.com/aniketpal15',
      featured: true,
    },
    {
      id: 'orbithub-aether',
      index: '03',
      title: 'OrbitHub / Aether',
      subtitle: 'Multi-Account AI Quota Utility',
      category: 'Full-Stack',
      description:
        'Dark glassmorphic desktop utility built to monitor and manage Gemini and Claude token quotas across multiple developer accounts in real time with fluid micro-interactions.',
      impact: 'Cross-account LLM quota telemetry in a lightweight native desktop shell.',
      stack: ['React', 'Tailwind CSS', 'Framer Motion', 'Electron / Tauri', 'TypeScript'],
      githubUrl: 'https://github.com/aniketpal15',
      featured: true,
    },
    {
      id: 'pinflora',
      index: '04',
      title: 'PinFlora',
      subtitle: 'Social Image-Sharing Platform',
      category: 'Full-Stack',
      description:
        'Full-stack social visual discovery platform with user authentication, curated boards, image uploads, and responsive masonry feeds powered by Express and MongoDB.',
      impact: 'Complete MVC architecture with persistent user collections and media routing.',
      stack: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'EJS'],
      githubUrl: 'https://github.com/aniketpal15',
    },
    {
      id: 'autonomous-qa',
      index: '05',
      title: 'Autonomous QA Inspector',
      subtitle: 'AI-Powered Test & Audit Engine',
      category: 'AI-ML',
      description:
        'Full-stack automated quality inspection platform combining a React dashboard, FastAPI backend, PostgreSQL persistence, and the Google Gemini API to diagnose defects and generate structured QA reports.',
      impact: 'Automated LLM-driven inspection workflow deployed on Vercel.',
      stack: ['React', 'FastAPI', 'PostgreSQL', 'Google Gemini API', 'Vercel'],
      githubUrl: 'https://github.com/aniketpal15',
    },
    {
      id: 'blue-mug-cafe',
      index: '06',
      title: 'Blue Mug Cafe',
      subtitle: 'Dark 3D Showcase Website',
      category: '3D & Hardware',
      description:
        'Atmospheric dark-themed 3D brand showcase crafted with interactive spatial visuals, smooth scroll choreography, and edge-cached delivery on Cloudflare Pages.',
      impact: 'High-contrast 3D web experience with sub-second global edge delivery.',
      stack: ['Three.js', 'GSAP', 'SCSS', 'Cloudflare Pages'],
      githubUrl: 'https://github.com/aniketpal15',
    },
    {
      id: 'codealpha-java',
      index: '07',
      title: 'CodeAlpha Java Suite',
      subtitle: 'AI Chatbot, Trading & Grade Systems',
      category: 'AI-ML',
      description:
        'Three-application Java engineering suite developed during the CodeAlpha internship: an NLP-driven AI Chatbot, a simulated Stock Trading Platform, and a Student Grade Tracker.',
      impact: 'Awarded Internship Completion Certificate + Letter of Recommendation (LOR).',
      stack: ['Java', 'OOP', 'Data Structures', 'Algorithms'],
      githubUrl: 'https://github.com/aniketpal15',
    },
    {
      id: 'smart-parking-iot',
      index: '08',
      title: 'Arduino Uno Smart Car Parking',
      subtitle: 'Embedded IoT Automation System',
      category: '3D & Hardware',
      description:
        'Real-time hardware/IoT parking management system integrating 8 infrared sensors, an automated servo barrier gate, and a 16x2 I2C LCD display for live slot availability.',
      impact: 'Zero-collision automated entry/exit gate control with live slot telemetry.',
      stack: ['Arduino Uno', 'C / C++', '8x IR Sensors', 'Servo Gate', '16x2 I2C LCD'],
      githubUrl: 'https://github.com/aniketpal15',
    },
  ] satisfies ProjectItem[],
  timeline: [
    {
      id: 'ubo-intern',
      period: '2026',
      role: 'Software Development Intern',
      organization: 'UBO B2B Compliance SaaS MVP',
      type: 'Internship',
      summary:
        'Engineered core multi-tenant SQL schemas and external regulatory ingestion pipelines for a B2B compliance and entity registry platform.',
      highlights: [
        'Integrated GLEIF, SEC EDGAR, and OFAC entity & sanctions data',
        'Deployed across Supabase, Vercel, and Render with strict tenant isolation',
      ],
    },
    {
      id: 'codealpha-intern',
      period: 'Sep – Oct 2026',
      role: 'Java Programming Intern',
      organization: 'CodeAlpha',
      type: 'Internship',
      summary:
        'Designed and delivered a multi-module Java software suite spanning conversational AI, simulated trading mechanics, and academic analytics.',
      highlights: [
        'Built AI Chatbot, Stock Trading Platform, and Student Grade Tracker',
        'Earned Internship Certificate and Letter of Recommendation (LOR)',
      ],
    },
    {
      id: 'wadhwani-ignite',
      period: '2026',
      role: 'Venture Builder',
      organization: 'Wadhwani Foundation Ignite Venture',
      type: 'Venture',
      summary:
        'Authored and pitched an autonomous Drone Parcel Delivery venture proposal focused on last-mile logistics efficiency.',
      highlights: [
        'Defined unit economics, payload routing, and operational feasibility',
        'Presented technical architecture and go-to-market roadmap',
      ],
    },
    {
      id: 'uem-organizer',
      period: '2026',
      role: 'Event Organizer',
      organization: 'UEM Kolkata — DriveBlaze / Orion & Esports',
      type: 'Leadership',
      summary:
        'Led end-to-end technical and community operations for flagship campus competitions at UEM Kolkata.',
      highlights: [
        'Organized the Orion Web Dev Challenge & DriveBlaze showcase',
        'Coordinated the UEM Kolkata Online Free Fire Tournament',
      ],
    },
  ] satisfies TimelineItem[],
} as const;
