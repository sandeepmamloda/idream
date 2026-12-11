"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import styles from "./CompanyGlance.module.css";

/* ─── Content — change here ───────────────────────────── */
const DESCRIPTION =
  "iDream Film Infrastructure Company Limited (formerly Softbpo Global Services Limited) is listed on BSE Limited and is part of the Northvale Group. It operates in Film Infrastructure and, through ETUNNEL Inc., in Technology & Security Solutions.";

const FACTS: { label: string; value: ReactNode }[] = [
  { label: "Incorporated", value: "3rd October 1981" },
  { label: "Listed on", value: "BSE Limited (504375)" },
  {
    label: "Based in",
    value: (
      <>
        <span className={styles.valueLine}>
          Registered office: <b>Mumbai</b>
        </span>
        <span className={styles.valueLine}>
          Corporate office: <b>New Delhi</b>
        </span>
      </>
    ),
  },
];

export default function CompanyGlance() {
  const reduce = useReducedMotion();

  const stagger: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: reduce ? 0 : 0.1,
        delayChildren: reduce ? 0 : 0.05,
      },
    },
  };

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0.3 : 0.6, ease: [0.25, 0.1, 0.25, 1] },
    },
  };

  const viewport = { once: false, amount: 0.3 };

  return (
    <section
      id="company-glance"
      className={styles.section}
      aria-labelledby="company-glance-heading"
    >
      <div className={styles.container}>
        {/* Left: heading */}
        <motion.div
          className={styles.intro}
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <motion.span className={styles.eyebrow} variants={fadeUp}>
            Media Background
          </motion.span>
          <motion.h2
            id="company-glance-heading"
            className={styles.heading}
            variants={fadeUp}
          >
            iDream at a glance
          </motion.h2>
          <motion.p className={styles.description} variants={fadeUp}>
            {DESCRIPTION}
          </motion.p>
        </motion.div>

        {/* Right: key facts */}
        <motion.dl
          className={styles.facts}
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          {FACTS.map((fact) => (
            <motion.div key={fact.label} className={styles.fact} variants={fadeUp}>
              <dt className={styles.factLabel}>{fact.label}</dt>
              <dd className={styles.factValue}>{fact.value}</dd>
            </motion.div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}