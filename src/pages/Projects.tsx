// src/pages/Projects.tsx
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { ExternalLink, FileText } from 'lucide-react';
import { pageTransition, staggerContainer, fadeInUp } from '../utils/animations';
import { SectionTitle, Badge } from '../components/ui';
import { PROJECTS } from '../data/projects';
import styles from './Projects.module.css';

export default function Projects() {
  return (
    <>
      <Helmet>
        <title>Projects — Rani Nayak</title>
        <meta name="description" content="Rani Nayak's portfolio projects — Library Management System in C++ and a React + TypeScript portfolio website." />
        <meta property="og:title" content="Projects — Rani Nayak" />
        <meta property="og:description" content="Academic and personal projects showcasing C++, React, TypeScript, and web development skills." />
      </Helmet>

      <motion.div variants={pageTransition} initial="initial" animate="animate" exit="exit">
        <div className={styles.page}>
          <div className={styles.container}>

            <SectionTitle
              id="projects-heading"
              title="All Projects"
              subtitle="A full collection of my academic and personal work."
            />

            <motion.div
              className={styles.grid}
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.05 }}
            >
              {PROJECTS.map((project) => (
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
                      {project.features.map((f) => (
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
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
                        Code
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        className={styles.iconLink}
                        aria-label={`${project.title} live demo`}
                      >
                        <ExternalLink size={16} aria-hidden="true" />
                        Live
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
                        <FileText size={16} aria-hidden="true" />
                        Report
                      </a>
                    )}
                  </div>
                </motion.article>
              ))}
            </motion.div>

          </div>
        </div>
      </motion.div>
    </>
  );
}
