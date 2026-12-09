"use client";

import { Instrument_Serif } from "next/font/google";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import styles from "./NewsRoomHero.module.css";

// Same serif as the "Our Businesses" and "Subsidiaries" page titles
const displaySerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

/* Static topic labels shown under the intro text (not links) */
const TOPICS = ["News & insights", "Press releases", "Media enquiries"];

export default function NewsroomHero() {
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

  return (
    <section className={styles.section} aria-labelledby="newsroom-heading">
      <div className={styles.container}>
        <motion.div
          className={styles.intro}
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          <div className={styles.introLeft}>
            <motion.span className={styles.eyebrow} variants={fadeUp}>
              MEDIA CENTRE
            </motion.span>
            <motion.h1
              id="newsroom-heading"
              className={`${styles.pageTitle} ${displaySerif.className}`}
              variants={fadeUp}
            >
              Newsroom
            </motion.h1>
          </div>

          <div className={styles.introRight}>
            <motion.p className={styles.introText} variants={fadeUp}>
              Company news, technology insights and official press releases from iDream Film
              Infrastructure Company Limited.
            </motion.p>

            {/* Plain text — no navigation */}
            <motion.p className={styles.topics} variants={fadeUp}>
              {TOPICS.map((topic, i) => (
                <span key={topic} className={styles.topicGroup}>
                  <span className={styles.topic}>{topic}</span>
                  {i < TOPICS.length - 1 && (
                    <span className={styles.topicDivider} aria-hidden="true">
                      /
                    </span>
                  )}
                </span>
              ))}
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}