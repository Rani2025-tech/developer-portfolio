// src/pages/Education.tsx
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { MapPin, Trophy } from 'lucide-react';
import { pageTransition, staggerContainer, fadeInUp } from '../utils/animations';
import { SectionTitle } from '../components/ui';
import { EDUCATION, ACHIEVEMENTS } from '../data/education';
import styles from './Education.module.css';

export default function Education() {
  return (
    <>
      <Helmet>
        <title>Education — Rani Nayak</title>
        <meta name="description" content="Rani Nayak's academic background — B.Tech in Computer Science & Engineering at NIST University, Odisha (2024–2028)." />
        <meta property="og:title" content="Education — Rani Nayak" />
        <meta property="og:description" content="B.Tech CSE at NIST University. Coursework in DSA, OOP, DBMS, Web Technologies." />
      </Helmet>

      <motion.div variants={pageTransition} initial="initial" animate="animate" exit="exit">
        <div className={styles.page}>
          <div className={styles.container}>

            {/* ── Education ─────────────────────────────── */}
            <SectionTitle
              id="education-heading"
              title="Education"
              subtitle="My academic background and coursework."
            />

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
            >
              {EDUCATION.map((entry) => (
                <motion.div key={entry.institution} className={styles.card} variants={fadeInUp}>
                  <div className={styles.cardHeader}>
                    <div>
                      <h3 className={styles.degree}>{entry.degree}</h3>
                      <p className={styles.field}>{entry.field}</p>
                      <p className={styles.institution}>
                        <MapPin size={14} aria-hidden="true" />
                        {entry.institution}, {entry.location}
                      </p>
                    </div>
                    <span className={styles.duration}>{entry.duration}</span>
                  </div>

                  <div className={styles.divider} />

                  <p className={styles.courseworkTitle}>Coursework</p>
                  <ul className={styles.courseworkGrid}>
                    {entry.coursework.map((course) => (
                      <li key={course} className={styles.courseworkItem}>
                        <span className={styles.dot} aria-hidden="true" />
                        {course}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </motion.div>

            {/* ── Achievements ──────────────────────────── */}
            <SectionTitle
              id="achievements-heading"
              title="Achievements"
              subtitle="Milestones and highlights from my journey."
            />

            <motion.ul
              className={styles.achievementsGrid}
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              role="list"
            >
              {ACHIEVEMENTS.map((item) => (
                <motion.li key={item.text} className={styles.achievementCard} variants={fadeInUp}>
                  <div className={styles.achievementIcon} aria-hidden="true">
                    <Trophy size={18} />
                  </div>
                  <p className={styles.achievementText}>{item.text}</p>
                </motion.li>
              ))}
            </motion.ul>

          </div>
        </div>
      </motion.div>
    </>
  );
}
