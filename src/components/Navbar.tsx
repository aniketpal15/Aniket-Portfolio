"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FileText, Menu, X } from "lucide-react";
import SpecularButton from "./SpecularButton";
import styles from "./Navbar.module.scss";

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className={styles.header}>
        <div className={styles.navContainer}>
          <a href="#hero" className={styles.brand}>
            AP<span>.</span>
          </a>

          <nav aria-label="Primary navigation" className={styles.centerPill}>
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className={styles.link}>
                {item.label}
              </a>
            ))}
          </nav>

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
              onClick={() => setOpen((prev) => !prev)}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className={styles.mobileDrawer}
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={styles.mobileLink}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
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
        )}
      </AnimatePresence>
    </>
  );
}
