// ============================================================
// src/pages/Home.tsx
// Home page — Hero + Skills + Featured Projects + Contact.
// ============================================================

import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { pageTransition } from '../utils/animations';
import { Hero }             from '../components/sections/Hero';
import { Skills }           from '../components/sections/Skills';
import { FeaturedProjects } from '../components/sections/FeaturedProjects';
import { Contact }          from '../components/sections/Contact';

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Rani Nayak — Frontend Developer &amp; CS Student</title>
        <meta
          name="description"
          content="Rani Nayak is a Computer Science Engineering student at NIST University, Odisha. Passionate about web development, DSA, and competitive programming."
        />
        <meta property="og:title"       content="Rani Nayak — Frontend Developer & CS Student" />
        <meta property="og:description" content="Rani Nayak is a CS student passionate about web development and problem-solving." />
        <meta property="og:type"        content="website" />
      </Helmet>

      <motion.div
        variants={pageTransition}
        initial="initial"
        animate="animate"
        exit="exit"
      >
        <Hero />
        <Skills />
        <FeaturedProjects />
        <Contact />
      </motion.div>
    </>
  );
}
