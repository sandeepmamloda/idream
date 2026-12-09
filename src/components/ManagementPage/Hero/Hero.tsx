import React from "react";
import styles from "./Hero.module.css";

const stats = [
  { value: "5", label: "Directors" },
  { value: "2", label: "Independent Directors" },
  { value: "3", label: "Key Managerial Personnel" },
];

export default function Hero() {
  return (
    <section className={styles.heroSection} aria-labelledby="board-hero-heading">
      {/* Content Frame */}
      <div className={styles.contentBox}>
        <span className={styles.tagline}>Board of Directors</span>
        <h1 id="board-hero-heading" className={styles.heading}>
          Board of Directors
        </h1>
        <p className={styles.description}>
          The Board of Directors of iDream Film Infrastructure Company Limited provides strategic direction, effective oversight, and robust governance to steer the Company's long-term vision and transformation initiatives.
        </p>
      </div>

      {/* Stats: number centred over its label; cards sit left / centre / right */}
      <dl className={styles.statsContainer}>
        {stats.map((stat) => (
          <div key={stat.label} className={styles.statCard}>
            <dt className={styles.statLabel}>{stat.label}</dt>
            <dd className={styles.statValue}>{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}