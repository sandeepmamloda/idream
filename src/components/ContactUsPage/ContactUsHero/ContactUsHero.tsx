"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import styles from "./ContactUsHero.module.css";

/* ─── Types ───────────────────────────────────────────── */
type InfoLine = {
  label: string;
  value: string;
  href?: string;
};

type Person = {
  name: string;
  role?: string;
  lines: InfoLine[];
};

type InfoGroup = {
  heading?: string;
  people: Person[];
};

type PopupId =
  | "designated-officials"
  | "key-managerial-personnel"
  | "investor-grievances"
  | "registrar-transfer-agent";

type Popup = {
  eyebrow: string;
  title: string;
  groups: InfoGroup[];
};

/* ─── Content — change here ───────────────────────────── */
const HERO = {
  eyebrow: "Contact Us",
  heading: "Get in Touch",
  intro:
    "For shareholder queries, investor relations, and grievance redressal, reach our Compliance Officer or our Registrar & Transfer Agent, Bigshare Services Pvt. Ltd.",
  /* Order same as the "Contact information" PDF */
  links: [
    { id: "designated-officials", label: "Designated Officials" },
    { id: "key-managerial-personnel", label: "Key Managerial Personnel" },
    { id: "investor-grievances", label: "Investor Grievances" },
    { id: "registrar-transfer-agent", label: "Registrar & Transfer Agent" },
  ] as { id: PopupId; label: string }[],
};

const COMPANY = "IDream Film Infrastructure Company Limited";

const SANTOSEE: Person = {
  name: "Ms. Santosee Narayan Majhi",
  role: "Company Secretary & Compliance Officer",
  lines: [
    {
      label: "Email",
      value: "companysecretary@idreamfilminfra.in",
      href: "mailto:companysecretary@idreamfilminfra.in",
    },
    { label: "Contact no.", value: "+91 84888 28229", href: "tel:+918488828229" },
  ],
};

/* Pop-up content (from "Contact information" PDF) */
const POPUPS: Record<PopupId, Popup> = {
  /* 1. Contact Information of Designated Officials */
  "designated-officials": {
    eyebrow: "Contact Information",
    title: "Designated Officials",
    groups: [
      {
        people: [
          {
            name: "Mr. Baljit Singh",
            role: "Non-Executive - Non Independent Director",
            lines: [
              {
                label: "Email",
                value: "bsingh@northvalecapital.com",
                href: "mailto:bsingh@northvalecapital.com",
              },
            ],
          },
          SANTOSEE,
        ],
      },
    ],
  },

  /* 2. Contact details of Key Managerial Personnel (KMP) */
  "key-managerial-personnel": {
    eyebrow: "Contact Details",
    title: "Key Managerial Personnel (KMP)",
    groups: [
      {
        people: [
          {
            name: "Mr. Jaswinder Singh",
            role: "Chief Financial Officer",
            lines: [
              {
                label: "Email",
                value: "jsingh@northvalecapital.com",
                href: "mailto:jsingh@northvalecapital.com",
              },
            ],
          },
          SANTOSEE,
        ],
      },
    ],
  },

  /* 3. For Investors' grievances */
  "investor-grievances": {
    eyebrow: "Grievance Redressal",
    title: "For Investors’ Grievances",
    groups: [
      {
        people: [
          {
            name: COMPANY,
            role: "Ms. Santosee Narayan Majhi · Secretarial Department",
            lines: [
              { label: "Phone", value: "+91 84888 28229", href: "tel:+918488828229" },
              {
                label: "Email",
                value: "investor.relations@idreamfilminfra.in",
                href: "mailto:investor.relations@idreamfilminfra.in",
              },
            ],
          },
        ],
      },
    ],
  },

  /* 4. Contact Information - Registrar & Transfer Agent */
  "registrar-transfer-agent": {
    eyebrow: "Contact Information",
    title: "Registrar & Transfer Agent",
    groups: [
      {
        people: [
          {
            name: "Bigshare Services Pvt. Ltd.",
            lines: [
              {
                label: "Address",
                value:
                  "1st Floor, Bharat Tin Works Building, Opp. Vasant Oasis, Makwana Road, Marol, Andheri (East), Mumbai, Maharashtra 400059",
              },
              { label: "Phone", value: "022 - 40430200", href: "tel:+912240430200" },
              { label: "Phone", value: "022 - 62638200", href: "tel:+912262638200" },
              {
                label: "Email",
                value: "info@bigshareonline.com",
                href: "mailto:info@bigshareonline.com",
              },
            ],
          },
        ],
      },
    ],
  },
};

