"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronUp,
  Github,
  Globe,
} from "lucide-react";
import {
  FEATURED_SHOWCASE_PROJECTS,
  type ShowcaseProject,
} from "@/data/portfolio";
import styles from "./ProjectsPathway.module.scss";

function getEmbedUrl(project: ShowcaseProject): string {
  if (project.deployUrl.includes("streamlit.app")) {
    return `${project.deployUrl.replace(/\/$/, "")}/?embed=true`;
  }
  return project.deployUrl;
}

export default function ProjectsPathway() {
  const [activeIndex, setActiveIndex] = useState(0);
  const leftRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const wheelLockRef = useRef(0);
  const activeIndexRef = useRef(0);

  const total = FEATURED_SHOWCASE_PROJECTS.length;
  const activeProject = FEATURED_SHOWCASE_PROJECTS[activeIndex];

  const scrollToProject = (index: number) => {
    const clamped = Math.max(0, Math.min(total - 1, index));
    activeIndexRef.current = clamped;
    setActiveIndex(clamped);
    const track = trackRef.current;
    const card = cardRefs.current[clamped];
    if (track && card) {
      const targetTop =
        card.offsetTop - track.clientHeight / 2 + card.offsetHeight / 2;
      track.scrollTo({ top: Math.max(0, targetTop), behavior: "smooth" });
    }
  };

  // Wheel scrolling ONLY when cursor is over the left Featured Projects column
  useEffect(() => {
    const leftEl = leftRef.current;
    if (!leftEl) return;

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 4) return;
      const dir = e.deltaY > 0 ? 1 : -1;
      const current = activeIndexRef.current;
      const next = current + dir;

      // Let page scroll naturally at boundaries
      if (next < 0 || next >= total) return;

      e.preventDefault();
      e.stopPropagation();

      const now = Date.now();
      if (now - wheelLockRef.current < 190) return;
      wheelLockRef.current = now;
      scrollToProject(next);
    };

    leftEl.addEventListener("wheel", onWheel, { passive: false });
    return () => leftEl.removeEventListener("wheel", onWheel);
  }, [total]);

  // Keep continuous 3D perspective depth synced as rightTrack scrolls programmatically
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const updateCards = () => {
      const trackRect = track.getBoundingClientRect();
      const trackCenter = trackRect.top + trackRect.height * 0.45;

      cardRefs.current.forEach((card) => {
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const cardCenter = rect.top + rect.height / 2;
        const delta = cardCenter - trackCenter;

        const norm = Math.max(-1.2, Math.min(1.2, delta / 420));
        const scale = 1 - Math.abs(norm) * 0.06;
        const rotateX = norm * -6;
        const rotateZ = norm * 1.1;
        const opacity = Math.max(0.32, 1 - Math.abs(norm) * 0.48);

        card.style.transform = `perspective(1100px) rotateX(${rotateX}deg) rotate(${rotateZ}deg) scale(${scale})`;
        card.style.opacity = String(opacity);
      });
    };

    updateCards();
    track.addEventListener("scroll", updateCards, { passive: true });
    window.addEventListener("resize", updateCards, { passive: true });
    return () => {
      track.removeEventListener("scroll", updateCards);
      window.removeEventListener("resize", updateCards);
    };
  }, []);

  return (
    <section id="projects" className={styles.section}>
      <div className={styles.splitGrid}>
        {/* Left: Featured Projects Header & Curved Circular Index Rail */}
        <div ref={leftRef} className={styles.leftColumn}>
          <div className={styles.leftHeader}>
            <h2 className={styles.title}>Featured Projects</h2>
            <p className={styles.subtitle}>
              Nine builds, from first commit to live deploy.
            </p>
            <div className={styles.controlRow}>
              <span className={styles.tapHint}>
                {activeProject.step} / 0{total} — SCROLL OR TAP A PROJECT
              </span>
              <div className={styles.stepButtons}>
                <button
                  type="button"
                  onClick={() => scrollToProject(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label="Previous project"
                  className={styles.stepBtn}
                >
                  <ChevronUp size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToProject(activeIndex + 1)}
                  disabled={activeIndex === total - 1}
                  aria-label="Next project"
                  className={styles.stepBtn}
                >
                  <ChevronDown size={15} />
                </button>
              </div>
            </div>
          </div>

          <nav
            className={styles.indexRail}
            aria-label="Featured projects index"
          >
            {FEATURED_SHOWCASE_PROJECTS.map((project, index) => {
              const isPast = index < activeIndex;
              const isCurrent = index === activeIndex;
              const offset = index - activeIndex;
              const dist = Math.abs(offset);
              const angle = Math.max(-1.25, Math.min(1.25, offset * 0.25));
              const arcX = Math.round((Math.cos(angle) - 0.5) * 64);
              const arcScale = Math.max(0.84, 1 - dist * 0.036);
              const arcOpacity = isCurrent
                ? 1
                : Math.max(0.14, 0.88 - dist * 0.19);

              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => scrollToProject(index)}
                  style={{
                    transform: `translateX(${arcX}px) scale(${arcScale})`,
                    opacity: arcOpacity,
                  }}
                  className={`${styles.railItem} ${
                    isCurrent
                      ? styles.railItemActive
                      : isPast
                        ? styles.railItemPast
                        : styles.railItemFuture
                  }`}
                >
                  {isCurrent ? (
                    <>
                      <span className={styles.railTitle}>{project.title}</span>
                      <span className={styles.railTag}>
                        {project.deployUrl.includes("github.com")
                          ? "GitHub Repo"
                          : "Live Demo"}
                      </span>
                      <ArrowRight size={14} className={styles.railArrow} />
                    </>
                  ) : (
                    <>
                      <span className={styles.railIcon}>
                        {isPast ? (
                          <Check size={13} />
                        ) : (
                          <span>{project.step}</span>
                        )}
                      </span>
                      <span className={styles.railTitle}>{project.title}</span>
                    </>
                  )}
                </button>
              );
            })}
          </nav>

          <a
            href="https://github.com/aniketpal15?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.allReposLink}
          >
            <span>VIEW ALL 9 REPOS ON GITHUB</span>
            <ArrowUpRight size={14} />
          </a>
        </div>

        {/* Right: Programmatically Synced Project Cards (no wheel hijack on right side) */}
        <div
          ref={trackRef}
          className={styles.rightTrack}
          aria-label="Featured projects showcase"
        >
          <div className={styles.cardsColumn}>
            {FEATURED_SHOWCASE_PROJECTS.map((project, index) => {
              const isActive = index === activeIndex;
              const nearActive = Math.abs(index - activeIndex) <= 2;

              return (
                <article
                  key={project.id}
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  onClick={() => scrollToProject(index)}
                  className={`${styles.folderCard} ${
                    isActive ? styles.folderCardActive : ""
                  }`}
                >
                  {/* Preview Area */}
                  <div className={styles.previewFrame}>
                    {project.iframeSupported && nearActive ? (
                      <div className={styles.iframeWrap}>
                        <iframe
                          src={getEmbedUrl(project)}
                          title={project.title}
                          loading="lazy"
                          className={styles.previewIframe}
                          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                        />
                      </div>
                    ) : (
                      <div className={styles.visualFallback}>
                        <div className={styles.fallbackTitle}>
                          {project.title}
                        </div>
                        <div className={styles.fallbackHighlights}>
                          {project.highlights.map((h) => (
                            <span key={h}>◆ {h}</span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Card Footer */}
                  <div className={styles.cardFooter}>
                    <div className={styles.footerInfo}>
                      <span className={styles.footerMeta}>
                        {project.stack.slice(0, 4).join(" · ")}
                      </span>
                      <h3 className={styles.footerTitle}>{project.title}</h3>
                      <p className={styles.footerDesc}>{project.description}</p>
                    </div>

                    <div className={styles.footerActions}>
                      <a
                        href={project.deployUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.primaryPill}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Globe size={13} />
                        <span>
                          {project.deployUrl.includes("github.com")
                            ? "View Repo"
                            : "Live Site"}
                        </span>
                        <ArrowUpRight size={13} />
                      </a>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.secondaryPill}
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`${project.title} GitHub repository`}
                      >
                        <Github size={14} />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
