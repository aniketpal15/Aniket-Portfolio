<div align="center">

# `AP.` — Aniket Pal | Full-Stack, AI/ML & Interactive 3D Portfolio

**Ultra-dark (`#030306`), GPU-accelerated developer portfolio engineered with Next.js 15, React Three Fiber, GSAP, Framer Motion, and Lenis.**

[![Next.js](https://img.shields.io/badge/Next.js-15.2-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.0-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Three.js](https://img.shields.io/badge/Three.js-R3F-000000?style=for-the-badge&logo=threedotjs&logoColor=white)](https://threejs.org/)
[![GSAP](https://img.shields.io/badge/GSAP-ScrollTrigger-88CE02?style=for-the-badge&logo=greensock&logoColor=black)](https://gsap.com/)
[![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)

[GitHub Repository](https://github.com/aniketpal15/Aniket-Portfolio) · [LinkedIn](https://www.linkedin.com/in/aniketpal15) · [Contact Email](mailto:aniketpal863@gmail.com)

</div>

---

## Architecture Overview

```mermaid
flowchart LR
  A[DotMatrixBackground<br/>Interactive Canvas Grid] --> B[HeroSection<br/>Kinetic Marquee + Fluid Portrait Reveal]
  B --> C[AboutBento + LanyardIDCard3D<br/>Physics 3D ID Card & Certifications]
  C --> D[TechStack<br/>32-Tool Radial Dial & Real Logos]
  D --> E[ProjectsPathway<br/>Curved Loop Rail + Spotlight Cards]
  E --> F[ExperiencePathway<br/>White Spotlight Milestones]
  F --> G[ContactSection<br/>Zod + Nodemailer API Route]
```

---

## Key Sections, Interactive Functions & Controls

| Section | Component(s) | Interactive Features & UI Controls |
| :--- | :--- | :--- |
| **Global Canvas & Smooth Scroll** | `DotMatrixBackground.tsx`, `SmoothScrollProvider.tsx` | Full-viewport cursor-reactive dot-matrix canvas (`radius: 185px`) + Lenis inertia scrolling synced with GSAP `ScrollTrigger`. |
| **Navigation Bar** | `Navbar.tsx` | `AP.` brand anchor, centered glassmorphism pill (`About`, `Stack`, `Projects`, `Experience`, `Contact`), and cursor-tracking white `SpecularButton` **Resume** CTA. |
| **Hero Section** | `HeroSection.tsx` | Two-row counter-scrolling kinetic typography marquee (`PROBLEM SOLVER • AI ENGINEER • DSA SOLVER • FULL-STACK`), stationary WebP cutout + fluid cursor-reveal trail (`2-hover-2.webp`), `SpecularButton` (**Explore Projects**) + **GitHub ↗** CTA, and bottom hairline metrics. |
| **Engineering Profile & 3D ID Card** | `AboutBento.tsx`, `LanyardIDCard3D.tsx` | B.Tech CSE (Class of 2029, UEM Kolkata) profile, 12 verified certification pills, and an interactive **React Three Fiber 3D Lanyard ID Card** with spring-damped drag physics, directional tilt, and 180° click-to-flip front/back faces. |
| **My Tech Stack** | `TechStack.tsx` | Scroll-triggered 360° clockwise spoke & logo reveal (`threshold: 0.12`, replays on every scroll into view), slow-rotating `460px` center radial dial, and **32** organically scattered real transparent logos (`public/tech/`) with instant hover isolation & specification callouts. |
| **Featured Projects** | `ProjectsPathway.tsx` | All **9** GitHub/deployed builds in a curved circular infinite-loop left rail (`width: fit-content`, scoped wheel scrolling + Up/Down controls + active `SpecularButton`) paired with `SpotlightCard` project showcases, **Live Site / View Repo ↗**, and **GitHub** repo buttons. |
| **Experience & Milestones** | `ExperiencePathway.tsx` | 4-item engineering timeline wrapped in white cursor-tracking `SpotlightCard` panels with crisp white active milestone highlight (`2026`). |
| **Contact & Messaging** | `ContactSection.tsx`, `src/app/api/contact/route.ts` | Glassy `SpotlightCard` contact form with client & server **Zod** validation and **Nodemailer** SMTP delivery (`POST /api/contact`). |

---

## Tech Stack & Libraries

| Category | Technologies |
| :--- | :--- |
| **Languages** | TypeScript, JavaScript (ESNext), Python, Java, C, SQL, PHP, GLSL, SCSS |
| **Frontend & 3D** | Next.js 15 (App Router), React 19, Three.js, `@react-three/fiber`, `@react-three/drei`, Lucide React |
| **Animation & UI Primitives** | GSAP (`ScrollTrigger`), Framer Motion, Lenis Smooth Scroll, custom `SpecularButton` & `SpotlightCard` |
| **Backend, Validation & Email** | Next.js Route Handlers (`/api/contact`), Zod, Nodemailer, FastAPI, Node.js, Express.js, PostgreSQL, MongoDB, Supabase |
| **Deployment & Tooling** | Vercel, Cloudflare Pages, Git & GitHub, ESLint 9, Sass (`1.85`) |

---

## Project Structure

```text
Portfolio new/
├── public/
│   ├── assets/images/optimized/   # Compressed WebP portraits (2, 2-hover-2, 6, 7, untitled-design)
│   └── tech/                      # 32 transparent SVG/PNG official technology logos
├── src/
│   ├── app/
│   │   ├── api/contact/route.ts   # POST /api/contact (Zod + Nodemailer)
│   │   ├── icon.svg               # Site favicon
│   │   ├── layout.tsx             # Root layout, fonts & metadata
│   │   └── page.tsx               # Main portfolio page composition
│   ├── components/
│   │   ├── AboutBento.tsx / .module.scss
│   │   ├── ContactSection.tsx / .module.scss
│   │   ├── DotMatrixBackground.tsx / .module.scss
│   │   ├── ExperiencePathway.tsx / .module.scss
│   │   ├── HeroSection.tsx / .module.scss
│   │   ├── LanyardIDCard3D.tsx
│   │   ├── Navbar.tsx / .module.scss
│   │   ├── ProjectsPathway.tsx / .module.scss
│   │   ├── SmoothScrollProvider.tsx
│   │   ├── SpecularButton.tsx / .module.scss
│   │   ├── SpotlightCard.tsx / .module.scss
│   │   └── TechStack.tsx / .module.scss
│   ├── data/
│   │   └── portfolio.ts           # Profile, metrics, certifications & 9 projects data
│   └── styles/
│       ├── _mixins.scss
│       ├── _variables.scss
│       └── globals.scss
├── .env.example                   # SMTP environment variable template
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## Running Locally

```bash
# 1. Install dependencies
npm install

# 2. (Optional) Configure contact form SMTP credentials
cp .env.example .env.local

# 3. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Deploying to Vercel

1. Push this repository to GitHub (`aniketpal15/Aniket-Portfolio`).
2. Import the repository in [Vercel](https://vercel.com/new) — **Framework Preset: Next.js** is auto-detected.
3. Add SMTP environment variables from `.env.example` in **Project Settings → Environment Variables** (if enabling the contact form mailer in production).
4. Click **Deploy**.
