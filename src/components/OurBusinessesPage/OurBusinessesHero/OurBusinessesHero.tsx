"use client";

import Image from "next/image";
import Link from "next/link";
import { Instrument_Serif } from "next/font/google";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import styles from "./OurBusinessesHero.module.css";

// Serif display font for the big "Our Businesses" heading
const displaySerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

/* ─── Content ─────────────────────────────────────────── */
const BUSINESSES = [
  {
    id: "film-infrastructure",
    theme: "light" as const,
    eyebrow: "Heritage Business",
    title: "Film Infrastructure",
    description:
      "iDream’s film and media business has its roots in Mumbai, where it provided production facilities and equipment through a leasing model.",
    points: [
      "Sound stages and equipment rental",
      "Editing suites and technical support",
    ],
    image: "/images/business-film.jpg",
    imageAlt: "Film crew working on a production set",
  },
  {
    id: "technology-security",
    theme: "dark" as const,
    eyebrow: "Technology Business",
    title: "Technology & Security Solutions (ETUNNEL)",
    description:
      "ETUNNEL develops biometric identity and access solutions powered by P2N2, its proprietary AI engine that combines multiple biometric signals.",
    points: [
      "Physical and digital access",
      "Biometric credentials and technology licensing",
    ],
    image: "/images/business-etunnel.jpg",
    imageAlt: "Glowing digital fingerprint on a fingertip",
  },
];

export default function BusinessOverview() {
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

  const viewport = { once: false, amount: 0.15 };

  return (
    <section className={styles.section} aria-labelledby="our-businesses-heading">
      {/* ── Page intro (white band) ── */}
      <div className={styles.introBand}>
        <div className={styles.container}>
          <motion.div
            className={styles.intro}
            variants={stagger}
            initial="hidden"
            animate="visible"
          >
            <div className={styles.introLeft}>
              <motion.span className={styles.eyebrow} variants={fadeUp}>
                Business Segments
              </motion.span>
              <motion.h1
                id="our-businesses-heading"
                className={`${styles.pageTitle} ${displaySerif.className}`}
                variants={fadeUp}
              >
                Our Businesses
              </motion.h1>
            </div>

            <div className={styles.introRight}>
              <motion.p className={styles.introText} variants={fadeUp}>
                iDream’s roots are in film and media infrastructure. Today,
                ETUNNEL brings biometric identity and security technology to
                the business.
              </motion.p>

              <motion.nav
                className={styles.jumpLinks}
                aria-label="Business segments"
                variants={fadeUp}
              >
                <Link href="#film-infrastructure" className={styles.jumpLink}>
                  Film Infrastructure
                </Link>
                <span className={styles.jumpDivider} aria-hidden="true">
                  /
                </span>
                <Link href="#technology-security" className={styles.jumpLink}>
                  Technology &amp; Security Solutions
                </Link>
              </motion.nav>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Segments (beige band) ── */}
      <div className={styles.segmentsBand}>
        <div className={styles.container}>
          <div className={styles.segments}>
            <motion.div
              className={styles.segmentsHead}
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
            >
              <motion.span className={styles.eyebrow} variants={fadeUp}>
                Our Business Segments
              </motion.span>
              <motion.h2 className={styles.segmentsHeading} variants={fadeUp}>
                Film infrastructure and biometric security
              </motion.h2>
            </motion.div>

            <motion.div
              className={styles.cards}
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
            >
              {BUSINESSES.map((biz) => (
                <motion.article
                  key={biz.id}
                  id={biz.id}
                  className={`${styles.card} ${
                    biz.theme === "dark" ? styles.cardDark : styles.cardLight
                  }`}
                  variants={fadeUp}
                >
                  <div className={styles.imageWrap}>
                    <Image
                      src={biz.image}
                      alt={biz.imageAlt}
                      fill
                      className={styles.image}
                      sizes="(max-width: 900px) 100vw, 50vw"
                    />
                  </div>

                  <div className={styles.body}>
                    <span className={styles.cardEyebrow}>{biz.eyebrow}</span>
                    <h3 className={styles.cardTitle}>{biz.title}</h3>
                    <p className={styles.cardText}>{biz.description}</p>

                    <ul className={styles.points}>
                      {biz.points.map((point) => (
                        <li key={point} className={styles.point}>
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}