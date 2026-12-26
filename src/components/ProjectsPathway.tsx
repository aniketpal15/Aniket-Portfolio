"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Github } from "lucide-react";
import styles from "./ProjectsPathway.module.scss";

gsap.registerPlugin(ScrollTrigger);

interface PathwayProject {
  step: string;
  title: string;
  category: string;
  description: string;
  stack: string;
  githubUrl: string;
  githubLabel: string;
}

const PATHWAY_PROJECTS: PathwayProject[] = [
  {
    step: "01",
    title: "UBO Compliance & Entity Registry (MVP)",
    category: "B2B COMPLIANCE SAAS",
    description:
      "Multi-tenant beneficial ownership resolution and sanctions screening engine querying GLEIF, SEC EDGAR, and OFAC registries in real time.",
    stack: "TypeScript · SQL · PostgreSQL · Supabase · Vercel",
    githubUrl: "https://github.com/aniketpal15/UBO",
    githubLabel: "github.com/aniketpal15/UBO",
  },
  {
    step: "02",
    title: "RNA-Seq Cancer Subtype Predictor",
    category: "EXPLAINABLE AI / BIOINFORMATICS",
    description:
      "High-dimensional TCGA gene expression classifier using ANOVA SelectKBest feature selection, XGBoost, and per-sample SHAP biomarker attribution.",
    stack: "Python · XGBoost · SHAP · ANOVA SelectKBest · Streamlit",
    githubUrl: "https://github.com/aniketpal15/RNA-Seq-Cancer-Subtype-Predictor",
    githubLabel: "github.com/aniketpal15/RNA-Seq-Cancer-Subtype-Predictor",
  },
  {
    step: "03",
    title: "AgyFlow",
    category: "DEVELOPER WORKFLOW & AUTOMATION",
    description:
      "Developer workflow automation toolkit built to streamline repetitive engineering tasks and command pipelines.",
    stack: "JavaScript · Node.js · CLI Automation",
    githubUrl: "https://github.com/aniketpal15/AgyFlow",
    githubLabel: "github.com/aniketpal15/AgyFlow",
  },
  {
    step: "04",
    title: "Blue Mug Cafe",
    category: "DARK 3D SHOWCASE WEBSITE",
    description:
      "Atmospheric dark-mode hospitality website featuring interactive visuals, smooth scroll choreography, and edge deployment.",
    stack: "JavaScript · Three.js · GSAP · Vercel",
    githubUrl: "https://github.com/aniketpal15/Blue-Mug-Cafe",
    githubLabel: "github.com/aniketpal15/Blue-Mug-Cafe",
  },
  {
    step: "05",
    title: "NexaShop",
    category: "FULL-STACK E-COMMERCE UI",
    description:
      "Modern storefront web application with responsive product browsing, cart state management, and fast edge hosting.",
    stack: "JavaScript · HTML5 · CSS3 · Vercel",
    githubUrl: "https://github.com/aniketpal15/NexaShop",
    githubLabel: "github.com/aniketpal15/NexaShop",
  },
  {
    step: "06",
    title: "Weather Vista",
    category: "REAL-TIME FORECAST WEB APP",
    description:
      "Live weather dashboard fetching atmospheric metrics, hourly conditions, and multi-city forecasts via REST APIs.",
    stack: "JavaScript · REST APIs · CSS3 · Vercel",
    githubUrl: "https://github.com/aniketpal15/Weather-Vista",
    githubLabel: "github.com/aniketpal15/Weather-Vista",
  },
  {
    step: "07",
    title: "CodeAlpha Java Suite",
    category: "JAVA ENGINEERING & ALGORITHMS",
    description:
      "Three-part Java engineering suite covering an AI Chatbot, Stock Trading Platform simulation, and Student Grade Tracker.",
    stack: "Java · OOP · Data Structures · File I/O",
    githubUrl: "https://github.com/aniketpal15/CodeAlpha_AIChatbot",
    githubLabel: "github.com/aniketpal15/CodeAlpha_AIChatbot",
  },
  {
    step: "08",
    title: "Arduino Uno Smart Car Parking System",
    category: "EMBEDDED IOT HARDWARE",
    description:
      "Automated multi-bay occupancy controller using 8 IR proximity sensors, a servo-actuated entry gate, and live slot telemetry on an I2C LCD.",
    stack: "Arduino Uno · C/C++ · 8 IR Sensors · Servo Gate · I2C LCD",
    githubUrl: "https://github.com/aniketpal15",
    githubLabel: "github.com/aniketpal15",
  },
];

export default function ProjectsPathway() {
  const pathwayRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const pathway = pathwayRef.current;
    const progressBar = progressBarRef.current;
    if (!pathway || !progressBar) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      gsap.set(progressBar, { scaleY: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressBar,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: pathway,
            start: "top 65%",
            end: "bottom 75%",
            scrub: true,
          },
        }
      );

      const rows = gsap.utils.toArray<HTMLElement>("[data-pathway-row]");
      rows.forEach((row) => {
        gsap.fromTo(
          row,
          { opacity: 0.25, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: "power2.out",
            scrollTrigger: {
              trigger: row,
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, pathwayRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section id="projects" className={styles.section}>
      <div className={styles.headerRow}>
        <div className={styles.headerLeft}>
          <span className={styles.eyebrow}>03 // SELECTED SYSTEMS</span>
          <h2 className={styles.title}>Featured Projects</h2>
        </div>
        <a
          href="https://github.com/aniketpal15?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.allReposLink}
        >
          <span>8 BUILDS • VIEW ALL ON GITHUB</span>
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>

      <div ref={pathwayRef} className={styles.pathway}>
        <div className={styles.centerTrack} aria-hidden="true">
          <div ref={progressBarRef} className={styles.centerProgress} />
        </div>

        {PATHWAY_PROJECTS.map((project, index) => {
          const isRight = index % 2 === 1;
          return (
            <div
              key={project.step}
              data-pathway-row
              className={styles.stepRow}
            >
              <span className={styles.nodeDot} aria-hidden="true" />

              <article
                className={`${styles.item} ${
                  isRight ? styles.colRight : styles.colLeft
                }`}
              >
                <div className={styles.metaLine}>
                  <span className={styles.step}>{project.step}</span>
                  <span className={styles.divider}>/</span>
                  <span className={styles.category}>{project.category}</span>
                </div>

                <h3 className={styles.projectTitle}>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.titleLink}
                  >
                    <span>{project.title}</span>
                    <ArrowUpRight
                      size={18}
                      className={styles.titleArrow}
                      aria-hidden="true"
                    />
                  </a>
                </h3>

                <p className={styles.description}>{project.description}</p>

                <p className={styles.stackLine}>{project.stack}</p>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.githubLink}
                >
                  <Github size={13} aria-hidden="true" />
                  <span>{project.githubLabel}</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </article>
            </div>
          );
        })}
      </div>
    </section>
  );
}
