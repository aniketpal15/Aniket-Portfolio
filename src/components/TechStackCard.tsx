"use client";

import type { ComponentType } from "react";
import { ArrowUpRight } from "lucide-react";
import { FaJava } from "react-icons/fa6";
import {
  SiArduino,
  SiC,
  SiFastapi,
  SiFramer,
  SiGithub,
  SiGooglegemini,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiTailwindcss,
  SiTensorflow,
  SiThreedotjs,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { TbChartDots3 } from "react-icons/tb";
import {
  DEFAULT_GITHUB_PROFILE_URL,
  type TechIconKey,
  type TechItem,
} from "./techStackData";
import styles from "./TechStack.module.scss";

const ICON_MAP: Record<
  TechIconKey,
  ComponentType<{ size?: number; color?: string }>
> = {
  java: FaJava,
  "typescript-js": SiTypescript,
  python: SiPython,
  c: SiC,
  "react-nextjs": SiNextdotjs,
  "tailwind-scss": SiTailwindcss,
  "threejs-blender": SiThreedotjs,
  "motion-ui": SiFramer,
  "node-express": SiNodedotjs,
  fastapi: SiFastapi,
  "postgres-neo4j": SiPostgresql,
  "mongodb-mysql": SiMongodb,
  "xgboost-shap": TbChartDots3,
  "pandas-tf": SiTensorflow,
  "llm-apis": SiGooglegemini,
  "git-github": SiGithub,
  "vercel-gcp": SiVercel,
  "arduino-iot": SiArduino,
};

export function TechIcon({
  iconKey,
  size = 16,
}: {
  iconKey: TechIconKey;
  size?: number;
}) {
  const Icon = ICON_MAP[iconKey];
  return <Icon size={size} color="currentColor" />;
}

export default function TechStackCard({ item }: { item: TechItem }) {
  return (
    <article className={styles.card}>
      <header className={styles.cardHeader}>
        <div className={styles.cardHeaderLeft}>
          <div className={styles.cardIconBadge} aria-hidden="true">
            <TechIcon iconKey={item.iconKey} size={22} />
          </div>
          <div className={styles.cardTitleGroup}>
            <h3 className={styles.cardTitle}>{item.label}</h3>
            <p className={styles.cardTagline}>{item.tagline}</p>
          </div>
        </div>
        <span className={styles.cardDomainPill}>{item.domainLabel}</span>
      </header>

      <div
        className={styles.cardBody}
        data-lenis-prevent
        onWheel={(e) => e.stopPropagation()}
      >
        <div className={styles.cardSection}>
          <span className={styles.cardSectionLabel}>How I Use It</span>
          <p className={styles.cardUsage}>{item.usage}</p>
        </div>

        <div className={styles.cardSection}>
          <span className={styles.cardSectionLabel}>Projects &amp; Work</span>
          <div className={styles.cardProjectList}>
            {item.projects.map((proj) => {
              const hasDeploy = Boolean(proj.deployUrl);
              const hasSpecificRepo = Boolean(proj.repoUrl);
              const resolvedRepoUrl =
                proj.repoUrl ?? DEFAULT_GITHUB_PROFILE_URL;
              const repoTitle = hasSpecificRepo
                ? "View GitHub Repo"
                : "View all repositories on GitHub";
              const repoAriaLabel = hasSpecificRepo
                ? `View ${proj.name} repository on GitHub`
                : "View all repositories on GitHub (@aniketpal15)";

              return (
                <div key={proj.name} className={styles.cardProjectItem}>
                  <div className={styles.cardProjectMain}>
                    <div className={styles.cardProjectTop}>
                      <span className={styles.cardProjectName}>
                        {proj.name}
                      </span>
                      {proj.badge && (
                        <span className={styles.cardProjectBadge}>
                          {proj.badge}
                        </span>
                      )}
                    </div>
                    <p className={styles.cardProjectDetail}>{proj.detail}</p>
                  </div>

                  <div className={styles.cardProjectLinks}>
                    {hasDeploy ? (
                      <>
                        <a
                          href={proj.deployUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          draggable={false}
                          className={styles.cardLinkPill}
                          onPointerDown={(e) => e.stopPropagation()}
                          onClick={(e) => e.stopPropagation()}
                          title={`Open ${proj.deployLabel ?? proj.name}`}
                          aria-label={`Open ${proj.name} live deployment`}
                        >
                          <span className={styles.cardLinkLabel}>
                            {proj.deployLabel ?? "Live"}
                          </span>
                          <ArrowUpRight size={12} aria-hidden="true" />
                        </a>
                        <a
                          href={resolvedRepoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          draggable={false}
                          className={styles.cardRepoBtn}
                          onPointerDown={(e) => e.stopPropagation()}
                          onClick={(e) => e.stopPropagation()}
                          title={repoTitle}
                          aria-label={repoAriaLabel}
                        >
                          <SiGithub size={15} aria-hidden="true" />
                        </a>
                      </>
                    ) : hasSpecificRepo ? (
                      <a
                        href={resolvedRepoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        draggable={false}
                        className={styles.cardRepoBtn}
                        onPointerDown={(e) => e.stopPropagation()}
                        onClick={(e) => e.stopPropagation()}
                        title={repoTitle}
                        aria-label={repoAriaLabel}
                      >
                        <SiGithub size={15} aria-hidden="true" />
                      </a>
                    ) : (
                      <a
                        href={DEFAULT_GITHUB_PROFILE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        draggable={false}
                        className={styles.cardLinkPill}
                        onPointerDown={(e) => e.stopPropagation()}
                        onClick={(e) => e.stopPropagation()}
                        title={repoTitle}
                        aria-label={repoAriaLabel}
                      >
                        <SiGithub size={14} aria-hidden="true" />
                        <span className={styles.cardLinkLabel}>GitHub</span>
                        <ArrowUpRight size={11} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <footer className={styles.cardFooter}>
        {item.tags.map((tag) => (
          <span key={tag} className={styles.cardTag}>
            {tag}
          </span>
        ))}
      </footer>
    </article>
  );
}
