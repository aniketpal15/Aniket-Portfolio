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
  Monitor,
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
const FOLDER_COLOR = "#eab308";
const PAPER_COLOR = "#e0e0e4";

/**
 * Paste custom live deployment URLs and screenshot paths (e.g. "/projects/ubotrax.png")
 * for any project below. Unspecified fields automatically fall back to portfolio.ts.
 */
const PROJECT_MEDIA_OVERRIDES: Record<
  string,
  { deployUrl?: string; previewImage?: string }
> = {
  ubotrax: {},
  "rna-seq-cancer-predictor": {},
  "weather-vista": {},
  "blue-mug-cafe": {},
  "photography-portfolio": {},
  "across-the-street": {},
  aichatbot: {},
  "stock-trading-platform": {},
  "student-grade-tracker": {},
};

const DOMAIN_DEFS: DomainFolderDef[] = [
  {
    id: "ai-saas",
    step: "01",
    label: "AI & SaaS",
    subtitle: "ML, APIs & Multi-Tenant",
    ids: ["ubotrax", "rna-seq-cancer-predictor", "weather-vista"],
  },
  {
    id: "web-3d",
    step: "02",
    label: "Web & 3D",
    subtitle: "Editorial & Hospitality UI",
    ids: ["blue-mug-cafe", "photography-portfolio", "across-the-street"],
  },
  {
    id: "java-systems",
    step: "03",
    label: "Java Systems",
    subtitle: "OOP, NLP & Analytics",
    ids: ["aichatbot", "stock-trading-platform", "student-grade-tracker"],
  },
];

function resolveProjectMedia(project: ShowcaseProject) {
  const override = PROJECT_MEDIA_OVERRIDES[project.id];
  return {
    deployUrl: override?.deployUrl ?? project.deployUrl,
    previewImage: override?.previewImage ?? project.previewImage,
  };
}

