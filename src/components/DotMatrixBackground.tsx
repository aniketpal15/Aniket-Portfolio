'use client';

import { useEffect, useRef } from 'react';
import styles from './DotMatrixBackground.module.scss';

export function DotMatrixBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const spacing = 28;
    const baseRadius = 1.15;
    const maxScale = 1.8;
    const influenceRadius = 220;
    const lerpFactor = 0.12;

    const target = { x: -9999, y: -9999 };
    const current = { x: -9999, y: -9999 };
    let hasMoved = false;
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

    const handlePointerMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!hasMoved) {
        current.x = e.clientX;
        current.y = e.clientY;
        hasMoved = true;
      }
    };

    const handlePointerLeave = () => {
      target.x = -9999;
      target.y = -9999;
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    if (!prefersReducedMotion) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      window.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    }

    const render = () => {
      if (!prefersReducedMotion) {
        current.x += (target.x - current.x) * lerpFactor;
        current.y += (target.y - current.y) * lerpFactor;
      }

      // Void black base
      ctx.fillStyle = '#030306';
      ctx.fillRect(0, 0, width, height);

      // Subtle bottom-left ambient indigo-purple glow
      const glowRadius = Math.max(width, height) * 0.72;
      const glow = ctx.createRadialGradient(
        width * 0.08,
        height * 0.92,
        0,
        width * 0.08,
        height * 0.92,
        glowRadius
      );
      glow.addColorStop(0, 'rgba(76, 53, 222, 0.28)');
      glow.addColorStop(0.45, 'rgba(76, 53, 222, 0.09)');
      glow.addColorStop(1, 'rgba(3, 3, 6, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Subtle top-right cyan micro-atmosphere
      const cyanGlow = ctx.createRadialGradient(
        width * 0.92,
        height * 0.1,
        0,
        width * 0.92,
        height * 0.1,
        Math.max(width, height) * 0.45
      );
      cyanGlow.addColorStop(0, 'rgba(0, 240, 255, 0.06)');
      cyanGlow.addColorStop(1, 'rgba(3, 3, 6, 0)');
      ctx.fillStyle = cyanGlow;
      ctx.fillRect(0, 0, width, height);

      // Uniform dot-matrix grid
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const offsetX = (width % spacing) * 0.5;
      const offsetY = (height % spacing) * 0.5;

      for (let r = 0; r < rows; r++) {
        const y = offsetY + r * spacing;
        for (let c = 0; c < cols; c++) {
          const x = offsetX + c * spacing;
          const dx = x - current.x;
          const dy = y - current.y;
          const distSq = dx * dx + dy * dy;

          let alpha = 0.1;
          let radius = baseRadius;

          if (!prefersReducedMotion && distSq < influenceRadius * influenceRadius) {
            const dist = Math.sqrt(distSq);
            const t = 1 - dist / influenceRadius;
            // Smoothstep radial falloff
            const smooth = t * t * (3 - 2 * t);
            alpha = 0.1 + smooth * 0.82;
            radius = baseRadius * (1 + smooth * (maxScale - 1));
          }

          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
          ctx.fill();
        }
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />;
}
