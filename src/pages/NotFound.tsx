// src/pages/NotFound.tsx
// Custom 404 page — shown for any unmatched route.
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import { pageTransition } from '../utils/animations';
import styles from './NotFound.module.css';

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>Page Not Found — Rani Nayak</title>
        <meta name="description" content="The page you are looking for does not exist." />
      </Helmet>
      <motion.div
        className={styles.wrapper}
        variants={pageTransition}
        initial="initial"
        animate="animate"
        exit="exit"
      >
        <span className={styles.code} aria-hidden="true">404</span>
        <h1 className={styles.title}>Page Not Found</h1>
        <p className={styles.message}>
          The page you are looking for doesn't exist or has been moved.
        </p>
        <Link to="/" className={styles.homeLink}>
          <Home size={18} aria-hidden="true" />
          Back to Home
        </Link>
      </motion.div>
    </>
  );
}
