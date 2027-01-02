'use client';

import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity
} from 'framer-motion';
import './ScrollVelocity.css';

interface VelocityMapping {
  input: [number, number];
  output: [number, number];
}

interface VelocityTextProps {
  children: React.ReactNode;
  baseVelocity: number;
  scrollContainerRef?: React.RefObject<HTMLElement | null>;
  className?: string;
  damping: number;
  stiffness: number;
  numCopies: number;
  velocityMapping?: VelocityMapping;
  parallaxClassName: string;
  scrollerClassName: string;
  parallaxStyle?: React.CSSProperties;
  scrollerStyle?: React.CSSProperties;
  separator?: React.ReactNode;
  pauseOnHover: boolean;
  hoveredRef: React.RefObject<boolean>;
  skewWithVelocity: number;
  scaleWithVelocity: number;
  outline: boolean;
  gap: number;
  fontSize?: number | string;
  fontWeight?: number | string;
  color?: string;
  draggable: boolean;
}

export interface ScrollVelocityProps {
  scrollContainerRef?: React.RefObject<HTMLElement | null>;
  texts: React.ReactNode[];
  velocity?: number;
  className?: string;
  damping?: number;
  stiffness?: number;
  numCopies?: number;
  velocityMapping?: VelocityMapping;
  parallaxClassName?: string;
  scrollerClassName?: string;
  parallaxStyle?: React.CSSProperties;
  scrollerStyle?: React.CSSProperties;
  separator?: React.ReactNode;
  pauseOnHover?: boolean;
  fadeEdges?: boolean;
  skewWithVelocity?: number;
  scaleWithVelocity?: number;
  outlineAlternate?: boolean;
  gap?: number;
  fontSize?: number | string;
  fontWeight?: number | string;
  color?: string;
  draggable?: boolean;
  mobileFadeEdges?: boolean;
}

const smootherstep = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
const FADE_STEPS = Array.from({ length: 9 }, (_, i) => i / 8);
const createFadeMask = (edgeSpan: number) => `linear-gradient(to right, ${[
  ...FADE_STEPS.map((t) => `rgba(0, 0, 0, ${smootherstep(t).toFixed(3)}) ${(t * edgeSpan).toFixed(1)}%`),
  ...FADE_STEPS.map((t) => `rgba(0, 0, 0, ${smootherstep(1 - t).toFixed(3)}) ${(100 - edgeSpan + t * edgeSpan).toFixed(1)}%`)
].join(', ')})`;
const FADE_MASK = createFadeMask(24);
const MOBILE_FADE_MASK = createFadeMask(12);

const OUTLINE_STYLE: React.CSSProperties = {
  WebkitTextFillColor: 'transparent',
  WebkitTextStroke: 'max(1px, 0.028em) currentColor'
};

function wrap(min: number, max: number, value: number) {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
}

function useElementWidth<T extends HTMLElement>(ref: React.RefObject<T | null>) {
  const [width, setWidth] = useState(0);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;

    const update = () => setWidth(element.getBoundingClientRect().width);
    update();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', update);
      return () => window.removeEventListener('resize', update);
    }

    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);

  return width;
}

