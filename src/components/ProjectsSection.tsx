'use client';

import { useState, type MouseEvent } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { PORTFOLIO_DATA, type ProjectCategory, type ProjectItem } from '@/data/portfolio';
import styles from './ProjectsSection.module.scss';

const CATEGORIES: ProjectCategory[] = ['All', 'Full-Stack', 'AI-ML', '3D & Hardware'];

function ProjectTiltCard({ project }: { project: ProjectItem }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [5.5, -5.5]), {
    stiffness: 220,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-5.5, 5.5]), {
    stiffness: 220,
    damping: 22,
  });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={styles.cardWrapper}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.article className={styles.card} style={{ rotateX, rotateY }}>
        <div>
          <div className={styles.cardTop}>
            <span className={styles.indexBadge}>PROJECT / {project.index}</span>
            <span className={styles.categoryTag}>{project.category}</span>
          </div>

          <h3 className={styles.cardTitle}>{project.title}</h3>
          <p className={styles.cardSubtitle}>{project.subtitle}</p>
          <p className={styles.cardDesc}>{project.description}</p>

          <div className={styles.impactBox}>{project.impact}</div>

          <div className={styles.stackRow}>
            {project.stack.map((tech) => (
              <span key={tech} className={styles.stackPill}>
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className={styles.cardFooter}>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.actionLink}
            >
              <Github size={15} />
              <span>Source &amp; Details</span>
              <ArrowUpRight size={14} />
            </a>
          )}
          <a href="#contact" className={styles.actionLink}>
            <span>Request Demo</span>
            <ArrowUpRight size={14} />
          </a>
        </div>
      </motion.article>
    </motion.div>
  );
}

export function ProjectsSection() {
  const [selected, setSelected] = useState<ProjectCategory>('All');

  const filtered =
    selected === 'All'
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter((p) => p.category === selected);

  return (
    <section id="projects" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.topRow}>
          <div>
            <span className="section-eyebrow">03 / Selected Work</span>
            <h2 className="section-title">Featured Engineering Projects</h2>
            <p className="section-subtitle">
              Multi-tenant SaaS, oncology AI, desktop utilities, and embedded IoT systems built for
              real-world reliability.
            </p>
          </div>

          <div className={styles.filterBar} role="tablist" aria-label="Filter projects by category">
            {CATEGORIES.map((category) => {
              const isActive = selected === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelected(category)}
                  className={`${styles.filterBtn} ${isActive ? styles.active : ''}`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      className={styles.activePill}
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    />
                  )}
                  <span style={{ position: 'relative', zIndex: 1 }}>{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className={styles.grid}>
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <ProjectTiltCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
