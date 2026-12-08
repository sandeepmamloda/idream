"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import styles from "./GroupCompanies.module.css";

/* ─── Content ─────────────────────────────────────────── */
const COMPANIES = [
  {
    theme: "dark" as const,
    badge: "Wholly Owned",
    name: "ETUNNEL Inc.",
    description:
      "ETUNNEL is a Seoul-based biometric security company. iDream completed its acquisition of 100% of the company in 2026. ETUNNEL develops P2N2, an AI engine that combines multiple biometric signals.",
    metaLabel: "Headquarters",
    metaValue: "Seoul, Republic of Korea",
  },
  {
    theme: "light" as const,
    badge: "Proposed",
    name: "Etunnel Technologies Limited",
    description:
      "Etunnel Technologies Limited is a proposed entity, not an operating subsidiary.",
    metaLabel: "Entity status",
    metaValue: "Proposed",
  },
];

export default function GroupCompanies() {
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
    hidden: { opacity: 0, y: reduce ? 0 : 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0.3 : 0.7, ease: [0.25, 0.1, 0.25, 1] },
    },
  };

  const viewport = { once: false, amount: 0.2 };

  return (
    <section
      id="company-profiles"
      className={styles.section}
      aria-labelledby="group-companies-heading"
    >
      <div className={styles.container}>
        <motion.header
          className={styles.header}
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <motion.span className={styles.eyebrow} variants={fadeUp}>
            Company Profiles
          </motion.span>
          <motion.h2
            id="group-companies-heading"
            className={styles.heading}
            variants={fadeUp}
          >
            Our group companies
          </motion.h2>
        </motion.header>

        <motion.div
          className={styles.cards}
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          {COMPANIES.map((company) => (
            <motion.article
              key={company.name}
              className={`${styles.card} ${
                company.theme === "dark" ? styles.cardDark : styles.cardLight
              }`}
              variants={fadeUp}
            >
              <span className={styles.badge}>{company.badge}</span>
              <h3 className={styles.name}>{company.name}</h3>
              <p className={styles.description}>{company.description}</p>

              <dl className={styles.meta}>
                <dt className={styles.metaLabel}>{company.metaLabel}</dt>
                <dd className={styles.metaValue}>{company.metaValue}</dd>
              </dl>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}