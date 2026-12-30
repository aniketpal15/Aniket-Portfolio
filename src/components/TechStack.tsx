"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { motion } from "framer-motion";
import styles from "./TechStack.module.scss";

interface ToolNode {
  id: string;
  name: string;
  detail: string;
  accent: string;
  logo: string;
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
    logo: "/tech/nextjs.svg",
    side: "left",
    x: 11,
    y: 12,
  },
  {
    id: "react",
    name: "React",
    detail: "Composable UI systems, concurrent rendering & interactive 3D hooks.",
    accent: "#38bdf8",
    logo: "/tech/react.svg",
    side: "left",
    x: 34,
    y: 7,
  },
  {
    id: "nodejs",
    name: "Node.js",
    detail: "Event-driven REST APIs, auth pipelines & scalable backend services.",
    accent: "#4ade80",
    logo: "/tech/nodejs.svg",
    side: "left",
    x: 59,
    y: 15,
  },
  {
    id: "express",
    name: "Express.js",
    detail: "Modular routing, middleware pipelines & full-stack MERN backends.",
    accent: "#cbd5e1",
    logo: "/tech/express.svg",
    side: "left",
    x: 84,
    y: 9,
  },
  {
    id: "mongodb",
    name: "MongoDB",
    detail: "NoSQL document modeling & aggregation pipelines for web apps.",
    accent: "#22c55e",
    logo: "/tech/mongodb.svg",
    side: "left",
    x: 20,
    y: 31,
  },
  {
    id: "mongoose",
    name: "Mongoose",
    detail: "Typed ODM schemas, hooks & validation for PinFlora & MERN apps.",
    accent: "#f87171",
    logo: "/tech/mongoose.svg",
    side: "left",
    x: 45,
    y: 27,
  },
  {
    id: "ejs",
    name: "EJS",
    detail: "Server-rendered expressive templates & dynamic SSR views.",
    accent: "#fbbf24",
    logo: "/tech/ejs.svg",
    side: "left",
    x: 72,
    y: 36,
  },
  {
    id: "sql",
    name: "SQL",
    detail: "Relational schema design, joins, indexing & compliance queries.",
    accent: "#60a5fa",
    logo: "/tech/sql.svg",
    side: "left",
    x: 91,
    y: 28,
  },
  {
    id: "postgres",
    name: "PostgreSQL",
    detail: "Multi-tenant RLS relational modeling for UBOTRAX compliance.",
    accent: "#60a5fa",
    logo: "/tech/postgres.svg",
    side: "left",
    x: 10,
    y: 54,
  },
  {
    id: "fastapi",
    name: "FastAPI",
    detail: "High-throughput async Python APIs & Zod/Pydantic validation.",
    accent: "#2dd4bf",
    logo: "/tech/fastapi.svg",
    side: "left",
    x: 33,
    y: 59,
  },
  {
    id: "php",
    name: "PHP",
    detail: "Server-side web scripting & relational database integrations.",
    accent: "#818cf8",
    logo: "/tech/php.svg",
    side: "left",
    x: 57,
    y: 51,
  },
  {
    id: "python",
    name: "Python",
    detail: "ML data pipelines, FastAPI backends & scientific computing.",
    accent: "#f59e0b",
    logo: "/tech/python.svg",
    side: "left",
    x: 82,
    y: 60,
  },
  {
    id: "numpy",
    name: "NumPy",
    detail: "Vectorized numerical arrays & statistical RNA-Seq feature prep.",
    accent: "#38bdf8",
    logo: "/tech/numpy.svg",
    side: "left",
    x: 17,
    y: 81,
  },
  {
    id: "xgboost",
    name: "XGBoost",
    detail: "Gradient-boosted multi-class classifiers for TCGA genomics.",
    accent: "#f97316",
    logo: "/tech/xgboost.png",
    side: "left",
    x: 42,
    y: 88,
  },
  {
    id: "shap",
    name: "SHAP",
    detail: "TreeExplainer biomarker attribution & transparent ML diagnostics.",
    accent: "#a78bfa",
    logo: "/tech/shap.png",
    side: "left",
    x: 66,
    y: 78,
  },
  {
    id: "streamlit",
    name: "Streamlit",
    detail: "Interactive oncology & ML prediction web apps deployed live.",
    accent: "#fb7185",
    logo: "/tech/streamlit.svg",
    side: "left",
    x: 89,
    y: 86,
  },

  // Right Cluster (16 tools — 3D, Shaders, Motion, Languages & Cloud)
  {
    id: "threejs",
    name: "Three.js",
    detail: "Real-time WebGL scenes, custom geometries & physics rigs.",
    accent: "#00f0ff",
    logo: "/tech/threejs.svg",
    side: "right",
    x: 15,
    y: 8,
  },
  {
    id: "r3f",
    name: "React Three Fiber",
    detail: "Declarative React 3D scenes & interactive lanyard physics.",
    accent: "#38bdf8",
    logo: "/tech/r3f.svg",
    side: "right",
    x: 41,
    y: 16,
  },
  {
    id: "glsl",
    name: "GLSL Shaders",
    detail: "Custom GPU fragment shaders, rim lighting & procedural effects.",
    accent: "#818cf8",
    logo: "/tech/glsl.svg",
    side: "right",
    x: 67,
    y: 9,
  },
  {
    id: "gsap",
    name: "GSAP",
    detail: "ScrollTrigger choreography & 60fps timeline storytelling.",
    accent: "#4ade80",
    logo: "/tech/gsap.svg",
    side: "right",
    x: 90,
    y: 18,
  },
  {
    id: "lenis",
    name: "Lenis",
    detail: "Silky inertia smooth scrolling synced with GSAP ScrollTrigger.",
    accent: "#a78bfa",
    logo: "/tech/lenis.png",
    side: "right",
    x: 11,
    y: 32,
  },
  {
    id: "framer",
    name: "Framer Motion",
    detail: "Spring physics, layout transitions & magnetic micro-interactions.",
    accent: "#e879f9",
    logo: "/tech/framer.svg",
    side: "right",
    x: 36,
    y: 40,
  },
  {
    id: "blender",
    name: "Blender",
    detail: "3D asset modeling, materials & scene preparation for WebGL.",
    accent: "#f97316",
    logo: "/tech/blender.svg",
    side: "right",
    x: 60,
    y: 29,
  },
  {
    id: "scss",
    name: "SCSS",
    detail: "Modular design tokens, glassmorphism mixins & responsive grids.",
    accent: "#f472b6",
    logo: "/tech/scss.svg",
    side: "right",
    x: 85,
    y: 41,
  },
  {
    id: "java",
    name: "Java",
    detail: "NPTEL certified OOP systems, collections & CodeAlpha apps.",
    accent: "#f59e0b",
    logo: "/tech/java.svg",
    side: "right",
    x: 18,
    y: 58,
  },
  {
    id: "c",
    name: "C",
    detail: "NPTEL certified systems programming, pointers & DSA foundations.",
    accent: "#60a5fa",
    logo: "/tech/c.svg",
    side: "right",
    x: 44,
    y: 64,
  },
  {
    id: "javascript",
    name: "JavaScript",
    detail: "ESNext async apps, DOM choreography & REST API integrations.",
    accent: "#facc15",
    logo: "/tech/javascript.svg",
    side: "right",
    x: 69,
    y: 53,
  },
  {
    id: "typescript",
    name: "TypeScript",
    detail: "End-to-end type safety across React UIs, Zod & Node backends.",
    accent: "#38bdf8",
    logo: "/tech/typescript.svg",
    side: "right",
    x: 91,
    y: 65,
  },
  {
    id: "git",
    name: "Git & GitHub",
    detail: "Clean branching workflows, CI-ready repos & shipping.",
    accent: "#fb7185",
    logo: "/tech/git.svg",
    side: "right",
    x: 12,
    y: 84,
  },
  {
    id: "vercel",
    name: "Vercel",
    detail: "Zero-config edge deployments & preview builds for Next.js apps.",
    accent: "#ffffff",
    logo: "/tech/vercel.svg",
    side: "right",
    x: 37,
    y: 89,
  },
  {
    id: "cloudflare",
    name: "Cloudflare Pages",
    detail: "Global edge hosting & fast static delivery on Cloudflare.",
    accent: "#f97316",
    logo: "/tech/cloudflare.svg",
    side: "right",
    x: 61,
    y: 79,
  },
  {
    id: "supabase",
    name: "Supabase",
    detail: "Managed PostgreSQL, auth & Row-Level Security for SaaS.",
    accent: "#4ade80",
    logo: "/tech/supabase.svg",
    side: "right",
    x: 86,
    y: 87,
  },
];

