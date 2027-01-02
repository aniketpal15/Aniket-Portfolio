"use client";

import { useEffect, useRef } from "react";
import styles from "./DotMatrixBackground.module.scss";

export default function DotMatrixBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const hasFineHover = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const interactive = !prefersReducedMotion && hasFineHover;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const spacing = 26;
    const radius = 185;
    const lerpFactor = 0.14;

    const target = { x: width * 0.5, y: height * 0.35 };
    const current = { x: width * 0.5, y: height * 0.35 };
    let rafId = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      if (interactive) {
        current.x += (target.x - current.x) * lerpFactor;
        current.y += (target.y - current.y) * lerpFactor;
      }

      for (let x = spacing / 2; x < width; x += spacing) {
        for (let y = spacing / 2; y < height; y += spacing) {
          const dx = x - current.x;
          const dy = y - current.y;
          const distSq = dx * dx + dy * dy;

          if (interactive && distSq < radius * radius) {
            const dist = Math.sqrt(distSq);
            const t = 1 - dist / radius;
            const smooth = t * t * (3 - 2 * t);
            const r = Math.round(26 + (245 - 26) * smooth);
            const g = Math.round(26 + (248 - 26) * smooth);
            const b = Math.round(46 + (255 - 46) * smooth);
            const a = 0.65 + 0.35 * smooth;
            ctx.fillStyle = `rgba(${r},${g},${b},${a.toFixed(2)})`;
            ctx.beginPath();
            ctx.arc(x, y, 1 + 0.55 * smooth, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = "rgba(42, 42, 66, 0.82)";
            ctx.fillRect(x - 0.85, y - 0.85, 1.7, 1.7);
          }
        }
      }

      if (interactive) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    const handleResize = () => {
      resize();
      if (!interactive) draw();
    };

    resize();
    draw();

    window.addEventListener("resize", handleResize);
    if (interactive) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <div className={styles.dotMatrixWrapper} aria-hidden="true">
      <div className={styles.ambientGlow} />
      <canvas ref={canvasRef} className={styles.canvas} />
    </div>
  );
}
