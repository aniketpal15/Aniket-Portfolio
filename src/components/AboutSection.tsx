'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Award,
  Code2,
  Github,
  GraduationCap,
  Linkedin,
  Terminal,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import styles from './AboutSection.module.scss';

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-about-card]', {
        y: 32,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className="section-eyebrow">01 / Recruiter Snapshot</span>
          <h2 className="section-title">Engineering Depth Meets 3D Craft</h2>
          <p className="section-subtitle">
            2nd-year B.Tech CSE (Networks) engineer at UEM Kolkata shipping multi-tenant SaaS
            platforms, interpretable AI/ML engines, and interactive 3D web experiences.
          </p>
        </div>

        <div className={styles.bentoGrid}>
          {/* Bio Card */}
          <article className={styles.bioCard} data-about-card>
            <div>
              <span className={styles.cardTag}>
                <Terminal size={14} />
                <span>Profile Overview</span>
              </span>
              <h3 className={styles.cardHeading}>Built for Production, Not Just Prototypes</h3>
              <p className={styles.cardText}>
                I bridge full-stack backend rigor (SQL, PostgreSQL, FastAPI, Node.js) with
                applied machine learning (XGBoost, SHAP, Gemini API) and spatial 3D interfaces
                (Three.js, GLSL, GSAP). From regulatory B2B SaaS MVPs to oncology classifiers and
                embedded IoT, I focus on clean architecture and measurable impact.
              </p>
            </div>
          </article>

          {/* Secondary Cutout Portrait */}
          <article className={styles.portraitCard} data-about-card>
            <span className={styles.cardTag}>
              <span>{PORTFOLIO_DATA.profile.location}</span>
            </span>
            <div className={styles.portraitWrap}>
              <Image
                src={PORTFOLIO_DATA.profile.portraits.aboutCutout}
                alt="Aniket Pal portrait"
                fill
                sizes="(max-width: 1024px) 85vw, 380px"
                className={styles.portraitImg}
              />
            </div>
          </article>

          {/* Education Card */}
          <article className={styles.educationCard} data-about-card>
            <div>
              <span className={styles.cardTag}>
                <GraduationCap size={15} />
                <span>Education</span>
              </span>
              <h3 className={styles.cardHeading}>{PORTFOLIO_DATA.profile.education.degree}</h3>
              <p className={styles.cardText}>{PORTFOLIO_DATA.profile.education.institution}</p>
            </div>
            <div className={styles.sgpaRow}>
              <span className={styles.pillBadge}>Sem 1 SGPA: 8.61</span>
              <span className={styles.pillBadge}>Sem 2 SGPA: 7.95</span>
              <span className={styles.amberBadge}>{PORTFOLIO_DATA.profile.education.expected}</span>
            </div>
          </article>

          {/* Credentials Card */}
          <article className={styles.credentialsCard} data-about-card>
            <span className={styles.cardTag}>
              <Award size={15} />
              <span>Verified Credentials</span>
            </span>
            <ul className={styles.credList}>
              {PORTFOLIO_DATA.credentials.map((cred) => (
                <li key={cred} className={styles.credItem}>
                  <Award size={15} />
                  <span>{cred}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Clickable Profiles Card */}
          <article className={styles.socialsCard} data-about-card>
            <span className={styles.cardTag}>
              <Code2 size={15} />
              <span>Developer Profiles</span>
            </span>
            <div className={styles.socialLinks}>
              <a
                href={PORTFOLIO_DATA.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
              >
                <span className={styles.socialLeft}>
                  <Github size={17} />
                  <span>GitHub</span>
                </span>
                <span className={styles.socialHandle}>@aniketpal15</span>
                <ArrowUpRight size={15} />
              </a>
              <a
                href={PORTFOLIO_DATA.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
              >
                <span className={styles.socialLeft}>
                  <Code2 size={17} />
                  <span>LeetCode</span>
                </span>
                <span className={styles.socialHandle}>Aniketfast (100+)</span>
                <ArrowUpRight size={15} />
              </a>
              <a
                href={PORTFOLIO_DATA.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
              >
                <span className={styles.socialLeft}>
                  <Linkedin size={17} />
                  <span>LinkedIn</span>
                </span>
                <span className={styles.socialHandle}>Aniket Pal</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
