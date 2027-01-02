"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import BranchedMenu, { type BranchedMenuItem } from "./BranchedMenu";
import Carousel, { type CarouselHandle } from "./Carousel";
import TechStackCard, { TechIcon } from "./TechStackCard";
import { ALL_TECH_ITEMS, TECH_DOMAINS } from "./techStackData";
import styles from "./TechStack.module.scss";

const MENU_ITEMS: BranchedMenuItem[] = TECH_DOMAINS.map((domain) => ({
  label: domain.label,
  children: domain.items.map((item) => ({
    value: item.id,
    label: item.label,
    icon: <TechIcon iconKey={item.iconKey} size={16} />,
  })),
}));

const CAROUSEL_ITEMS = ALL_TECH_ITEMS.map((item) => (
  <TechStackCard key={item.id} item={item} />
));

const idToIndex: Record<string, number> = {};
const indexToDomainIndex: number[] = [];

TECH_DOMAINS.forEach((domain, domainIdx) => {
  domain.items.forEach((item) => {
    const idx = indexToDomainIndex.length;
    idToIndex[item.id] = idx;
    indexToDomainIndex.push(domainIdx);
  });
});

export default function TechStack() {
  const [openDomainIndex, setOpenDomainIndex] = useState<number | null>(0);
  const [activeTechId, setActiveTechId] = useState<string>(
    ALL_TECH_ITEMS[0].id
  );
  const [aspectRatio, setAspectRatio] = useState<number>(1.85);
  const carouselRef = useRef<CarouselHandle>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;

    const mqWide = window.matchMedia("(min-width: 1400px)");
    const mqMidDesktop = window.matchMedia("(min-width: 1150px)");
    const mqDesktop = window.matchMedia("(min-width: 900px)");
    const mqTablet = window.matchMedia("(min-width: 520px)");

    const updateRatio = () => {
      if (mqWide.matches) {
        setAspectRatio(1.9);
      } else if (mqMidDesktop.matches) {
        setAspectRatio(1.68);
      } else if (mqDesktop.matches) {
        setAspectRatio(1.45);
      } else if (mqTablet.matches) {
        setAspectRatio(1.05);
      } else {
        setAspectRatio(0.86);
      }
    };

    updateRatio();
    mqWide.addEventListener("change", updateRatio);
    mqMidDesktop.addEventListener("change", updateRatio);
    mqDesktop.addEventListener("change", updateRatio);
    mqTablet.addEventListener("change", updateRatio);
    return () => {
      mqWide.removeEventListener("change", updateRatio);
      mqMidDesktop.removeEventListener("change", updateRatio);
      mqDesktop.removeEventListener("change", updateRatio);
      mqTablet.removeEventListener("change", updateRatio);
    };
  }, []);

  const handleSelectTech = useCallback((value: string) => {
    const targetIndex = idToIndex[value];
    if (targetIndex === undefined) return;
    setActiveTechId(value);
    setOpenDomainIndex(indexToDomainIndex[targetIndex]);
    carouselRef.current?.goTo(targetIndex);
  }, []);

  const handleToggleDomain = useCallback((index: number, willOpen: boolean) => {
    if (!willOpen) {
      setOpenDomainIndex(null);
      return;
    }
    setOpenDomainIndex(index);
    const firstItem = TECH_DOMAINS[index]?.items?.[0];
    if (firstItem) {
      const targetIndex = idToIndex[firstItem.id];
      setActiveTechId(firstItem.id);
      if (targetIndex !== undefined) {
        carouselRef.current?.goTo(targetIndex);
      }
    }
  }, []);

  const handleCarouselChange = useCallback((newIndex: number) => {
    const item = ALL_TECH_ITEMS[newIndex];
    if (!item) return;
    setActiveTechId(item.id);
    setOpenDomainIndex(indexToDomainIndex[newIndex]);
  }, []);

  const activeItem = ALL_TECH_ITEMS[idToIndex[activeTechId] ?? 0];

  return (
    <section id="stack" className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.title}>
          My Tech Stack{" "}
          <span className={styles.titleMuted}>
            — every language, framework &amp; system I ship with.
          </span>
        </h2>
      </div>

      <div className={styles.shell}>
        <div className={styles.menuColumn}>
          <BranchedMenu
            items={MENU_ITEMS}
            accordion={true}
            openIndex={openDomainIndex}
            activeValue={activeTechId}
            onSelect={handleSelectTech}
            onToggle={handleToggleDomain}
            color="#d4d4d8"
            accentColor="#f5f5f5"
            lineColor="rgba(255, 255, 255, 0.16)"
            width={360}
            rowHeight={42}
            indent={44}
            trunk={15}
            radius={10}
            lineWidth={1.5}
            fontSize={16}
            drawDuration={380}
            foldDuration={280}
          />
        </div>

        <div className={styles.carouselColumn}>
          <Carousel
            ref={carouselRef}
            items={CAROUSEL_ITEMS}
            initialIndex={0}
            onChange={handleCarouselChange}
            ariaLabel="Tech stack details"
            baseWidth="100%"
            aspectRatio={aspectRatio}
            effect="scale"
            indicator="counter"
            frame={false}
            arrows={true}
            loop={true}
            autoplay={false}
            pauseOnHover={true}
            draggable={true}
            theme="dark"
            peek={0}
            gap={18}
            radius={16}
          />
          <p className={styles.mobileHint}>
            {activeItem.domainLabel} · Swipe or use arrows
          </p>
        </div>
      </div>
    </section>
  );
}
