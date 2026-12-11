"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import styles from "./InvestorInfo.module.css";

/* ─── Content — change here ───────────────────────────── */
type Statement = {
  company: string;
  document: string;
  year: string;
  /* Shown in red while there is no file yet */
  status: string;
  /* Add the PDF link here once it's uploaded — the cell becomes a download link */
  href?: string;
  /* Status text par click karne se is page par jayenge (dikhne mein koi farq nahi) */
  statusHref?: string;
};

const STATEMENTS: Statement[] = [
  {
    company: "ETUNNEL Inc.",
    document: "Audited financial statements",
    year: "--",
    status: "--",
  },
  {
    company: "AHA Parks Limited",
    document: "Audited financial statements",
    year: "FY 2024 - 25",
    status: "Material Subsidiary",
    statusHref: "/investors",
  },
];

const COLUMNS = ["Company", "Document", "Financial year", "Availability"] as const;

export default function InvestorInfoCta() {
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
    <section
      id="subsidiary-financials"
      className={styles.section}
      aria-labelledby="subsidiary-financials-heading"
    >
      <motion.div
        className={styles.container}
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.2 }}
      >
        {/* ── Header ── */}
        <motion.span className={styles.eyebrow} variants={fadeUp}>
          Investor Disclosures
        </motion.span>

        <motion.h2
          id="subsidiary-financials-heading"
          className={styles.heading}
          variants={fadeUp}
        >
          Subsidiary Financial Statements
        </motion.h2>

        <motion.p className={styles.description} variants={fadeUp}>
          Audited financial statements of each subsidiary, uploaded at least 21 days before
          the AGM that considers the Company&rsquo;s accounts. Korean-language accounts are
          provided with an English translation.
        </motion.p>

        {/* ── Table ── */}
        <motion.div className={styles.tableWrap} variants={fadeUp}>
          <table className={styles.table}>
            <caption className={styles.srOnly}>
              Audited financial statements of subsidiaries and their availability
            </caption>
            <colgroup>
              <col className={styles.colCompany} />
              <col className={styles.colDocument} />
              <col className={styles.colYear} />
              <col className={styles.colStatus} />
            </colgroup>

            <thead>
              <tr>
                {COLUMNS.map((col) => (
                  <th key={col} scope="col" className={styles.th}>
                    {col}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {STATEMENTS.map((row) => (
                <tr key={row.company} className={styles.row}>
                  <th scope="row" className={`${styles.td} ${styles.company}`} data-label={COLUMNS[0]}>
                    {row.company}
                  </th>
                  <td className={styles.td} data-label={COLUMNS[1]}>
                    {row.document}
                  </td>
                  <td className={styles.td} data-label={COLUMNS[2]}>
                    {row.year}
                  </td>
                  <td className={`${styles.td} ${styles.status}`} data-label={COLUMNS[3]}>
                    {row.href ? (
                      <a
                        href={row.href}
                        className={styles.statusLink}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Download PDF
                      </a>
                    ) : row.statusHref ? (
                      <Link href={row.statusHref} className={styles.statusRedirect}>
                        {row.status}
                      </Link>
                    ) : (
                      row.status
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </motion.div>
    </section>
  );
}