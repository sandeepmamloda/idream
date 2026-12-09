"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import styles from "./PressRelease.module.css";

/* ─── Content ─────────────────────────────────────────────
   When a release is published, add its link as `href`
   (e.g. "/documents/press-release-etunnel.pdf") — the row will
   then show a link instead of "Release link pending".
   ───────────────────────────────────────────────────────── */
type Release = {
  year: string;
  title: string;
  summary: string;
  href?: string;
};

const RELEASES: Release[] = [
  {
    year: "Date: 2026",
    title: "iDream Film Infrastructure acquires ETUNNEL Inc. of South Korea",
    summary: "Share swap acquisition; ETUNNEL becomes a subsidiary from 21.05.2026.",
  },
];

const COLUMNS = ["Year", "Announcement", "Source"];

export default function PressReleases() {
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
      id="press-releases"
      className={styles.section}
      aria-labelledby="press-releases-heading"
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
            COMPANY ANNOUNCEMENTS
          </motion.span>
          <motion.h2
            id="press-releases-heading"
            className={styles.heading}
            variants={fadeUp}
          >
            Press releases
          </motion.h2>
        </motion.header>

        <motion.div
          className={styles.tableWrap}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <table className={styles.table}>
            <caption className={styles.srOnly}>
              Press releases and their sources
            </caption>

            <thead className={styles.thead}>
              <tr className={styles.headRow}>
                {COLUMNS.map((col) => (
                  <th key={col} scope="col" className={styles.th}>
                    {col}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {RELEASES.map((release) => (
                <tr key={release.title} className={styles.row}>
                  <td className={`${styles.td} ${styles.year}`} data-label="Year">
                    {release.year}
                  </td>

                  <th
                    scope="row"
                    className={`${styles.td} ${styles.announcement}`}
                    data-label="Announcement"
                  >
                    <span className={styles.releaseTitle}>{release.title}</span>
                    <span className={styles.releaseSummary}>{release.summary}</span>
                  </th>

                  <td className={styles.td} data-label="Source">
                    {release.href ? (
                      <a
                        href={release.href}
                        className={styles.sourceLink}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Read release
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M4 12L12 4M12 4H6M12 4V10"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </a>
                    ) : (
                      <span className={styles.pending}>[Press release PDF]</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
}