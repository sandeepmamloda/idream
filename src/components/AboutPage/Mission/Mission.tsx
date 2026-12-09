"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./Mission.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/* After each animation finishes, GSAP removes the inline styles it added,
   so the section ends up styled only by Mission.module.css. */
const CLEAR = "transform,opacity,visibility";

/* ─── Content — change here ───────────────────────────── */
const TITLE = "Our Focus";

const STATEMENT =
  "The company is focused on opportunities in film, media, entertainment, and allied infrastructure segments. With effect from 24th June, 2026, the Company underwent a change in management pursuant to a Share Purchase Agreement dated 22nd December, 2025, executed between Northvale Capital Partners Pte. Ltd., IDream Film Infrastructure Company Limited, and AHA Holdings Private Limited, followed by an open offer and consequent restructuring of the Board of Directors and Key Managerial Personnel.";

export default function Mission() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const section = sectionRef.current;
        if (!section) return;

        gsap
          .timeline({
            scrollTrigger: { trigger: section, start: "top 80%", once: true },
            defaults: { ease: "power3.out" },
          })
          .from(section.querySelector("[data-mission='title']"), {
            x: -24,
            autoAlpha: 0,
            duration: 0.8,
            clearProps: CLEAR,
          })
          .from(
            section.querySelector("[data-mission='text']"),
            { y: 28, autoAlpha: 0, duration: 0.9, clearProps: CLEAR },
            "-=0.5"
          );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className={styles.missionSection}
      aria-labelledby="mission-title"
    >
      <div className={styles.container}>
        {/* Left: gradient label */}
        <h2 id="mission-title" className={styles.title} data-mission="title">
          <span aria-hidden="true">// </span>
          {TITLE}
        </h2>

        {/* Right: statement */}
        <p className={styles.statement} data-mission="text">
          {STATEMENT}
        </p>
      </div>
    </section>
  );
}