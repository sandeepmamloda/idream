"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import styles from "./GroupCompanies.module.css";

/* ─── Content — change here ───────────────────────────── */

/* Left: dark company card */
const COMPANY = {
  badge: "Wholly Owned",
  name: "ETUNNEL Inc.",
  description:
    "Wholly owned subsidiary of the Company with effect from 21st May 2026. Business: biometric authentication (fingerprint smart card, finger vein) and cyber security software (Biometric PC Log-on, DocStory).",
  metaLabel: "Headquarters",
  address:
    "ETUNNEL Inc. Room 1606, Building A, Songpa Tera Tower 2, 201, Songpa-daero, Songpa-gu, Seoul 05854, Republic of Korea Postal Code : 05854",
  website: "www.etunnel.net",
  email: "sales@etunnel.net",
};

/* Second: dummy copy of the first card — same content for now, change the values when ready */
const DUMMY_COMPANY = {
  badge: "Wholly Owned",
  name: "Etunnel Technologies Private Limited",
  description:
    "Wholly owned subsidiary of the Company incorporated on 9th December 2026 under the Companies Act, 2013. Business: biometric authentication (fingerprint smart card, finger vein) and cyber security software (Biometric PC Log-on, DocStory).",
  metaLabel: "Regestered office",
  address:
    "45, Basant Lok, 3rd Floor, Vasant Vihar, New Delhi 110057",
  // website: "www.etunnel.net",
  email: "etunnel@northvalecapital.com",
  rows: [
    { label: "Country of incorporation", value: "India" },
    { label: "Relationship", value: "Wholly Owned Subsidiary" },
  ],
};

/* Right: acquisition card */
const ACQUISITION = {
  label: "Strategic Acquisition",
  title: "How the acquisition was made",
  stake: { value: "100%", caption: "Issued share capital of ETUNNEL Inc." },
  consideration: { value: "Share Swap", caption: "Consideration other than cash" },
  note: "The Company acquired 100% of the issued share capital of ETUNNEL Inc. through a share swap, issuing equity shares on a preferential basis to ETUNNEL shareholders in exchange for their ETUNNEL shares.",
  milestonesLabel: "Regulatory milestones",
  milestones: [
    {
      date: "27th January 2026",
      title: "Shareholders’ Approval",
      text: "1. Approved at the Extraordinary General Meeting (EGM).",
    },
    {
      date: "08th May 2026",
      title: "BSE In-principle Approval",
      text: "2. In-principle approval received from BSE Limited.",
    },
    {
      date: "Status to be confirmed",
      title: "RBI & FEMA Reporting",
      text: "3. Form FC-GPR reporting through the Company's Authorised Dealer bank.",
    },
  ],
};

/* Bottom: corporate information card */
const CORPORATE_INFO = {
  name: "ETUNNEL Inc.",
  subtitle: "Corporate Information",
  rows: [
    { label: "Country of incorporation", value: "Republic of Korea" },
    // { label: "Ownership", value: "[100%]" },
    { label: "Relationship", value: "Wholly Owned Subsidiary" },
    // { label: "Material subsidiary", value: "Yes" },
  ],
  policy: {
    // label: "Material Subsidiary Policy",
    // href: "#", 
  },
};

/* Bottom right: proposed entity card */
const PROPOSED_ENTITY = {
  badge: "Approved",
  name: "ETUNNEL Technologies Private Limited",
  description:
    "ETUNNEL Technologies Private Limited is a wholly owned subsidiary incorporated on 9th December 2026.",
  statusLabel: "Entity status",
  statusValue: "Approved",
};