const TOTAL_TOOLS = TOOLKIT.length;

export default function TechStack() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [lastSelectedIndex, setLastSelectedIndex] = useState<number | null>(
    null
  );
  const mobileSelectionTimeout = useRef<number | null>(null);
  const [waveOffsets, setWaveOffsets] = useState<[number, number]>([0, 0]);
  const [draggingWave, setDraggingWave] = useState<number | null>(null);
  const waveDragRef = useRef<{
    lane: number;
    startX: number;
    startOffset: number;
    period: number;
  } | null>(null);
  const waveWasDraggedRef = useRef(false);

  // Trigger 360-degree clockwise spoke + icon entrance every time section enters viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        } else {
          setInView(false);
          setHasEntered(false);
        }
      },
      { threshold: 0.12 }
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

  useEffect(() => {
    return () => {
      if (mobileSelectionTimeout.current !== null) {
        window.clearTimeout(mobileSelectionTimeout.current);
      }
    };
  }, []);

  const clearMobileSelection = () => {
    if (mobileSelectionTimeout.current !== null) {
      window.clearTimeout(mobileSelectionTimeout.current);
      mobileSelectionTimeout.current = null;
    }
    setActiveIndex(null);
  };

  const selectMobileTool = (index: number) => {
    if (mobileSelectionTimeout.current !== null) {
      window.clearTimeout(mobileSelectionTimeout.current);
    }

    setActiveIndex(index);
    setLastSelectedIndex(index);
    mobileSelectionTimeout.current = window.setTimeout(() => {
      setActiveIndex(null);
      mobileSelectionTimeout.current = null;
    }, 2400);
  };

  const handleWavePointerDown = (
    event: ReactPointerEvent<HTMLDivElement>,
    lane: number
  ) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    waveDragRef.current = {
      lane,
      startX: event.clientX,
      startOffset: waveOffsets[lane],
      period: Math.ceil(TOTAL_TOOLS / 2) * 72,
    };
    waveWasDraggedRef.current = false;
    setDraggingWave(lane);
  };

  const handleWavePointerMove = (
    event: ReactPointerEvent<HTMLDivElement>
  ) => {
    const drag = waveDragRef.current;
    if (!drag) return;

    const delta = event.clientX - drag.startX;
    if (Math.abs(delta) > 5) waveWasDraggedRef.current = true;

    setWaveOffsets((current) => {
      const next: [number, number] = [...current] as [number, number];
      next[drag.lane] = drag.startOffset + delta;
      return next;
    });
  };

  const handleWavePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    const drag = waveDragRef.current;
    if (drag) {
      setWaveOffsets((current) => {
        const next: [number, number] = [...current] as [number, number];
        const offset = current[drag.lane] % drag.period;
        next[drag.lane] = offset < 0 ? offset + drag.period : offset;
        return next;
      });
    }
    waveDragRef.current = null;
    setDraggingWave(null);
  };

  const hasHover = activeIndex !== null;
  const leftTools = TOOLKIT.filter((t) => t.side === "left");
  const rightTools = TOOLKIT.filter((t) => t.side === "right");

  const getDetailPosClass = (x: number, y: number) => {
    const vert = y > 72 ? styles.toolPopAbove : "";
    const horiz =
      x < 28 ? styles.toolPopLeft : x > 72 ? styles.toolPopRight : "";
    return `${styles.toolPopDetail} ${vert} ${horiz}`.trim();
  };

  const renderDial = () => (
    <>
      <svg
        viewBox="0 0 460 460"
        className={`${styles.dialSvg} ${inView ? styles.dialSvgSpinning : ""}`}
        aria-hidden="true"
      >
        {TOOLKIT.map((tool, i) => {
          const angleDeg = (i / TOTAL_TOOLS) * 360 - 90;
          const angleRad = (angleDeg * Math.PI) / 180;
          const innerR = 156;
          const outerR = i === activeIndex ? 222 : 208;
          const x1 = 230 + Math.cos(angleRad) * innerR;
          const y1 = 230 + Math.sin(angleRad) * innerR;
          const x2 = 230 + Math.cos(angleRad) * outerR;
          const y2 = 230 + Math.sin(angleRad) * outerR;
          const isActive = i === activeIndex;

          return (
            <g
              key={tool.id}
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "scale(1)" : "scale(0.86)",
                transformOrigin: "230px 230px",
                transition: inView
                  ? `opacity 0.32s ease ${0.04 + i * 0.028}s, transform 0.32s ease ${0.04 + i * 0.028}s`
                  : "opacity 0.15s ease, transform 0.15s ease",
              }}
            >
              <line
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={isActive ? "#00f0ff" : "rgba(255, 255, 255, 0.26)"}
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
    </>
  );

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
                  className={styles.toolLogoWrap}
                  style={{
                    filter: isActive
                      ? `drop-shadow(0 0 12px ${tool.accent}88)`
                      : undefined,
                  }}
                >
                  <img
                    src={tool.logo}
                    alt={tool.name}
                    className={styles.toolLogo}
                    loading="lazy"
                  />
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
        <div className={styles.dialWrap}>{renderDial()}</div>

        {/* Right Floating Tool Cluster */}
        <div className={styles.cluster}>
          {rightTools.map((tool, rightIdx) => {
            const globalIdx = TOOLKIT.findIndex((t) => t.id === tool.id);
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
                  className={styles.toolLogoWrap}
                  style={{
                    filter: isActive
                      ? `drop-shadow(0 0 12px ${tool.accent}88)`
                      : undefined,
                  }}
                >
                  <img
                    src={tool.logo}
                    alt={tool.name}
                    className={styles.toolLogo}
                    loading="lazy"
                  />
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

      {/* Mobile React Bits-style wave loop + dark active tool bar */}
      <div
        className={`${styles.mobileWaveStage} ${
          activeIndex !== null ? styles.mobileWaveStageActive : ""
        }`}
        onClick={clearMobileSelection}
      >
        {[0, 1].map((lane) => {
          const splitIndex = Math.ceil(TOTAL_TOOLS / 2);
          const laneTools =
            lane === 0 ? TOOLKIT.slice(0, splitIndex) : TOOLKIT.slice(splitIndex);
          const laneOffset = lane === 0 ? 0 : splitIndex;

          return (
            <div
              key={lane}
              className={`${styles.mobileWaveLane} ${
                draggingWave === lane ? styles.mobileWaveLaneDragging : ""
              }`}
              onPointerDown={(event) => handleWavePointerDown(event, lane)}
              onPointerMove={handleWavePointerMove}
              onPointerUp={handleWavePointerUp}
              onPointerCancel={handleWavePointerUp}
            >
              <div
                className={styles.mobileWaveTrack}
                style={
                  {
                    width: `${laneTools.length * 72 * 2}px`,
                    "--wave-drag-x": `${waveOffsets[lane]}px`,
                  } as CSSProperties
                }
              >
                {[0, 1].map((copy) =>
                  laneTools.map((tool, idx) => {
                    const waveX = idx * 72 + 36;
                    const waveY =
                      50 +
                      Math.sin(
                        (idx / Math.max(laneTools.length - 1, 1)) * Math.PI * 4
                      ) * 42;
                    const globalIndex = laneOffset + idx;
                    const isActive = globalIndex === activeIndex;

                    return (
                      <button
                        key={`${lane}-${tool.id}-${copy}`}
                        type="button"
                        onClick={(event) => {
                          event.stopPropagation();
                          if (waveWasDraggedRef.current) {
                            waveWasDraggedRef.current = false;
                            return;
                          }
                          selectMobileTool(globalIndex);
                        }}
                        className={`${styles.mobileWaveNode} ${
                          isActive ? styles.mobileWaveNodeActive : ""
                        }`}
                        style={{
                          left: `${waveX + copy * laneTools.length * 72}px`,
                          top: `${waveY}%`,
                          opacity: hasHover ? (isActive ? 1 : 0.26) : 1,
                        }}
                      >
                        <img src={tool.logo} alt={tool.name} loading="lazy" />
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className={styles.mobileActiveSpec}>
        {lastSelectedIndex !== null ? (
          <>
            <span className={styles.mobileSpecIcon}>
              <img
                src={TOOLKIT[lastSelectedIndex].logo}
                alt={TOOLKIT[lastSelectedIndex].name}
              />
            </span>
            <span className={styles.mobileSpecBody}>
              <strong className={styles.mobileSpecName}>
                {TOOLKIT[lastSelectedIndex].name}
              </strong>
              <span className={styles.mobileSpecDesc}>
                {TOOLKIT[lastSelectedIndex].detail}
              </span>
            </span>
          </>
        ) : (
          <span className={styles.mobileSpecDesc}>
            Tap any logo in the orbit to inspect its role in my stack.
          </span>
        )}
      </div>
    </section>
  );
}
