"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Github,
  Layers,
  X,
} from "lucide-react";
import {
  FEATURED_SHOWCASE_PROJECTS,
  type ShowcaseProject,
} from "@/data/portfolio";
import Folder, { type FolderEntry } from "./Folder";
import styles from "./ProjectsPathway.module.scss";

interface DomainFolderDef {
  id: string;
  step: string;
  label: string;
  subtitle: string;
  coverColor: string;
  accentColor: string;
  ids: string[];
}

interface DomainFolder extends DomainFolderDef {
  items: ShowcaseProject[];
}

interface RectSnapshot {
  top: number;
  left: number;
  width: number;
  height: number;
}

interface ModalState {
  project: ShowcaseProject;
  folder: DomainFolder;
  originRect: RectSnapshot;
  phase: "entering" | "open" | "closing";
}

const DEFAULT_GITHUB_URL = "https://github.com/aniketpal15";

const DOMAIN_DEFS: DomainFolderDef[] = [
  {
    id: "ai-saas",
    step: "01",
    label: "AI & SaaS",
    subtitle: "ML, APIs & Multi-Tenant",
    coverColor: "#1a1f32",
    accentColor: "#00f0ff",
    ids: ["ubotrax", "rna-seq-cancer-predictor", "weather-vista"],
  },
  {
    id: "web-3d",
    step: "02",
    label: "Web & 3D",
    subtitle: "Editorial & Hospitality UI",
    coverColor: "#1d1a33",
    accentColor: "#6f5bff",
    ids: ["blue-mug-cafe", "photography-portfolio", "across-the-street"],
  },
  {
    id: "java-systems",
    step: "03",
    label: "Java Systems",
    subtitle: "OOP, NLP & Analytics",
    coverColor: "#172329",
    accentColor: "#22d3ee",
    ids: ["aichatbot", "stock-trading-platform", "student-grade-tracker"],
  },
];

function getEmbedUrl(project: ShowcaseProject): string {
  if (project.deployUrl.includes("streamlit.app")) {
    return `${project.deployUrl.replace(/\/$/, "")}/?embed=true`;
  }
  return project.deployUrl;
}

function toRectSnapshot(rect: DOMRect): RectSnapshot {
  return {
    top: rect.top,
    left: rect.left,
    width: Math.max(40, rect.width),
    height: Math.max(40, rect.height),
  };
}

