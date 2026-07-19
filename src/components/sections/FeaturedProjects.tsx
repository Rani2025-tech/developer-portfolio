// ============================================================
// src/components/sections/FeaturedProjects.tsx
// Shows projects where featured === true from PROJECTS data.
// ============================================================

import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ExternalLink, FileText, ArrowRight } from 'lucide-react';
import { SectionTitle, Badge, Button } from '../ui';
import { PROJECTS } from '../../data/projects';
import { staggerContainer, fadeInUp } from '../../utils/animations';
import styles from './FeaturedProjects.module.css';

const featured = PROJECTS.filter((p) => p.featured);

export function FeaturedProjects() {
  return (
    <section className={styles.section} aria-labelledby="projects-heading">
      <div className={styles.container}>
        <SectionTitle
          id="projects-heading"
          title="Featured Projects"
          subtitle="A selection of projects I've built."
        />

        <motion.div
          className={styles.grid}
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {featured.map((project) => (
            <motion.article
              key={project.id}
              className={styles.card}
              variants={fadeInUp}
              aria-label={project.title}
            >
              <div className={styles.cardBody}>
                <h3 className={styles.title}>{project.title}</h3>
                <p className={styles.description}>{project.description}</p>

                <ul className={styles.features} aria-label="Key features">
                  {project.features.slice(0, 3).map((f) => (
                    <li key={f} className={styles.featureItem}>
                      <span className={styles.featureDot} aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>

                <div className={styles.techStack}>
                  {project.techStack.map((tag) => (
                    <Badge key={tag.label} label={tag.label} variant={tag.variant} />
                  ))}
                </div>
              </div>

              <div className={styles.cardFooter}>
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.iconLink}
                    aria-label={`${project.title} GitHub repository`}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
                    <span>Code</span>
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    className={styles.iconLink}
                    aria-label={`${project.title} live demo`}
                  >
                    <ExternalLink size={18} aria-hidden="true" />
                    <span>Live</span>
                  </a>
                )}
                {project.reportUrl && (
                  <a
                    href={project.reportUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.iconLink}
                    aria-label={`${project.title} report`}
                  >
                    <FileText size={18} aria-hidden="true" />
                    <span>Report</span>
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </motion.div>

        <div className={styles.cta}>
          <Button
            variant="secondary"
            rightIcon={<ArrowRight size={18} aria-hidden="true" />}
          >
            <Link to="/projects" className={styles.linkReset}>
              View All Projects
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
