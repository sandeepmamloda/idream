"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./ContactDetails.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/* After each animation finishes, GSAP removes the inline styles it added,
   so the section ends up styled only by ContactDetails.module.css. */
const CLEAR = "transform,opacity,visibility";

/* ─── Content — change here ───────────────────────────── */
const TITLE = "Contact Details";

const REGISTERED_ADDRESS =
  "A - 409, Royal Sands, New Link Road, Behind City Mall, Andheri (West), Mumbai, Maharashtra 400053, India";

const CORPORATE_ADDRESS = "45, Basant Lok, 3rd Floor, Vasant Vihar, New Delhi 110057, India";

const CONTACT = {
  email: "info@idreamfilminfra.in",
  tel: "+91 84888 28229",
  web: "www.idreamfilminfra.in",
};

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

export default function sContactDetails() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const section = sectionRef.current;
        if (!section) return;

        gsap.from(section.querySelector("[data-cd='title']"), {
          x: -24,
          autoAlpha: 0,
          duration: 0.8,
          ease: "power3.out",
          clearProps: CLEAR,
          scrollTrigger: { trigger: section, start: "top 80%", once: true },
        });

        const grid = section.querySelector("[data-cd='grid']");
        if (grid) {
          gsap.from(grid.querySelectorAll("[data-cd='card']"), {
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
      id="contact-details"
      className={styles.section}
      aria-labelledby="contact-details-title"
    >
      <div className={styles.container}>
        <h2 id="contact-details-title" className={styles.title} data-cd="title">
          <span aria-hidden="true">// </span>
          {TITLE}
        </h2>

        <div className={styles.grid} data-cd="grid">
          {/* Registered office */}
          <div className={styles.card} data-cd="card">
            <PlusMark />
            <h3 className={styles.cardTitle}>Registered Office:</h3>
            <address className={styles.cardText}>{REGISTERED_ADDRESS}</address>
          </div>

          {/* Corporate office (red) */}
          <div className={`${styles.card} ${styles.cardAccent}`} data-cd="card">
            <PlusMark />
            <h3 className={styles.cardTitle}>Corporate Office:</h3>
            <address className={styles.cardText}>{CORPORATE_ADDRESS}</address>
          </div>

          {/* Contact */}
          <div className={`${styles.card} ${styles.cardContact}`} data-cd="card">
            <PlusMark />
            <h3 className={styles.cardTitle}>Contact:</h3>
            <address className={`${styles.cardText} ${styles.contactList}`}>
              <span>
                <b>Email:</b>{" "}
                <a href={`mailto:${CONTACT.email}`} className={styles.link}>
                  {CONTACT.email}
                </a>
              </span>
              <span>
                <b>Tel:</b>{" "}
                <a href={`tel:${CONTACT.tel.replace(/\s+/g, "")}`} className={styles.link}>
                  {CONTACT.tel}
                </a>
              </span>
              <span>
                <b>Web:</b>{" "}
                <a href={`https://${CONTACT.web}`} className={styles.link}>
                  {CONTACT.web}
                </a>
              </span>
            </address>
          </div>
        </div>
      </div>
    </section>
  );
}