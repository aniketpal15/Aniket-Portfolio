'use client';

import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import styles from './ContactSection.module.scss';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    setFeedback('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = (await res.json()) as { message?: string; error?: string };

      if (!res.ok) {
        setStatus('error');
        setFeedback(data.error ?? 'Could not send message. Please verify your inputs.');
        return;
      }

      setStatus('success');
      setFeedback(data.message ?? 'Message received! I will respond shortly.');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('error');
      setFeedback('Network error. Please email me directly at aniketpal863@gmail.com.');
    }
  };

  return (
    <section id="contact" className={styles.section}>
      <div className={styles.container}>
        <div style={{ marginBottom: '3rem' }}>
          <span className="section-eyebrow">05 / Connect &amp; Hire</span>
          <h2 className="section-title">Let&apos;s Build Something Exceptional</h2>
          <p className="section-subtitle">
            Open to Software Engineering, Full-Stack, and AI/ML internships or freelance 3D web
            builds.
          </p>
        </div>

        <div className={styles.grid}>
          {/* Direct Contact & Socials */}
          <div className={styles.infoPanel}>
            <div className={styles.directList}>
              <a href={`mailto:${PORTFOLIO_DATA.socials.email}`} className={styles.directItem}>
                <div className={styles.directLeft}>
                  <Mail size={18} color="#00f0ff" />
                  <div>
                    <span className={styles.directLabel}>Email</span>
                    <span className={styles.directValue}>{PORTFOLIO_DATA.socials.email}</span>
                  </div>
                </div>
                <ArrowUpRight size={16} />
              </a>

              <a
                href={`tel:${PORTFOLIO_DATA.socials.phone.replace(/\s+/g, '')}`}
                className={styles.directItem}
              >
                <div className={styles.directLeft}>
                  <Phone size={18} color="#f59e0b" />
                  <div>
                    <span className={styles.directLabel}>Phone / WhatsApp</span>
                    <span className={styles.directValue}>{PORTFOLIO_DATA.socials.phone}</span>
                  </div>
                </div>
                <ArrowUpRight size={16} />
              </a>
            </div>

            <div>
              <span className={styles.directLabel} style={{ marginBottom: '0.75rem' }}>
                Verified Socials
              </span>
              <div className={styles.socialRow}>
                <a
                  href={PORTFOLIO_DATA.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialPill}
                >
                  <Linkedin size={15} />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PORTFOLIO_DATA.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialPill}
                >
                  <Github size={15} />
                  <span>GitHub</span>
                </a>
                <a
                  href={PORTFOLIO_DATA.socials.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialPill}
                >
                  <Code2 size={15} />
                  <span>LeetCode</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className={styles.formPanel}>
            <form onSubmit={handleSubmit} className={styles.form} noValidate>
              <div className={styles.row2}>
                <div className={styles.field}>
                  <label htmlFor="contact-name" className={styles.label}>
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    minLength={2}
                    placeholder="Recruiter / Founder Name"
                    className={styles.input}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="contact-email" className={styles.label}>
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    className={styles.input}
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-subject" className={styles.label}>
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  minLength={3}
                  placeholder="Software Engineering Internship / Project Inquiry"
                  className={styles.input}
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-message" className={styles.label}>
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  minLength={10}
                  placeholder="Share role details, timeline, or project scope..."
                  className={styles.textarea}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>

              {status === 'success' && (
                <div className={styles.feedbackSuccess} role="status">
                  <CheckCircle2 size={17} />
                  <span>{feedback}</span>
                </div>
              )}

              {status === 'error' && (
                <div className={styles.feedbackError} role="alert">
                  <AlertCircle size={17} />
                  <span>{feedback}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className={styles.submitBtn}
              >
                <Send size={16} />
                <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
              </button>
            </form>
          </div>
        </div>

        <footer className={styles.footer}>
          <span>© {new Date().getFullYear()} Aniket Pal — Built with Next.js, Three.js, GSAP &amp; Lenis</span>
          <span>UEM Kolkata • B.Tech CSE (Networks)</span>
        </footer>
      </div>
    </section>
  );
}
