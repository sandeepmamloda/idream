"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import styles from "./ContactUsHero.module.css";

/* ─── Content — change here ───────────────────────────── */
const HERO = {
  eyebrow: "Contact Us",
  heading: "Get in Touch",
  intro:
    "For shareholder queries, investor relations, and grievance redressal, reach our Compliance Officer or our Registrar & Transfer Agent, KFin Technologies Limited.",
  links: [
    { label: "Investor Contact", href: "#investor-contact" },
    { label: "Registrar & Transfer Agent", href: "#registrar-transfer-agent" },
    { label: "Grievance Redressal", href: "#grievance-redressal" },
  ],
};

export default function ContactUsHero() {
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
      transition: { duration: reduce ? 0.3 : 0.7, ease: [0.25, 0.1, 0.25, 1] },
    },
  };

  return (
    <section className={styles.hero} aria-labelledby="contact-us-hero-heading">
      <motion.div
        className={styles.container}
        variants={stagger}
        initial="hidden"
        animate="visible"
      >
        {/* Left: eyebrow + heading */}
        <div className={styles.titleBlock}>
          <motion.span className={styles.eyebrow} variants={fadeUp}>
            {HERO.eyebrow}
          </motion.span>
          <motion.h1
            id="contact-us-hero-heading"
            className={styles.heading}
            variants={fadeUp}
          >
            {HERO.heading}
          </motion.h1>
        </div>

        {/* Right: intro + quick links */}
        <div className={styles.introBlock}>
          <motion.p className={styles.intro} variants={fadeUp}>
            {HERO.intro}
          </motion.p>

          <motion.nav
            className={styles.quickLinks}
            aria-label="Contact sections"
            variants={fadeUp}
          >
            <ul className={styles.linkList}>
              {HERO.links.map((link) => (
                <li key={link.href} className={styles.linkItem}>
                  <span className={styles.link}>
                    {link.label}
                  </span>
                </li>
              ))}
            </ul>
          </motion.nav>
        </div>
      </motion.div>
    </section>
  );
}