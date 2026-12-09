"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./ContactCta.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/* After each animation finishes, GSAP removes the inline styles it added,
   so the section ends up styled only by ContactCta.module.css. */
const CLEAR = "transform,opacity,visibility";

/* ─── Content — change here ───────────────────────────── */
const EYEBROW = "Contact Us";
const HEADING = "Questions for the Company or our Compliance Officer?";
const CTA = { label: "Investor Relations", href: "/investors" };

export default function ContactCta() {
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
          // 1. Eyebrow
          .from(section.querySelector("[data-cta='eyebrow']"), {
            y: 20,
            autoAlpha: 0,
            duration: 0.7,
            clearProps: CLEAR,
          })
          // 2. Heading words rise out of their masks
          .from(
            section.querySelectorAll("[data-cta-word]"),
            {
              yPercent: 110,
              duration: 0.9,
              stagger: 0.04,
              ease: "power4.out",
              clearProps: "transform",
            },
            "-=0.4"
          )
          // 3. Gradient line grows out from the centre
          .from(
            section.querySelector("[data-cta='line']"),
            {
              scaleX: 0,
              duration: 1.1,
              ease: "power2.inOut",
              clearProps: "transform",
            },
            "-=0.6"
          )
          // 4. Button pops in (CSS transition off while GSAP moves it)
          .set(section.querySelector("[data-cta='btn']"), { transition: "none" })
          .from(
            section.querySelector("[data-cta='btn']"),
            {
              y: 20,
              scale: 0.96,
              autoAlpha: 0,
              duration: 0.7,
              ease: "back.out(1.6)",
              clearProps: "transform,opacity,visibility,transition",
            },
            "-=0.6"
          );
      });
    },
    { scope: sectionRef }
  );

  const words = HEADING.split(" ");

  return (
    <section
      ref={sectionRef}
      id="contact"
      className={styles.section}
      aria-labelledby="contact-cta-heading"
    >
      <div className={styles.container}>
        <div className={styles.inner}>
          <span className={styles.eyebrow} data-cta="eyebrow">
            {EYEBROW}
          </span>

          <h2 id="contact-cta-heading" className={styles.heading} aria-label={HEADING}>
            {words.map((word, i) => (
              <span key={`${word}-${i}`} aria-hidden="true">
                <span className={styles.wordMask}>
                  <span className={styles.word} data-cta-word>
                    {word}
                  </span>
                </span>
                {i < words.length - 1 ? " " : null}
              </span>
            ))}
          </h2>

          <span className={styles.underline} data-cta="line" aria-hidden="true" />

          <Link href={CTA.href} className={styles.btn} data-cta="btn">
            {CTA.label}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 29 29"
              fill="none"
              className={styles.arrowIcon}
              aria-hidden="true"
              focusable="false"
            >
              <path
                d="M7.90792 6.77812H21.4642V20.3343M20.5227 7.71952L6.77823 21.464"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}