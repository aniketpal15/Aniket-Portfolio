"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { ArrowUpRight, ChevronDown, ChevronUp, Github } from "lucide-react";
import { FEATURED_SHOWCASE_PROJECTS } from "@/data/portfolio";
import styles from "./ProjectsPathway.module.scss";

const MonitorShowcase3D = dynamic(() => import("./MonitorShowcase3D"), {
  ssr: false,
});

export default function ProjectsPathway() {
  const [activeIndex, setActiveIndex] = useState(0);
  const leftColRef = useRef<HTMLDivElement>(null);
  const wheelLockRef = useRef(0);

  const total = FEATURED_SHOWCASE_PROJECTS.length;
  const activeProject = FEATURED_SHOWCASE_PROJECTS[activeIndex];

  const stepProject = (delta: number) => {
    setActiveIndex((prev) => Math.max(0, Math.min(total - 1, prev + delta)));
  };

  // Non-passive native wheel listener so hovering & scrolling left column never scrolls the main page
  useEffect(() => {
    const el = leftColRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      e.stopPropagation();

      if (Math.abs(e.deltaY) < 6) return;
      const now = performance.now();
      if (now - wheelLockRef.current < 210) return;
      wheelLockRef.current = now;

      const goingDown = e.deltaY > 0;
      setActiveIndex((prev) =>
        Math.max(0, Math.min(total - 1, prev + (goingDown ? 1 : -1)))
      );
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel);
    };
  }, [total]);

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
          <span>9 BUILDS • VIEW ALL ON GITHUB</span>
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>

      <div className={styles.splitGrid}>
        {/* Left 50%: Curved Scroll Selector */}
        <div
          ref={leftColRef}
          data-lenis-prevent
          className={styles.leftColumn}
          aria-label="Featured projects curved selector — scroll or click to preview"
        >
          <div className={styles.curvedControls}>
            <span className={styles.counterLabel}>
              {activeProject.step} / 0{total} — SCROLL OR CLICK
            </span>
            <div className={styles.stepButtons}>
              <button
                type="button"
                onClick={() => stepProject(-1)}
                disabled={activeIndex === 0}
                aria-label="Previous project"
                className={styles.stepBtn}
              >
                <ChevronUp size={15} />
              </button>
              <button
                type="button"
                onClick={() => stepProject(1)}
                disabled={activeIndex === total - 1}
                aria-label="Next project"
                className={styles.stepBtn}
              >
                <ChevronDown size={15} />
              </button>
            </div>
          </div>

          <div className={styles.curvedViewport}>
            {FEATURED_SHOWCASE_PROJECTS.map((project, index) => {
              const offset = index - activeIndex;
              const absOffset = Math.abs(offset);
              const isVisible = absOffset <= 3;
              const isSelected = offset === 0;

              // Smooth curved arc geometry: active item sits centered; neighbors curve outward & dim
              const translateY =
                offset * 102 + (offset > 0 ? 72 : offset < 0 ? -58 : 0);
              const translateX = absOffset * absOffset * 11;
              const scale = isSelected ? 1 : Math.max(0.78, 1 - absOffset * 0.11);
              const opacity = isSelected ? 1 : Math.max(0.18, 0.62 - absOffset * 0.18);
              const rotateZ = offset * 2.2;

              return (
                <article
                  key={project.id}
                  onClick={() => setActiveIndex(index)}
                  className={`${styles.curvedCard} ${
                    isSelected ? styles.curvedCardActive : ""
                  }`}
                  style={{
                    transform: `translate3d(${translateX}px, ${translateY}px, 0) scale(${scale}) rotate(${rotateZ}deg)`,
                    opacity: isVisible ? opacity : 0,
                    pointerEvents: isVisible ? "auto" : "none",
                    zIndex: 20 - absOffset,
                  }}
                >
                  <div className={styles.cardTopRow}>
                    <span className={styles.cardStep}>{project.step}</span>
                    <span className={styles.cardDivider}>/</span>
                    <span className={styles.cardCategory}>
                      {project.category}
                    </span>
                    <span className={styles.langBadge}>{project.language}</span>
                  </div>

                  <h3 className={styles.cardTitle}>{project.title}</h3>

                  {isSelected && (
                    <div className={styles.cardDetails}>
                      <p className={styles.cardDesc}>{project.description}</p>
                      <div className={styles.cardLinks}>
                        <a
                          href={project.deployUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.deployBtn}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <span>
                            {project.deployUrl.includes("github.com")
                              ? "View Repo"
                              : "Live Deploy"}
                          </span>
                          <ArrowUpRight size={13} />
                        </a>
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.repoBtn}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Github size={13} />
                          <span>GitHub</span>
                        </a>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        {/* Right 50%: 3D Studio Monitor with Interactive Chrome Browser */}
        <div className={styles.rightColumn}>
          <div className={styles.monitorGlow} aria-hidden="true" />
          <MonitorShowcase3D
            activeProject={activeProject}
            onSelectProject={setActiveIndex}
          />
        </div>
      </div>
    </section>
  );
}
