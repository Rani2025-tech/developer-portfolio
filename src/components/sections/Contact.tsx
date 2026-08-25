// ============================================================
// src/components/sections/Contact.tsx
// Contact section with EmailJS integration.
// Set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID,
// and VITE_EMAILJS_PUBLIC_KEY in your .env file.
// ============================================================

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, CheckCircle, AlertCircle, Loader } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { SectionTitle, Button } from '../ui';
import { fadeInUp, staggerContainer } from '../../utils/animations';
import type { ContactFormData, FormStatus } from '../../types';
import styles from './Contact.module.css';

const INITIAL: ContactFormData = { name: '', email: '', message: '' };

const SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID  as string;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string;
const PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY  as string;

export function Contact() {
  const [form,   setForm]   = useState<ContactFormData>(INITIAL);
  const [status, setStatus] = useState<FormStatus>('idle');

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === 'loading') return;
    setStatus('loading');
    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        { from_name: form.name, from_email: form.email, message: form.message },
        { publicKey: PUBLIC_KEY }
      );
      setStatus('success');
      setForm(INITIAL);
    } catch {
      setStatus('error');
    }
  }

  return (
    <section className={styles.section} aria-labelledby="contact-heading">
      <div className={styles.container}>
        <SectionTitle
          id="contact-heading"
          title="Get In Touch"
          subtitle="Have a question or want to work together? Send me a message."
        />

        <motion.div
          className={styles.layout}
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {/* ── Info Column ──────────────────────────────── */}
          <motion.div className={styles.info} variants={fadeInUp}>
            <p className={styles.infoText}>
              I'm currently open to internship opportunities and collaborative
              projects. Whether you have a question or just want to say hi, my
              inbox is always open!
            </p>

            <ul className={styles.contactList} aria-label="Contact links">
              <li>
                <a
                  href="mailto:dakshanayak16@gmail.com"
                  className={styles.contactItem}
                  aria-label="Send email"
                >
                  <span className={styles.contactIcon}>
                    <Mail size={18} aria-hidden="true" />
                  </span>
                  dakshanayak16@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/rani-nayak-0b615a315/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.contactItem}
                  aria-label="LinkedIn profile"
                >
                  <span className={styles.contactIcon}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
                  </span>
                  linkedin.com/in/rani-nayak
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/Rani2025-tech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.contactItem}
                  aria-label="GitHub profile"
                >
                  <span className={styles.contactIcon}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
                  </span>
                  github.com/Rani2025-tech
                </a>
              </li>
            </ul>
          </motion.div>

          {/* ── Form Column ──────────────────────────────── */}
          <motion.form
            className={styles.form}
            onSubmit={handleSubmit}
            variants={fadeInUp}
            aria-label="Contact form"
            noValidate
          >
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div
                  key="success"
                  className={styles.feedback}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  role="alert"
                >
                  <CheckCircle size={32} className={styles.feedbackIconSuccess} aria-hidden="true" />
                  <p className={styles.feedbackTitle}>Message sent!</p>
                  <p className={styles.feedbackText}>Thanks for reaching out. I'll get back to you soon.</p>
                  <Button variant="ghost" size="sm" onClick={() => setStatus('idle')}>
                    Send another
                  </Button>
                </motion.div>
              ) : (
                <motion.div key="form" initial={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  {status === 'error' && (
                    <div className={styles.errorBanner} role="alert">
                      <AlertCircle size={16} aria-hidden="true" />
                      Something went wrong. Please try again or email me directly.
                    </div>
                  )}

                  <div className={styles.field}>
                    <label htmlFor="contact-name" className={styles.label}>Name</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      className={styles.input}
                      placeholder="Your name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      autoComplete="name"
                      disabled={status === 'loading'}
                    />
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="contact-email" className={styles.label}>Email</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      className={styles.input}
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={handleChange}
                      required
                      autoComplete="email"
                      disabled={status === 'loading'}
                    />
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="contact-message" className={styles.label}>Message</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      className={styles.textarea}
                      placeholder="Your message…"
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      required
                      disabled={status === 'loading'}
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={status === 'loading'}
                    leftIcon={status === 'loading' ? <Loader size={16} className={styles.spinner} aria-hidden="true" /> : undefined}
                  >
                    {status === 'loading' ? 'Sending…' : 'Send Message'}
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.form>
        </motion.div>
      </div>
    </section>
  );
}
