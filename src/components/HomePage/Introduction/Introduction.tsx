"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./Introduction.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/* After each animation finishes, GSAP removes the inline styles it added,
   so the section ends up styled only by Introduction.module.css. */
const CLEAR = "transform,opacity,visibility";

export default function Introduction() {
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
          // 1. Heading rises out of its mask
          .from(section.querySelector("[data-intro='word']"), {
            yPercent: 110,
            duration: 0.9,
            ease: "power4.out",
            clearProps: "transform",
          })
          // 2. Gradient line draws left → right
          .from(
            section.querySelector("[data-intro='line']"),
            {
              scaleX: 0,
              duration: 1.1,
              ease: "power2.inOut",
              clearProps: "transform",
            },
            "-=0.5"
          )
          // 3. Paragraphs fade up, one after the other
          .from(
            section.querySelectorAll("[data-intro='para']"),
            {
              y: 28,
              autoAlpha: 0,
              duration: 0.9,
              stagger: 0.2,
              clearProps: CLEAR,
            },
            "-=0.8"
          );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="introduction"
      className={styles.section}
      aria-labelledby="introduction-heading"
    >
      <div className={styles.container}>
        <div className={styles.headingWrap}>
          <h2 id="introduction-heading" className={styles.heading}>
            <span className={styles.headingMask}>
              <span className={styles.headingWord} data-intro="word">
                Introduction
              </span>
            </span>
          </h2>
          <span className={styles.underline} data-intro="line" aria-hidden="true" />
        </div>

        <div className={styles.body}>
          <p className={`${styles.para} ${styles.paraLeft}`} data-intro="para">
            iDream Film Infrastructure Company Limited (formerly Softbpo Global
            Services Limited) is a public company listed on BSE Limited (Scrip
            Code: 504375 <span className={styles.sep}>|</span> Scrip ID: IDREAM{" "}
            <span className={styles.sep}>|</span> ISIN: INE459E01012).
            Incorporated on 3&nbsp;October&nbsp;1981, the Company is promoted by
            Northvale Capital Partners Pte. Ltd., Singapore, a cross-border
            investment holding group.
          </p>

          <p className={`${styles.para} ${styles.paraRight}`} data-intro="para">
            With the acquisition of ETUNNEL Inc., Seoul, Republic of Korea, the
            Company has extended its business into biometric authentication and
            cyber-security solutions for governments and enterprises. The
            Company proposes to set up Etunnel Technologies Private Limited, a
            wholly owned Indian subsidiary, to manufacture, deploy and support
            these solutions in India.
          </p>
        </div>
      </div>
    </section>
  );
}