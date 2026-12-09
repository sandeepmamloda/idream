"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./NameChange.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/* After each animation finishes, GSAP removes the inline styles it added,
   so the section ends up styled only by NameChange.module.css. */
const CLEAR = "transform,opacity,visibility";

/* ─── Content — change here ───────────────────────────── */
const TITLE = "Old and New Name";

const NAMES = [
  { label: "New name:", value: "iDream Film Infrastructure Company Limited", tone: "new" },
  { label: "Former name:", value: "Softbpo Global Services Limited", tone: "old" },
] as const;

/* Small "+" mark at the top of each card */
function PlusMark() {
  return (
    <svg
      className={styles.plus}
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M6 0.5V11.5M0.5 6H11.5" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export default function NameChange() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const section = sectionRef.current;
        if (!section) return;

        gsap.from(section.querySelector("[data-nc='title']"), {
          x: -24,
          autoAlpha: 0,
          duration: 0.8,
          ease: "power3.out",
          clearProps: CLEAR,
          scrollTrigger: { trigger: section, start: "top 80%", once: true },
        });

        const grid = section.querySelector("[data-nc='grid']");
        if (grid) {
          gsap.from(grid.querySelectorAll("[data-nc='card']"), {
            y: 40,
            autoAlpha: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: CLEAR,
            scrollTrigger: { trigger: grid, start: "top 85%", once: true },
          });
        }
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="name-change"
      className={styles.section}
      aria-labelledby="name-change-title"
    >
      <div className={styles.container}>
        <h2 id="name-change-title" className={styles.title} data-nc="title">
          <span aria-hidden="true">//&nbsp; </span>
          {TITLE}
        </h2>

        <dl className={styles.grid} data-nc="grid">
          {NAMES.map((item) => (
            <div
              key={item.label}
              className={`${styles.card} ${item.tone === "new" ? styles.cardNew : styles.cardOld}`}
              data-nc="card"
            >
              <PlusMark />
              <dt className={styles.cardTitle}>{item.label}</dt>
              <dd className={styles.cardText}>{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}