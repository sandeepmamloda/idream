"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import styles from "./NewsInsights.module.css";

/* ─── Content ─────────────────────────────────────────── */
const ARTICLES = [
  {
    category: "Company Background",
    title: "iDream’s roots in film production",
    text: "iDream began in film and media infrastructure, providing production facilities and equipment through a leasing model. That heritage is the starting point for its shift into biometric identity.",
    image: "/images/news-room/company-background.jpg",
    imageAlt: "Film crew working on a production set",
  },
  {
    category: "Technology Explainer",
    title: "How multimodal biometrics works",
    text: "ETUNNEL’s P2N2 engine brings face, vein, iris and fingerprint recognition together. Instead of relying on one type of biometric signal, the engine can combine several.",
    image: "/images/news-room/technology-explainer.jpg",
    imageAlt: "Biometric smart lock on a wooden door",
  },
  {
    category: "Product Spotlight",
    title: "Biometrics beyond the door",
    text: "Biometrics can secure more than a building entrance. ETUNNEL’s product range spans smart locks, devices for secure computer sign-in and biometric ID cards.",
    image: "/images/news-room/product-spotlight.jpg",
    imageAlt: "Biometric ID smart card with fingerprint sensor",
  },
];

export default function NewsInsights() {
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
    <section
      id="news-insights"
      className={styles.section}
      aria-labelledby="news-insights-heading"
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
            The Stories Behind the News
          </motion.span>
          <motion.h2
            id="news-insights-heading"
            className={styles.heading}
            variants={fadeUp}
          >
            News &amp; insights
          </motion.h2>
          <motion.p className={styles.description} variants={fadeUp}>
            Explore iDream’s film heritage and get to know the technology
            behind ETUNNEL.
          </motion.p>
        </motion.header>

        <motion.div
          className={styles.cards}
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          {ARTICLES.map((article) => (
            <motion.article
              key={article.title}
              className={styles.card}
              variants={fadeUp}
            >
              <div className={styles.imageWrap}>
                <Image
                  src={article.image}
                  alt={article.imageAlt}
                  fill
                  className={styles.image}
                  sizes="(max-width: 600px) 100vw, (max-width: 900px) 40vw, 30vw"
                />
              </div>

              <div className={styles.body}>
                <span className={styles.category}>{article.category}</span>
                <h3 className={styles.cardTitle}>{article.title}</h3>
                <p className={styles.cardText}>{article.text}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}