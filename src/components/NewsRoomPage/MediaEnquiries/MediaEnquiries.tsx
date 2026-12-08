"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import styles from "./MediaEnquiries.module.css";

const EMAIL = "info@idreamfilm.com";

export default function MediaEnquiries() {
  const reduce = useReducedMotion();

  const stagger: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: reduce ? 0 : 0.12,
        delayChildren: reduce ? 0 : 0.05,
      },
    },
  };

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0.3 : 0.6, ease: [0.25, 0.1, 0.25, 1] },
    },
  };

  return (
    <section
      id="media-enquiries"
      className={styles.section}
      aria-labelledby="media-enquiries-heading"
    >
      <motion.div
        className={styles.container}
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }}
      >
        <motion.span className={styles.eyebrow} variants={fadeUp}>
          Contact
        </motion.span>

        <motion.h2
          id="media-enquiries-heading"
          className={styles.heading}
          variants={fadeUp}
        >
          Media enquiries
        </motion.h2>

        <motion.p className={styles.description} variants={fadeUp}>
          For questions about iDream or its announcements, contact the company.
        </motion.p>

        <motion.a
          href={`mailto:${EMAIL}`}
          className={styles.email}
          variants={fadeUp}
        >
          {EMAIL}
        </motion.a>
      </motion.div>
    </section>
  );
}