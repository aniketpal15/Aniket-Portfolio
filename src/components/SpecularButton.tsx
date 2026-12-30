"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import styles from "./SpecularButton.module.scss";

interface SpecularButtonProps {
  children: ReactNode;
  href?: string;
  download?: boolean | string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  className?: string;
  style?: CSSProperties;
  radius?: number;
  tint?: string;
  tintOpacity?: number;
  textColor?: string;
  lineColor?: string;
  baseColor?: string;
  intensity?: number;
  idleIntensity?: number;
  shineSize?: number;
  shineFade?: number;
  thickness?: number;
  glow?: number;
  followMouse?: boolean;
  proximity?: number;
  type?: "button" | "submit" | "reset";
  "aria-label"?: string;
}

export default function SpecularButton({
  children,
  href,
  download,
  target,
  rel,
  onClick,
  className = "",
  style,
  radius = 18,
  tint = "#ffffff",
  tintOpacity = 0.04,
  textColor = "#f5f5f5",
  lineColor = "#ffffff",
  baseColor = "#525252",
  intensity = 1,
  idleIntensity = 0.35,
  shineSize = 10,
  shineFade = 34,
  thickness = 1.2,
  glow = 1,
  followMouse = true,
  proximity = 250,
  type = "button",
  "aria-label": ariaLabel,
}: SpecularButtonProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !followMouse) return;

    const onPointerMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const angleRad = Math.atan2(e.clientY - cy, e.clientX - cx);
      const angleDeg = (angleRad * 180) / Math.PI + 90;

      const relX = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 100;
      const relY = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 100;

      const dx = Math.max(rect.left - e.clientX, 0, e.clientX - rect.right);
      const dy = Math.max(rect.top - e.clientY, 0, e.clientY - rect.bottom);
      const dist = Math.hypot(dx, dy);

      if (dist <= proximity) {
        const ratio = 1 - dist / proximity;
        const activeOpacity = idleIntensity + (intensity - idleIntensity) * ratio;
        el.style.setProperty("--angle", `${angleDeg.toFixed(1)}deg`);
        el.style.setProperty("--sx", `${relX.toFixed(1)}%`);
        el.style.setProperty("--sy", `${relY.toFixed(1)}%`);
        el.style.setProperty("--sop", activeOpacity.toFixed(3));
      } else {
        el.style.setProperty("--sop", String(idleIntensity));
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [followMouse, proximity, intensity, idleIntensity]);

  const mergedStyle = {
    "--radius": `${radius}px`,
    "--tint": tint,
    "--tint-op": tintOpacity,
    "--text-color": textColor,
    "--line-color": lineColor,
    "--base-color": baseColor,
    "--shine-size": `${shineSize}%`,
    "--shine-fade": `${shineFade}%`,
    "--thickness": `${thickness}px`,
    "--glow": glow,
    "--sop": idleIntensity,
    ...style,
  } as CSSProperties;

  const classes = `${styles.specular} ${className}`.trim();

  if (href) {
    return (
      <a
        ref={(node) => {
          ref.current = node;
        }}
        href={href}
        download={download}
        target={target}
        rel={rel}
        onClick={onClick}
        className={classes}
        style={mergedStyle}
        aria-label={ariaLabel}
      >
        <span className={styles.rim} aria-hidden="true" />
        <span className={styles.glowLayer} aria-hidden="true" />
        <span className={styles.inner}>{children}</span>
      </a>
    );
  }

  return (
    <button
      ref={(node) => {
        ref.current = node;
      }}
      type={type}
      onClick={onClick}
      className={classes}
      style={mergedStyle}
      aria-label={ariaLabel}
    >
      <span className={styles.rim} aria-hidden="true" />
      <span className={styles.glowLayer} aria-hidden="true" />
      <span className={styles.inner}>{children}</span>
    </button>
  );
}
