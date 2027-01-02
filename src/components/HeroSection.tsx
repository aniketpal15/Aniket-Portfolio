"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import SpecularButton from "./SpecularButton";
import TechText from "./TechText";
import styles from "./HeroSection.module.scss";

gsap.registerPlugin(ScrollTrigger);

const MARQUEE_ROW_1 =
  "PROBLEM SOLVER \u2022 AI ENGINEER \u2022 DSA SOLVER \u2022 ";
const MARQUEE_ROW_2 =
  "FULL-STACK \u2022 AI/ML BUILDER \u2022 SYSTEMS \u2022 ";

interface TrailPoint {
  x: number;
  y: number;
}

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const portraitRef = useRef<HTMLDivElement | null>(null);
  const cyberLayerRef = useRef<HTMLImageElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const [tapSuitUp, setTapSuitUp] = useState(false);
  const [titleMetrics, setTitleMetrics] = useState({
    fontSize: 72,
    fontWeight: 800,
    letterSpacing: 0,
  });

  useLayoutEffect(() => {
    const heading = titleRef.current;
    if (!heading) return;

    let alive = true;
    const measure = () => {
      if (!alive) return;
      const computed = getComputedStyle(heading);
      const fontSize = parseFloat(computed.fontSize) || 72;
      const letterSpacingPx =
        computed.letterSpacing === "normal" ? 0 : parseFloat(computed.letterSpacing) || 0;
      const fontWeight = parseInt(computed.fontWeight, 10) || 800;
      setTitleMetrics((previous) => {
        const next = {
          fontSize,
          fontWeight,
          letterSpacing: letterSpacingPx / fontSize,
        };
        return previous.fontSize === next.fontSize &&
          previous.fontWeight === next.fontWeight &&
          Math.abs(previous.letterSpacing - next.letterSpacing) < 0.0001
          ? previous
          : next;
      });
    };

    const observer = new ResizeObserver(measure);
    observer.observe(heading);
    window.addEventListener("resize", measure, { passive: true });
    document.fonts?.ready.then(measure, measure);
    measure();

    return () => {
      alive = false;
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const portrait = portraitRef.current;
    if (!section || !portrait) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.to(portrait, {
        yPercent: 16,
        scale: 1.07,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const portrait = portraitRef.current;
    const cyberImg = cyberLayerRef.current;
    if (!section || !portrait || !cyberImg) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;

    const TRAIL_COUNT = 7;
    const trail: TrailPoint[] = Array.from({ length: TRAIL_COUNT }, () => ({
      x: 50,
      y: 42,
    }));
    const target: TrailPoint = { x: 50, y: 42 };
    let targetStrength = 0;
    let currentStrength = 0;
    let rafId = 0;
    let lastMoveTime = 0;
    let inView = true;
    let pageVisible = typeof document !== "undefined" ? !document.hidden : true;

    const scheduleTick = () => {
      if (!rafId && inView && pageVisible) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const stopTick = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const rect = portrait.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const relX = ((e.clientX - rect.left) / rect.width) * 100;
      const relY = ((e.clientY - rect.top) / rect.height) * 100;

      // Activate reveal when cursor is near or over the hero portrait area
      if (relX >= -12 && relX <= 112 && relY >= -10 && relY <= 105) {
        target.x = Math.max(0, Math.min(100, relX));
        target.y = Math.max(0, Math.min(100, relY));
        targetStrength = 1;
        lastMoveTime = performance.now();
        scheduleTick();
      } else {
        targetStrength = 0;
      }
    };

    const handlePointerLeave = () => {
      targetStrength = 0;
    };

    const tick = (now: number) => {
      rafId = 0;
      if (!inView || !pageVisible) return;

      if (isCoarsePointer) {
        if (tapSuitUp) {
          targetStrength = 1;
          target.x = 50 + Math.sin(now * 0.0014) * 16;
          target.y = 40 + Math.cos(now * 0.0011) * 12;
        } else {
          // Gentle ambient sweep on touch devices
          const wave = Math.sin(now * 0.0008);
          targetStrength = wave > 0.35 ? 0.85 : 0;
          target.x = 50 + Math.sin(now * 0.0012) * 18;
          target.y = 40 + Math.cos(now * 0.0009) * 10;
        }
      } else if (targetStrength > 0 && now - lastMoveTime > 1600) {
        // Softly contract back to base portrait after cursor stops
        targetStrength = 0;
      }

      currentStrength += (targetStrength - currentStrength) * 0.09;

      // Update head of trail toward target, then cascade down the chain
      trail[0].x += (target.x - trail[0].x) * 0.24;
      trail[0].y += (target.y - trail[0].y) * 0.24;
      for (let i = 1; i < TRAIL_COUNT; i++) {
        const prev = trail[i - 1];
        trail[i].x += (prev.x - trail[i].x) * 0.26;
        trail[i].y += (prev.y - trail[i].y) * 0.26;
      }

      if (currentStrength < 0.01) {
        cyberImg.style.opacity = "0";
        cyberImg.style.webkitMaskImage = "none";
        cyberImg.style.maskImage = "none";
      } else {
        const gradients = trail.map((pt, idx) => {
          const baseRadius = 125 - idx * 11;
          const radius = Math.max(18, Math.round(baseRadius * currentStrength));
          const innerAlpha = Math.max(0.35, 1 - idx * 0.09).toFixed(2);
          return `radial-gradient(circle ${radius}px at ${pt.x.toFixed(1)}% ${pt.y.toFixed(1)}%, rgba(0,0,0,${innerAlpha}) 0%, rgba(0,0,0,0.65) 55%, rgba(0,0,0,0) 100%)`;
        });
        const maskValue = gradients.join(", ");
        cyberImg.style.opacity = Math.min(1, currentStrength * 1.15).toFixed(3);
        cyberImg.style.webkitMaskImage = maskValue;
        cyberImg.style.maskImage = maskValue;
      }

      // Pause rAF when idle on desktop; resume on next pointermove or coarse ambient sweep
      if (isCoarsePointer || targetStrength > 0 || currentStrength >= 0.005) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              const visible = Boolean(entries[0]?.isIntersecting);
              inView = visible;
              if (visible) {
                if (isCoarsePointer || targetStrength > 0 || currentStrength >= 0.005) {
                  scheduleTick();
                }
              } else {
                stopTick();
              }
            },
            { threshold: 0.01 }
          )
        : null;
    io?.observe(section);

    const handleVisibility = () => {
      pageVisible = !document.hidden;
      if (pageVisible) {
        if (isCoarsePointer || targetStrength > 0 || currentStrength >= 0.005) {
          scheduleTick();
        }
      } else {
        stopTick();
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    section.addEventListener("pointerleave", handlePointerLeave);
    document.addEventListener("visibilitychange", handleVisibility);
    if (isCoarsePointer) {
      scheduleTick();
    }

    return () => {
      stopTick();
      io?.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      section.removeEventListener("pointerleave", handlePointerLeave);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [tapSuitUp]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className={styles.hero}
      onClick={() => {
        if (window.matchMedia("(pointer: coarse)").matches) {
          setTapSuitUp((prev) => !prev);
        }
      }}
    >
      {/* Z-Index 1: Kinetic Counter-Scrolling Background Role Marquee */}
      <div className={styles.marqueeLayer} aria-hidden="true">
        <div className={styles.marqueeRow}>
          <div className={`${styles.marqueeTrack} ${styles.trackLeft}`}>
            <span>{MARQUEE_ROW_1}</span>
            <span>{MARQUEE_ROW_1}</span>
            <span>{MARQUEE_ROW_1}</span>
            <span>{MARQUEE_ROW_1}</span>
          </div>
        </div>
        <div className={styles.marqueeRow}>
          <div
            className={`${styles.marqueeTrack} ${styles.trackRight} ${styles.marqueeBright}`}
          >
            <span>{MARQUEE_ROW_2}</span>
            <span>{MARQUEE_ROW_2}</span>
            <span>{MARQUEE_ROW_2}</span>
            <span>{MARQUEE_ROW_2}</span>
          </div>
        </div>
      </div>

      {/* Z-Index 2: Centered Stationary Cutout Portrait + Fluid Cursor Cyber Suit-Up Layer */}
      <div className={styles.portraitLayer} aria-hidden="true">
        <div className={styles.portraitRimGlow} />
        <div ref={portraitRef} className={styles.portraitFrame}>
          <img
            src={PROFILE.portraits.heroCutout}
            alt="Aniket Pal dark-lit studio portrait"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className={styles.portraitImg}
          />
          <img
            ref={cyberLayerRef}
            src="/assets/images/optimized/2-hover-2.webp"
            alt=""
            loading="eager"
            decoding="async"
            className={styles.cyberPortraitImg}
          />
        </div>
        <div className={styles.voidFade} />
      </div>

      {/* Z-Index 10: Centered Monumental Typography & Bottom Hairline Bar */}
      <div className={styles.content}>
        <div className={styles.titleSlot}>
          <motion.h1
            ref={titleRef}
            className={`${styles.title} ${styles.titleGhost}`}
            aria-hidden="true"
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
          >
            ANIKET PAL
          </motion.h1>
        </div>

        <motion.span
          className={styles.eyebrow}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
        >
          FULL-STACK &bull; AI/ML &bull; DSA
        </motion.span>

        <motion.div
          className={styles.ctaRow}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
        >
          <SpecularButton href="#projects" className={styles.primaryCta}>
            <span>Explore Projects</span>
            <ArrowDown size={15} aria-hidden="true" />
          </SpecularButton>
          <a
            href={PROFILE.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.secondaryCta}
          >
            <span>LinkedIn</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </motion.div>

        <motion.div
          className={styles.hairlineBar}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.34 }}
        >
          <div className={styles.hairlineItem}>
            <span className={styles.cyanDot} aria-hidden="true" />
            <strong>1000+</strong>
            <span>DSA Question Solved</span>
          </div>
          <div className={styles.hairlineItem}>
            <strong>SGPA 8.23</strong>
            <span>B.Tech CSE</span>
          </div>
          <div className={styles.hairlineItem}>
            <strong>UEM Kolkata &apos;29</strong>
            <span>GCP Arcade</span>
          </div>
        </motion.div>
      </div>

      <div className={styles.heroTechTextOverlay} aria-hidden="true">
        <TechText
          anchorRef={titleRef}
          text="ANIKET PAL"
          fontWeight={titleMetrics.fontWeight}
          fontSize={titleMetrics.fontSize}
          letterSpacing={titleMetrics.letterSpacing}
          color="currentColor"
          accentColor="currentColor"
          reveal="letter"
          intro="type"
          introDuration={1.1}
          reach={240}
          softness={0.85}
          lineStyle="solid"
          dashLength={4}
          dashGap={2}
          strokeWidth={1.5}
          specks={2}
          speed={1}
          bounce={0.4}
          align="center"
          clickKick
          draggable
          selection
          labels
          sweep
          guides={false}
          style={{ width: "100%", height: "100%" }}
        />
      </div>
    </section>
  );
}