function getEmbedUrl(deployUrl: string): string {
  if (deployUrl.includes("streamlit.app")) {
    return `${deployUrl.replace(/\/$/, "")}/?embed=true`;
  }
  return deployUrl;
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
  const [hoveredFolderId, setHoveredFolderId] = useState<string | null>(null);
  const [closingFolderId, setClosingFolderId] = useState<string | null>(null);
  const [folderSize, setFolderSize] = useState<number>(1.08);
  const [modalState, setModalState] = useState<ModalState | null>(null);
  const [visualMode, setVisualMode] = useState<"screenshot" | "live">(
    "screenshot"
  );
  const [reducedMotion, setReducedMotion] = useState(false);
  const [introTrigger, setIntroTrigger] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const closingTimerRef = useRef<number | null>(null);
  const modalTimerRef = useRef<number | null>(null);
  const lastTriggerIdRef = useRef<string | null>(null);
  const hasSeenOnceRef = useRef(false);
  const hasExitedRef = useRef(false);
  const lastReplayAtRef = useRef(0);
  const openFolderIdRef = useRef<string | null>(null);
  const hasModalRef = useRef(false);

  openFolderIdRef.current = openFolderId;
  hasModalRef.current = Boolean(modalState);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            if (hasSeenOnceRef.current) {
              hasExitedRef.current = true;
            }
            continue;
          }

          if (entry.intersectionRatio < 0.15) continue;

          if (!hasSeenOnceRef.current) {
            hasSeenOnceRef.current = true;
            hasExitedRef.current = false;
            continue;
          }

          if (
            hasExitedRef.current &&
            openFolderIdRef.current === null &&
            !hasModalRef.current
          ) {
            const now = Date.now();
            if (now - lastReplayAtRef.current >= 600) {
              hasExitedRef.current = false;
              lastReplayAtRef.current = now;
              if (!reducedMotion) {
                setIntroTrigger((c) => c + 1);
              }
            }
          }
        }
      },
      { threshold: [0, 0.15] }
    );

    observer.observe(sectionEl);
    return () => observer.disconnect();
  }, [reducedMotion]);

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

      const media = resolveProjectMedia(project);
      lastTriggerIdRef.current = project.id;
      setVisualMode(
        media.previewImage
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

    const duration = reducedMotion ? 160 : 330;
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

  const stepModalProject = useCallback((delta: number) => {
    setModalState((prev) => {
      if (!prev || prev.phase === "closing") return prev;
      const list = prev.folder.items;
      const currentIdx = list.findIndex((p) => p.id === prev.project.id);
      if (currentIdx === -1 || list.length <= 1) return prev;
      const nextIdx = (currentIdx + delta + list.length) % list.length;
      const nextProject = list[nextIdx];
      const nextMedia = resolveProjectMedia(nextProject);
      lastTriggerIdRef.current = nextProject.id;
      setVisualMode(
        nextMedia.previewImage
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
  }, []);

  // Keyboard handling for modal & Escape to close/unhighlight open folder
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
        setHoveredFolderId(null);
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
      folder.items.map((project) => {
        const media = resolveProjectMedia(project);
        return (
          <div
            key={project.id}
            ref={(el) => {
              if (el) cardRefs.current.set(project.id, el);
              else cardRefs.current.delete(project.id);
            }}
            className={styles.fileCard}
          >
            {/* Miniature 16:9 Browser Screenshot Frame */}
            <div className={styles.fileCardBrowser}>
              <div className={styles.fileCardChrome}>
                <span className={styles.fileCardChromeDot} />
                <span className={styles.fileCardChromeDot} />
                <span className={styles.fileCardChromeDot} />
              </div>
              <div className={styles.fileCardThumb}>
                {media.previewImage ? (
                  <img
                    src={media.previewImage}
                    alt={project.title}
                    draggable={false}
                    loading="lazy"
                    decoding="async"
                    className={styles.fileCardImg}
                  />
                ) : (
                  <div className={styles.fileCardThumbPlaceholder}>
                    <Monitor
                      size={15}
                      className={styles.fileCardPlaceholderIcon}
                    />
                    <span className={styles.fileCardPlaceholderText}>
                      {project.category}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* White Paper Card Details */}
            <div className={styles.fileCardBody}>
              <div className={styles.fileCardTopRow}>
                <span className={styles.fileCardStep}>{project.step}</span>
                <span className={styles.fileCardExpandCue}>Expand ↗</span>
              </div>
              <div className={styles.fileCardTitle}>{project.title}</div>
              <p className={styles.fileCardDesc}>{project.description}</p>
              <div className={styles.fileCardTags}>
                {project.stack.slice(0, 2).map((tech) => (
                  <span key={tech} className={styles.fileCardTag}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        );
      }),
    []
  );

  // Compute FLIP transform for centered 90%-95% floating modal window
  const getFlipPanelStyle = (state: ModalState): React.CSSProperties => {
    if (reducedMotion || state.phase === "open") {
      return {
        transform: "translate3d(0px, 0px, 0) scale(1, 1)",
        opacity: reducedMotion && state.phase !== "open" ? 0 : 1,
      };
    }

    const vw = typeof window !== "undefined" ? window.innerWidth : 1280;
    const vh = typeof window !== "undefined" ? window.innerHeight : 800;
    const panelW = vw < 768 ? vw * 0.94 : Math.min(vw * 0.94, 1540);
    const panelH = vw < 768 ? vh * 0.92 : Math.min(vh * 0.92, 920);

    const originCx = state.originRect.left + state.originRect.width / 2;
    const originCy = state.originRect.top + state.originRect.height / 2;
    const dx = originCx - vw / 2;
    const dy = originCy - vh / 2;
    const sx = Math.max(0.08, state.originRect.width / panelW);
    const sy = Math.max(0.08, state.originRect.height / panelH);

    return {
      transform: `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`,
      opacity: state.phase === "closing" ? 0.9 : 1,
    };
  };

  const activeMedia = modalState
    ? resolveProjectMedia(modalState.project)
    : null;

  return (
    <section
      ref={sectionRef}
      id="projects"
      className={styles.projectsSection}
      aria-label="Featured Projects"
      onClick={(e) => {
        if (modalState) return;
        const target = e.target as Element | null;
        if (!target?.closest("[data-folder-slot]")) {
          if (openFolderId) handleFolderToggle(openFolderId, false);
          setHoveredFolderId(null);
        }
      }}
    >
      <div className={styles.header}>
        <h2 className={styles.title}>Featured Projects</h2>
        <div className={styles.subtitleRow}>
          <p className={styles.subtitle}>
            Explore builds organized by domain — click a folder to open, then
            click any file to expand full screen.
          </p>
          <a
            href="https://github.com/aniketpal15?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.actionBtn}
          >
            <span>Explore All {totalProjects} Repos</span>
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>

      <div ref={stageRef} className={styles.folderGrid}>
        {folders.map((folder, colIdx) => {
          const isOpen = openFolderId === folder.id;
          const isHovered = hoveredFolderId === folder.id;
          const isClosing = closingFolderId === folder.id;
          const activeFocusId = openFolderId ?? hoveredFolderId;
          const isFocused = activeFocusId === folder.id;
          const isReceded = Boolean(
            activeFocusId && activeFocusId !== folder.id
          );
          const countLabel = `${String(folder.items.length).padStart(2, "0")} PROJECTS`;

          return (
            <div
              key={folder.id}
              data-folder-slot={folder.id}
              data-col-idx={colIdx}
              onMouseEnter={() => setHoveredFolderId(folder.id)}
              onMouseLeave={() =>
                setHoveredFolderId((curr) => (curr === folder.id ? null : curr))
              }
              className={`${styles.folderSlot} ${isOpen ? styles.folderSlotOpen : ""
                } ${isHovered ? styles.folderSlotHovered : ""} ${isFocused ? styles.folderSlotFocused : ""
                } ${isClosing ? styles.folderSlotClosing : ""} ${isReceded ? styles.folderSlotReceded : ""
                }`}
            >
              <Folder
                items={buildFolderItems(folder)}
                label={folder.label}
                mode="flap"
                variant="solid"
                layout="spread"
                color={FOLDER_COLOR}
                paperColor={PAPER_COLOR}
                tabPosition="right"
                openOn="click"
                size={folderSize}
                tilt={0.7}
                speed={1.15}
                bounce={0.55}
                peek
                intro
                introTrigger={introTrigger}
                draggable
                zoomOnClick={false}
                closeOnOutsideClick={false}
                theme="dark"
                open={isOpen}
                onOpenChange={(nextOpen) =>
                  handleFolderToggle(folder.id, nextOpen)
                }
                onItemClick={(_, idx) => {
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

              <div className={styles.folderMeta}>
                <span className={styles.folderCountPill}>{countLabel}</span>
                <span className={styles.folderDomainSub}>{folder.subtitle}</span>
              </div>
            </div>
          );
        })}
      </div>

      {modalState &&
        activeMedia &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className={`${styles.viewerPortal} ${modalState.phase === "open" ? styles.viewerPortalOpen : ""
              }`}
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label={`${modalState.project.title} details`}
          >
            <div
              className={`${styles.viewerBackdrop} ${modalState.phase === "open" ? styles.viewerBackdropOpen : ""
                }`}
              onClick={closeViewer}
            />

            <div
              className={`${styles.viewerPanel} ${modalState.phase === "open" ? styles.viewerPanelOpen : ""
                } ${reducedMotion ? styles.viewerPanelReduced : ""}`}
              style={getFlipPanelStyle(modalState)}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className={`${styles.viewerInner} ${modalState.phase === "open" ? styles.viewerInnerVisible : ""
                  }`}
              >
                {/* Sticky Top Header */}
                <header className={styles.viewerTopBar}>
                  <div className={styles.viewerTopLeft}>
                    <span className={styles.viewerFolderDot} aria-hidden="true" />
                    <span className={styles.viewerDomainTitle}>
                      {modalState.folder.label}
                    </span>
                    <span className={styles.viewerDomainMeta}>
                      {modalState.folder.subtitle} ·{" "}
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
                      className={`${styles.actionBtn} ${styles.viewerCloseBtn}`}
                      aria-label="Close project viewer"
                    >
                      <X size={18} />
                    </button>
                  </div>
                </header>

                {/* Main Scrollable Body */}
                <div className={styles.viewerBody}>
                  <div className={styles.viewerGrid}>
                    {/* Left: Exact 16:9 Browser Frame */}
                    <div className={styles.viewerVisualCol}>
                      <div className={styles.viewerBrowserFrame}>
                        <div className={styles.viewerBrowserChrome}>
                          <div className={styles.viewerChromeDots}>
                            <span className={styles.viewerDot} />
                            <span className={styles.viewerDot} />
                            <span className={styles.viewerDot} />
                          </div>
                          <span className={styles.viewerBrowserUrl}>
                            {activeMedia.deployUrl}
                          </span>
                          {activeMedia.previewImage &&
                            modalState.project.iframeSupported && (
                              <div className={styles.viewerToggleRow}>
                                <button
                                  type="button"
                                  onClick={() => setVisualMode("screenshot")}
                                  className={`${styles.actionBtn} ${styles.viewerToggleBtn} ${visualMode === "screenshot"
                                      ? styles.viewerToggleBtnActive
                                      : ""
                                    }`}
                                >
                                  Screenshot
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setVisualMode("live")}
                                  className={`${styles.actionBtn} ${styles.viewerToggleBtn} ${visualMode === "live"
                                      ? styles.viewerToggleBtnActive
                                      : ""
                                    }`}
                                >
                                  Live Preview
                                </button>
                              </div>
                            )}
                        </div>

                        <div className={styles.viewerBrowserStage}>
                          {modalState.project.iframeSupported &&
                            (visualMode === "live" ||
                              !activeMedia.previewImage) ? (
                            <iframe
                              src={getEmbedUrl(activeMedia.deployUrl)}
                              title={modalState.project.title}
                              className={styles.viewerIframe}
                              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                            />
                          ) : activeMedia.previewImage ? (
                            <img
                              src={activeMedia.previewImage}
                              alt={`${modalState.project.title} preview`}
                              loading="lazy"
                              decoding="async"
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

                    {/* Right: Scrollable Details & Links */}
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
                        {!activeMedia.deployUrl.includes("github.com") && (
                          <a
                            href={activeMedia.deployUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`${styles.actionBtn} ${styles.viewerActionBtn}`}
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
                          className={`${styles.actionBtn} ${styles.viewerActionBtn}`}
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
                          className={`${styles.actionBtn} ${styles.viewerNavBtn}`}
                        >
                          <ArrowLeft size={15} />
                          <span className={styles.viewerNavLabel}>
                            Prev: {prevProject.title}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => stepModalProject(1)}
                          className={`${styles.actionBtn} ${styles.viewerNavBtn}`}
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
