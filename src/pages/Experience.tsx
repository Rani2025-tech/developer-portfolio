// src/pages/Experience.tsx
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { ExternalLink } from 'lucide-react';
import { pageTransition, staggerContainer, fadeInUp } from '../utils/animations';
import { SectionTitle } from '../components/ui';
import { STATS, PLATFORMS, GROWTH_ITEMS } from '../data/experience';
import styles from './Experience.module.css';

// Inline SVG icons — no external files needed, never breaks
function LeetCodeIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" fill="#FFA116"/>
    </svg>
  );
}

function CodeChefIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 2C8 2 5 5 5 8c0 1.5.5 2.8 1.3 3.8C5.5 12.8 5 14 5 15.5 5 18.5 7.5 21 12 22c4.5-1 7-3.5 7-6.5 0-1.5-.5-2.7-1.3-3.7C18.5 10.8 19 9.5 19 8c0-3-3-6-7-6zm0 2c2.8 0 5 2.2 5 4 0 1-.4 1.9-1 2.6-.6-.2-1.3-.4-2-.5.4-.5.6-1.1.6-1.8 0-1.7-1.1-3-2.6-3.3C12 5 12 5 12 5c-.1 0-.1 0 0 0-1.5.3-2.6 1.6-2.6 3.3 0 .7.2 1.3.6 1.8-.7.1-1.4.3-2 .5C7.4 9.9 7 9 7 8c0-1.8 2.2-4 5-4zm0 7c2.2 0 4 .7 4 1.5S14.2 14 12 14s-4-.7-4-1.5S9.8 11 12 11zm0 5c-3 0-5-1.3-5-2.5v-.3c1.2.8 3 1.3 5 1.3s3.8-.5 5-1.3v.3C17 16.7 15 17 12 17zm0 3c-2.5-.5-4.5-2-4.9-3.5.9.3 2.1.5 3.4.5h3c1.3 0 2.5-.2 3.4-.5C16.5 18 14.5 19.5 12 20z" fill="#5B4638"/>
    </svg>
  );
}

function HackerRankIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 0c1.285 0 9.75 4.886 10.392 6 .645 1.115.645 10.885 0 12S13.287 24 12 24C10.715 24 2.25 19.114 1.608 18 .963 16.886.963 7.116 1.608 6 2.25 4.886 10.715 0 12 0zm2.205 6.015h-1.02c-.135 0-.24.105-.24.24v4.8H10.05v-4.8a.24.24 0 0 0-.24-.24H8.79a.24.24 0 0 0-.24.24v11.49c0 .135.105.24.24.24h1.02c.135 0 .24-.105.24-.24v-4.8h2.895v4.8c0 .135.105.24.24.24h1.02c.135 0 .24-.105.24-.24V6.255a.24.24 0 0 0-.24-.24z" fill="#2EC866"/>
    </svg>
  );
}

const PLATFORM_ICONS: Record<string, () => React.ReactElement> = {
  LeetCode:   LeetCodeIcon,
  CodeChef:   CodeChefIcon,
  HackerRank: HackerRankIcon,
};

export default function Experience() {
  return (
    <>
      <Helmet>
        <title>Experience — Rani Nayak</title>
        <meta name="description" content="Rani Nayak's competitive programming journey — 200+ problems solved across LeetCode, CodeChef, and HackerRank." />
        <meta property="og:title" content="Experience — Rani Nayak" />
        <meta property="og:description" content="200+ problems solved. Active on LeetCode, CodeChef, and HackerRank." />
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
              {PLATFORMS.map((platform) => {
                const Icon = PLATFORM_ICONS[platform.name];
                return (
                  <motion.a
                    key={platform.name}
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.platformCard}
                    variants={fadeInUp}
                    aria-label={`Visit ${platform.name} profile`}
                  >
                    {Icon && <Icon />}
                    <p className={styles.platformName}>{platform.name}</p>
                    <p className={styles.platformVisit}>
                      <ExternalLink size={12} style={{ display: 'inline', marginRight: 4 }} aria-hidden="true" />
                      View Profile
                    </p>
                  </motion.a>
                );
              })}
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
