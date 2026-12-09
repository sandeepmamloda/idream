"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import styles from "./FeaturedRelease.module.css";

/* ─── Top (dark panel) stats ──────────────────────────── */
const STATS = [
  { value: "21.05.2026", label: "Acquisition year" },
  { value: "100%", label: "Share capital acquired" },
];

/* ─── Bottom (white strip under the image) — change here ─── */
const SUMMARY = {
  badge: "Featured Press Release",
  title: "iDream Film Infrastructure acquires ETUNNEL Inc. of South Korea",
  stats: [
    { value: "21.05.2026", label: "Announcement date" },
    { value: "100%", label: "Share capital acquired" },
  ],
  cta: {
    label: "Read full release",
    href: "#", // TODO: link to the full press release page / PDF
  },
};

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

  const lineGrow: Variants = {
    hidden: { scaleX: reduce ? 1 : 0, opacity: reduce ? 0 : 1 },
    visible: {
      scaleX: 1,
      opacity: 1,
      transition: { duration: reduce ? 0.3 : 0.9, ease: [0.65, 0, 0.35, 1] },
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
            FEATURED PRESS RELEASE
          </motion.span>

          <motion.h2
            id="featured-release-heading"
            className={styles.title}
            variants={fadeUp}
          >
            iDream Film Infrastructure acquires ETUNNEL Inc. of South Korea
          </motion.h2>

          <motion.p className={styles.description} variants={fadeUp}>
            iDream Film Infrastructure Company Limited (BSE: 504375), a Northvale Group company,
            announced that it has completed the acquisition of [100%] of ETUNNEL Inc., a Seoul
            based developer of biometric authentication and cyber-security solutions, making
            ETUNNEL a subsidiary of the Company.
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

      {/* ── Bottom: white strip under the image ── */}
      <div className={styles.summary}>
        <motion.div
          className={styles.summaryInner}
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <motion.span className={styles.summaryBadge} variants={fadeUp}>
            {SUMMARY.badge}
          </motion.span>

          {/* h3 — the section already has an h2 above */}
          <motion.h3 className={styles.summaryTitle} variants={fadeUp}>
            {SUMMARY.title}
          </motion.h3>

          <motion.span
            className={styles.summaryDivider}
            variants={lineGrow}
            aria-hidden="true"
          />

          <motion.div className={styles.summaryFooter} variants={fadeUp}>
            <dl className={styles.summaryStats}>
              {SUMMARY.stats.map((stat) => (
                <div key={stat.label} className={styles.summaryStat}>
                  <dt className={styles.summaryStatLabel}>{stat.label}</dt>
                  <dd className={styles.summaryStatValue}>{stat.value}</dd>
                </div>
              ))}
            </dl>

            <Link href={SUMMARY.cta.href} className={styles.summaryCta}>
              {SUMMARY.cta.label}
              <svg
                className={styles.summaryCtaArrow}
                width="22"
                height="22"
                viewBox="0 0 22 22"
                fill="none"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M3.5 11H18.5M18.5 11L12 4.5M18.5 11L12 17.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}