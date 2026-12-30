"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import styles from "./SpotlightCard.module.scss";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  onClick?: () => void;
  innerRef?: (el: HTMLDivElement | null) => void;
  theme?: "dark" | "light";
  spotlightColor?: string;
  intensity?: number;
  spotlightSize?: number;
  softness?: number;
  shape?: "circle" | "ellipse";
  borderGlow?: number;
  proximity?: number;
  smoothing?: number;
  grain?: number;
  ambient?: boolean;
  flare?: boolean;
}

export default function SpotlightCard({
  children,
  className = "",
  style,
  onClick,
  innerRef,
  spotlightColor = "#ffffff",
  intensity = 0.15,
  spotlightSize = 240,
  softness = 0.7,
  borderGlow = 0.6,
  proximity = 80,
  smoothing = 0.3,
  ambient = false,
  flare = true,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let targetOp = ambient ? 0.35 : 0;
    let currentOp = targetOp;
    let rafId = 0;
    let running = false;

    const tick = () => {
      const ease = Math.max(0.05, Math.min(1, smoothing));
      currentX += (targetX - currentX) * ease;
      currentY += (targetY - currentY) * ease;
      currentOp += (targetOp - currentOp) * ease;

      el.style.setProperty("--mx", `${currentX.toFixed(1)}px`);
      el.style.setProperty("--my", `${currentY.toFixed(1)}px`);
      el.style.setProperty("--mop", currentOp.toFixed(3));

      if (
        Math.abs(targetX - currentX) > 0.25 ||
        Math.abs(targetY - currentY) > 0.25 ||
        Math.abs(targetOp - currentOp) > 0.005
      ) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    const startTick = () => {
      if (!running) {
        running = true;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const dx = Math.max(rect.left - e.clientX, 0, e.clientX - rect.right);
      const dy = Math.max(rect.top - e.clientY, 0, e.clientY - rect.bottom);
      const dist = Math.hypot(dx, dy);

      if (dist <= proximity) {
        targetX = e.clientX - rect.left;
        targetY = e.clientY - rect.top;
        const proxFactor = dist === 0 ? 1 : 1 - dist / proximity;
        targetOp = Math.max(ambient ? 0.35 : 0, proxFactor);
        startTick();
      } else if (targetOp !== (ambient ? 0.35 : 0)) {
        targetOp = ambient ? 0.35 : 0;
        startTick();
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [proximity, smoothing, ambient]);

  const stopStop = Math.round(Math.max(40, Math.min(98, 45 + softness * 48)));

  const mergedStyle = {
    "--spot-color": spotlightColor,
    "--spot-intensity": intensity,
    "--spot-size": `${spotlightSize}px`,
    "--spot-stop": `${stopStop}%`,
    "--border-glow": borderGlow,
    "--mx": "50%",
    "--my": "50%",
    "--mop": ambient ? 0.35 : 0,
    ...style,
  } as CSSProperties;

  return (
    <div
      ref={(node) => {
        cardRef.current = node;
        innerRef?.(node);
      }}
      onClick={onClick}
      className={`${styles.card} ${className}`.trim()}
      style={mergedStyle}
    >
      <div className={styles.clip} aria-hidden="true">
        <span className={styles.surfaceGlow} />
        {flare && <span className={styles.flareGlow} />}
        <span className={styles.borderSpotlight} />
      </div>
      {children}
    </div>
  );
}
