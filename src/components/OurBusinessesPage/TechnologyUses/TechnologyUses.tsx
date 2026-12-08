"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import styles from "./TechnologyUses.module.css";

/* ─── Content ─────────────────────────────────────────── */
const USES = [
  {
    no: "01",
    title: "Physical access",
    text: "Smart locks that use vein and fingerprint recognition.",
  },
  {
    no: "02",
    title: "Digital access",
    text: "Biometric devices for secure PC logon.",
  },
  {
    no: "03",
    title: "Biometric credentials",
    text: "Smart ID cards that use biometric verification.",
  },
];

export default function TechnologyUses() {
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

  const viewport = { once: false, amount: 0.2 };

  return (
    <section
      id="technology-uses"
      className={styles.section}
      aria-labelledby="technology-uses-heading"
    >
      <div className={styles.container}>
        {/* ── Heading block ── */}
        <motion.header
          className={styles.header}
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <motion.span className={styles.eyebrow} variants={fadeUp}>
            Powered by ETUNNEL
          </motion.span>
          <motion.h2
            id="technology-uses-heading"
            className={styles.heading}
            variants={fadeUp}
          >
            Where the technology is used
          </motion.h2>
          <motion.p className={styles.description} variants={fadeUp}>
            P2N2 combines face, vein, iris and fingerprint recognition in one
            identity engine.
          </motion.p>
        </motion.header>

        {/* ── Cards ── */}
        <motion.div
          className={styles.cards}
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          {USES.map((use) => (
            <motion.article key={use.no} className={styles.card} variants={fadeUp}>
              <span className={styles.cardNo} aria-hidden="true">
                {use.no}
              </span>
              <h3 className={styles.cardTitle}>{use.title}</h3>
              <p className={styles.cardText}>{use.text}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}