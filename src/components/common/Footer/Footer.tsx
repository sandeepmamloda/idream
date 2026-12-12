"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, Variants } from "framer-motion";
import styles from "./Footer.module.css";

// ================= Animation Variants =================
const containerVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.25, 0.1, 0.25, 1],
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] },
  },
};

// ================= Content =================
const quickLinks = [
  { label: "About Us", href: "/about" },
  { label: "Our Businesses", href: "/our-bussinesses" },
  { label: "Subsidiaries", href: "/subsidiaries" },
  { label: "Board & Management", href: "/management" },
  { label: "Newsroom", href: "/news-room" },
  { label: "Contact Us", href: "/contact-us" },
];

/* Sab links abhi /investors par jaate hain — isliye key me label use hota hai */
const investorLinks = [
  { label: "Financial Results", href: "/investors" },
  { label: "Annual Reports", href: "/investors" },
  { label: "Shareholding Pattern", href: "/investors" },
  { label: "Stock Exchange Disclosures", href: "/investors" },
  { label: "Policies & Disclosures", href: "/investors" },
];

/* popup: true → link page par nahi jata, pop-up kholta hai */
const bottomLinks: { label: string; href: string; popup?: boolean }[] = [
  { label: "Investor Relations", href: "/investors" },
  { label: "Disclaimer", href: "/disclaimer", popup: true },
  { label: "Privacy Policy", href: "/privacy-policy" },
];

const disclaimer = {
  title: "Disclaimer",
  text: "The information on this website is provided for general information only and does not constitute an offer, invitation or solicitation to subscribe for or buy any securities of iDream Film Infrastructure Company Limited. Some statements may be forward-looking. Actual results may differ materially because of risks and uncertainties, including regulatory approvals, market conditions, and integration of acquired businesses. The Company is under no obligation to update forward-looking statements except as required by law. In case of any inconsistency, disclosures filed with BSE Limited prevail.",
};

const contactDetails = {
  email: "info@idreamfilminfra.in",
  phoneDisplay: "+91 84888 28229",
  phoneHref: "tel:+918488828229",
};

/* Har "line" desktop par nayi line mein dikhti hai (design jaisa);
   mobile par text normal wrap hota hai */
const offices = [
  {
    label: "Registered Office:",
    lines: ["A-409, Royal Sands, New Link Road,", "Behind City Mall, Andheri (West),", "Mumbai 400053"],
  },
  {
    label: "Corporate Office:",
    lines: ["45, Basant Lok, 3rd", "Floor, Vasant Vihar, New Delhi 110057"],
  },
];

const grievances = {
  email: "investor.relations@idreamfilminfra.in",
  officerName: "Ms. Santosee Narayan Majhi",
  officerEmail: "companysecretary@idreamfilminfra.in",
  scoresLabel: "SEBI SCORES:",
  scoresUrl: "https://scores.sebi.gov.in",
};

// ================= Sub-components =================
function LinkColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <motion.nav className={styles.linkColumn} variants={fadeUpVariants} aria-label={title}>
      <h4 className={styles.columnTitle}>{title}</h4>
      <ul className={styles.linkList}>
        {links.map((link) => (
          <motion.li
            key={`${link.label}-${link.href}`}
            whileHover={{ x: 4 }}
            transition={{ duration: 0.2 }}
          >
            <Link href={link.href} className={styles.footerLink}>
              {link.label}
            </Link>
          </motion.li>
        ))}
      </ul>
    </motion.nav>
  );
}

