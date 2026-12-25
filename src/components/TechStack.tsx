"use client";

import { Box, BrainCircuit, Cloud, Layers } from "lucide-react";
import styles from "./TechStack.module.scss";

const STACK_COLUMNS = [
  {
    title: "Full-Stack",
    icon: Layers,
    items: [
      "Next.js",
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "SQL",
      "PostgreSQL",
      "FastAPI",
      "EJS",
    ],
  },
  {
    title: "AI/ML & Data",
    icon: BrainCircuit,
    items: ["Python", "NumPy", "XGBoost", "SHAP", "Streamlit"],
  },
  {
    title: "3D, Shaders & Motion",
    icon: Box,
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
    title: "Languages & Cloud",
    icon: Cloud,
    items: [
      "Java",
      "C",
      "JavaScript",
      "Git",
      "Vercel",
      "Cloudflare Pages",
      "Supabase",
    ],
  },
];

export default function TechStack() {
  return (
    <section id="stack" className={styles.section}>
      <div className={styles.header}>
        <span className={styles.eyebrow}>02 // TECHNICAL ARSENAL</span>
        <h2 className={styles.title}>Tech Stack</h2>
      </div>

      <div className={styles.grid}>
        {STACK_COLUMNS.map((col) => {
          const Icon = col.icon;
          return (
            <article key={col.title} className={styles.panel}>
              <div className={styles.panelHead}>
                <Icon size={20} />
                <h3>{col.title}</h3>
              </div>
              <div className={styles.pills}>
                {col.items.map((item) => (
                  <span key={item} className={styles.pill}>
                    {item}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
