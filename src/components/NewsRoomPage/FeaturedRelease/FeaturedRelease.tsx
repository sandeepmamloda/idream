"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import styles from "./FeaturedRelease.module.css";

const STATS = [
  { value: "2026", label: "Acquisition year" },
  { value: "100%", label: "Equity acquired" },
];

export default function FeaturedRelease() {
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

  const imageReveal: Variants = {
    hidden: { opacity: 0, scale: reduce ? 1 : 1.06 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: reduce ? 0.3 : 1.1, ease: [0.25, 0.1, 0.25, 1] },
    },
  };

  const viewport = { once: false, amount: 0.25 };

  return (
    <section
      id="featured-release"
      className={styles.section}
      aria-labelledby="featured-release-heading"
    >
      <div className={styles.grid}>
        {/* ── Left: text ── */}
        <motion.div
          className={styles.content}
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <motion.span className={styles.eyebrow} variants={fadeUp}>
            Featured Press Release
          </motion.span>

          <motion.h2
            id="featured-release-heading"
            className={styles.title}
            variants={fadeUp}
          >
            iDream completes acquisition of ETUNNEL Inc.
          </motion.h2>

          <motion.p className={styles.description} variants={fadeUp}>
            In 2026, iDream acquired 100% of ETUNNEL Inc., a Seoul-based
            biometric security company. The acquisition marks iDream’s shift
            from film-infrastructure leasing to biometric identity technology.
          </motion.p>

          <motion.dl className={styles.stats} variants={fadeUp}>
            {STATS.map((stat) => (
              <div key={stat.label} className={styles.stat}>
                <dt className={styles.statLabel}>{stat.label}</dt>
                <dd className={styles.statValue}>{stat.value}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* ── Right: image ── */}
        <div className={styles.mediaClip}>
          <motion.div
            className={styles.media}
            variants={imageReveal}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            <Image
              src="/images/news-room/featured-press-release.jpg"
              alt="Glowing digital fingerprint on a fingertip"
              fill
              className={styles.image}
              sizes="(max-width: 1024px) 100vw, 51vw"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}