/* ↗ arrow for the policy link */
function ArrowUpRight() {
  return (
    <svg
      className={styles.policyArrow}
      width="18"
      height="18"
      viewBox="0 0 29 29"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M7.90792 6.77812H21.4642V20.3343M20.5227 7.71952L6.77823 21.464"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ⇄ icon for "Share Swap" */
function SwapIcon() {
  return (
    <svg
      className={styles.swapIcon}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M2.5 5.5H13M13 5.5L10.5 3M13 5.5L10.5 8M13.5 10.5H3M3 10.5L5.5 8M3 10.5L5.5 13"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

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
            COMPANY PROFILES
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
          {/* ── Left: ETUNNEL company card ── */}
          <motion.article className={`${styles.card} ${styles.cardDark}`} variants={fadeUp}>
            <span className={styles.badge}>{COMPANY.badge}</span>
            <h3 className={styles.name}>{COMPANY.name}</h3>
            <p className={styles.description}>{COMPANY.description}</p>

            <dl className={styles.meta}>
              <dt className={styles.metaLabel}>{COMPANY.metaLabel}</dt>
              <dd className={styles.metaValue}>
                <address className={styles.address}>
                  <span>{COMPANY.address}</span>
                  <span>
                    <b>Website:</b>{" "}
                    <a
                      href={`https://${COMPANY.website}`}
                      className={styles.metaLink}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {COMPANY.website}
                    </a>
                  </span>
                  <span>
                    <b>Email:</b>{" "}
                    <a href={`mailto:${COMPANY.email}`} className={styles.metaLink}>
                      {COMPANY.email}
                    </a>
                  </span>
                  {CORPORATE_INFO.rows.map((row) => (
                    <span key={row.label}>
                      <b>{row.label}:</b> {row.value}
                    </span>
                  ))}
                </address>
              </dd>
            </dl>
          </motion.article>

          {/* ── Second: dummy copy of the first card ── */}
          <motion.article className={`${styles.card} ${styles.cardDark}`} variants={fadeUp}>
            <span className={styles.badge}>{DUMMY_COMPANY.badge}</span>
            <h3 className={styles.name}>{DUMMY_COMPANY.name}</h3>
            <p className={styles.description}>{DUMMY_COMPANY.description}</p>

            <dl className={styles.meta}>
              <dt className={styles.metaLabel}>{DUMMY_COMPANY.metaLabel}</dt>
              <dd className={styles.metaValue}>
                <address className={styles.address}>
                  <span>{DUMMY_COMPANY.address}</span>
                  <span>
                    <b>Email:</b>{" "}
                    <a href={`mailto:${DUMMY_COMPANY.email}`} className={styles.metaLink}>
                      {DUMMY_COMPANY.email}
                    </a>
                  </span>
                  {DUMMY_COMPANY.rows.map((row) => (
                    <span key={row.label}>
                      <b>{row.label}:</b> {row.value}
                    </span>
                  ))}
                </address>
              </dd>
            </dl>
          </motion.article>

          {/* ── Right: how the acquisition was made ── */}
          {/* <motion.article
            className={`${styles.card} ${styles.cardLight} ${styles.cardAcquisition}`}
            variants={fadeUp}
          >
            <span className={styles.acqLabel}>{ACQUISITION.label}</span>
            <h3 className={styles.acqTitle}>{ACQUISITION.title}</h3>

            <div className={styles.stats}>
              <div className={`${styles.stat} ${styles.statBox}`}>
                <span className={styles.statValue}>{ACQUISITION.stake.value}</span>
                <span className={styles.statCaption}>{ACQUISITION.stake.caption}</span>
              </div>
              <div className={styles.stat}>
                <SwapIcon />
                <span className={`${styles.statValue} ${styles.statValueSmall}`}>
                  {ACQUISITION.consideration.value}
                </span>
                <span className={styles.statCaption}>{ACQUISITION.consideration.caption}</span>
              </div>
            </div>

            <p className={styles.acqNote}>{ACQUISITION.note}</p>

            <div className={styles.milestones}>
              <h4 className={styles.acqLabel}>{ACQUISITION.milestonesLabel}</h4>

              <ol className={styles.timeline}>
                {ACQUISITION.milestones.map((m) => (
                  <li key={m.title} className={styles.milestone}>
                    <span className={styles.milestoneDate}>{m.date}</span>
                    <span className={styles.milestoneTitle}>{m.title}</span>
                    <span className={styles.milestoneText}>{m.text}</span>
                  </li>
                ))}
              </ol>
            </div>
          </motion.article> */}
        </motion.div>
      </div>
    </section>
  );
}