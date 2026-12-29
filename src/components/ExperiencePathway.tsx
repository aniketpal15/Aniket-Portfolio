"use client";

import SpotlightCard from "./SpotlightCard";
import styles from "./ExperiencePathway.module.scss";

const MILESTONES = [
  {
    title: "Software Development Intern",
    desc: "UBO B2B Compliance SaaS MVP — Entity registry pipelines, SQL modeling & Supabase integration",
    period: "2026",
    active: true,
  },
  {
    title: "Java Programming Intern",
    desc: "CodeAlpha — Core Java OOP systems, algorithmic problem solving & modular utilities",
    period: "Sep–Oct 2026",
    active: false,
  },
  {
    title: "Wadhwani Foundation Ignite Venture",
    desc: "Drone Parcel Delivery Proposal — Autonomous last-mile logistics architecture & venture pitch",
    period: "2026",
    active: false,
  },
  {
    title: "Event Organizer",
    desc: "UEM Kolkata Free Fire Tournament & DriveBlaze / Orion Challenge — Operations & participant coordination",
    period: "UEM Kolkata",
    active: false,
  },
];

export default function ExperiencePathway() {
  return (
    <section id="experience" className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.title}>Experience &amp; Milestones</h2>
      </div>

      <div className={styles.timeline}>
        {MILESTONES.map((item) => (
          <SpotlightCard
            key={item.title}
            theme="dark"
            spotlightColor="#ffffff"
            intensity={0.22}
            spotlightSize={145}
            softness={0.8}
            shape="circle"
            borderGlow={0.78}
            proximity={80}
            smoothing={0.3}
            grain={0}
            ambient={false}
            flare
            className={`${styles.item} ${
              item.active ? styles.itemActive : styles.itemMuted
            }`}
          >
            <span
              className={styles.dot}
              data-active={item.active}
              aria-hidden="true"
            />
            <div className={styles.itemBody}>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
            <span className={styles.period} data-active={item.active}>
              {item.period}
            </span>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