function VelocityText({
  children,
  baseVelocity,
  scrollContainerRef,
  className = '',
  damping,
  stiffness,
  numCopies,
  velocityMapping,
  parallaxClassName,
  scrollerClassName,
  parallaxStyle,
  scrollerStyle,
  separator,
  pauseOnHover,
  hoveredRef,
  skewWithVelocity,
  scaleWithVelocity,
  outline,
  gap,
  fontSize,
  fontWeight,
  color,
  draggable
}: VelocityTextProps) {
  const baseX = useMotionValue(0);
  const skewX = useMotionValue(0);
  const scaleY = useMotionValue(1);
  const scrollOptions = scrollContainerRef ? { container: scrollContainerRef } : {};
  const { scrollY } = useScroll(scrollOptions);
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping, stiffness });
  const velocityFactor = useTransform(
    smoothVelocity,
    velocityMapping?.input || [0, 1000],
    velocityMapping?.output || [0, 5],
    { clamp: false }
  );
  const reduceMotion = useReducedMotion();
  const copyRef = useRef<HTMLSpanElement>(null);
  const copyWidth = useElementWidth(copyRef);
  const directionFactor = useRef(1);
  const pace = useRef(1);
  const fling = useRef(0);
  const drag = useRef({
    active: false,
    pointerId: -1,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastTime: 0,
    velocity: 0,
    travel: 0,
    lockedHorizontal: false
  });

  const x = useTransform(baseX, (value) => `${copyWidth ? wrap(-copyWidth, 0, value) : 0}px`);

  useAnimationFrame((_, delta) => {
    if (reduceMotion || copyWidth === 0) return;

    const grab = drag.current;
    const seconds = Math.min(delta, 64) / 1000;
    const targetPace = grab.active || (pauseOnHover && hoveredRef.current) ? 0 : 1;
    pace.current += (targetPace - pace.current) * (1 - Math.exp(-delta / 150));

    if (velocityFactor.get() < 0) directionFactor.current = -1;
    if (velocityFactor.get() > 0) directionFactor.current = 1;

    const moveBy = directionFactor.current * baseVelocity * (delta / 1000);
    let travel = moveBy * pace.current;
    if (!grab.active && fling.current !== 0) {
      travel += fling.current * seconds;
      fling.current *= Math.exp(-delta / 420);
      if (Math.abs(fling.current) < 4) fling.current = 0;
    }
    if (!grab.active) {
      baseX.set(baseX.get() + travel);
    }

    const thrown = grab.active ? grab.velocity : fling.current;
    const scrollSurge = Math.tanh(Math.abs(smoothVelocity.get()) / 1600) * pace.current;
    const throwSurge = Math.tanh(Math.abs(thrown) / 2000);
    const surge = Math.max(scrollSurge, throwSurge);
    const heading = throwSurge > scrollSurge
      ? Math.sign(thrown)
      : Math.sign(travel) || directionFactor.current * Math.sign(baseVelocity);
    const ease = 1 - Math.exp(-delta / 110);
    skewX.set(skewX.get() + (-heading * skewWithVelocity * surge - skewX.get()) * ease);
    scaleY.set(scaleY.get() + (1 + scaleWithVelocity * surge - scaleY.get()) * ease);
  });

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!draggable || (event.pointerType === 'mouse' && event.button !== 0)) return;
    if (document.body.dataset.activeDrag === 'card' || document.documentElement.dataset.lanyardDragging === 'true') return;
    if (event.pointerType === 'mouse') event.preventDefault();
    event.stopPropagation();
    const grab = drag.current;
    document.body.dataset.activeDrag = 'marquee';
    grab.active = true;
    grab.pointerId = event.pointerId;
    grab.startX = event.clientX;
    grab.startY = event.clientY;
    grab.lastX = event.clientX;
    grab.lastTime = event.timeStamp;
    grab.velocity = 0;
    grab.travel = 0;
    grab.lockedHorizontal = event.pointerType === 'mouse';
    fling.current = 0;
    try {
      event.currentTarget.setPointerCapture?.(event.pointerId);
    } catch {
      // Pointer capture can fail when a browser window loses focus mid-gesture.
    }
    event.currentTarget.style.cursor = 'grabbing';
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const grab = drag.current;
    if (!grab.active || event.pointerId !== grab.pointerId) return;
    if (document.body.dataset.activeDrag !== 'marquee') return;
    if (event.pointerType === 'mouse' && event.buttons === 0) {
      handlePointerUp(event);
      return;
    }
    if (event.pointerType === 'touch' && !grab.lockedHorizontal) {
      const fromStartX = event.clientX - grab.startX;
      const fromStartY = event.clientY - grab.startY;
      if (Math.abs(fromStartX) > 6 && Math.abs(fromStartX) >= Math.abs(fromStartY)) {
        grab.lockedHorizontal = true;
      } else {
        return;
      }
    }
    if (grab.lockedHorizontal) event.preventDefault();
    const dx = event.clientX - grab.lastX;
    const dt = Math.max(event.timeStamp - grab.lastTime, 4);
    grab.lastX = event.clientX;
    grab.lastTime = event.timeStamp;
    grab.travel += Math.abs(dx);
    baseX.set(baseX.get() + dx);
    grab.velocity += ((dx / dt) * 1000 - grab.velocity) * (1 - Math.exp(-dt / 50));
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const grab = drag.current;
    if (!grab.active || event.pointerId !== grab.pointerId) return;
    grab.active = false;
    if (document.body.dataset.activeDrag === 'marquee') {
      delete document.body.dataset.activeDrag;
    }
    fling.current = event.timeStamp - grab.lastTime > 90 ? 0 : Math.max(-5000, Math.min(5000, grab.velocity));
    grab.velocity = 0;
    try {
      if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    } catch {
      // Capture may already have been released by the browser.
    }
    event.currentTarget.style.cursor = 'grab';
  };

  const handleLostPointerCapture = (event: React.PointerEvent<HTMLDivElement>) => {
    handlePointerUp(event);
  };

  useEffect(() => {
    if (!draggable) return;
    const handleBlur = () => {
      const grab = drag.current;
      if (!grab.active) return;
      grab.active = false;
      grab.velocity = 0;
      fling.current = 0;
      if (document.body.dataset.activeDrag === 'marquee') {
        delete document.body.dataset.activeDrag;
      }
    };
    window.addEventListener('blur', handleBlur);
    return () => window.removeEventListener('blur', handleBlur);
  }, [draggable]);

  const copies = Array.from({ length: numCopies }, (_, index) => (
    <span
      className={`${className} scroll-velocity__copy`}
      key={index}
      ref={index === 0 ? copyRef : undefined}
      aria-hidden={index > 0 ? true : undefined}
    >
      {children}
      {separator ? <span className="scroll-velocity__separator" style={{ margin: `0 ${gap / 2}px` }}>{separator}</span> : null}
    </span>
  ));

  const typeStyle: React.CSSProperties = {
    ...(fontSize !== undefined ? { '--sv-font-size': typeof fontSize === 'number' ? `${fontSize}px` : fontSize } : {}),
    ...(fontWeight !== undefined ? { '--sv-font-weight': fontWeight } : {}),
    ...(color ? { color } : {}),
    ...(outline ? OUTLINE_STYLE : {})
  };

  return (
    <div
      className={parallaxClassName}
      style={{ userSelect: 'none', WebkitUserSelect: 'none', touchAction: 'pan-y', ...parallaxStyle }}
      onPointerDown={draggable ? handlePointerDown : undefined}
      onPointerMove={draggable ? handlePointerMove : undefined}
      onPointerUp={draggable ? handlePointerUp : undefined}
      onPointerCancel={draggable ? handlePointerUp : undefined}
      onLostPointerCapture={draggable ? handleLostPointerCapture : undefined}
      onDragStart={(event) => event.preventDefault()}
      onClickCapture={(event) => {
        if (drag.current.travel > 6) {
          event.preventDefault();
          event.stopPropagation();
        }
        drag.current.travel = 0;
      }}
    >
      <motion.div
        className={`${scrollerClassName}${outline ? ' scroll-velocity__scroller--outline' : ''}`}
        style={{ x, skewX, scaleY, ...typeStyle, ...scrollerStyle }}
      >
        {copies}
      </motion.div>
    </div>
  );
}

