'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import styles from './TechStackSection.module.scss';

gsap.registerPlugin(ScrollTrigger);

export function TechStackSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-stack-panel]', {
        y: 28,
        opacity: 0,
        duration: 0.7,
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
    <section id="stack" ref={sectionRef} className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className="section-eyebrow">02 / Technical Arsenal</span>
          <h2 className="section-title">Full-Stack, AI &amp; 3D Capabilities</h2>
          <p className="section-subtitle">
            Production-tested technologies across web backends, machine learning pipelines, WebGL
            shaders, and cloud deployment.
          </p>
        </div>

        <div className={styles.grid}>
          {PORTFOLIO_DATA.techStack.map((group) => (
            <article
              key={group.id}
              data-stack-panel
              className={`${styles.panel} ${group.accent === 'amber' ? styles.amberPanel : ''}`}
            >
              <span className={styles.panelIndex}>{group.index}</span>
              <h3 className={styles.panelTitle}>{group.title}</h3>
              <div className={styles.pillGrid}>
                {group.items.map((tech) => (
                  <span key={tech} className={styles.pill}>
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
