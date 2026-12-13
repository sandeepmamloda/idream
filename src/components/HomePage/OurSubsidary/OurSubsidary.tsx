"use client";

import { useRef, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./OurSubsidary.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/* After each animation finishes, GSAP removes the inline styles it added,
   so the section ends up styled only by GlobalExpentions.module.css. */
const CLEAR = "transform,opacity,visibility";

/* ─── Content ─────────────────────────────────────────── */
const HEADING = "ETUNNEL Inc., Republic of Korea · Biometric authentication and cyber-security software.";

const PROFILE = [
  { label: "Headquarters", value: "Room 1606, Building A, Songpa Tera Tower 2, 201, Songpa-daero, Songpa-gu, Seoul 05854, Republic of Korea Postal Code : 05854" },
  { label: "Status:", value: "Wholly Owned Subsidiary from 21st May 2026 " },
  { label: "Business:", value: "Biometric authentication & cybersecurity" },
  { label: "Products:", value: "Finger vein devices " },
  { label: "Biometric PC Log-on", value: "Fingerprint smart ID cards · Card readers · DocStory" },
  { label: " Website:", value: "www.etunnel.net." },
  // { label: "Marquee Client", value: "ITU (UN) — 193 member nations" },
];

const HIGHLIGHTS = [
  {
    tone: "red" as const,
    eyebrow: "FEATURED HIGHLIGHT",
    title: "P2N2 core technology",
    text: "Combining advanced biometric recognition with secure and convenient digital access.",
  },
  {
    tone: "blue" as const,
    eyebrow: "Certifications:",
    title: "Mastercard BSOC (2022) for the fingerprint card",
    text: "KISA fingerprint performance certification · ISO 9001:2015NIS Security Function Verification for DocStory. ETUNNEL has supplied fingerprint smart cards to the International Telecommunication Union (ITU), Geneva.",
  },
];

/* ─── Second subsidiary — only a few points, no highlight cards ─── */
const SECOND = {
  heading:
    "Etunnel Technologies Private Limited, India · Biometric authentication and cyber-security software.",
  description:
    "Wholly owned subsidiary of the Company incorporated on 9th December 2026 under the Companies Act, 2013.",
  profile: [
    { label: "Registered office", value: "45, Basant Lok, 3rd Floor, Vasant Vihar, New Delhi 110057" },
    { label: "Status:", value: "Wholly Owned Subsidiary from 9th December 2026" },
    // { label: "Country of incorporation:", value: "India" },
    // { label: "Business:", value: "Biometric authentication & cyber security" },
    // {
    //   label: "Products:",
    //   value: "Fingerprint smart card · Finger vein · Biometric PC Log-on · DocStory",
    // },
    // { label: "Email:", value: "etunnel@northvalecapital.com" },
  ],
};

/* Heading words slide up out of a clipping mask (inline styles keep the CSS file unchanged) */
const wordMaskStyle: CSSProperties = {
  display: "inline-block",
  overflow: "hidden",
  verticalAlign: "top",
  paddingBottom: "0.1em",
  marginBottom: "-0.1em",
};

const wordStyle: CSSProperties = {
  display: "inline-block",
  willChange: "transform",
};

export default function GlobalExpansion() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const header2Ref = useRef<HTMLElement>(null);
  const profile2Ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Plays once, the first time the block scrolls into view
        const trigger = (el: Element | null, start = "top 80%") => ({
          trigger: el,
          start,
          once: true, // plays a single time — never replays or reverses
        });

        /* ── 1. Header: eyebrow → heading words → gradient line → description ── */
        [headerRef.current, header2Ref.current].forEach((header) => {
          if (header) {
            gsap
              .timeline({
                scrollTrigger: trigger(header),
                defaults: { ease: "power3.out" },
              })
              .from(header.querySelector("[data-ge='eyebrow']") ?? [], {
                y: 20,
                autoAlpha: 0,
                duration: 0.7,
                clearProps: CLEAR,
              })
              .from(
                header.querySelectorAll("[data-word]"),
                {
                  yPercent: 110,
                  duration: 0.9,
                  stagger: 0.05,
                  ease: "power4.out",
                  clearProps: "transform",
                },
                "-=0.4"
              )
              .from(
                header.querySelector("[data-ge='line']"),
                {
                  scaleX: 0, // transform-origin: left comes from the CSS
                  duration: 1.1,
                  ease: "power2.inOut",
                  clearProps: "transform",
                },
                "-=0.6"
              )
              .from(
                header.querySelector("[data-ge='desc']"),
                {
                  y: 20,
                  autoAlpha: 0,
                  duration: 0.8,
                  clearProps: CLEAR,
                },
                "-=0.8"
              );
          }
        });

        /* ── 2. Company profile: title, then rows one by one ── */
        [profileRef.current, profile2Ref.current].forEach((profile) => {
          if (profile) {
            gsap
              .timeline({
                scrollTrigger: trigger(profile),
                defaults: { ease: "power3.out" },
              })
              .from(profile.querySelector("[data-ge='profile-title']"), {
                y: 16,
                autoAlpha: 0,
                duration: 0.6,
                clearProps: CLEAR,
              })
              .from(
                profile.querySelectorAll("[data-ge='row']"),
                {
                  x: -20,
                  autoAlpha: 0,
                  duration: 0.6,
                  stagger: 0.07,
                  clearProps: CLEAR,
                },
                "-=0.3"
              );
          }
        });

        /* ── 3. Highlight cards slide in from the right ── */
        const cards = cardsRef.current;
        if (cards) {
          const cardEls = cards.querySelectorAll("[data-ge='card']");

          gsap
            .timeline({
              scrollTrigger: {
                ...trigger(cards),
              },
            })
            // CSS transition off while GSAP moves them (otherwise they fight),
            // cleared afterwards so the CSS hover lift still works
            .set(cardEls, { transition: "none" })
            .from(cardEls, {
              x: 40,
              autoAlpha: 0,
              duration: 0.8,
              stagger: 0.15,
              ease: "power3.out",
              clearProps: `${CLEAR},transition`,
            });
        }
      });
    },
    { scope: sectionRef }
  );

  const words = HEADING.split(" ");
  const words2 = SECOND.heading.split(" ");

  return (
    <section
      ref={sectionRef}
      id="etunnel"
      className={styles.section}
      aria-labelledby="etunnel-heading"
    >
      <div className={styles.container}>
        <div className={styles.panel}>
          {/* ── Header block ── */}
          <header ref={headerRef} className={styles.header}>
            <span className={styles.eyebrow} data-ge="eyebrow">
              Our Subsidiaries
            </span>

            <h2 id="etunnel-heading" className={styles.heading} aria-label={HEADING}>
              {words.map((word, i) => (
                <span key={`${word}-${i}`} aria-hidden="true">
                  <span style={wordMaskStyle}>
                    <span data-word style={wordStyle}>
                      {word}
                    </span>
                  </span>
                  {i < words.length - 1 ? " " : null}
                </span>
              ))}
            </h2>

            <span className={styles.underline} data-ge="line" aria-hidden="true" />

            <p className={styles.description} data-ge="desc">
              Seoul-headquartered. Founded 2021. UN-grade contracts. Already expanding into the US and Middle East.
            </p>
          </header>

          {/* ── Content split ── */}
          <div className={styles.split}>
            {/* Left: company profile table */}
            <div ref={profileRef} className={styles.profile}>
              <h3 className={styles.profileTitle} data-ge="profile-title">
                Company Profile
              </h3>

              <dl className={styles.profileList}>
                {PROFILE.map((row) => (
                  <div key={row.label} className={styles.profileRow} data-ge="row">
                    <dt className={styles.profileLabel}>{row.label}</dt>
                    <dd className={styles.profileValue}>{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Right: highlight cards */}
            <div ref={cardsRef} className={styles.cards}>
              {HIGHLIGHTS.map((card) => (
                <article key={card.title} className={styles.card} data-ge="card">
                  <span
                    className={`${styles.cardEyebrow} ${
                      card.tone === "red" ? styles.toneRed : styles.toneBlue
                    }`}
                  >
                    {card.eyebrow}
                  </span>
                  <h3 className={styles.cardTitle}>{card.title}</h3>
                  <p className={styles.cardText}>{card.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* ── Second subsidiary: Etunnel Technologies Private Limited ── */}
        <div className={styles.panel}>
          <header ref={header2Ref} className={styles.header}>
            <h2 id="etunnel-india-heading" className={styles.heading} aria-label={SECOND.heading}>
              {words2.map((word, i) => (
                <span key={`${word}-${i}`} aria-hidden="true">
                  <span style={wordMaskStyle}>
                    <span data-word style={wordStyle}>
                      {word}
                    </span>
                  </span>
                  {i < words2.length - 1 ? " " : null}
                </span>
              ))}
            </h2>

            <span className={styles.underline} data-ge="line" aria-hidden="true" />

            <p className={styles.description} data-ge="desc">
              {SECOND.description}
            </p>
          </header>

          <div ref={profile2Ref} className={styles.profile}>
            <h3 className={styles.profileTitle} data-ge="profile-title">
              Company Profile
            </h3>

            <dl className={styles.profileList}>
              {SECOND.profile.map((row) => (
                <div key={row.label} className={styles.profileRow} data-ge="row">
                  <dt className={styles.profileLabel}>{row.label}</dt>
                  <dd className={styles.profileValue}>{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}