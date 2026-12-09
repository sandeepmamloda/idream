"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import styles from "./ForShareholders.module.css";

export default function ForShareholders() {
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
    <section className={styles.section} aria-labelledby="for-shareholders-heading">
      <motion.div
        className={styles.container}
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.span className={styles.eyebrow} variants={fadeUp}>
          For Shareholders
        </motion.span>

        <motion.h2
          id="for-shareholders-heading"
          className={styles.heading}
          variants={fadeUp}
        >
          More investor information
        </motion.h2>

        <motion.p className={styles.description} variants={fadeUp}>
          Find iDream&rsquo;s annual reports, financial results and corporate governance
          disclosures.
        </motion.p>

        <motion.div className={styles.buttonWrap} variants={fadeUp}>
          {/* Change href if your Investors page uses a different route */}
          <Link href="/investors" className={styles.button}>
            Investor Relations
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}