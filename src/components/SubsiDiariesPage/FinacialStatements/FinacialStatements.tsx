"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import styles from "./FinacialStatements.module.css";

/* ─── Content ─────────────────────────────────────────────
   When a document is ready, add its file path as `href`
   (e.g. "/documents/etunnel-fy2026.pdf") — the row will then
   show a download link instead of "Document link pending".
   ───────────────────────────────────────────────────────── */
type Statement = {
  company: string;
  document: string;
  year: string;
  href?: string;
};

const STATEMENTS: Statement[] = [
  {
    company: "ETUNNEL Inc.",
    document: "Subsidiary financial statements",
    year: "Year to be confirmed",
  },
];

const COLUMNS = ["Company", "Document", "Financial year", "Availability"];

export default function FinancialStatements() {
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
      id="financial-statements"
      className={styles.section}
      aria-labelledby="financial-statements-heading"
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
            Investor Disclosures
          </motion.span>
          <motion.h2
            id="financial-statements-heading"
            className={styles.heading}
            variants={fadeUp}
          >
            Subsidiary Financial Statements
          </motion.h2>
          <motion.p className={styles.description} variants={fadeUp}>
            Financial statements for iDream’s subsidiaries.
          </motion.p>
        </motion.header>

        {/* ── Table ── */}
        <motion.div
          className={styles.tableWrap}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <table className={styles.table}>
            <caption className={styles.srOnly}>
              Subsidiary financial statements and their availability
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
              {STATEMENTS.map((row) => (
                <tr key={`${row.company}-${row.year}`} className={styles.row}>
                  <th
                    scope="row"
                    className={`${styles.td} ${styles.company}`}
                    data-label="Company"
                  >
                    {row.company}
                  </th>
                  <td className={styles.td} data-label="Document">
                    {row.document}
                  </td>
                  <td className={styles.td} data-label="Financial year">
                    {row.year}
                  </td>
                  <td className={styles.td} data-label="Availability">
                    {row.href ? (
                      <a
                        href={row.href}
                        className={styles.docLink}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View document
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
                      <span className={styles.pending}>Document link pending</span>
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