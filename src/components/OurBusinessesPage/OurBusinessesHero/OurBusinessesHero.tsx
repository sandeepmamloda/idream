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
    eyebrow: "SEGMENT 1",
    title: "Film Infrastructure",
    description:
      "iDream's business interests span film and entertainment infrastructure, covering film production, distribution, exhibition, digital content and studio operations. Its broader business scope also extends to amusement parks, theatres and entertainment facilities. The Film Infrastructure segment is currently under development, as the Company explores opportunities across these diverse business areas.",
    points: [
      "Film production, distribution and exhibition",
      "Digital content and studio operations",
      "Amusement parks, theatres and entertainment facilities"
    ],
    image: "/images/our-bussinesses/film-infrastructure.jpg",
    imageAlt: "Film crew working on a production set",
  },
  {
    id: "technology-security",
    theme: "dark" as const,
    eyebrow: "TECHNOLOGY BUSINESS",
    title: "Technology & Security Solutions (through ETUNNEL Inc.)",
    description:
      `Through its wholly owned subsidiaries, ETUNNEL Inc., based in Seoul, South Korea, and ETUNNEL Technologies Private Limited, based in New Delhi, India, iDream has expanded its presence in biometric authentication and digital security solutions. The subsidiaries focus on developing and supplying comprehensive “Total Security Solutions” encompassing both physical and cyber security.`,
    points: [
      "Finger vein authentication devices and card readers",
      "Biometric login solutions and DocStory",
      "Fingerprint-enabled smart ID cards",
      "Multimodal identity verificationsystems"
    ],
    image: "/images/our-bussinesses/technology-and-security-solutions.jpg",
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
                BUSINESS SEGMENTS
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
                The Company operates in two segments: Film Infrastructure, which is under development, and Technology & Security Solutions, through its wholly owned subsidiaries ETUNNEL Inc., Republic of Korea, and eTunnel Technologies Private Limited, India.
              </motion.p>

              <motion.nav
                className={styles.jumpLinks}
                aria-label="Business segments"
                variants={fadeUp}
              >
                <span className={styles.jumpLink}>
                  Film Infrastructure
                </span>
                <span className={styles.jumpDivider} aria-hidden="true">
                   / 
                </span>
                <span className={styles.jumpLink}>
                   Technology & Security Solutions
                </span>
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
                Film Infrastructure and Technology & Security Solutions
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