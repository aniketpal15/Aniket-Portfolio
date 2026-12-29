"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Atom,
  Box,
  BrainCircuit,
  Cloud,
  Code,
  Cpu,
  Database,
  FileCode2,
  Flame,
  GitBranch,
  Globe,
  Layers,
  Palette,
  Server,
  Sparkles,
  Terminal,
  Triangle,
  Wind,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import styles from "./TechStack.module.scss";

interface ToolNode {
  id: string;
  name: string;
  detail: string;
  accent: string;
  icon: LucideIcon;
  side: "left" | "right";
  x: number;
  y: number;
}

const TOOLKIT: ToolNode[] = [
  // Left Cluster (16 tools — Full-Stack, Databases & AI/ML)
  {
    id: "nextjs",
    name: "Next.js",
    detail: "App Router SSR, API routes & edge-optimized TypeScript web apps.",
    accent: "#ffffff",
    icon: Layers,
    side: "left",
    x: 14,
    y: 9,
  },
  {
    id: "react",
    name: "React",
    detail: "Composable UI systems, concurrent rendering & interactive 3D hooks.",
    accent: "#38bdf8",
    icon: Atom,
    side: "left",
    x: 39,
    y: 13,
  },
  {
    id: "nodejs",
    name: "Node.js",
    detail: "Event-driven REST APIs, auth pipelines & scalable backend services.",
    accent: "#4ade80",
    icon: Server,
    side: "left",
    x: 64,
    y: 8,
  },
  {
    id: "express",
    name: "Express.js",
    detail: "Modular routing, middleware pipelines & full-stack MERN backends.",
    accent: "#cbd5e1",
    icon: Server,
    side: "left",
    x: 88,
    y: 15,
  },
  {
    id: "mongodb",
    name: "MongoDB",
    detail: "NoSQL document modeling & aggregation pipelines for web apps.",
    accent: "#22c55e",
    icon: Database,
    side: "left",
    x: 13,
    y: 33,
  },
  {
    id: "mongoose",
    name: "Mongoose",
    detail: "Typed ODM schemas, hooks & validation for PinFlora & MERN apps.",
    accent: "#f87171",
    icon: Database,
    side: "left",
    x: 38,
    y: 37,
  },
  {
    id: "ejs",
    name: "EJS",
    detail: "Server-rendered expressive templates & dynamic SSR views.",
    accent: "#fbbf24",
    icon: Code,
    side: "left",
    x: 63,
    y: 32,
  },
  {
    id: "sql",
    name: "SQL",
    detail: "Relational schema design, joins, indexing & compliance queries.",
    accent: "#60a5fa",
    icon: Database,
    side: "left",
    x: 87,
    y: 38,
  },
  {
    id: "postgres",
    name: "PostgreSQL",
    detail: "Multi-tenant RLS relational modeling for UBOTRAX compliance.",
    accent: "#60a5fa",
    icon: Database,
    side: "left",
    x: 14,
    y: 57,
  },
  {
    id: "fastapi",
    name: "FastAPI",
    detail: "High-throughput async Python APIs & Zod/Pydantic validation.",
    accent: "#2dd4bf",
    icon: Zap,
    side: "left",
    x: 39,
    y: 62,
  },
  {
    id: "php",
    name: "PHP",
    detail: "Server-side web scripting & relational database integrations.",
    accent: "#818cf8",
    icon: Code,
    side: "left",
    x: 64,
    y: 57,
  },
  {
    id: "python",
    name: "Python",
    detail: "ML data pipelines, FastAPI backends & scientific computing.",
    accent: "#f59e0b",
    icon: Terminal,
    side: "left",
    x: 88,
    y: 63,
  },
  {
    id: "numpy",
    name: "NumPy",
    detail: "Vectorized numerical arrays & statistical RNA-Seq feature prep.",
    accent: "#38bdf8",
    icon: BrainCircuit,
    side: "left",
    x: 15,
    y: 83,
  },
  {
    id: "xgboost",
    name: "XGBoost",
    detail: "Gradient-boosted multi-class classifiers for TCGA genomics.",
    accent: "#f97316",
    icon: BrainCircuit,
    side: "left",
    x: 40,
    y: 87,
  },
  {
    id: "shap",
    name: "SHAP",
    detail: "TreeExplainer biomarker attribution & transparent ML diagnostics.",
    accent: "#a78bfa",
    icon: Sparkles,
    side: "left",
    x: 64,
    y: 82,
  },
  {
    id: "streamlit",
    name: "Streamlit",
    detail: "Interactive oncology & ML prediction web apps deployed live.",
    accent: "#fb7185",
    icon: Globe,
    side: "left",
    x: 87,
    y: 87,
  },

  // Right Cluster (16 tools — 3D, Shaders, Motion, Languages & Cloud)
  {
    id: "threejs",
    name: "Three.js",
    detail: "Real-time WebGL scenes, custom geometries & physics rigs.",
    accent: "#00f0ff",
    icon: Box,
    side: "right",
    x: 13,
    y: 9,
  },
  {
    id: "r3f",
    name: "React Three Fiber",
    detail: "Declarative React 3D scenes & interactive lanyard physics.",
    accent: "#38bdf8",
    icon: Box,
    side: "right",
    x: 38,
    y: 14,
  },
  {
    id: "glsl",
    name: "GLSL Shaders",
    detail: "Custom GPU fragment shaders, rim lighting & procedural effects.",
    accent: "#818cf8",
    icon: Flame,
    side: "right",
    x: 63,
    y: 8,
  },
  {
    id: "gsap",
    name: "GSAP",
    detail: "ScrollTrigger choreography & 60fps timeline storytelling.",
    accent: "#4ade80",
    icon: Wind,
    side: "right",
    x: 87,
    y: 13,
  },
  {
    id: "lenis",
    name: "Lenis",
    detail: "Silky inertia smooth scrolling synced with GSAP ScrollTrigger.",
    accent: "#a78bfa",
    icon: Wind,
    side: "right",
    x: 12,
    y: 33,
  },
  {
    id: "framer",
    name: "Framer Motion",
    detail: "Spring physics, layout transitions & magnetic micro-interactions.",
    accent: "#e879f9",
    icon: Sparkles,
    side: "right",
    x: 37,
    y: 38,
  },
  {
    id: "blender",
    name: "Blender",
    detail: "3D asset modeling, materials & scene preparation for WebGL.",
    accent: "#f97316",
    icon: Box,
    side: "right",
    x: 62,
    y: 33,
  },
  {
    id: "scss",
    name: "SCSS",
    detail: "Modular design tokens, glassmorphism mixins & responsive grids.",
    accent: "#f472b6",
    icon: Palette,
    side: "right",
    x: 87,
    y: 37,
  },
  {
    id: "java",
    name: "Java",
    detail: "NPTEL certified OOP systems, collections & CodeAlpha apps.",
    accent: "#f59e0b",
    icon: Cpu,
    side: "right",
    x: 13,
    y: 57,
  },
  {
    id: "c",
    name: "C",
    detail: "NPTEL certified systems programming, pointers & DSA foundations.",
    accent: "#60a5fa",
    icon: Cpu,
    side: "right",
    x: 38,
    y: 62,
  },
  {
    id: "javascript",
    name: "JavaScript",
    detail: "ESNext async apps, DOM choreography & REST API integrations.",
    accent: "#facc15",
    icon: FileCode2,
    side: "right",
    x: 63,
    y: 57,
  },
  {
    id: "typescript",
    name: "TypeScript",
    detail: "End-to-end type safety across React UIs, Zod & Node backends.",
    accent: "#38bdf8",
    icon: FileCode2,
    side: "right",
    x: 88,
    y: 62,
  },
  {
    id: "git",
    name: "Git & GitHub",
    detail: "Clean branching workflows, CI-ready repos & shipping.",
    accent: "#fb7185",
    icon: GitBranch,
    side: "right",
    x: 14,
    y: 83,
  },
  {
    id: "vercel",
    name: "Vercel",
    detail: "Zero-config edge deployments & preview builds for Next.js apps.",
    accent: "#ffffff",
    icon: Triangle,
    side: "right",
    x: 39,
    y: 87,
  },
  {
    id: "cloudflare",
    name: "Cloudflare Pages",
    detail: "Global edge hosting & fast static delivery on Cloudflare.",
    accent: "#f97316",
    icon: Cloud,
    side: "right",
    x: 64,
    y: 82,
  },
  {
    id: "supabase",
    name: "Supabase",
    detail: "Managed PostgreSQL, auth & Row-Level Security for SaaS.",
    accent: "#4ade80",
    icon: Database,
    side: "right",
    x: 87,
    y: 87,
  },
];

