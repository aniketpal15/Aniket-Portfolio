"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import SpotlightCard from "./SpotlightCard";
import SlingButton from "./SlingButton";
import styles from "./ContactSection.module.scss";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [statusText, setStatusText] = useState("");
  const [isError, setIsError] = useState(false);
  const [invalidField, setInvalidField] = useState<
    "name" | "email" | "message" | null
  >(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const sentTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (sentTimerRef.current !== null) {
        window.clearTimeout(sentTimerRef.current);
      }
    };
  }, []);

  const submitContactAsync = async (
    payloadName: string,
    payloadEmail: string,
    payloadMessage: string
  ) => {
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: payloadName,
          email: payloadEmail,
          subject: "Portfolio Contact Inquiry",
          message: payloadMessage,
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
        setIsSent(true);
        if (sentTimerRef.current !== null) {
          window.clearTimeout(sentTimerRef.current);
        }
        sentTimerRef.current = window.setTimeout(() => {
          setIsSent(false);
        }, 3000);
      }
    } catch {
      setIsError(true);
      setStatusText("Network error. Please email directly.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleSlingSend = (): boolean => {
    if (submitting) return false;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setIsError(true);
      setInvalidField("name");
      setStatusText("Please enter your name (at least 2 characters).");
      nameRef.current?.focus();
      return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setIsError(true);
      setInvalidField("email");
      setStatusText("Please enter a valid email address.");
      emailRef.current?.focus();
      return false;
    }

    if (trimmedMessage.length < 10) {
      setIsError(true);
      setInvalidField("message");
      setStatusText("Please enter a message (at least 10 characters).");
      messageRef.current?.focus();
      return false;
    }

    setInvalidField(null);
    setIsError(false);
    setStatusText("");
    setIsSent(false);
    setSubmitting(true);

    void submitContactAsync(trimmedName, trimmedEmail, trimmedMessage);
    return true;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    handleSlingSend();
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

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <div className={styles.rowTwo}>
            <label className={styles.field} htmlFor="contact-name">
              <span className={styles.label}>Name</span>
              <input
                ref={nameRef}
                id="contact-name"
                name="name"
                type="text"
                required
                minLength={2}
                placeholder="Your name or company"
                className={styles.input}
                data-invalid={invalidField === "name" ? "true" : undefined}
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (invalidField === "name") setInvalidField(null);
                }}
              />
            </label>

            <label className={styles.field} htmlFor="contact-email">
              <span className={styles.label}>Email</span>
              <div className={styles.inputWrap}>
                <Mail size={17} aria-hidden="true" />
                <input
                  ref={emailRef}
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  inputMode="email"
                  placeholder="you@company.com"
                  className={`${styles.input} ${styles.inputWithIcon}`}
                  data-invalid={invalidField === "email" ? "true" : undefined}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (invalidField === "email") setInvalidField(null);
                  }}
                />
              </div>
            </label>
          </div>

          <label className={styles.field} htmlFor="contact-message">
            <span className={styles.label}>Message</span>
            <textarea
              ref={messageRef}
              id="contact-message"
              name="message"
              rows={4}
              required
              minLength={10}
              placeholder="Tell me about the role, project, or timeline..."
              className={styles.textarea}
              data-invalid={invalidField === "message" ? "true" : undefined}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (invalidField === "message") setInvalidField(null);
              }}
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
            <div className={styles.slingWrap}>
              <SlingButton
                onSend={handleSlingSend}
                padColor="#f5f5f5"
                iconColor="#18181b"
                accentColor="#f5f5f5"
                wellColor="#27272a"
                bandColor="#52525b"
                size={56}
                strokeWidth={1.5}
                armAt={40}
                maxPull={130}
                launchSpeed={2600}
                recoil={0.3}
                flight={80}
                particles={14}
                spread={60}
                axis="any"
                tapSends
                disabled={submitting}
                ariaLabel={
                  submitting
                    ? "Sending message"
                    : isSent
                      ? "Message sent"
                      : "Send message"
                }
              />
              <span
                className={styles.slingLabel}
                data-sent={isSent ? "true" : undefined}
              >
                {submitting ? "Sending..." : isSent ? "Sent" : "Drag to send"}
              </span>
            </div>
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
