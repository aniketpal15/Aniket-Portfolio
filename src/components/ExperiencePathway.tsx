"use client";

import React, {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { AnimatePresence, motion } from "motion/react";
import { createMap } from "svg-dotted-map";
import { Award, Briefcase, Code2, Rocket } from "lucide-react";
import DottedMap from "@/components/ui/dotted-map";
import styles from "./ExperiencePathway.module.scss";

type PlayPhase = "idle" | "playing" | "complete";
type ScrollSide = "below" | "inside" | "above" | null;

interface MilestoneStop {
  id: string;
  title: string;
  organization: string;
  timeline: string;
  shortTimeline: string;
  summary: string;
  imagePath: string;
  lat: number;
  lng: number;
  dockTilt: number;
  isCurrent?: boolean;
  stemDesktop: { dx: number; dy: number; anchor: "left" | "right" | "bottom-left" };
  stemMobile: { dx: number; dy: number; anchor: "left" | "right" | "bottom-left" };
}

/**
 * Chronological 4-stop flight path converging on Kolkata, India.
 * Stops 01-03 use stylized globe-spanning marker coordinates (US East Coast,
 * Far East Russia, Southeast Africa) converging onto the real home coordinate
 * in Kolkata, India for the current Software Development Intern role (Stop 04).
 */
const FLIGHT_STOPS: MilestoneStop[] = [
  {
    id: "exp-organizer",
    title: "Event Organizer",
    organization: "UEM Kolkata",
    timeline: "2026",
    shortTimeline: "2026",
    summary:
      "Led UEM Kolkata Free Fire Tournament & DriveBlaze / Orion Challenge operations.",
    imagePath: "/experience/event-organizer.jpg",
    lat: 38.0,
    lng: -76.5,
    dockTilt: -4.5,
    stemDesktop: { dx: -20, dy: 16, anchor: "right" },
    stemMobile: { dx: -10, dy: 12, anchor: "right" },
  },
  {
    id: "exp-wadhwani",
    title: "Wadhwani Foundation Ignite Venture",
    organization: "Drone Parcel Delivery",
    timeline: "2026",
    shortTimeline: "2026",
    summary:
      "Autonomous drone parcel delivery architecture & Ignite venture pitch.",
    imagePath: "/experience/wadhwani-ignite.jpg",
    lat: 59.5,
    lng: 150.8,
    dockTilt: 3.2,
    stemDesktop: { dx: -18, dy: 16, anchor: "right" },
    stemMobile: { dx: -10, dy: 12, anchor: "right" },
  },
  {
    id: "exp-codealpha",
    title: "Java Programming Intern",
    organization: "CodeAlpha",
    timeline: "Sep–Oct 2026",
    shortTimeline: "Sep–Oct",
    summary:
      "Built 3 Core Java OOP & NLP apps; earned Certificate & LoR.",
    imagePath: "/experience/codealpha-java.jpg",
    lat: -15.5,
    lng: 35.5,
    dockTilt: -2.6,
    stemDesktop: { dx: -20, dy: -16, anchor: "right" },
    stemMobile: { dx: -10, dy: -12, anchor: "right" },
  },
  {
    id: "exp-ubo-intern",
    title: "Software Development Intern",
    organization: "UBOTRAX",
    timeline: "Current",
    shortTimeline: "Current",
    summary:
      "Building multi-tenant B2B compliance & entity registry SaaS MVP.",
    imagePath: "/experience/ubotrax-intern.jpg",
    lat: 22.5726,
    lng: 88.3639,
    dockTilt: 2.4,
    isCurrent: true,
    stemDesktop: { dx: 20, dy: 12, anchor: "left" },
    stemMobile: { dx: -10, dy: 12, anchor: "right" },
  },
];

const MAP_WIDTH = 150;
const MAP_HEIGHT = 75;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * Converts ordered waypoints in DottedMap SVG space into a C1-continuous
 * Catmull-Rom-to-Cubic-Bezier SVG path without clamping extremes so loops
 * above Scandinavia and bowls in the Indian Ocean remain unclipped.
 */
function catmullRomToBezierPath(pts: { x: number; y: number }[]): string {
  if (pts.length < 2) return "";
  const parts: string[] = [`M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`];
  for (let i = 0; i < pts.length - 1; i++) {
    const pPrev = pts[Math.max(0, i - 1)];
    const pCurr = pts[i];
    const pNext = pts[i + 1];
    const pNext2 = pts[Math.min(pts.length - 1, i + 2)];

    const cp1x = pCurr.x + (pNext.x - pPrev.x) / 6;
    const cp1y = pCurr.y + (pNext.y - pPrev.y) / 6;
    const cp2x = pNext.x - (pNext2.x - pCurr.x) / 6;
    const cp2y = pNext.y - (pNext2.y - pCurr.y) / 6;

    parts.push(
      `C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${pNext.x.toFixed(2)} ${pNext.y.toFixed(2)}`
    );
  }
  return parts.join(" ");
}

function getStopIcon(id: string, size = 22) {
  switch (id) {
    case "exp-organizer":
      return <Award size={size} strokeWidth={1.6} />;
    case "exp-wadhwani":
      return <Rocket size={size} strokeWidth={1.6} />;
    case "exp-codealpha":
      return <Code2 size={size} strokeWidth={1.6} />;
    case "exp-ubo-intern":
    default:
      return <Briefcase size={size} strokeWidth={1.6} />;
  }
}

function PolaroidVisual({
  stop,
  compact = false,
}: {
  stop: MilestoneStop;
  compact?: boolean;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [stop.imagePath]);

  if (!imgFailed && stop.imagePath) {
    return (
      <img
        src={stop.imagePath}
        alt={`${stop.title} — ${stop.organization}`}
        loading="lazy"
        decoding="async"
        className={styles.polaroidImg}
        onError={() => setImgFailed(true)}
        draggable={false}
      />
    );
  }

  return (
    <div
      className={`${styles.polaroidFallback} ${
        stop.isCurrent ? styles.polaroidFallbackCurrent : ""
      }`}
      aria-hidden="true"
    >
      <span
        className={`${styles.fallbackTick} ${
          stop.isCurrent ? styles.fallbackTickCurrent : ""
        }`}
      />
      <span className={styles.fallbackIcon}>
        {getStopIcon(stop.id, compact ? 15 : 22)}
      </span>
      {!compact && <span className={styles.fallbackOrg}>{stop.organization}</span>}
    </div>
  );
}

interface ScreenPt {
  x: number;
  y: number;
}

export default function ExperiencePathway() {
  const maskIdPrefix = useId().replace(/:/g, "");
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const overlaySvgRef = useRef<SVGSVGElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);
  const legPathRefs = useRef<(SVGPathElement | null)[]>([null, null, null]);
  const maskPathRefs = useRef<(SVGPathElement | null)[]>([null, null, null]);

  const [phase, setPhase] = useState<PlayPhase>("idle");
  const [visibleDots, setVisibleDots] = useState<number>(0);
  const [dockedCount, setDockedCount] = useState<number>(0);
  const [featuredIdx, setFeaturedIdx] = useState<number | null>(null);
  const [manualIdx, setManualIdx] = useState<number | null>(null);
  const [arrivalIdx, setArrivalIdx] = useState<number>(-1);
  const [screenPoints, setScreenPoints] = useState<ScreenPt[]>([]);
  const [stageSize, setStageSize] = useState<{ w: number; h: number }>({
    w: 1200,
    h: 600,
  });

  const hasResolvedRef = useRef(false);
  const prevSideRef = useRef<ScrollSide>(null);
  const rafRef = useRef<number | null>(null);

  const activePopupIdx = manualIdx ?? featuredIdx;
  const activeStop =
    activePopupIdx !== null ? FLIGHT_STOPS[activePopupIdx] ?? null : null;

  // Project all 4 (lat, lng) into DottedMap's exact 150x75 SVG coordinates
  const projectedStops = useMemo(() => {
    const map = createMap({
      width: MAP_WIDTH,
      height: MAP_HEIGHT,
      radius: 0.22,
      mapSamples: 5000,
    });
    const added = map.addMarkers(FLIGHT_STOPS);
    return added.map((pt, idx) => ({
      ...FLIGHT_STOPS[idx],
      x: pt.x,
      y: pt.y,
    }));
  }, []);

  // Build 3 exact hand-traced Catmull-Rom curves matching map.jpg
  const legPaths = useMemo(() => {
    const [s0, s1, s2, s3] = projectedStops;

    // Leg 1: P1 (US East) -> Atlantic wave -> CCW 360 loop above Scandinavia -> Siberian arch -> P2 (Far East Russia)
    const leg1Waypoints = [
      { x: s0.x, y: s0.y },
      { x: 47.0, y: 23.0 },
      { x: 52.0, y: 20.5 },
      { x: 57.5, y: 22.0 },
      { x: 63.0, y: 23.0 },
      { x: 69.5, y: 18.0 },
      { x: 75.0, y: 12.2 },
      { x: 80.5, y: 8.8 },
      { x: 86.2, y: 5.5 },
      { x: 88.2, y: 0.2 },
      { x: 84.5, y: -4.8 },
      { x: 78.0, y: -5.6 },
      { x: 73.2, y: -1.8 },
      { x: 73.6, y: 4.2 },
      { x: 78.5, y: 8.2 },
      { x: 85.0, y: 9.8 },
      { x: 92.5, y: 8.8 },
      { x: 101.0, y: 3.5 },
      { x: 111.5, y: -1.8 },
      { x: 122.5, y: -1.0 },
      { x: 131.5, y: 4.8 },
      { x: s1.x, y: s1.y },
    ];

    // Leg 2: P2 (Far East Russia) -> long WSW sweep under Leg 1 arch -> winding S-curves over NE Africa / Arabian Sea / Central Africa -> P3
    const leg2Waypoints = [
      { x: s1.x, y: s1.y },
      { x: 131.0, y: 11.2 },
      { x: 121.0, y: 13.0 },
      { x: 110.0, y: 15.2 },
      { x: 100.5, y: 17.5 },
      { x: 93.0, y: 20.5 },
      { x: 87.8, y: 24.8 },
      { x: 85.8, y: 28.8 },
      { x: 88.0, y: 32.2 },
      { x: 93.8, y: 34.0 },
      { x: 96.4, y: 36.4 },
      { x: 92.5, y: 39.2 },
      { x: 86.2, y: 40.6 },
      { x: 83.6, y: 43.2 },
      { x: 85.4, y: 47.0 },
      { x: s2.x, y: s2.y },
    ];

    // Leg 3: P3 (SE Africa) -> CCW 360 Indian Ocean loop -> lower bowl -> Bay of Bengal climb -> up-left into P4 (Kolkata)
    const leg3Waypoints = [
      { x: s2.x, y: s2.y },
      { x: 95.5, y: 54.0 },
      { x: 101.8, y: 54.8 },
      { x: 106.8, y: 53.8 },
      { x: 109.2, y: 49.8 },
      { x: 108.2, y: 45.6 },
      { x: 103.8, y: 44.2 },
      { x: 99.8, y: 46.5 },
      { x: 99.4, y: 51.0 },
      { x: 102.0, y: 55.4 },
      { x: 106.5, y: 58.6 },
      { x: 112.2, y: 58.6 },
      { x: 116.8, y: 54.5 },
      { x: 118.2, y: 48.0 },
      { x: 116.6, y: 41.5 },
      { x: 114.2, y: 37.5 },
      { x: s3.x, y: s3.y },
    ];

    return [
      catmullRomToBezierPath(leg1Waypoints),
      catmullRomToBezierPath(leg2Waypoints),
      catmullRomToBezierPath(leg3Waypoints),
    ];
  }, [projectedStops]);

  // Convert SVG (x, y) to live CSS pixel coordinates inside .mapStage
  const syncScreenCoordinates = useCallback(() => {
    const svgEl = overlaySvgRef.current;
    const stageEl = stageRef.current;
    if (!svgEl || !stageEl) return;

    const ctm = svgEl.getScreenCTM();
    const rect = stageEl.getBoundingClientRect();
    if (!ctm || rect.width <= 0 || rect.height <= 0) return;

    setStageSize({ w: rect.width, h: rect.height });
    const nextPts = projectedStops.map((stop) => {
      const sp = new DOMPoint(stop.x, stop.y).matrixTransform(ctm);
      return {
        x: sp.x - rect.left,
        y: sp.y - rect.top,
      };
    });
    setScreenPoints(nextPts);
  }, [projectedStops]);

  // Position paper airplane at legIdx + progress t in [0, 1] via 60fps DOM refs
  const positionPlaneAt = useCallback(
    (legIdx: number, t: number, parkBehindPx = 0) => {
      const pathEl = legPathRefs.current[legIdx];
      const svgEl = overlaySvgRef.current;
      const stageEl = stageRef.current;
      const planeEl = planeRef.current;
      if (!pathEl || !svgEl || !stageEl || !planeEl) return;

      const ctm = svgEl.getScreenCTM();
      const rect = stageEl.getBoundingClientRect();
      if (!ctm || rect.width <= 0) return;

      const totalLen = pathEl.getTotalLength();
      if (totalLen <= 0) return;

      let s = Math.min(totalLen, Math.max(0, t * totalLen));
      if (parkBehindPx > 0) {
        const endPt = pathEl.getPointAtLength(totalLen);
        const nearEndPt = pathEl.getPointAtLength(Math.max(0, totalLen - 1.0));
        const endPx = new DOMPoint(endPt.x, endPt.y).matrixTransform(ctm);
        const nearPx = new DOMPoint(nearEndPt.x, nearEndPt.y).matrixTransform(ctm);
        const pxPerUnit = Math.hypot(endPx.x - nearPx.x, endPx.y - nearPx.y) || 1;
        const backOffUnits = parkBehindPx / pxPerUnit;
        s = Math.min(s, Math.max(0, totalLen - backOffUnits));
      }

      const p = pathEl.getPointAtLength(s);
      const pPrev = pathEl.getPointAtLength(Math.max(0, s - 1.0));
      const pNext = pathEl.getPointAtLength(Math.min(totalLen, s + 1.0));

      const sp = new DOMPoint(p.x, p.y).matrixTransform(ctm);
      const prevPx = new DOMPoint(pPrev.x, pPrev.y).matrixTransform(ctm);
      const nextPx = new DOMPoint(pNext.x, pNext.y).matrixTransform(ctm);

      const x = sp.x - rect.left;
      const y = sp.y - rect.top;
      const angleDeg =
        (Math.atan2(nextPx.y - prevPx.y, nextPx.x - prevPx.x) * 180) / Math.PI;

      planeEl.style.opacity = "0.95";
      planeEl.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) translate(-50%, -50%) rotate(${angleDeg.toFixed(2)}deg)`;
    },
    []
  );

  useEffect(() => {
    syncScreenCoordinates();
    document.fonts?.ready.then(syncScreenCoordinates);

    let resizeRaf: number | null = null;
    const scheduleSync = () => {
      if (resizeRaf !== null) return;
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = null;
        syncScreenCoordinates();
        if (phase === "complete") {
          positionPlaneAt(2, 1, 13);
        }
      });
    };

    const stageEl = stageRef.current;
    const ro =
      stageEl && typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(scheduleSync)
        : null;

    if (stageEl && ro) ro.observe(stageEl);
    window.addEventListener("resize", scheduleSync, { passive: true });
    return () => {
      if (resizeRaf !== null) cancelAnimationFrame(resizeRaf);
      ro?.disconnect();
      window.removeEventListener("resize", scheduleSync);
    };
  }, [phase, positionPlaneAt, syncScreenCoordinates]);

  const applyCompletedState = useCallback(() => {
    setVisibleDots(4);
    setDockedCount(4);
    setFeaturedIdx(null);
    setArrivalIdx(3);
    maskPathRefs.current.forEach((m) => {
      if (m) m.style.strokeDashoffset = "0";
    });
    requestAnimationFrame(() => {
      syncScreenCoordinates();
      positionPlaneAt(2, 1, 13);
    });
  }, [positionPlaneAt, syncScreenCoordinates]);

  // Direction-aware scroll state machine ('idle' | 'playing' | 'complete')
  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      hasResolvedRef.current = true;
      setPhase("complete");
      return;
    }

    const evaluateScroll = () => {
      if (hasResolvedRef.current) return;
      const rect = sectionEl.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      if (rect.bottom <= vh * 0.2) {
        prevSideRef.current = "above";
        return;
      }
      if (rect.top >= vh * 0.8) {
        prevSideRef.current = "below";
        return;
      }

      if (rect.top < vh * 0.78 && rect.bottom > vh * 0.2) {
        hasResolvedRef.current = true;
        if (prevSideRef.current === "above") {
          setPhase("complete");
        } else if (prevSideRef.current === "below") {
          setPhase("playing");
        } else {
          setPhase(rect.top >= -40 ? "playing" : "complete");
        }
      }
    };

    const initRect = sectionEl.getBoundingClientRect();
    const initVh = window.innerHeight || 800;
    if (initRect.bottom <= initVh * 0.2) {
      hasResolvedRef.current = true;
      prevSideRef.current = "above";
      setPhase("complete");
    } else if (initRect.top < initVh * 0.75 && initRect.bottom > initVh * 0.2) {
      hasResolvedRef.current = true;
      prevSideRef.current = "inside";
      setPhase("playing");
    } else {
      prevSideRef.current = "below";
    }

    window.addEventListener("scroll", evaluateScroll, { passive: true });
    return () => window.removeEventListener("scroll", evaluateScroll);
  }, []);

  // Drive ~8.4s choreography: Pop 01 -> Fly Leg 1 -> Pop 02 -> Fly Leg 2 -> Pop 03 -> Fly Leg 3 -> Pop 04 -> Dock 04
  useEffect(() => {
    if (phase === "complete") {
      applyCompletedState();
      return;
    }
    if (phase !== "playing") return;

    syncScreenCoordinates();
    maskPathRefs.current.forEach((m) => {
      if (m) m.style.strokeDashoffset = "1";
    });
    if (planeRef.current) {
      planeRef.current.style.opacity = "0";
    }

    const startTime = performance.now();
    let prevDots = 0;
    let prevDocked = 0;
    let prevFeatured: number | null = null;
    let prevArrival = -1;

    const tick = (now: number) => {
      const t = (now - startTime) / 1000;

      let nextDots = 1;
      let nextDocked = 0;
      let nextFeatured: number | null = 0;
      let nextArrival = 0;

      if (t >= 8.85) {
        nextDots = 4;
        nextDocked = 4;
        nextFeatured = null;
        nextArrival = 3;
      } else if (t >= 7.85) {
        nextDots = 4;
        nextDocked = 3;
        nextFeatured = 3;
        nextArrival = 3;
      } else if (t >= 6.35) {
        nextDots = 3;
        nextDocked = 3;
        nextFeatured = null;
        nextArrival = -1;
      } else if (t >= 5.4) {
        nextDots = 3;
        nextDocked = 2;
        nextFeatured = 2;
        nextArrival = 2;
      } else if (t >= 3.7) {
        nextDots = 2;
        nextDocked = 2;
        nextFeatured = null;
        nextArrival = -1;
      } else if (t >= 2.75) {
        nextDots = 2;
        nextDocked = 1;
        nextFeatured = 1;
        nextArrival = 1;
      } else if (t >= 0.95) {
        nextDots = 1;
        nextDocked = 1;
        nextFeatured = null;
        nextArrival = -1;
      }

      if (nextDots !== prevDots) {
        prevDots = nextDots;
        setVisibleDots(nextDots);
      }
      if (nextDocked !== prevDocked) {
        prevDocked = nextDocked;
        setDockedCount(nextDocked);
      }
      if (nextFeatured !== prevFeatured) {
        prevFeatured = nextFeatured;
        setFeaturedIdx(nextFeatured);
      }
      if (nextArrival !== prevArrival) {
        prevArrival = nextArrival;
        setArrivalIdx(nextArrival);
      }

      // Leg 1: 0.95s -> 2.75s (1.80s)
      if (t >= 0.95 && t < 2.75) {
        const p = easeInOutCubic((t - 0.95) / 1.8);
        if (maskPathRefs.current[0]) {
          maskPathRefs.current[0].style.strokeDashoffset = String(1 - p);
        }
        positionPlaneAt(0, p);
      } else if (t >= 2.75 && maskPathRefs.current[0]) {
        maskPathRefs.current[0].style.strokeDashoffset = "0";
      }

      // Leg 2: 3.70s -> 5.40s (1.70s)
      if (t >= 3.7 && t < 5.4) {
        const p = easeInOutCubic((t - 3.7) / 1.7);
        if (maskPathRefs.current[1]) {
          maskPathRefs.current[1].style.strokeDashoffset = String(1 - p);
        }
        positionPlaneAt(1, p);
      } else if (t >= 5.4 && maskPathRefs.current[1]) {
        maskPathRefs.current[1].style.strokeDashoffset = "0";
      }

      // Leg 3: 6.35s -> 7.85s (1.50s, parks ~13px behind Kolkata)
      if (t >= 6.35 && t < 7.85) {
        const p = easeInOutCubic((t - 6.35) / 1.5);
        if (maskPathRefs.current[2]) {
          maskPathRefs.current[2].style.strokeDashoffset = String(1 - p);
        }
        positionPlaneAt(2, p, 13);
      } else if (t >= 7.85) {
        if (maskPathRefs.current[2]) {
          maskPathRefs.current[2].style.strokeDashoffset = "0";
        }
        positionPlaneAt(2, 1, 13);
      }

      if (t >= 8.85) {
        setPhase("complete");
        return;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [applyCompletedState, phase, positionPlaneAt, syncScreenCoordinates]);

  // Escape closes manual Polaroid pop-up
  useEffect(() => {
    if (manualIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setManualIdx(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [manualIdx]);

  const isMobile = stageSize.w < 768;
  const isNarrowMobile = stageSize.w < 520;
  const centerPt = { x: stageSize.w / 2, y: stageSize.h * 0.43 };

  return (
    <section
      ref={sectionRef}
      id="experience"
      className={styles.section}
      aria-label="Experience and Milestones"
    >
      <div className={styles.header}>
        <h2 className={styles.title}>Experience &amp; Milestones</h2>
      </div>

      <div
        ref={stageRef}
        className={styles.mapStage}
        onClick={(e) => {
          if (manualIdx === null) return;
          const target = e.target as Element | null;
          if (!target?.closest("[data-exp-card]")) {
            setManualIdx(null);
          }
        }}
      >
        {/* 4-sided opacity fade applied ONLY to background DottedMap */}
        <div className={styles.mapDotsMasked}>
          <DottedMap
            dotColor="#494954"
            dotRadius={0.22}
            mapSamples={5000}
            className={styles.dottedMapSvg}
          />
        </div>

        {/* Unmasked sibling SVG for pure-white 360-degree curly looping trails */}
        <svg
          ref={overlaySvgRef}
          viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
          preserveAspectRatio="xMidYMid meet"
          className={styles.routeOverlaySvg}
          aria-hidden="true"
        >
          <defs>
            {legPaths.map((d, i) => (
              <mask
                key={i}
                id={`${maskIdPrefix}-leg-${i}`}
                maskUnits="userSpaceOnUse"
                x={-20}
                y={-20}
                width={MAP_WIDTH + 40}
                height={MAP_HEIGHT + 40}
              >
                <path
                  ref={(el) => {
                    maskPathRefs.current[i] = el;
                  }}
                  d={d}
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth={6}
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray="1"
                  strokeDashoffset={1}
                />
              </mask>
            ))}
          </defs>

          {legPaths.map((d, i) => (
            <path
              key={i}
              ref={(el) => {
                legPathRefs.current[i] = el;
              }}
              d={d}
              fill="none"
              stroke="#ffffff"
              strokeWidth={1.5}
              strokeDasharray="4 6"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              mask={`url(#${maskIdPrefix}-leg-${i})`}
              opacity={i === 2 ? 0.92 : 0.64}
            />
          ))}
        </svg>

        {/* Unmasked HTML overlay for dots, tiny pin pills, active Polaroid, dock & plane */}
        <div className={styles.htmlOverlay}>
          {screenPoints.length === FLIGHT_STOPS.length &&
            FLIGHT_STOPS.map((stop, idx) => {
              const isDotVisible = idx < visibleDots || phase === "complete";
              if (!isDotVisible) return null;

              const pt = screenPoints[idx];
              const isOrange = stop.isCurrent || arrivalIdx === idx;
              const isThisPopped = activePopupIdx === idx;
              const stem = isNarrowMobile ? stop.stemMobile : stop.stemDesktop;
              const endX = pt.x + stem.dx;
              const endY = pt.y + stem.dy;

              const estTabW = isMobile ? 106 : 168;
              const estTabH = isMobile ? 30 : 38;
              const rawLeft = stem.anchor === "right" ? endX - estTabW : endX;
              const rawTop =
                stem.anchor === "bottom-left"
                  ? endY - estTabH
                  : endY - estTabH / 2;

              const tabLeft = Math.min(
                Math.max(8, rawLeft),
                Math.max(8, stageSize.w - estTabW - 8)
              );
              const tabTop = Math.min(
                Math.max(8, rawTop),
                Math.max(8, stageSize.h - (isMobile ? 108 : 128) - estTabH)
              );

              return (
                <React.Fragment key={stop.id}>
                  {/* Hide duplicate pill while this stop's Polaroid card is popped up */}
                  {!isThisPopped && (
                    <>
                      <svg
                        className={styles.stemSvg}
                        width={stageSize.w}
                        height={stageSize.h}
                        aria-hidden="true"
                      >
                        <line
                          x1={pt.x}
                          y1={pt.y}
                          x2={endX}
                          y2={endY}
                          stroke={
                            stop.isCurrent
                              ? "rgba(249, 115, 22, 0.68)"
                              : "rgba(255, 255, 255, 0.28)"
                          }
                          strokeWidth={1}
                        />
                      </svg>

                      <button
                        type="button"
                        data-exp-card
                        onClick={() =>
                          setManualIdx((curr) => (curr === idx ? null : idx))
                        }
                        className={`${styles.tinyTab} ${
                          stop.isCurrent
                            ? styles.tinyTabCurrent
                            : styles.tinyTabPast
                        }`}
                        style={{
                          left: `${tabLeft}px`,
                          top: `${tabTop}px`,
                        }}
                        aria-label={`Inspect ${stop.title} (${stop.timeline})`}
                      >
                        <div className={styles.tinyTabName}>{stop.title}</div>
                        <div className={styles.tinyTabTime}>
                          {stop.isCurrent && (
                            <span
                              className={styles.currentOrangeDot}
                              aria-hidden="true"
                            />
                          )}
                          <span>{stop.timeline}</span>
                        </div>
                      </button>
                    </>
                  )}

                  {/* Clickable Marker Dot + Pulse */}
                  <button
                    type="button"
                    data-exp-card
                    onClick={() =>
                      setManualIdx((curr) => (curr === idx ? null : idx))
                    }
                    className={`${styles.dotAnchor} ${
                      isOrange ? styles.dotAnchorOrange : styles.dotAnchorMuted
                    } ${stop.isCurrent ? styles.dotAnchorCurrent : ""}`}
                    style={{
                      left: `${pt.x}px`,
                      top: `${pt.y}px`,
                    }}
                    aria-label={`Select milestone ${stop.title}`}
                  >
                    {isOrange && <span className={styles.dotPulseRing} />}
                    <span className={styles.dotCore} />
                  </button>
                </React.Fragment>
              );
            })}

          {/* Dashed Connector from Active Dot -> Centered Polaroid Card */}
          {activePopupIdx !== null && screenPoints[activePopupIdx] && (
            <svg
              className={styles.stemSvg}
              width={stageSize.w}
              height={stageSize.h}
              aria-hidden="true"
            >
              <line
                x1={screenPoints[activePopupIdx].x}
                y1={screenPoints[activePopupIdx].y}
                x2={centerPt.x}
                y2={centerPt.y}
                stroke={
                  activeStop?.isCurrent
                    ? "rgba(249, 115, 22, 0.72)"
                    : "rgba(255, 255, 255, 0.45)"
                }
                strokeWidth={1}
                strokeDasharray="3 4"
              />
            </svg>
          )}

          {/* Centered Compact Polaroid Pop-Up Card */}
          <div className={styles.popupCenterWrap}>
            <AnimatePresence mode="wait">
              {activeStop && activePopupIdx !== null && (
                <motion.article
                  key={activeStop.id}
                  data-exp-card
                  className={`${styles.polaroidCard} ${
                    activeStop.isCurrent ? styles.polaroidCardCurrent : ""
                  }`}
                  initial={{
                    opacity: 0,
                    scale: 0.72,
                    y: 72,
                    rotate: activeStop.dockTilt,
                  }}
                  animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
                  exit={{
                    opacity: 0.85,
                    scale: 0.56,
                    y: 120,
                    rotate: activeStop.dockTilt,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 26,
                  }}
                  onClick={() => {
                    if (manualIdx !== null) setManualIdx(null);
                  }}
                >
                  <div className={styles.polaroidPhotoBox}>
                    <PolaroidVisual stop={activeStop} />
                  </div>

                  <p className={styles.polaroidDesc}>{activeStop.summary}</p>

                  <div className={styles.polaroidDivider}>
                    <div className={styles.polaroidMetaLeft}>
                      <span className={styles.polaroidRole}>
                        {activeStop.title}
                      </span>
                      <span className={styles.polaroidOrg}>
                        {activeStop.organization}
                      </span>
                    </div>
                    <span
                      className={`${styles.polaroidTimeline} ${
                        activeStop.isCurrent
                          ? styles.polaroidTimelineCurrent
                          : ""
                      }`}
                    >
                      {activeStop.isCurrent && (
                        <span
                          className={styles.currentOrangeDot}
                          aria-hidden="true"
                        />
                      )}
                      <span>{activeStop.timeline}</span>
                    </span>
                  </div>
                </motion.article>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom Docked Polaroid Mini-Card Shelf */}
          <div className={styles.dockWrapper}>
            <div className={styles.dockShelf}>
              {FLIGHT_STOPS.slice(
                0,
                phase === "complete" ? FLIGHT_STOPS.length : dockedCount
              ).map((stop, idx) => {
                const isInspected = manualIdx === idx;
                return (
                  <motion.button
                    key={stop.id}
                    type="button"
                    data-exp-card
                    initial={{ opacity: 0, scale: 1.35, y: -60, rotate: 0 }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      y: stop.isCurrent ? -6 : 0,
                      rotate: stop.dockTilt,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 260,
                      damping: 26,
                    }}
                    onClick={() =>
                      setManualIdx((curr) => (curr === idx ? null : idx))
                    }
                    className={`${styles.dockCard} ${
                      stop.isCurrent
                        ? styles.dockCardCurrent
                        : styles.dockCardPast
                    } ${isInspected ? styles.dockCardInspected : ""}`}
                    aria-label={`Inspect ${stop.title} (${stop.timeline})`}
                    aria-pressed={isInspected}
                  >
                    <div className={styles.dockThumb}>
                      <PolaroidVisual stop={stop} compact />
                    </div>
                    <div className={styles.dockFooter}>
                      <span className={styles.dockRole}>{stop.title}</span>
                      <span
                        className={`${styles.dockTime} ${
                          stop.isCurrent ? styles.dockTimeCurrent : ""
                        }`}
                      >
                        {stop.shortTimeline}
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Flying / Parked Pure-White Paper Airplane Sprite */}
          <div
            ref={planeRef}
            className={styles.paperPlane}
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className={styles.paperPlaneSvg}
            >
              <path
                d="M21.5 12L3.5 4.2L7.2 12L3.5 19.8L21.5 12Z"
                fill="#ffffff"
                stroke="#ffffff"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <path
                d="M7.2 12H16.5"
                stroke="#08080a"
                strokeWidth="1.15"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
