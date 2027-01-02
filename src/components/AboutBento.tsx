"use client";

import dynamic from "next/dynamic";
import { Fragment } from "react";
import { PROFILE } from "@/data/portfolio";
import ScrollVelocity from "./ScrollVelocity";
import styles from "./AboutBento.module.scss";

const LanyardIDCard3D = dynamic(() => import("./LanyardIDCard3D"), {
  ssr: false,
});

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
  return (
    <section id="about" className={styles.section}>
      <div className={styles.aboutInner}>
        <div className={styles.grid}>
          <div className={styles.bioColumn}>
            <div className={styles.header}>
              <h2 className={styles.title}>Engineering Profile</h2>
            </div>

            <div className={styles.eduTabBar}>
              <span className={styles.eduTab}>
                <span>B.Tech CSE • Class of 2029</span>
              </span>
              <span className={styles.uemBadge}>UEM KOLKATA</span>
            </div>

            <p className={styles.bioText}>
              Second-year Computer Science &amp; Engineering undergraduate focused
              on production full-stack architecture, explainable AI/ML
              pipelines, and GPU-accelerated 3D web interfaces. Recently shipped
              an automated UBO B2B Compliance SaaS MVP as a Software Development
              Intern.
            </p>
          </div>

          <div className={styles.portraitStage}>
            <LanyardIDCard3D
              frontImage="/assets/images/optimized/untitled-design.webp"
              backImage={PROFILE.portraits.aboutSecondary}
            />
            <span className={styles.stageHint}>
              Drag to swing • Click to flip
            </span>
            <span className={styles.mobileStageHint} aria-hidden="true">
              Click to flip
            </span>
          </div>
        </div>

        <div className={styles.certHeader}>
          <span className={styles.groupLabel}>Core Certifications</span>
        </div>
      </div>

      <div className={styles.certMarqueeBand} data-no-shock>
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
