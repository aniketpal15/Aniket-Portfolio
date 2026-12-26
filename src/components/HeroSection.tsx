'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, Download, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { HeroScene3D } from './HeroScene3D';
import styles from './HeroSection.module.scss';

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);
  const portraitScrollRef = useRef<HTMLDivElement | null>(null);
  const portraitTiltRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (portraitScrollRef.current && heroRef.current) {
        gsap.to(portraitScrollRef.current, {
          y: 95,
          scale: 1.08,
          opacity: 0.14,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, heroRef);

    const handlePointerMove = (e: PointerEvent) => {
      if (!portraitTiltRef.current) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      gsap.to(portraitTiltRef.current, {
        rotateY: nx * 6,
        rotateX: -ny * 4,
        x: nx * 16,
        y: ny * 10,
        duration: 0.7,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      ctx.revert();
    };
  }, []);

  return (
    <section id="hero" ref={heroRef} className={styles.hero}>
      {/* Z-1: Full-Bleed Cutout Portrait with 3D Parallax & Scroll Fade */}
      <div className={styles.portraitStage} aria-hidden="true">
        <div ref={portraitScrollRef} className={styles.portraitParallax}>
          <div ref={portraitTiltRef} style={{ position: 'relative', width: '100%', height: '100%' }}>
            <Image
              src={PORTFOLIO_DATA.profile.portraits.heroCutout}
              alt="Aniket Pal"
              fill
              priority
              sizes="(max-width: 768px) 92vw, 680px"
              className={styles.portraitImage}
            />
          </div>
        </div>
      </div>

      {/* Z-1.5: Bottom & Edge Void Blending */}
      <div className={styles.voidGradient} aria-hidden="true" />

      {/* Z-2: Interactive Three.js 3D Scene */}
      <HeroScene3D />

      {/* Z-3+: Foreground Typography & CTAs */}
      <div className={styles.content}>
        <motion.div
          className={styles.statusBadge}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className={styles.pulseDot} aria-hidden="true" />
          <span>{PORTFOLIO_DATA.profile.availability}</span>
        </motion.div>

        <motion.h1
          className={styles.title}
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          {PORTFOLIO_DATA.profile.name}
        </motion.h1>

        <motion.p
          className={styles.tagline}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
        >
          {PORTFOLIO_DATA.profile.tagline}
        </motion.p>

        <motion.p
          className={styles.subtitle}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
        >
          {PORTFOLIO_DATA.profile.heroSubtitle}
        </motion.p>

        <motion.div
          className={styles.ctaRow}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.a
            href="#projects"
            className={styles.primaryBtn}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <Sparkles size={16} />
            <span>Explore Projects</span>
            <ArrowDownRight size={16} />
          </motion.a>
          <motion.a
            href="#contact"
            className={styles.secondaryBtn}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <Download size={16} />
            <span>Hire / Get in Touch</span>
          </motion.a>
        </motion.div>
      </div>

      {/* Bottom Metric Bar */}
      <motion.div
        className={styles.metricBar}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
      >
        {PORTFOLIO_DATA.metrics.map((m) => (
          <div key={m.label} className={styles.metricCard}>
            <span className={styles.metricLabel}>{m.label}</span>
            <span className={styles.metricValue}>{m.value}</span>
            <span className={styles.metricDetail}>{m.detail}</span>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
