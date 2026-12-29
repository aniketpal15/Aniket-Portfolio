"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Atom,
  Box,
  BrainCircuit,
  Cpu,
  Database,
  FileCode2,
  Flame,
  GitBranch,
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
  category: string;
  detail: string;
  accent: string;
  icon: LucideIcon;
  side: "left" | "right";
  /** Organic staggered offset inside left/right cluster (x%, y%) */
  x: number;
  y: number;
}

const TOOLKIT: ToolNode[] = [
  // Left Cluster (9 tools)
  {
    id: "nextjs",
    name: "Next.js",
    category: "FULL-STACK",
    detail: "App Router SSR/SSG architectures, API routes & edge-ready web apps.",
    accent: "#ffffff",
    icon: Layers,
    side: "left",
    x: 16,
    y: 12,
  },
  {
    id: "react",
    name: "React",
    category: "FRONTEND",
    detail: "Component systems, concurrent UI state & interactive 3D hooks.",
    accent: "#00f0ff",
    icon: Atom,
    side: "left",
    x: 60,
    y: 18,
  },
  {
    id: "nodejs",
    name: "Node.js",
    category: "BACKEND",
    detail: "Scalable REST APIs, auth pipelines & Express.js microservices.",
    accent: "#22c55e",
    icon: Server,
    side: "left",
    x: 34,
    y: 34,
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    category: "DATABASE",
    detail: "Multi-tenant SQL schemas, RLS policies & Supabase integrations.",
    accent: "#38bdf8",
    icon: Database,
    side: "left",
    x: 72,
    y: 42,
  },
  {
    id: "mongodb",
    name: "MongoDB",
    category: "DATABASE",
    detail: "Flexible document modeling with Mongoose for social & media apps.",
    accent: "#4ade80",
    icon: Database,
    side: "left",
    x: 14,
    y: 54,
  },
  {
    id: "fastapi",
    name: "FastAPI",
    category: "PYTHON API",
    detail: "High-throughput async Python backends & ML model serving.",
    accent: "#14b8a6",
    icon: Zap,
    side: "left",
    x: 52,
    y: 62,
  },
  {
    id: "python",
    name: "Python",
    category: "AI / ML",
    detail: "Core language for bioinformatics, NumPy, XGBoost & data pipelines.",
    accent: "#f59e0b",
    icon: Terminal,
    side: "left",
    x: 22,
    y: 76,
  },
  {
    id: "xgboost",
    name: "XGBoost",
    category: "MACHINE LEARNING",
    detail: "Gradient-boosted multi-class classifiers for TCGA RNA-Seq genomics.",
    accent: "#f97316",
    icon: BrainCircuit,
    side: "left",
    x: 68,
    y: 80,
  },
  {
    id: "shap",
    name: "SHAP",
    category: "EXPLAINABLE AI",
    detail: "TreeExplainer biomarker attribution & transparent ML diagnostics.",
    accent: "#a78bfa",
    icon: Sparkles,
    side: "left",
    x: 42,
    y: 85,
  },

  // Right Cluster (9 tools)
  {
    id: "threejs",
    name: "Three.js",
    category: "3D & WEBGL",
    detail: "Real-time 3D scenes, React Three Fiber & interactive physics rigs.",
    accent: "#00f0ff",
    icon: Box,
    side: "right",
    x: 28,
    y: 12,
  },
  {
    id: "glsl",
    name: "GLSL Shaders",
    category: "GRAPHICS",
    detail: "Custom GPU fragment shaders, rim lighting & procedural effects.",
    accent: "#818cf8",
    icon: Flame,
    side: "right",
    x: 72,
    y: 18,
  },
  {
    id: "gsap",
    name: "GSAP",
    category: "MOTION",
    detail: "ScrollTrigger choreography & 60fps timeline-driven storytelling.",
    accent: "#4ade80",
    icon: Wind,
    side: "right",
    x: 42,
    y: 34,
  },
  {
    id: "framer",
    name: "Framer Motion",
    category: "UI MOTION",
    detail: "Spring physics, layout transitions & magnetic micro-interactions.",
    accent: "#e879f9",
    icon: Sparkles,
    side: "right",
    x: 80,
    y: 42,
  },
  {
    id: "scss",
    name: "SCSS",
    category: "STYLING",
    detail: "Modular design tokens, glassmorphism mixins & responsive grids.",
    accent: "#f472b6",
    icon: Palette,
    side: "right",
    x: 22,
    y: 54,
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "LANGUAGE",
    detail: "End-to-end type safety across React UIs, Zod & Node backends.",
    accent: "#38bdf8",
    icon: FileCode2,
    side: "right",
    x: 62,
    y: 62,
  },
  {
    id: "java",
    name: "Java & C",
    category: "DSA & SYSTEMS",
    detail: "1000+ DSA problems solved; NPTEL certified in C & Java OOP.",
    accent: "#f59e0b",
    icon: Cpu,
    side: "right",
    x: 32,
    y: 78,
  },
  {
    id: "git",
    name: "Git & GitHub",
    category: "VERSION CONTROL",
    detail: "Clean branching workflows, CI-ready repos & collaborative shipping.",
    accent: "#fb7185",
    icon: GitBranch,
    side: "right",
    x: 76,
    y: 80,
  },
  {
    id: "vercel",
    name: "Vercel & Cloud",
    category: "DEPLOYMENT",
    detail: "Global edge deployments across Vercel, Cloudflare Pages & Supabase.",
    accent: "#ffffff",
    icon: Triangle,
    side: "right",
    x: 50,
    y: 85,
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

  // Mark entrance complete so all subsequent hovers/unhovers respond in ~100ms
  useEffect(() => {
    if (!inView) return;
    const id = window.setTimeout(() => setHasEntered(true), 1000);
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
          My toolkit{" "}
          <span className={styles.titleMuted}>
            — the tools I engineer and ship with.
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
            const clockwiseOrder = 9 + (leftTools.length - 1 - leftIdx);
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
                      ? clockwiseOrder * 0.02
                      : inView
                        ? 0.08 + clockwiseOrder * 0.045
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
                  <Icon size={22} style={{ color: tool.accent }} />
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
            viewBox="0 0 480 480"
            className={`${styles.dialSvg} ${
              inView ? styles.dialSvgSpinning : ""
            }`}
            aria-hidden="true"
          >
            {TOOLKIT.map((tool, i) => {
              const angleDeg = (i / TOTAL_TOOLS) * 360 - 90;
              const angleRad = (angleDeg * Math.PI) / 180;
              const innerR = 152;
              const outerR = i === activeIndex ? 218 : 204;
              const x1 = 240 + Math.cos(angleRad) * innerR;
              const y1 = 240 + Math.sin(angleRad) * innerR;
              const x2 = 240 + Math.cos(angleRad) * outerR;
              const y2 = 240 + Math.sin(angleRad) * outerR;
              const isActive = i === activeIndex;

              return (
                <g
                  key={tool.id}
                  style={{
                    opacity: inView ? 1 : 0,
                    transform: inView ? "scale(1)" : "scale(0.86)",
                    transformOrigin: "240px 240px",
                    transition: `opacity 0.35s ease ${0.05 + i * 0.045}s, transform 0.35s ease ${0.05 + i * 0.045}s`,
                  }}
                >
                  <line
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={
                      isActive ? "#00f0ff" : "rgba(255, 255, 255, 0.28)"
                    }
                    strokeWidth={isActive ? 3 : 1.75}
                    strokeLinecap="round"
                  />
                  <circle
                    cx={x2}
                    cy={y2}
                    r={isActive ? 7.2 : 5.2}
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
                      ? rightIdx * 0.02
                      : inView
                        ? 0.08 + rightIdx * 0.045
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
                  <Icon size={22} style={{ color: tool.accent }} />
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
