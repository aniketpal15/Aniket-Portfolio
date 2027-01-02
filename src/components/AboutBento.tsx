"use client";

import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import Lanyard, { type LanyardPlacement } from "./Lanyard";
import ScrollVelocity from "./ScrollVelocity";
import styles from "./AboutBento.module.scss";

const certifications = [
  "NPTEL C & Java",
  "Apna College AI ML",
  "Apna College MERN/SQL",
  "Google Cloud Arcade",
  "NVIDIA Certificate of Competency – Jetson Nano AI",
  "Google Cloud Study Jams 2025 – Tier 1",
  "DeepLearning.AI (Coursera)",
  "Introduction to AI – IBM",
  "Prompt Engineering (Coursera)",
  "Foundations of Cybersecurity – Google",
  "AWS – Software Development",
  "AWS – Amazon ECS Knowledge Badge Assessment",
] as const;

function CertificationSequence({ labels }: { labels: readonly string[] }) {
  return (
    <>
      {labels.map((label, index) => (
        <Fragment key={label}>
          {label}
          {index < labels.length - 1 ? (
            <span className={styles.certSep} aria-hidden="true">•</span>
          ) : null}
        </Fragment>
      ))}
    </>
  );
}

export default function AboutBento() {
  const [isMobile, setIsMobile] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const pillsRef = useRef<HTMLDivElement>(null);
  const bioRef = useRef<HTMLParagraphElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const certHeaderRef = useRef<HTMLDivElement>(null);
  const certBandRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const getPlacement = useCallback((): LanyardPlacement | null => {
    const section = sectionRef.current;
    const pills = pillsRef.current;
    const bio = bioRef.current;
    const stage = stageRef.current;
    const certHeader = certHeaderRef.current;
    const certBand = certBandRef.current;
    if (!section || !pills || !bio || !stage || !certHeader || !certBand) return null;

    const aboutRect = section.getBoundingClientRect();
    const pillsRect = pills.getBoundingClientRect();
    const bioRect = bio.getBoundingClientRect();
    const stageRect = stage.getBoundingClientRect();
    const certHeaderRect = certHeader.getBoundingClientRect();

    if (window.innerWidth < 768) {
      const availTop = Math.max(stageRect.top, bioRect.bottom + 14);
      const availBottom = Math.min(stageRect.bottom, certHeaderRect.top - 16);
      const availH = Math.max(180, availBottom - availTop);
      const cardH = Math.min(255, Math.max(175, availH * 0.88));
      const cardTop = availTop + (availH - cardH) * 0.52;
      return {
        centerX: aboutRect.left + aboutRect.width * 0.5,
        cardTop,
        cardBottom: cardTop + cardH,
        strapTop: cardTop - 24,
      };
    }

    const rowWrapper = certBand.querySelector(".scroll-velocity");
    const row1 = rowWrapper?.children[0] as HTMLElement | undefined;
    const row2 = rowWrapper?.children[1] as HTMLElement | undefined;
    const row1Rect = row1?.getBoundingClientRect();
    const row2Rect = row2?.getBoundingClientRect();

    const cardTop = pillsRect.bottom + 14;
    const cardBottom =
      row1Rect && row2Rect
        ? (row1Rect.bottom + row2Rect.top) / 2
        : certBand.getBoundingClientRect().top + certBand.getBoundingClientRect().height * 0.45;
    const centerX = Math.max(
      bioRect.right + (aboutRect.right - bioRect.right) * 0.48,
      aboutRect.left + aboutRect.width * 0.73
    );

    return {
      centerX,
      cardTop,
      cardBottom: Math.max(cardTop + 220, cardBottom),
      strapTop: aboutRect.top - 48,
    };
  }, []);

  return (
    <section ref={sectionRef} id="about" className={styles.section}>
      <div className={styles.lanyardOverlay} data-no-shock>
        <Lanyard
          frontImage="/card-front.png"
          backImage="/card-back.png"
          frontFallback="/assets/images/optimized/7.webp"
          backFallback="/assets/images/optimized/6.webp"
          strapImage="/band.png"
          cardTitle="Aniket Pal"
          cardSubtitle="B.Tech CSE • Class of 2029"
          imageFit="cover"
          cardColor="#000000"
          orientation="portrait"
          finish="metallic"
          cornerRadius={0.45}
          size={isMobile ? 0.3 : 0.62}
          anchor={isMobile ? "center" : "right"}
          strapLength={0.5}
          strapColor="#000000"
          strapWidth={0.8}
          showStrap={!isMobile}
          metal="silver"
          gravity={2}
          damping={0.5}
          elasticity={0.55}
          breeze={isMobile ? 0 : 0.5}
          interactive={!isMobile}
          mobileLocked={isMobile}
          intro={!isMobile}
          getPlacement={getPlacement}
        />
      </div>
      <div className={styles.aboutInner}>
        <div className={styles.grid}>
          <div className={styles.bioColumn}>
            <div className={styles.header}>
              <h2 className={styles.title}>Engineering Profile</h2>
            </div>

            <div ref={pillsRef} className={styles.eduTabBar}>
              <span className={styles.eduTab}>
                <span>B.Tech CSE • Class of 2029</span>
              </span>
              <span className={styles.uemBadge}>UEM KOLKATA</span>
            </div>

            <p ref={bioRef} className={styles.bioText}>
              Second-year Computer Science &amp; Engineering undergraduate focused
              on production full-stack architecture, explainable AI/ML
              pipelines, and GPU-accelerated 3D web interfaces. Recently shipped
              an automated UBO B2B Compliance SaaS MVP as a Software Development
              Intern.
            </p>
          </div>

          <div ref={stageRef} className={styles.portraitStage} data-no-shock aria-hidden="true" />
        </div>

        <div ref={certHeaderRef} className={styles.certHeader}>
          <span className={styles.groupLabel}>Core Certifications</span>
        </div>
      </div>

      <div ref={certBandRef} className={styles.certMarqueeBand} data-no-shock>
        <ScrollVelocity
          className={styles.certScrollText}
          color="var(--cert-marquee-color, #ffffff)"
          damping={55}
          draggable
          fadeEdges
          mobileFadeEdges
          fontSize="clamp(1.35rem, 4.2vw, 3.75rem)"
          fontWeight={700}
          gap={24}
          numCopies={2}
          outlineAlternate
          pauseOnHover
          scaleWithVelocity={0.02}
          separator="•"
          skewWithVelocity={8}
          stiffness={450}
          texts={[
            <CertificationSequence key="row-1" labels={certifications} />,
            <CertificationSequence
              key="row-2"
              labels={[...certifications.slice(6), ...certifications.slice(0, 6)]}
            />,
          ]}
          velocity={50}
        />
      </div>
    </section>
  );
}