const TOTAL_TOOLS = TOOLKIT.length;

export default function TechStack() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // Trigger 360-degree clockwise spoke + icon entrance once section enters viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Mark entrance complete so all subsequent hovers respond immediately
  useEffect(() => {
    if (!inView) return;
    const id = window.setTimeout(() => setHasEntered(true), 1200);
    return () => window.clearTimeout(id);
  }, [inView]);

  const hasHover = activeIndex !== null;
  const leftTools = TOOLKIT.filter((t) => t.side === "left");
  const rightTools = TOOLKIT.filter((t) => t.side === "right");

  const getDetailPosClass = (x: number, y: number) => {
    const vert = y > 72 ? styles.toolPopAbove : "";
    const horiz =
      x < 28 ? styles.toolPopLeft : x > 72 ? styles.toolPopRight : "";
    return `${styles.toolPopDetail} ${vert} ${horiz}`.trim();
  };

  return (
    <section ref={sectionRef} id="stack" className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.title}>
          My Tech Stack{" "}
          <span className={styles.titleMuted}>
            — every language, framework &amp; system I ship with.
          </span>
        </h2>
      </div>

      {/* Desktop Radial Pinwheel + Flanking Floating Tool Icons */}
      <div className={styles.stage}>
        {/* Left Floating Tool Cluster */}
        <div className={styles.cluster}>
          {leftTools.map((tool, leftIdx) => {
            const globalIdx = TOOLKIT.findIndex((t) => t.id === tool.id);
            const Icon = tool.icon;
            const isActive = globalIdx === activeIndex;
            const clockwiseOrder =
              rightTools.length + (leftTools.length - 1 - leftIdx);
            return (
              <motion.button
                key={tool.id}
                type="button"
                onMouseEnter={() => setActiveIndex(globalIdx)}
                onMouseLeave={() => setActiveIndex(null)}
                onClick={() =>
                  setActiveIndex((prev) =>
                    prev === globalIdx ? null : globalIdx
                  )
                }
                initial={{ opacity: 0, scale: 0.72, y: 14 }}
                animate={
                  inView
                    ? {
                        opacity: hasHover ? (isActive ? 1 : 0.24) : 1,
                        scale: hasHover ? (isActive ? 1.14 : 0.94) : 1,
                        y: 0,
                      }
                    : { opacity: 0, scale: 0.72, y: 14 }
                }
                transition={{
                  duration: hasHover ? 0.09 : hasEntered ? 0.16 : 0.35,
                  delay: hasHover
                    ? 0
                    : hasEntered
                      ? clockwiseOrder * 0.015
                      : inView
                        ? 0.06 + clockwiseOrder * 0.028
                        : 0,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`${styles.toolNode} ${
                  isActive ? styles.toolNodeActive : ""
                }`}
                style={{ left: `${tool.x}%`, top: `${tool.y}%` }}
              >
                <span
                  className={styles.toolIconBox}
                  style={{
                    borderColor: isActive ? tool.accent : undefined,
                    boxShadow: isActive
                      ? `0 0 22px ${tool.accent}44`
                      : undefined,
                  }}
                >
                  <Icon size={20} style={{ color: tool.accent }} />
                </span>
                <span className={styles.toolLabel}>{tool.name}</span>
                {isActive && (
                  <span className={getDetailPosClass(tool.x, tool.y)}>
                    {tool.detail}
                  </span>
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Center Radial Spoke Dial (360° clockwise reveal + slow rotation) */}
        <div className={styles.dialWrap}>
          <svg
            viewBox="0 0 500 500"
            className={`${styles.dialSvg} ${
              inView ? styles.dialSvgSpinning : ""
            }`}
            aria-hidden="true"
          >
            {TOOLKIT.map((tool, i) => {
              const angleDeg = (i / TOTAL_TOOLS) * 360 - 90;
              const angleRad = (angleDeg * Math.PI) / 180;
              const innerR = 172;
              const outerR = i === activeIndex ? 242 : 228;
              const x1 = 250 + Math.cos(angleRad) * innerR;
              const y1 = 250 + Math.sin(angleRad) * innerR;
              const x2 = 250 + Math.cos(angleRad) * outerR;
              const y2 = 250 + Math.sin(angleRad) * outerR;
              const isActive = i === activeIndex;

              return (
                <g
                  key={tool.id}
                  style={{
                    opacity: inView ? 1 : 0,
                    transform: inView ? "scale(1)" : "scale(0.86)",
                    transformOrigin: "250px 250px",
                    transition: `opacity 0.32s ease ${0.04 + i * 0.028}s, transform 0.32s ease ${0.04 + i * 0.028}s`,
                  }}
                >
                  <line
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={
                      isActive ? "#00f0ff" : "rgba(255, 255, 255, 0.26)"
                    }
                    strokeWidth={isActive ? 2.8 : 1.5}
                    strokeLinecap="round"
                  />
                  <circle
                    cx={x2}
                    cy={y2}
                    r={isActive ? 6.8 : 4.5}
                    fill={isActive ? "#00f0ff" : "#e2e8f0"}
                  />
                </g>
              );
            })}
          </svg>

          <div className={styles.dialCenter}>
            <span className={styles.dialCount}>{TOTAL_TOOLS} tools.</span>
            <span className={styles.dialSub}>Zero handoffs.</span>
          </div>
        </div>

        {/* Right Floating Tool Cluster */}
        <div className={styles.cluster}>
          {rightTools.map((tool, rightIdx) => {
            const globalIdx = TOOLKIT.findIndex((t) => t.id === tool.id);
            const Icon = tool.icon;
            const isActive = globalIdx === activeIndex;
            return (
              <motion.button
                key={tool.id}
                type="button"
                onMouseEnter={() => setActiveIndex(globalIdx)}
                onMouseLeave={() => setActiveIndex(null)}
                onClick={() =>
                  setActiveIndex((prev) =>
                    prev === globalIdx ? null : globalIdx
                  )
                }
                initial={{ opacity: 0, scale: 0.72, y: 14 }}
                animate={
                  inView
                    ? {
                        opacity: hasHover ? (isActive ? 1 : 0.24) : 1,
                        scale: hasHover ? (isActive ? 1.14 : 0.94) : 1,
                        y: 0,
                      }
                    : { opacity: 0, scale: 0.72, y: 14 }
                }
                transition={{
                  duration: hasHover ? 0.09 : hasEntered ? 0.16 : 0.35,
                  delay: hasHover
                    ? 0
                    : hasEntered
                      ? rightIdx * 0.015
                      : inView
                        ? 0.06 + rightIdx * 0.028
                        : 0,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`${styles.toolNode} ${
                  isActive ? styles.toolNodeActive : ""
                }`}
                style={{ left: `${tool.x}%`, top: `${tool.y}%` }}
              >
                <span
                  className={styles.toolIconBox}
                  style={{
                    borderColor: isActive ? tool.accent : undefined,
                    boxShadow: isActive
                      ? `0 0 22px ${tool.accent}44`
                      : undefined,
                  }}
                >
                  <Icon size={20} style={{ color: tool.accent }} />
                </span>
                <span className={styles.toolLabel}>{tool.name}</span>
                {isActive && (
                  <span className={getDetailPosClass(tool.x, tool.y)}>
                    {tool.detail}
                  </span>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Mobile Compact Grid Fallback */}
      <div className={styles.mobileGrid}>
        {TOOLKIT.map((tool, idx) => {
          const Icon = tool.icon;
          const isActive = idx === activeIndex;
          return (
            <button
              key={tool.id}
              type="button"
              onClick={() =>
                setActiveIndex((prev) => (prev === idx ? null : idx))
              }
              className={`${styles.mobileNode} ${
                isActive ? styles.mobileNodeActive : ""
              }`}
              style={{ opacity: hasHover ? (isActive ? 1 : 0.38) : 1 }}
            >
              <Icon size={18} style={{ color: tool.accent }} />
              <span>{tool.name}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
