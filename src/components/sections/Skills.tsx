// ============================================================
// src/components/sections/Skills.tsx
// Displays skill categories from SKILLS data as animated cards.
// ============================================================

import { motion } from 'framer-motion';
import { SectionTitle, Badge } from '../ui';
import { SKILLS } from '../../data/skills';
import { staggerContainer, fadeInUp } from '../../utils/animations';
import styles from './Skills.module.css';

export function Skills() {
  return (
    <section className={styles.section} aria-labelledby="skills-heading">
      <div className={styles.container}>
        <SectionTitle
          id="skills-heading"
          title="Technical Skills"
          subtitle="Technologies and tools I work with."
        />

        <motion.div
          className={styles.grid}
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {SKILLS.map((category) => (
            <motion.div
              key={category.title}
              className={styles.card}
              variants={fadeInUp}
            >
              <h3 className={styles.categoryTitle}>{category.title}</h3>
              <div className={styles.badges}>
                {category.skills.map((skill) => (
                  <Badge key={skill} label={skill} />
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