export default function ProjectsPathway() {
  const folders = useMemo<DomainFolder[]>(() => {
    const byId = new Map(FEATURED_SHOWCASE_PROJECTS.map((p) => [p.id, p]));
    const assigned = new Set<string>();

    const built = DOMAIN_DEFS.map((def) => {
      const items = def.ids
        .map((id) => byId.get(id))
        .filter((p): p is ShowcaseProject => Boolean(p));
      items.forEach((p) => assigned.add(p.id));
      return { ...def, items };
    });

    const unmapped = FEATURED_SHOWCASE_PROJECTS.filter(
      (p) => !assigned.has(p.id)
    );
    if (unmapped.length > 0 && built.length > 0) {
      built[0].items.push(...unmapped);
    }

    return built;
  }, []);

  const totalProjects = FEATURED_SHOWCASE_PROJECTS.length;

  const [openFolderId, setOpenFolderId] = useState<string | null>(null);
  const [closingFolderId, setClosingFolderId] = useState<string | null>(null);
  const [folderSize, setFolderSize] = useState<number>(1.08);
  const [modalState, setModalState] = useState<ModalState | null>(null);
  const [visualMode, setVisualMode] = useState<"screenshot" | "live">(
    "screenshot"
  );
  const [reducedMotion, setReducedMotion] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const closingTimerRef = useRef<number | null>(null);
  const modalTimerRef = useRef<number | null>(null);
  const lastTriggerIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Responsive folder size from stage container width
  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl || typeof ResizeObserver === "undefined") return;

    const updateSize = () => {
      const width = stageEl.clientWidth;
      if (width <= 0) return;
      const vw = window.innerWidth;
      let nextSize = 1.08;

      if (vw >= 1024) {
        const slotW = (width - 64) / 3;
        nextSize = Math.min(1.26, Math.max(0.9, (slotW - 24) / (224 * 1.45)));
      } else if (vw >= 640) {
        const slotW = (width - 32) / 2;
        nextSize = Math.min(1.06, Math.max(0.82, (slotW - 20) / (224 * 1.48)));
      } else {
        // Keep spread cards within narrow mobile viewport width
        nextSize = Math.min(0.92, Math.max(0.72, (vw - 36) / (224 * 1.72)));
      }

      setFolderSize(Number(nextSize.toFixed(3)));
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(stageEl);
    window.addEventListener("resize", updateSize, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateSize);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (closingTimerRef.current !== null) {
        window.clearTimeout(closingTimerRef.current);
      }
      if (modalTimerRef.current !== null) {
        window.clearTimeout(modalTimerRef.current);
      }
      document.body.style.overflow = "";
      document.documentElement.classList.remove("lenis-stopped");
    };
  }, []);

  const scheduleClosingClear = useCallback((id: string) => {
    if (closingTimerRef.current !== null) {
      window.clearTimeout(closingTimerRef.current);
    }
    setClosingFolderId(id);
    closingTimerRef.current = window.setTimeout(() => {
      setClosingFolderId((curr) => (curr === id ? null : curr));
    }, 520);
  }, []);

  const handleFolderToggle = useCallback(
    (folderId: string, nextOpen: boolean) => {
      if (nextOpen) {
        setOpenFolderId((prev) => {
          if (prev && prev !== folderId) {
            scheduleClosingClear(prev);
          }
          return folderId;
        });
      } else {
        setOpenFolderId((prev) => {
          if (prev === folderId) {
            scheduleClosingClear(folderId);
            return null;
          }
          return prev;
        });
      }
    },
    [scheduleClosingClear]
  );

  const openViewer = useCallback(
    (project: ShowcaseProject, folder: DomainFolder) => {
      if (modalTimerRef.current !== null) {
        window.clearTimeout(modalTimerRef.current);
        modalTimerRef.current = null;
      }

      const cardEl = cardRefs.current.get(project.id);
      const fallbackRect: RectSnapshot = {
        top: window.innerHeight / 2 - 120,
        left: window.innerWidth / 2 - 90,
        width: 180,
        height: 240,
      };
      const originRect = cardEl
        ? toRectSnapshot(cardEl.getBoundingClientRect())
        : fallbackRect;

      lastTriggerIdRef.current = project.id;
      setVisualMode(
        project.previewImage
          ? "screenshot"
          : project.iframeSupported
            ? "live"
            : "screenshot"
      );

      document.body.style.overflow = "hidden";
      document.documentElement.classList.add("lenis-stopped");

      setModalState({
        project,
        folder,
        originRect,
        phase: "entering",
      });
    },
    []
  );

  // Trigger FLIP enter transition on next animation frame
  useEffect(() => {
    if (modalState?.phase !== "entering") return;
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        setModalState((prev) =>
          prev && prev.phase === "entering" ? { ...prev, phase: "open" } : prev
        );
      });
    });
    return () => {
      cancelAnimationFrame(raf1);
      if (raf2) cancelAnimationFrame(raf2);
    };
  }, [modalState?.phase]);

  // Focus close button when viewer opens
  useEffect(() => {
    if (modalState?.phase === "open") {
      closeButtonRef.current?.focus({ preventScroll: true });
    }
  }, [modalState?.phase]);

  const closeViewer = useCallback(() => {
    setModalState((prev) => {
      if (!prev || prev.phase === "closing") return prev;
      const liveCard = cardRefs.current.get(prev.project.id);
      const originRect = liveCard
        ? toRectSnapshot(liveCard.getBoundingClientRect())
        : prev.originRect;
      return { ...prev, originRect, phase: "closing" };
    });

    if (modalTimerRef.current !== null) {
      window.clearTimeout(modalTimerRef.current);
    }

    const duration = reducedMotion ? 160 : 390;
    modalTimerRef.current = window.setTimeout(() => {
      setModalState(null);
      document.body.style.overflow = "";
      document.documentElement.classList.remove("lenis-stopped");

      if (lastTriggerIdRef.current) {
        const triggerCard = cardRefs.current.get(lastTriggerIdRef.current);
        const focusable = triggerCard?.closest(
          "[data-folder-item]"
        ) as HTMLElement | null;
        focusable?.focus({ preventScroll: true });
      }
    }, duration);
  }, [reducedMotion]);

  const stepModalProject = useCallback(
    (delta: number) => {
      setModalState((prev) => {
        if (!prev || prev.phase === "closing") return prev;
        const list = prev.folder.items;
        const currentIdx = list.findIndex((p) => p.id === prev.project.id);
        if (currentIdx === -1 || list.length <= 1) return prev;
        const nextIdx = (currentIdx + delta + list.length) % list.length;
        const nextProject = list[nextIdx];
        lastTriggerIdRef.current = nextProject.id;
        setVisualMode(
          nextProject.previewImage
            ? "screenshot"
            : nextProject.iframeSupported
              ? "live"
              : "screenshot"
        );
        const liveCard = cardRefs.current.get(nextProject.id);
        const nextRect = liveCard
          ? toRectSnapshot(liveCard.getBoundingClientRect())
          : prev.originRect;
        return {
          ...prev,
          project: nextProject,
          originRect: nextRect,
        };
      });
    },
    []
  );

  // Keyboard handling for full-viewport modal & Escape to close open folder
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (modalState) {
        if (e.key === "Escape") {
          e.preventDefault();
          closeViewer();
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          stepModalProject(-1);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          stepModalProject(1);
        }
        return;
      }

      if (e.key === "Escape" && openFolderId) {
        handleFolderToggle(openFolderId, false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    modalState,
    openFolderId,
    closeViewer,
    stepModalProject,
    handleFolderToggle,
  ]);

  const buildFolderItems = useCallback(
    (folder: DomainFolder): FolderEntry[] =>
      folder.items.map((project) => (
        <div
          key={project.id}
          ref={(el) => {
            if (el) cardRefs.current.set(project.id, el);
            else cardRefs.current.delete(project.id);
          }}
          className={styles.fileCard}
          style={
            {
              "--folder-accent": folder.accentColor,
            } as React.CSSProperties
          }
        >
          {project.previewImage ? (
            <>
              <img
                src={project.previewImage}
                alt={project.title}
                draggable={false}
                loading="lazy"
                className={styles.fileCardImg}
              />
              <div className={styles.fileCardScrim} />
            </>
          ) : (
            <div className={styles.fileCardFallback}>
              <Layers size={14} className={styles.fileCardFallbackIcon} />
              <span className={styles.fileCardFallbackText}>
                {project.highlights[0] ?? project.category}
              </span>
            </div>
          )}

          <div className={styles.fileCardBody}>
            <div className={styles.fileCardTopRow}>
              <span className={styles.fileCardStep}>{project.step}</span>
              <span className={styles.fileCardExpandCue}>Expand ↗</span>
            </div>
            <div className={styles.fileCardTitle}>{project.title}</div>
            <div className={styles.fileCardTags}>
              {project.stack.slice(0, 2).map((tech) => (
                <span key={tech} className={styles.fileCardTag}>
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      )),
    []
  );

  // Compute FLIP transform for portal panel
  const getFlipPanelStyle = (state: ModalState): React.CSSProperties => {
    if (reducedMotion || state.phase === "open") {
      return {
        transform: "translate3d(0px, 0px, 0) scale(1, 1)",
        borderRadius: "0px",
        opacity: reducedMotion && state.phase !== "open" ? 0 : 1,
      };
    }

    const vw = typeof window !== "undefined" ? window.innerWidth : 1280;
    const vh = typeof window !== "undefined" ? window.innerHeight : 800;
    const sx = Math.max(0.05, state.originRect.width / vw);
    const sy = Math.max(0.05, state.originRect.height / vh);

    return {
      transform: `translate3d(${state.originRect.left}px, ${state.originRect.top}px, 0) scale(${sx}, ${sy})`,
      borderRadius: "14px",
      opacity: state.phase === "closing" ? 0.92 : 1,
    };
  };

  return (
    <section
      id="projects"
      className={styles.projectsSection}
      aria-label="Featured Projects"
      onClick={(e) => {
        if (modalState) return;
        const target = e.target as Element | null;
        if (!target?.closest("[data-folder-slot]") && openFolderId) {
          handleFolderToggle(openFolderId, false);
        }
      }}
    >
      <div className={styles.header}>
        <h2 className={styles.title}>Featured Projects</h2>
        <p className={styles.subtitle}>
          Explore builds organized by domain — click a folder to open, then
          click any file to expand full screen.
        </p>
      </div>

      <div ref={stageRef} className={styles.folderGrid}>
        {folders.map((folder, colIdx) => {
          const isOpen = openFolderId === folder.id;
          const isClosing = closingFolderId === folder.id;
          const isDimmed = Boolean(openFolderId && !isOpen);
          const countLabel = `${String(folder.items.length).padStart(2, "0")} PROJECTS`;

          return (
            <div
              key={folder.id}
              data-folder-slot={folder.id}
              data-col-idx={colIdx}
              className={`${styles.folderSlot} ${
                isOpen ? styles.folderSlotOpen : ""
              } ${isClosing ? styles.folderSlotClosing : ""} ${
                isDimmed ? styles.folderSlotDimmed : ""
              }`}
              style={
                {
                  "--folder-accent": folder.accentColor,
                } as React.CSSProperties
              }
            >
              <Folder
                items={buildFolderItems(folder)}
                label={folder.label}
                mode="flap"
                variant="solid"
                layout="spread"
                color={folder.coverColor}
                paperColor="#0e101a"
                tabPosition="right"
                openOn="click"
                size={folderSize}
                tilt={0.7}
                speed={1.15}
                bounce={0.55}
                peek
                intro
                draggable
                zoomOnClick={false}
                closeOnOutsideClick={false}
                theme="dark"
                open={isOpen}
                onOpenChange={(nextOpen) =>
                  handleFolderToggle(folder.id, nextOpen)
                }
                onItemClick={(_, idx) => {
                  // Closed folder: open folder first rather than jumping straight to fullscreen
                  if (!isOpen) {
                    handleFolderToggle(folder.id, true);
                    return;
                  }
                  const targetProject = folder.items[idx];
                  if (targetProject) {
                    openViewer(targetProject, folder);
                  }
                }}
                className={styles.domainFolder}
              />

              <div
                className={`${styles.folderMeta} ${
                  isOpen ? styles.folderMetaHidden : ""
                }`}
              >
                <span className={styles.folderCountPill}>{countLabel}</span>
                <span className={styles.folderDomainSub}>{folder.subtitle}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className={styles.footerCtaWrap}>
        <a
          href="https://github.com/aniketpal15?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.allReposLink}
        >
          <span>VIEW ALL {totalProjects} REPOS ON GITHUB</span>
          <ArrowUpRight size={14} />
        </a>
      </div>

      {modalState &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className={`${styles.viewerPortal} ${
              modalState.phase === "open" ? styles.viewerPortalOpen : ""
            }`}
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label={`${modalState.project.title} details`}
            style={
              {
                "--viewer-accent": modalState.folder.accentColor,
              } as React.CSSProperties
            }
          >
            <div
              className={`${styles.viewerBackdrop} ${
                modalState.phase === "open" ? styles.viewerBackdropOpen : ""
              }`}
              onClick={closeViewer}
            />

            <div
              className={`${styles.viewerPanel} ${
                modalState.phase === "open" ? styles.viewerPanelOpen : ""
              } ${reducedMotion ? styles.viewerPanelReduced : ""}`}
              style={getFlipPanelStyle(modalState)}
            >
              <div
                className={`${styles.viewerInner} ${
                  modalState.phase === "open" ? styles.viewerInnerVisible : ""
                }`}
              >
                {/* Sticky Top Bar */}
                <header className={styles.viewerTopBar}>
                  <div className={styles.viewerTopLeft}>
                    <span className={styles.viewerDomainBadge}>
                      {modalState.folder.label}
                    </span>
                    <span className={styles.viewerStepCounter}>
                      {String(
                        modalState.folder.items.findIndex(
                          (p) => p.id === modalState.project.id
                        ) + 1
                      ).padStart(2, "0")}{" "}
                      /{" "}
                      {String(modalState.folder.items.length).padStart(2, "0")}{" "}
                      in folder
                    </span>
                  </div>

                  <div className={styles.viewerTopRight}>
                    <span className={styles.viewerEscPill}>ESC</span>
                    <button
                      ref={closeButtonRef}
                      type="button"
                      onClick={closeViewer}
                      className={styles.viewerCloseBtn}
                      aria-label="Close project viewer"
                    >
                      <X size={18} />
                    </button>
                  </div>
                </header>

                {/* Main Scrollable Body */}
                <div className={styles.viewerBody}>
                  <div className={styles.viewerGrid}>
                    {/* Visual Showcase Area */}
                    <div className={styles.viewerVisualCol}>
                      {modalState.project.previewImage &&
                        modalState.project.iframeSupported && (
                          <div className={styles.viewerToggleRow}>
                            <button
                              type="button"
                              onClick={() => setVisualMode("screenshot")}
                              className={`${styles.viewerToggleBtn} ${
                                visualMode === "screenshot"
                                  ? styles.viewerToggleBtnActive
                                  : ""
                              }`}
                            >
                              Screenshot
                            </button>
                            <button
                              type="button"
                              onClick={() => setVisualMode("live")}
                              className={`${styles.viewerToggleBtn} ${
                                visualMode === "live"
                                  ? styles.viewerToggleBtnActive
                                  : ""
                              }`}
                            >
                              Live Preview
                            </button>
                          </div>
                        )}

                      <div className={styles.viewerBrowserFrame}>
                        <div className={styles.viewerBrowserChrome}>
                          <span className={styles.viewerDot} />
                          <span className={styles.viewerDot} />
                          <span className={styles.viewerDot} />
                          <span className={styles.viewerBrowserUrl}>
                            {modalState.project.deployUrl}
                          </span>
                        </div>

                        <div className={styles.viewerBrowserStage}>
                          {modalState.project.iframeSupported &&
                          (visualMode === "live" ||
                            !modalState.project.previewImage) ? (
                            <iframe
                              src={getEmbedUrl(modalState.project)}
                              title={modalState.project.title}
                              className={styles.viewerIframe}
                              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                            />
                          ) : modalState.project.previewImage ? (
                            <img
                              src={modalState.project.previewImage}
                              alt={`${modalState.project.title} preview`}
                              className={styles.viewerScreenshot}
                            />
                          ) : (
                            <div className={styles.viewerArchFallback}>
                              <span className={styles.viewerArchCategory}>
                                {modalState.project.category}
                              </span>
                              <div className={styles.viewerArchTitle}>
                                {modalState.project.title}
                              </div>
                              <ul className={styles.viewerArchHighlights}>
                                {modalState.project.highlights.map((h) => (
                                  <li key={h}>◆ {h}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Details & Links Panel */}
                    <div className={styles.viewerDetailsCol}>
                      <span className={styles.viewerCategoryTag}>
                        {modalState.project.step} ·{" "}
                        {modalState.project.category}
                      </span>
                      <h3 className={styles.viewerTitle}>
                        {modalState.project.title}
                      </h3>
                      <p className={styles.viewerDescription}>
                        {modalState.project.description}
                      </p>

                      {modalState.project.highlights.length > 0 && (
                        <div className={styles.viewerBlock}>
                          <span className={styles.viewerBlockLabel}>
                            Key Highlights
                          </span>
                          <ul className={styles.viewerHighlightsList}>
                            {modalState.project.highlights.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className={styles.viewerBlock}>
                        <span className={styles.viewerBlockLabel}>
                          Tech Stack
                        </span>
                        <div className={styles.viewerStackChips}>
                          {modalState.project.stack.map((tech) => (
                            <span key={tech} className={styles.viewerStackChip}>
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className={styles.viewerActions}>
                        {!modalState.project.deployUrl.includes(
                          "github.com"
                        ) && (
                          <a
                            href={modalState.project.deployUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.viewerPrimaryBtn}
                          >
                            <span>Live Site</span>
                            <ExternalLink size={15} />
                          </a>
                        )}
                        <a
                          href={
                            modalState.project.githubUrl || DEFAULT_GITHUB_URL
                          }
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.viewerSecondaryBtn}
                        >
                          <Github size={16} />
                          <span>View on GitHub</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Sibling Navigation Bar */}
                <footer className={styles.viewerBottomBar}>
                  {(() => {
                    const list = modalState.folder.items;
                    const idx = list.findIndex(
                      (p) => p.id === modalState.project.id
                    );
                    const prevProject =
                      list[(idx - 1 + list.length) % list.length];
                    const nextProject = list[(idx + 1) % list.length];

                    return (
                      <>
                        <button
                          type="button"
                          onClick={() => stepModalProject(-1)}
                          className={styles.viewerNavBtn}
                        >
                          <ArrowLeft size={15} />
                          <span className={styles.viewerNavLabel}>
                            Prev: {prevProject.title}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => stepModalProject(1)}
                          className={styles.viewerNavBtn}
                        >
                          <span className={styles.viewerNavLabel}>
                            Next: {nextProject.title}
                          </span>
                          <ArrowRight size={15} />
                        </button>
                      </>
                    );
                  })()}
                </footer>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