function MailIcon() {
  return (
    <svg
      className={styles.cardIcon}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

// ================= Footer =================
export default function Footer() {
  const [showDisclaimer, setShowDisclaimer] = useState(false);
  const [mounted, setMounted] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const closeDisclaimer = useCallback(() => setShowDisclaimer(false), []);

  /* Esc se band, background scroll lock, focus manage */
  useEffect(() => {
    if (!showDisclaimer) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDisclaimer();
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
  }, [showDisclaimer, closeDisclaimer]);

  return (
    <footer className={styles.footer}>
      <motion.div
        className={styles.container}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.2 }}
      >
        {/* TOP SECTION */}
        <div className={styles.top}>
          {/* Brand */}
          <motion.div className={styles.brand} variants={fadeUpVariants}>
            <Link href="/" className={styles.logoWrapper} aria-label="IDREAM home">
              <Image
                src="/images/Flogo.png"
                alt="IDREAM Logo"
                width={279}
                height={72}
                className={styles.logoImg}
              />
            </Link>
            <p className={styles.description}>
              Building infrastructure for creative industries and trusted digital identity.
            </p>
          </motion.div>

          <LinkColumn title="Quick Links" links={quickLinks} />
          <LinkColumn title="For Investors" links={investorLinks} />

          {/* Contact + Investor grievances card */}
          <motion.div className={styles.contactColumn} variants={fadeUpVariants}>
            <h4 className={styles.columnTitle}>Contact</h4>
            <ul className={styles.contactList}>
              <li className={styles.contactItem}>
                <Image src="/icons/email.png" alt="" aria-hidden width={19} height={20} className={styles.contactIcon} />
                <a href={`mailto:${contactDetails.email}`} className={styles.footerLink}>
                  {contactDetails.email}
                </a>
              </li>
              {offices.map((office) => (
                <li key={office.label} className={styles.contactItem}>
                  <Image src="/icons/office.png" alt="" aria-hidden width={19} height={20} className={styles.contactIcon} />
                  <address className={styles.contactText}>
                    <strong className={styles.contactLabel}>{office.label}</strong>{" "}
                    {office.lines.map((line, i) => (
                      <span key={`${office.label}-${i}`} className={styles.addressLine}>
                        {line}
                        {i < office.lines.length - 1 ? " " : null}
                      </span>
                    ))}
                  </address>
                </li>
              ))}
              <li className={styles.contactItem}>
                <Image src="/icons/phone.png" alt="" aria-hidden width={19} height={20} className={styles.contactIcon} />
                <a href={contactDetails.phoneHref} className={styles.footerLink}>
                  {contactDetails.phoneDisplay}
                </a>
              </li>
            </ul>

            <div className={styles.grievanceCard}>
              <h4 className={styles.cardTitle}>Investor Grievances:</h4>
              <a href={`mailto:${grievances.email}`} className={styles.cardEmailRow}>
                <MailIcon />
                <span>{grievances.email}</span>
              </a>

              <h5 className={styles.cardSubTitle}>Compliance Officer:</h5>
              <p className={styles.cardText}>{grievances.officerName}</p>
              <a href={`mailto:${grievances.officerEmail}`} className={styles.cardLink}>
                {grievances.officerEmail}
              </a>
              <p className={styles.cardScores}>
                {grievances.scoresLabel}{" "}
                <a
                  href={grievances.scoresUrl}
                  className={styles.cardScoresLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {grievances.scoresUrl}
                </a>
              </p>
            </div>
          </motion.div>
        </div>

        {/* BOTTOM SECTION */}
        <motion.div className={styles.bottom} variants={fadeUpVariants}>
          <div className={styles.bottomRow}>
            <p className={styles.copyright}>
              &copy; 2026 iDream Film Infrastructure Company Limited. All rights reserved.
            </p>
            <nav className={styles.legalLinks} aria-label="Legal">
              {bottomLinks.map((link) =>
                link.popup ? (
                  <button
                    key={link.label}
                    type="button"
                    className={`${styles.legalLink} ${styles.legalBtn}`}
                    aria-haspopup="dialog"
                    aria-expanded={showDisclaimer}
                    onClick={(e) => {
                      triggerRef.current = e.currentTarget;
                      setShowDisclaimer(true);
                    }}
                  >
                    {link.label}
                  </button>
                ) : (
                  <Link key={link.label} href={link.href} className={styles.legalLink}>
                    {link.label}
                  </Link>
                )
              )}
            </nav>
          </div>
          <p className={styles.bseInfo}>
            Listed on BSE Limited · Scrip Code 504375 · Scrip ID IDREAM · ISIN INE459E01012 · CIN
            L51900MH1981PLC025354
          </p>
        </motion.div>
      </motion.div>

      {/* ── Disclaimer pop-up (body me render, taaki footer ka animation affect na kare) ── */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {showDisclaimer && (
              <motion.div
                key="disclaimer-overlay"
                className={styles.modalOverlay}
                onClick={closeDisclaimer}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <motion.div
                  className={styles.modal}
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="footer-disclaimer-title"
                  onClick={(e) => e.stopPropagation()}
                  initial={{ opacity: 0, y: 24, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 16, scale: 0.98 }}
                  transition={{ duration: 0.28, ease: [0.25, 0.1, 0.25, 1] }}
                >
                  <div className={styles.modalHeader}>
                    <h2 id="footer-disclaimer-title" className={styles.modalTitle}>
                      {disclaimer.title}
                    </h2>
                    <button
                      ref={closeBtnRef}
                      type="button"
                      className={styles.modalClose}
                      onClick={closeDisclaimer}
                      aria-label="Close"
                    >
                      <CloseIcon />
                    </button>
                  </div>
                  <div className={styles.modalBody}>
                    <p className={styles.modalText}>{disclaimer.text}</p>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </footer>
  );
}