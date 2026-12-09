"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import styles from "./BoardOfDirectors.module.css";

/* ─── Content — change here ───────────────────────────── */
const INTRO =
  "Pursuant to the Share Purchase Agreement dated 22 December 2025 executed amongst Northvale Capital Partners Pte. Ltd., IDream Film Infrastructure Company Limited and AHA Holdings Private Limited, and pursuant to the successful completion of the open offer and consequent change in management and control, the Board of Directors was reconstituted with effect from 24 June 2026. The reconstituted Board comprises a balanced mix of Non-Executive Directors and Independent Directors possessing diverse expertise across corporate governance, strategic management, finance, business leadership, regulatory compliance, and entrepreneurship. The Board remains committed to upholding the highest standards of corporate governance, transparency, accountability, and ethical conduct in accordance with the provisions of the Companies Act, 2013 and the SEBI (Listing Obligations and Disclosure Requirements) Regulations, 2015.";

const SUBHEADING = "Current Composition of the Board";

type Director = {
  initials: string;
  avatarColor: string;
  name: string;
  din: string;
  role: string;
  badge: "NON - INDEPENDENT" | "INDEPENDENT";
  bio: string;
};

/* The first director gets the wide card; the rest share the grid evenly */
const DIRECTORS: Director[] = [
  {
    initials: "BS",
    avatarColor: "#c21f1f",
    name: "Mr. Baljit Singh",
    din: "00711152",
    role: "Non-Executive, Non-Independent Director",
    badge: "NON - INDEPENDENT",
    bio: "Mr. Baljit Singh is Chairman and Chief Executive Officer of Northvale Capital Partners Pte. Ltd., Singapore, the Company’s promoter, and an alumnus of the National Defense Academy. He is an accomplished entrepreneur with over twenty-six years of experience in leading and managing businesses across India, Singapore, Australia, the Philippines, and the Middle East. He possesses extensive expertise in business operations, strategic growth, and corporate leadership, supported by a strong international network spanning North America, the Middle East, and Asia. He currently serves as Chairman and Director on the boards of various public companies and charitable organizations. Other directorships / positions: Chairman and Director, Norfolk Technology Services Limited; Chairman, VSE Stock Services Limited; Director, Integra Switchgear Limited; Chairman & CEO, Northvale Capital Partners Pte. Ltd.",
  },
  {
    initials: "HS",
    avatarColor: "#8b1cf0",
    name: "Ms. Honey Baljit Singh",
    din: "02589597",
    role: "Non-Executive, Non Independent Director",
    badge: "NON - INDEPENDENT",
    bio: "Ms. Honey Baljit Singh possesses significant experience in digital marketing, sales, and entrepreneurial leadership. She brings strong communication skills and strategic acumen in guiding organizations towards achieving their present and future objectives. She plays a pivotal role in maintaining effective communication with regulatory authorities and government agencies.",
  },
  {
    initials: "UH",
    avatarColor: "#0f9668",
    name: "Ms. Upveen Harpal",
    din: "06800217",
    role: "Non-Executive, Non-Independent Director",
    badge: "NON - INDEPENDENT",
    bio: "Ms. Upveen Harpal has more than ten years of experience in senior management roles, with expertise in policy formulation, resource management, risk management, and corporate governance. She has demonstrated capabilities in developing strategic goals, business plans, and organisational policies. Her analytical approach and attention to detail enable effective identification and resolution of operational and governance issues.",
  },
  {
    initials: "RS",
    avatarColor: "#e5097f",
    name: "Mr. Ross William Brierty",
    din: "10911462",
    role: "Independent Director",
    badge: "INDEPENDENT",
    bio: "Mr. Ross William Brierty is an accomplished business leader, entrepreneur, and senior executive with over twenty-five years of experience in corporate management, strategic leadership, financial governance, international business development, sustainability consulting, infrastructure project execution, and regulatory compliance. He holds office for a term of five consecutive years with effect from 24 June 2026.",
  },
  {
    initials: "PB",
    avatarColor: "#9b0fd9",
    name: "Ms. Prerana S. Bokil",
    din: "10272554",
    role: "Independent Director",
    badge: "INDEPENDENT",
    bio: "Ms. Prerana S. Bokil is a qualified Company Secretary with over a decade of experience in corporate, legal, and secretarial compliances. She also serves as an Independent Director on the boards of various listed entities. She possesses extensive experience in corporate governance, corporate restructuring, regulatory compliance, and strategic advisory matters, thereby contributing valuable insights towards strengthening the Company’s governance framework and decision-making processes. She holds office for a term of five consecutive years with effect from 24 June 2026.",
  },
];

export default function BoardOfDirectors() {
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
    hidden: { opacity: 0, y: reduce ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0.3 : 0.6, ease: [0.25, 0.1, 0.25, 1] },
    },
  };

  const viewport = { once: true, amount: 0.15 };

  return (
    <section
      id="board-of-directors"
      className={styles.section}
      aria-labelledby="board-of-directors-heading"
    >
      <div className={styles.container}>
        {/* ── Header ── */}
        <motion.header
          className={styles.header}
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <motion.span className={styles.eyebrow} variants={fadeUp}>
            Board of Directors
          </motion.span>
          <motion.h2
            id="board-of-directors-heading"
            className={styles.heading}
            variants={fadeUp}
          >
            Board of Directors
          </motion.h2>
          <motion.p className={styles.description} variants={fadeUp}>
            {INTRO}
          </motion.p>
        </motion.header>

        {/* ── Directors ── */}
        <div className={styles.board}>
          <h3 className={styles.subheading}>{SUBHEADING}</h3>

          <motion.ul
            className={styles.grid}
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            {DIRECTORS.map((d, i) => (
              <motion.li
                key={d.din}
                className={`${styles.card} ${i === 0 ? styles.cardWide : ""}`}
                variants={fadeUp}
              >
                <div className={styles.cardTop}>
                  <span
                    className={styles.avatar}
                    style={{ backgroundColor: d.avatarColor }}
                    aria-hidden="true"
                  >
                    {d.initials}
                  </span>
                  <span
                    className={`${styles.badge} ${
                      d.badge === "INDEPENDENT" ? styles.badgeIndependent : ""
                    }`}
                  >
                    {d.badge}
                  </span>
                </div>

                <h4 className={styles.name}>
                  {d.name} <span className={styles.din}>(DIN: {d.din})</span>
                </h4>
                <p className={styles.role}>{d.role}</p>
                <p className={styles.bio}>{d.bio}</p>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}