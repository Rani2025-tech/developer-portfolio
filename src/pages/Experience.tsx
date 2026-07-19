// src/pages/Experience.tsx
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { ExternalLink } from 'lucide-react';
import { pageTransition, staggerContainer, fadeInUp } from '../utils/animations';
import { SectionTitle } from '../components/ui';
import { STATS, PLATFORMS, GROWTH_ITEMS } from '../data/experience';
import styles from './Experience.module.css';

export default function Experience() {
  return (
    <>
      <Helmet>
        <title>Experience — Rani Nayak</title>
        <meta name="description" content="Rani Nayak's competitive programming journey — 150+ problems solved across LeetCode, CodeChef, and HackerRank." />
        <meta property="og:title" content="Experience — Rani Nayak" />
        <meta property="og:description" content="150+ problems solved. Active on LeetCode, CodeChef, and HackerRank." />
      </Helmet>

      <motion.div variants={pageTransition} initial="initial" animate="animate" exit="exit">
        <div className={styles.page}>
          <div className={styles.container}>

            {/* ── Stats ────────────────────────────────── */}
            <SectionTitle
              id="stats-heading"
              title="Competitive Programming"
              subtitle="My problem-solving journey across platforms."
            />

            <motion.ul
              className={styles.statsGrid}
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              role="list"
            >
              {STATS.map((stat) => (
                <motion.li key={stat.label} className={styles.statCard} variants={fadeInUp}>
                  <p className={styles.statValue}>
                    {stat.value}{stat.suffix ?? ''}
                  </p>
                  <p className={styles.statLabel}>{stat.label}</p>
                </motion.li>
              ))}
            </motion.ul>

            {/* ── Platforms ────────────────────────────── */}
            <SectionTitle
              id="platforms-heading"
              title="Platforms"
              subtitle="Where I practice and compete."
            />

            <motion.div
              className={styles.platformsGrid}
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
            >
              {PLATFORMS.map((platform) => (
                <motion.a
                  key={platform.name}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.platformCard}
                  variants={fadeInUp}
                  aria-label={`Visit ${platform.name} profile`}
                >
                  {platform.iconSrc && (
                    <img
                      src={platform.iconSrc}
                      alt={platform.name}
                      className={styles.platformLogo}
                    />
                  )}
                  <p className={styles.platformName}>{platform.name}</p>
                  <p className={styles.platformVisit}>
                    <ExternalLink size={12} style={{ display: 'inline', marginRight: 4 }} aria-hidden="true" />
                    View Profile
                  </p>
                </motion.a>
              ))}
            </motion.div>

            {/* ── Technical Growth ──────────────────────── */}
            <SectionTitle
              id="growth-heading"
              title="Technical Growth"
              subtitle="Skills and areas I've been developing."
            />

            <motion.div
              className={styles.growthGrid}
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
            >
              {GROWTH_ITEMS.map((item) => (
                <motion.div key={item.title} className={styles.growthCard} variants={fadeInUp}>
                  <h3 className={styles.growthTitle}>{item.title}</h3>
                  <p className={styles.growthDesc}>{item.description}</p>
                </motion.div>
              ))}
            </motion.div>

          </div>
        </div>
      </motion.div>
    </>
  );
}
