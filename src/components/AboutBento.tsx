"use client";

import dynamic from "next/dynamic";
import {
  ArrowUpRight,
  Code2,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Phone,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import styles from "./AboutBento.module.scss";

const LanyardIDCard3D = dynamic(() => import("./LanyardIDCard3D"), {
  ssr: false,
});

const PROFILE_TABS = [
  {
    label: "GitHub",
    handle: "@aniketpal15",
    href: PROFILE.contact.github,
    icon: Github,
    external: true,
  },
  {
    label: "LinkedIn",
    handle: "Aniket Pal",
    href: PROFILE.contact.linkedin,
    icon: Linkedin,
    external: true,
  },
  {
    label: "LeetCode",
    handle: "@Aniketfast",
    href: PROFILE.contact.leetcode,
    icon: Code2,
    external: true,
  },
  {
    label: "Email",
    handle: PROFILE.contact.email,
    href: `mailto:${PROFILE.contact.email}`,
    icon: Mail,
    external: false,
  },
  {
    label: "Phone",
    handle: PROFILE.contact.phone,
    href: PROFILE.contact.phoneHref,
    icon: Phone,
    external: false,
  },
];

export default function AboutBento() {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.grid}>
        <div className={styles.bioColumn}>
          <div className={styles.header}>
            <span className={styles.eyebrow}>01 // RECRUITER SNAPSHOT</span>
            <h2 className={styles.title}>Engineering Profile</h2>
          </div>

          <div className={styles.eduTabBar}>
            <span className={styles.eduTab}>
              <GraduationCap size={15} aria-hidden="true" />
              <span>B.Tech CSE (Networks) • Class of 2029</span>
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
              <span className={styles.certPill}>Apna College MERN / SQL</span>
              <span className={styles.certPill}>Google Cloud Arcade</span>
            </div>
          </div>

          <div className={styles.tabGroup}>
            <span className={styles.groupLabel}>Online Profiles &amp; Socials</span>
            <div className={styles.socialTabs}>
              {PROFILE_TABS.map((tab) => {
                const Icon = tab.icon;
                return (
                  <a
                    key={tab.label}
                    href={tab.href}
                    target={tab.external ? "_blank" : undefined}
                    rel={tab.external ? "noopener noreferrer" : undefined}
                    className={styles.socialTab}
                  >
                    <Icon size={14} aria-hidden="true" />
                    <span className={styles.socialLabel}>{tab.label}</span>
                    <span className={styles.socialHandle}>{tab.handle}</span>
                    <ArrowUpRight size={13} className={styles.tabArrow} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className={styles.portraitStage}>
          <LanyardIDCard3D
            frontImage={PROFILE.portraits.aboutSecondary}
            backImage="/assets/images/optimized/2-cyber.webp"
          />
          <span className={styles.stageHint}>
            Drag to swing • Click to flip
          </span>
        </div>
      </div>
    </section>
  );
}
