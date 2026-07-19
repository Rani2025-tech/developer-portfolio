// ============================================================
// src/components/sections/Hero.tsx
// Hero section — the first thing every visitor sees.
//
// Layout (desktop): two-column — text left, photo right.
// Layout (mobile):  single column — photo top, text below.
//
// Contains:
//   - Small greeting label
//   - Name (Sora display font)
//   - Designation subtitle
//   - Short bio paragraph
//   - Two CTA buttons: Download Resume + View Projects
//   - Circular profile photo with decorative ring
// ============================================================

import { Link } from 'react-router-dom';
import { Download, ArrowRight } from 'lucide-react';
import { Button } from '../ui/Button';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <section className={styles.hero} aria-label="Introduction">
      <div className={styles.container}>

        {/* ── Text Column ──────────────────────────────────── */}
        <div className={styles.textCol}>

          <span className={styles.greeting} aria-hidden="true">
            Hello, I'm
          </span>

          <h1 className={`${styles.name} font-display`}>
            Rani Nayak
          </h1>

          <p className={styles.designation}>
            Computer Science Engineering Student
          </p>

          <p className={styles.bio}>
            Passionate about web development, data structures &amp; algorithms,
            and problem-solving. Building responsive web applications with modern
            technologies. Solved 150+ coding problems across competitive
            programming platforms.
          </p>

          <div className={styles.actions}>
            {/* Primary CTA — resume download */}
            <Button
              href="/resume.pdf"
              download
              variant="primary"
              size="lg"
              leftIcon={<Download size={18} aria-hidden="true" />}
            >
              Download Resume
            </Button>

            {/* Secondary CTA — navigate to projects */}
            <Button
              variant="secondary"
              size="lg"
              rightIcon={<ArrowRight size={18} aria-hidden="true" />}
              onClick={() => {
                // Programmatic navigation handled via Link below;
                // this button uses an anchor wrapper for semantics.
              }}
            >
              <Link to="/projects" className={styles.linkReset}>
                View Projects
              </Link>
            </Button>
          </div>

        </div>

        {/* ── Photo Column ─────────────────────────────────── */}
        <div className={styles.photoCol} aria-hidden="true">
          <div className={styles.photoRing}>
            <div className={styles.photoWrapper}>
              <img
                src="/profile.jpg"
                alt="Rani Nayak"
                className={styles.photo}
                width={340}
                height={340}
                loading="eager"
                onError={(e) => {
                  // Fallback to initials avatar if photo is missing
                  (e.currentTarget as HTMLImageElement).style.display = 'none';
                  const fallback = e.currentTarget.nextElementSibling as HTMLElement;
                  if (fallback) fallback.style.display = 'flex';
                }}
              />
              {/* Initials fallback shown if photo fails to load */}
              <div className={styles.photoFallback} style={{ display: 'none' }}>
                RN
              </div>
            </div>
          </div>

          {/* Decorative floating badge */}
          <div className={styles.badge} aria-hidden="true">
            <span className={styles.badgeDot} />
            <span>Open to opportunities</span>
          </div>
        </div>

      </div>

      {/* Subtle gradient divider at the bottom of the hero */}
      <div className={styles.divider} aria-hidden="true" />
    </section>
  );
}