export default function ContactUsHero() {
  const reduce = useReducedMotion();
  const [activeId, setActiveId] = useState<PopupId | null>(null);
  const [mounted, setMounted] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const close = useCallback(() => setActiveId(null), []);

  /* Esc to close, lock page scroll, focus management */
  useEffect(() => {
    if (!activeId) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const trigger = triggerRef.current;
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      trigger?.focus();
    };
  }, [activeId, close]);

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

  const popup = activeId ? POPUPS[activeId] : null;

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
                <li key={link.id} className={styles.linkItem}>
                  <button
                    type="button"
                    className={`${styles.link} ${styles.linkBtn}`}
                    aria-haspopup="dialog"
                    aria-expanded={activeId === link.id}
                    onClick={(e) => {
                      triggerRef.current = e.currentTarget;
                      setActiveId(link.id);
                    }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.nav>
        </div>
      </motion.div>

      {/* ─── Pop-up (rendered in body so no parent transform affects it) ─── */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {popup && activeId && (
              <motion.div
                key="overlay"
                className={styles.overlay}
                onClick={close}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduce ? 0 : 0.2 }}
              >
                <motion.div
                  key={activeId}
                  className={styles.modal}
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="contact-popup-title"
                  onClick={(e) => e.stopPropagation()}
                  initial={{ opacity: 0, y: reduce ? 0 : 24, scale: reduce ? 1 : 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: reduce ? 0 : 16, scale: reduce ? 1 : 0.98 }}
                  transition={{ duration: reduce ? 0 : 0.28, ease: [0.25, 0.1, 0.25, 1] }}
                >
                  <div className={styles.modalHeader}>
                    <div>
                      <span className={styles.modalEyebrow}>{popup.eyebrow}</span>
                      <h2 id="contact-popup-title" className={styles.modalTitle}>
                        {popup.title}
                      </h2>
                    </div>
                    <button
                      ref={closeBtnRef}
                      type="button"
                      className={styles.closeBtn}
                      onClick={close}
                      aria-label="Close"
                    >
                      <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
                        <path
                          d="M5 5l10 10M15 5L5 15"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                        />
                      </svg>
                    </button>
                  </div>

                  <div className={styles.modalBody}>
                    {popup.groups.map((group, gi) => (
                      <div key={gi} className={styles.group}>
                        {group.heading && (
                          <h3 className={styles.groupHeading}>{group.heading}</h3>
                        )}
                        <div className={styles.peopleGrid}>
                          {group.people.map((person, pi) => (
                            <div key={`${person.name}-${pi}`} className={styles.personCard}>
                              <p className={styles.personName}>{person.name}</p>
                              {person.role && (
                                <p className={styles.personRole}>{person.role}</p>
                              )}
                              <dl className={styles.infoList}>
                                {person.lines.map((line, li) => (
                                  <div key={li} className={styles.infoRow}>
                                    <dt className={styles.infoLabel}>{line.label}</dt>
                                    <dd className={styles.infoValue}>
                                      {line.href ? (
                                        <a href={line.href} className={styles.infoLink}>
                                          {line.value}
                                        </a>
                                      ) : (
                                        line.value
                                      )}
                                    </dd>
                                  </div>
                                ))}
                              </dl>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}