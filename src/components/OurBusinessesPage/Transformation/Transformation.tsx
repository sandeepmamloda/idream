"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import styles from "./Transformation.module.css";

export default function TransformationCta() {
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
    <section className={styles.section} aria-labelledby="transformation-cta-heading">
      <motion.div
        className={styles.container}
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }}
      >
        <motion.span className={styles.eyebrow} variants={fadeUp}>
          The Transformation
        </motion.span>

        <motion.h2
          id="transformation-cta-heading"
          className={styles.heading}
          variants={fadeUp}
        >
          From film sets to the future of identity
        </motion.h2>

        <motion.p className={styles.description} variants={fadeUp}>
          See how the acquisition of ETUNNEL changed iDream’s business.
        </motion.p>

        <motion.div variants={fadeUp}>
          {/* Change href if your Transformation page uses a different route */}
          <Link href="/the-transformation" className={styles.button}>
            The Transformation
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}