"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Briefcase,
  FileText,
  FolderGit2,
  Home as HomeIcon,
  Layers,
  Mail,
  Menu,
  User,
  X,
} from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
} from "react";
import SpecularButton from "./SpecularButton";
import GooeyNav from "./GooeyNav";
import styles from "./Navbar.module.scss";

const MOBILE_BREAKPOINT = 768;

const navItems = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const mobileIcons = [HomeIcon, User, Layers, FolderGit2, Briefcase, Mail];

const getSpread = (width: number) =>
  Math.round(
    Math.min(
      38,
      Math.max(22, 22 + ((width - MOBILE_BREAKPOINT) / (1280 - MOBILE_BREAKPOINT)) * 16)
    )
  );

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState<boolean | null>(null);
  const [gooeySpread, setGooeySpread] = useState(38);
  const scrollSpyLockUntil = useRef(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const media = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
    const updateViewport = () => {
      setIsMobile(media.matches);
      if (!media.matches) setOpen(false);
      const nextSpread = getSpread(window.innerWidth);
      setGooeySpread((current) => (current === nextSpread ? current : nextSpread));
    };

    updateViewport();
    media.addEventListener("change", updateViewport);
    window.addEventListener("resize", updateViewport, { passive: true });
    return () => {
      media.removeEventListener("change", updateViewport);
      window.removeEventListener("resize", updateViewport);
    };
  }, []);

  useEffect(() => {
    const updateActiveSection = () => {
      if (Date.now() < scrollSpyLockUntil.current) return;

      const marker = window.scrollY + window.innerHeight * 0.32;
      let nextIndex = 0;
      navItems.forEach((item, index) => {
        const section = document.querySelector(item.href);
        if (section && (section as HTMLElement).offsetTop <= marker) nextIndex = index;
      });

      setActiveIndex((current) => (current === nextIndex ? current : nextIndex));
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveSection);
  }, []);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  const lockScrollSpy = (index: number) => {
    setActiveIndex(index);
    scrollSpyLockUntil.current = Date.now() + 900;
  };

  const scrollHome = () => {
    lockScrollSpy(0);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBrandClick = (event: ReactMouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    event.stopPropagation();
    scrollHome();
  };

  const handleNavChange = (index: number) => lockScrollSpy(index);

  const handleNavItemClick = (event: ReactMouseEvent, index: number) => {
    if (index !== 0) {
      lockScrollSpy(index);
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    scrollHome();
  };

  const handleMobileItemClick = (
    event: ReactMouseEvent<HTMLAnchorElement>,
    index: number
  ) => {
    setOpen(false);
    handleNavItemClick(event, index);
  };

  return (
    <>
      <header className={styles.header}>
        <div className={styles.navContainer}>
          <a href="#hero" className={styles.brand} onClick={handleBrandClick}>
            AP<span>.</span>
          </a>

          <div className={styles.centerPill}>
            {isMobile === false && (
              <GooeyNav
                activeIndex={activeIndex}
                animationTime={400}
                color="#f4f4f5"
                frame
                gooeyness={0.35}
                hoverEffect
                items={navItems}
                onItemClick={handleNavItemClick}
                onChange={handleNavChange}
                particleCount={32}
                size="sm"
                spread={gooeySpread}
                theme="dark"
                timeVariance={300}
                wobble={1}
                className={styles.gooeyNav}
              />
            )}
          </div>

          <div className={styles.rightActions}>
            <SpecularButton
              href="/Aniket_Pal_Resume.pdf"
              download="Aniket_Pal_Resume.pdf"
              className={styles.ctaBtn}
              aria-label="Download Aniket Pal resume"
            >
              <FileText size={15} />
              <span>Resume</span>
            </SpecularButton>

            <button
              type="button"
              className={styles.menuBtn}
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={open}
              aria-controls="mobile-nav-menu"
              onClick={() => setOpen((previous) => !previous)}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isMobile === true && open && (
          <>
            <motion.button
              type="button"
              className={styles.mobileBackdrop}
              aria-label="Close navigation menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              id="mobile-nav-menu"
              className={styles.mobileDrawer}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -14, scale: 0.96 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.97 }}
              transition={prefersReducedMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 30 }}
            >
              <nav aria-label="Mobile navigation">
                {navItems.map((item, index) => {
                  const Icon = mobileIcons[index];
                  const active = activeIndex === index;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      className={`${styles.mobileLink}${active ? ` ${styles.mobileLinkActive}` : ""}`}
                      aria-current={active ? "page" : undefined}
                      onClick={(event) => handleMobileItemClick(event, index)}
                    >
                      {active && <motion.span className={styles.mobileActivePill} layoutId="mobile-nav-active-pill" />}
                      <span className={styles.mobileLinkContent}>
                        <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
                        <span>{item.label}</span>
                      </span>
                    </a>
                  );
                })}
              </nav>
              <SpecularButton
                href="/Aniket_Pal_Resume.pdf"
                download="Aniket_Pal_Resume.pdf"
                className={styles.mobileCta}
                onClick={() => setOpen(false)}
                aria-label="Download Aniket Pal resume"
              >
                <FileText size={16} />
                <span>Resume</span>
              </SpecularButton>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
