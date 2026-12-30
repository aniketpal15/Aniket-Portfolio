"use client";

import { FormEvent, useState } from "react";
import { Mail, Send } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import SpotlightCard from "./SpotlightCard";
import styles from "./ContactSection.module.scss";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [statusText, setStatusText] = useState("");
  const [isError, setIsError] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setStatusText("");
    setIsError(false);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          subject: "Portfolio Contact Inquiry",
          message,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setIsError(true);
        setStatusText(data.error || "Please check your inputs.");
      } else {
        setStatusText(
          data.message || "Message delivered to Aniket Pal — thank you."
        );
        setName("");
        setEmail("");
        setMessage("");
      }
    } catch {
      setIsError(true);
      setStatusText("Network error. Please email directly.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer id="contact" className={styles.footer}>
      <SpotlightCard
        theme="dark"
        spotlightColor="#ffffff"
        intensity={0.11}
        spotlightSize={145}
        softness={0.8}
        shape="circle"
        borderGlow={0.45}
        proximity={80}
        smoothing={0.3}
        grain={0}
        ambient={false}
        flare
        className={styles.card}
      >
        <div className={styles.head}>
          <h2 className={styles.title}>Let&apos;s Build Together</h2>
          <p className={styles.subtitle}>
            Open for software engineering internships, AI/ML collaborations, and
            3D web builds.
          </p>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.rowTwo}>
            <label className={styles.field}>
              <span className={styles.label}>Name</span>
              <input
                type="text"
                required
                minLength={2}
                placeholder="Your name or company"
                className={styles.input}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>

            <label className={styles.field}>
              <span className={styles.label}>Email</span>
              <div className={styles.inputWrap}>
                <Mail size={17} aria-hidden="true" />
                <input
                  type="email"
                  required
                  inputMode="email"
                  placeholder="you@company.com"
                  className={`${styles.input} ${styles.inputWithIcon}`}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </label>
          </div>

          <label className={styles.field}>
            <span className={styles.label}>Message</span>
            <textarea
              rows={4}
              required
              minLength={10}
              placeholder="Tell me about the role, project, or timeline..."
              className={styles.textarea}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </label>

          <div className={styles.submitRow}>
            <span
              className={styles.statusText}
              data-error={isError}
              role="status"
              aria-live="polite"
            >
              {statusText}
            </span>
            <button
              type="submit"
              className={styles.submitBtn}
              disabled={submitting}
            >
              <span>{submitting ? "Sending..." : "Send Message"}</span>
              <Send size={16} aria-hidden="true" />
            </button>
          </div>
        </form>
      </SpotlightCard>

      <div className={styles.directBar}>
        <a href={`mailto:${PROFILE.contact.email}`}>{PROFILE.contact.email}</a>
        <span aria-hidden="true">|</span>
        <a href={PROFILE.contact.phoneHref}>{PROFILE.contact.phone}</a>
        <span aria-hidden="true">|</span>
        <a
          href={PROFILE.contact.linkedin}
          target="_blank"
          rel="noopener noreferrer"
        >
          linkedin.com/in/aniket-pal-407639378
        </a>
        <span aria-hidden="true">|</span>
        <a
          href={PROFILE.contact.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          github.com/aniketpal15
        </a>
        <span aria-hidden="true">|</span>
        <a
          href={PROFILE.contact.leetcode}
          target="_blank"
          rel="noopener noreferrer"
        >
          leetcode.com/u/Aniketfast/
        </a>
      </div>
    </footer>
  );
}
