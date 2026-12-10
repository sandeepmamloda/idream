"use client";

import { Fragment, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./GroupStructure.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/* After each animation finishes, GSAP removes the inline styles it added,
   so the section ends up styled only by GroupStructure.module.css. */
const CLEAR = "transform,opacity,visibility";

/* ─── Content — change here ───────────────────────────── */
type Entity = {
  label: string; // small red label, e.g. "PROMOTER"
  name: string;
  meta: string; // grey line under the name
  highlight?: boolean; // blue filled box (the listed company)
};

/* Upar se neeche, ek ke neeche ek */
const ENTITIES: Entity[] = [
  {
    label: "Promoter",
    name: "Northvale Capital Partners Pte. Ltd.",
    meta: "Singapore",
  },
  {
    label: "Listed Company",
    name: "iDream Film Infrastructure Company Limited",
    meta: "India · BSE-listed",
    highlight: true,
  },
];

/* Red pill on the line above the subsidiaries */
const OWNERSHIP = "100% Ownership*";

/* Sabse neeche, saath-saath (side by side) */
const SUBSIDIARIES: Entity[] = [
  {
    label: "Subsidiary",
    name: "ETUNNEL Inc.",
    meta: "Republic of Korea",
  },
  {
    label: "Subsidiary",
    name: "ETUNNEL Technologies Private Limited",
    meta: "India",
  },
];

const FOOTNOTE = "*Ownership percentage subject to confirmation.";

/* Down arrow head at the end of each connector */
function ArrowHead() {
  return (
    <svg
      className={styles.arrowHead}
      width="14"
      height="8"
      viewBox="0 0 14 8"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M1 1L7 7L13 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function GroupStructure() {
  const sectionRef = useRef<HTMLElement>(null);
  const chartRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const section = sectionRef.current;
        const chart = chartRef.current;
        if (!section || !chart) return;

        /* Header: title → gradient line → description */
        gsap
          .timeline({
            scrollTrigger: { trigger: section, start: "top 80%", once: true },
            defaults: { ease: "power3.out" },
          })
          .from(section.querySelector("[data-gs='title']"), {
            y: 30,
            autoAlpha: 0,
            duration: 0.8,
            clearProps: CLEAR,
          })
          .from(
            section.querySelector("[data-gs='line']"),
            { scaleX: 0, duration: 1, ease: "power2.inOut", clearProps: "transform" },
            "-=0.5"
          )
          .from(
            section.querySelector("[data-gs='desc']"),
            { y: 20, autoAlpha: 0, duration: 0.7, clearProps: CLEAR },
            "-=0.6"
          );

        /* Chart: box → line grows down → pill pops → next box … */
        const tl = gsap.timeline({
          scrollTrigger: { trigger: chart, start: "top 75%", once: true },
          defaults: { ease: "power3.out" },
        });

        chart.querySelectorAll<HTMLElement>("[data-gs-step]").forEach((step) => {
          const kind = step.dataset.gsStep;

          if (kind === "box") {
            tl.from(step, { y: 24, autoAlpha: 0, duration: 0.6, clearProps: CLEAR }, "-=0.1");
          } else if (kind === "line") {
            tl.from(step, {
              scaleY: 0,
              transformOrigin: "top center",
              duration: 0.35,
              ease: "power1.inOut",
              clearProps: "transform",
            });
          } else if (kind === "pill") {
            tl.from(step, {
              scale: 0.6,
              autoAlpha: 0,
              duration: 0.45,
              ease: "back.out(2)",
              clearProps: CLEAR,
            });
          }
        });

        tl.from(
          section.querySelector("[data-gs='note']"),
          { y: 12, autoAlpha: 0, duration: 0.6, clearProps: CLEAR },
          "-=0.2"
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="group-structure"
      className={styles.section}
      aria-labelledby="group-structure-title"
    >
      <div className={styles.container}>
        {/* ── Header ── */}
        <div className={styles.header}>
          <h2 id="group-structure-title" className={styles.title} data-gs="title">
            Group Structure
          </h2>
          <span className={styles.gradientLine} data-gs="line" aria-hidden="true" />
          <p className={styles.description} data-gs="desc">
            An overview of our corporate ownership and subsidiary structure.
          </p>
        </div>

        {/* ── Chart ── */}
        <div ref={chartRef} className={styles.chart}>
          {ENTITIES.map((entity, i) => (
            <Fragment key={entity.name}>
              {/* Connector from the previous box */}
              {i > 0 && (
                <div className={styles.connector}>
                  <span className={styles.line} data-gs-step="line" aria-hidden="true" />
                  <ArrowHead />
                </div>
              )}

              {/* Entity box */}
              <div
                className={`${styles.box} ${entity.highlight ? styles.boxHighlight : ""}`}
                data-gs-step="box"
              >
                <span className={styles.boxLabel}>{entity.label}</span>
                <h3 className={styles.boxName}>{entity.name}</h3>
                <span className={styles.boxMeta}>{entity.meta}</span>
              </div>
            </Fragment>
          ))}

          {SUBSIDIARIES.length > 0 && (
            <>
              {/* Connector: line → red pill → line → arrow */}
              <div className={styles.connector}>
                <span className={`${styles.line} ${styles.lineShort}`} data-gs-step="line" aria-hidden="true" />
                <span className={styles.pill} data-gs-step="pill">
                  {OWNERSHIP}
                </span>
                <span className={`${styles.line} ${styles.lineShort}`} data-gs-step="line" aria-hidden="true" />
                <ArrowHead />
              </div>

              {/* Subsidiaries side by side */}
              <div className={styles.boxRow}>
                {SUBSIDIARIES.map((entity) => (
                  <div key={entity.name} className={`${styles.box} ${styles.boxInRow}`} data-gs-step="box">
                    <span className={styles.boxLabel}>{entity.label}</span>
                    <h3 className={styles.boxName}>{entity.name}</h3>
                    <span className={styles.boxMeta}>{entity.meta}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        <p className={styles.footnote} data-gs="note">
          {FOOTNOTE}
        </p>
      </div>
    </section>
  );
}