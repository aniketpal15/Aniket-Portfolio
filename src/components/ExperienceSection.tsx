'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import styles from './ExperienceSection.module.scss';

gsap.registerPlugin(ScrollTrigger);

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (progressRef.current) {
        gsap.fromTo(
          progressRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 72%',
              end: 'bottom 75%',
              scrub: true,
            },
          }
        );
      }

      gsap.from('[data-timeline-item]', {
        x: -24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className="section-eyebrow">04 / Experience &amp; Milestones</span>
          <h2 className="section-title">Internships, Ventures &amp; Leadership</h2>
          <p className="section-subtitle">
            Hands-on engineering delivery, venture building, and campus tech leadership in 2026.
          </p>
        </div>

        <div className={styles.timeline}>
          <div className={styles.trackLine} aria-hidden="true">
            <div ref={progressRef} className={styles.progressLine} />
          </div>

          <div className={styles.items}>
            {PORTFOLIO_DATA.timeline.map((item) => (
              <div key={item.id} className={styles.item} data-timeline-item>
                <span className={styles.nodeDot} aria-hidden="true" />
                <article className={styles.card}>
                  <div className={styles.metaRow}>
                    <span className={styles.period}>{item.period}</span>
                    <span className={styles.typeBadge}>{item.type}</span>
                  </div>
                  <h3 className={styles.role}>{item.role}</h3>
                  <p className={styles.org}>{item.organization}</p>
                  <p className={styles.summary}>{item.summary}</p>
                  <ul className={styles.highlights}>
                    {item.highlights.map((h) => (
                      <li key={h} className={styles.highlightItem}>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
