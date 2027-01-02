"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { PROFILE } from "@/data/portfolio";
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

function CertificationPill({ label }: { label: string }) {
  return (
    <span className={styles.certPill} data-no-shock>
      {label}
    </span>
  );
}

export default function AboutBento() {
  const [showAllCerts, setShowAllCerts] = useState(false);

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
            <div className={styles.certHeader}>
              <span className={styles.groupLabel}>Core Certifications</span>
              <button
                type="button"
                className={styles.certToggle}
                aria-expanded={showAllCerts}
                data-no-shock
                onClick={() => setShowAllCerts((current) => !current)}
              >
                {showAllCerts ? "Show compact" : "View all (12)"}
              </button>
            </div>

            {!showAllCerts ? (
              <div className={styles.pillRow} data-no-shock>
                <div className={styles.certRow}>
                  {certifications.slice(0, 6).map((label) => (
                    <CertificationPill key={label} label={label} />
                  ))}
                </div>
                <div className={styles.certRow}>
                  {certifications.slice(6).map((label) => (
                    <CertificationPill key={label} label={label} />
                  ))}
                </div>
              </div>
            ) : (
              <div className={styles.expandedCerts} data-no-shock>
                {certifications.map((label) => (
                  <CertificationPill key={label} label={label} />
                ))}
              </div>
            )}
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
