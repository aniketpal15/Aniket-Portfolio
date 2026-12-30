"use client";

import dynamic from "next/dynamic";
import { PROFILE } from "@/data/portfolio";
import styles from "./AboutBento.module.scss";

const LanyardIDCard3D = dynamic(() => import("./LanyardIDCard3D"), {
  ssr: false,
});

export default function AboutBento() {
  return (
    <section id="about" className={styles.section}>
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

          <div className={styles.tabGroup}>
            <span className={styles.groupLabel}>Core Certifications</span>
            <div className={styles.pillRow}>
              <span className={styles.certPill}>NPTEL C &amp; Java</span>
              <span className={styles.certPill}>Apna College AI ML</span>
              <span className={styles.certPill}>Apna College MERN/SQL</span>
              <span className={styles.certPill}>Google Cloud Arcade</span>
              <span className={styles.certPill}>NVIDIA Certificate of Competency – Jetson Nano AI</span>
              <span className={styles.certPill}>Google Cloud Study Jams 2025 – Tier 1</span>
              <span className={styles.certPill}>DeepLearning.AI (Coursera)</span>
              <span className={styles.certPill}>Introduction to AI – IBM</span>
              <span className={styles.certPill}>Prompt Engineering (Coursera)</span>
              <span className={styles.certPill}>Foundations of Cybersecurity – Google</span>
              <span className={styles.certPill}>AWS – Software Development</span>
              <span className={styles.certPill}>AWS – Amazon ECS Knowledge Badge Assessment</span>
            </div>
          </div>
        </div>

        <div className={styles.portraitStage}>
          <LanyardIDCard3D
            frontImage="/assets/images/optimized/untitled-design.webp"
            backImage={PROFILE.portraits.aboutSecondary}
          />
          <span className={styles.stageHint}>
            Drag to swing • Click to flip
          </span>
        </div>
      </div>
    </section>
  );
}