export const ScrollVelocity: React.FC<ScrollVelocityProps> = ({
  scrollContainerRef,
  texts = [],
  velocity = 100,
  className = '',
  damping = 50,
  stiffness = 400,
  numCopies = 2,
  velocityMapping = { input: [0, 1000], output: [0, 5] },
  parallaxClassName = 'scroll-velocity__parallax',
  scrollerClassName = 'scroll-velocity__scroller',
  parallaxStyle,
  scrollerStyle,
  separator = '',
  pauseOnHover = false,
  fadeEdges = false,
  skewWithVelocity = 0,
  scaleWithVelocity = 0,
  outlineAlternate = false,
  gap = 0,
  fontSize,
  fontWeight,
  color,
  draggable = false,
  mobileFadeEdges = false
}) => {
  const hoveredRef = useRef(false);
  const [isMobileViewport, setIsMobileViewport] = useState(false);

  useEffect(() => {
    if (!mobileFadeEdges) return;
    const mediaQuery = window.matchMedia('(max-width: 767px)');
    const sync = () => setIsMobileViewport(mediaQuery.matches);
    sync();
    mediaQuery.addEventListener('change', sync);
    return () => mediaQuery.removeEventListener('change', sync);
  }, [mobileFadeEdges]);

  return (
    <section
      className="scroll-velocity"
      data-no-shock
      style={fadeEdges ? {
        WebkitMaskImage: isMobileViewport ? MOBILE_FADE_MASK : FADE_MASK,
        maskImage: isMobileViewport ? MOBILE_FADE_MASK : FADE_MASK
      } : undefined}
      onPointerEnter={() => { hoveredRef.current = true; }}
      onPointerLeave={() => { hoveredRef.current = false; }}
    >
      {texts.map((text, index) => (
        <VelocityText
          key={index}
          className={className}
          baseVelocity={index % 2 !== 0 ? -velocity : velocity}
          scrollContainerRef={scrollContainerRef}
          damping={damping}
          stiffness={stiffness}
          numCopies={numCopies}
          velocityMapping={velocityMapping}
          parallaxClassName={parallaxClassName}
          scrollerClassName={scrollerClassName}
          parallaxStyle={parallaxStyle}
          scrollerStyle={scrollerStyle}
          separator={separator}
          pauseOnHover={pauseOnHover}
          hoveredRef={hoveredRef}
          skewWithVelocity={skewWithVelocity}
          scaleWithVelocity={scaleWithVelocity}
          outline={outlineAlternate && index % 2 !== 0}
          gap={gap}
          fontSize={fontSize}
          fontWeight={fontWeight}
          color={color}
          draggable={draggable}
        >
          {text}
        </VelocityText>
      ))}
    </section>
  );
};

export default ScrollVelocity;
