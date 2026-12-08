"use client";

import { useRef, type CSSProperties } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./Pioneering.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/* After each animation finishes, GSAP removes the inline styles it added,
   so the section ends up styled only by Pioneering.module.css. */
const CLEAR = "transform,opacity,visibility";

/* ─── Content ─────────────────────────────────────────── */
const HEADING = "A 45-Year-Old Listed Company — Reborn as a Biometric Platform";

const HIGHLIGHTS = [
  {
    title: "Before · 2009–2025",
    points: [
      "Incorporated 1981 as Softbpo Global Services Ltd.",
      "Rebranded iDream Film Infrastructure (Dec 2009)",
      "Asset-light leasing model for the media industry",
    ],
  },
  {
    title: "After · 2026 Onwards",
    points: [
      "100% acquisition of eTunnel Inc, Seoul — biometric security pioneer",
      "Proprietary P2N2 AI engine: face, vein, iris & fingerprint",
      "Cross-border biometric identity platform — Korea, US, Middle East and UN member states",
    ],
  },
];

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

/* ─── Small reusable card blocks (used by desktop grid + mobile slider) ─── */
function WhoWeAre({ sizes }: { sizes: string }) {
  return (
    <>
      <div className={styles.textCard}>
        <span className={styles.cardLabel}>Who We Are</span>
        <p className={styles.cardText}>
          A 45-year listed history on BSE with clean governance
        </p>
      </div>
      <div className={styles.standaloneImageWrap} data-reveal-img>
        <Image
          src="/images/about-building.jpg"
          alt="iDream building"
          fill
          className={styles.cardImage}
          sizes={sizes}
        />
      </div>
    </>
  );
}

function Recognition({ sizes }: { sizes: string }) {
  return (
    <>
      <Image
        src="/images/about-filmset.jpg"
        alt="Film production set"
        fill
        className={styles.cardImage}
        sizes={sizes}
      />
      <div className={styles.cardOverlay} data-overlay>
        <div className={styles.overlayContent}>
          <span className={styles.overlayLabel}>Recognition</span>
          <p className={styles.overlayText}>
            IDream Recognized as Industry Pioneer
          </p>
        </div>
        <button type="button" className={styles.overlayArrow} aria-label="Read more">
          <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M1 8H15M15 8L8 1M15 8L8 15"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </>
  );
}

function Report({ sizes }: { sizes: string }) {
  return (
    <>
      <div className={styles.textCard}>
        <div className={styles.reportHeader}>
          <span className={styles.cardLabel}>Report</span>
          <button type="button" className={styles.arrowBtn} aria-label="Open report">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M4 12L12 4M12 4H6M12 4V10"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
        <p className={`${styles.cardText} ${styles.cardTextNarrow}`}>
          2026 Strategic Realignment investor deck / report
        </p>
      </div>
      <div className={styles.standaloneImageWrap} data-reveal-img>
        <Image
          src="/images/about-studio.jpg"
          alt="iDream studio"
          fill
          className={styles.cardImage}
          sizes={sizes}
        />
      </div>
    </>
  );
}

/* ─── Section ─────────────────────────────────────────── */
export default function Pioneering() {
  const sectionRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const highlightsRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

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

        /* ── 1. Intro: eyebrow → heading words → gradient line → description ── */
        const intro = introRef.current;
        if (intro) {
          gsap
            .timeline({
              scrollTrigger: trigger(intro),
              defaults: { ease: "power3.out" },
            })
            .from(intro.querySelector("[data-intro='eyebrow']"), {
              y: 20,
              autoAlpha: 0,
              duration: 0.7,
              clearProps: CLEAR,
            })
            .from(
              intro.querySelectorAll("[data-word]"),
              {
                yPercent: 110,
                duration: 0.9,
                stagger: 0.04,
                ease: "power4.out",
                clearProps: "transform",
              },
              "-=0.4"
            )
            .from(
              intro.querySelector("[data-intro='line']"),
              {
                scaleX: 0,
                transformOrigin: "left center",
                duration: 1.1,
                ease: "power2.inOut",
                clearProps: "transform,transformOrigin",
              },
              "-=0.6"
            )
            .from(
              intro.querySelector("[data-intro='desc']"),
              {
                y: 24,
                autoAlpha: 0,
                duration: 0.8,
                clearProps: CLEAR,
              },
              "-=0.9"
            );
        }

        /* ── 2. Before / After cards, then their bullet points ── */
        const highlights = highlightsRef.current;
        if (highlights) {
          gsap
            .timeline({
              scrollTrigger: trigger(highlights),
              defaults: { ease: "power3.out" },
            })
            .from(highlights.querySelectorAll("[data-highlight-card]"), {
              y: 40,
              autoAlpha: 0,
              duration: 0.8,
              stagger: 0.15,
              clearProps: CLEAR,
            })
            .from(
              highlights.querySelectorAll("li"),
              {
                x: -16,
                autoAlpha: 0,
                duration: 0.5,
                stagger: 0.06,
                clearProps: CLEAR,
              },
              "-=0.45"
            );
        }

        /* ── 3. Image grid: columns rise, images wipe in, overlay slides up ── */
        const grid = gridRef.current;
        if (grid) {
          const imageBlocks = grid.querySelectorAll("[data-reveal-img]");
          const images = grid.querySelectorAll("[data-reveal-img] img");

          gsap
            .timeline({
              scrollTrigger: trigger(grid, "top 75%"),
              defaults: { ease: "power3.out" },
            })
            .from(grid.querySelectorAll("[data-grid-col]"), {
              y: 50,
              autoAlpha: 0,
              duration: 0.9,
              stagger: 0.15,
              clearProps: CLEAR,
            })
            .fromTo(
              imageBlocks,
              { clipPath: "inset(100% 0% 0% 0% round 24px)" },
              {
                clipPath: "inset(0% 0% 0% 0% round 24px)",
                duration: 1.1,
                ease: "power3.inOut",
                stagger: 0.15,
                clearProps: "clipPath",
              },
              0.15
            )
            .from(
              images,
              {
                scale: 1.2,
                duration: 1.4,
                ease: "power2.out",
                stagger: 0.15,
                clearProps: "transform", // only transform — next/image keeps its own inline styles
              },
              0.15
            )
            .from(
              grid.querySelector("[data-overlay]"),
              {
                yPercent: 100,
                autoAlpha: 0,
                duration: 0.8,
                clearProps: CLEAR,
              },
              "-=0.7"
            );
        }

        /* ── 4. Mobile slider (only visible ≤768px) ── */
        const carousel = carouselRef.current;
        if (carousel) {
          gsap.from(carousel, {
            y: 24,
            autoAlpha: 0,
            duration: 0.7,
            ease: "power3.out",
            clearProps: CLEAR,
            scrollTrigger: trigger(carousel, "top 85%"),
          });
        }
      });
    },
    { scope: sectionRef }
  );

  const words = HEADING.split(" ");

  return (
    <section
      ref={sectionRef}
      id="about"
      className={styles.section}
      aria-labelledby="about-heading"
    >
      <div className={styles.container}>
        {/* ── Intro ── */}
        <div ref={introRef} className={styles.intro}>
          <div className={styles.introLeft}>
            <span className={styles.eyebrow} data-intro="eyebrow">
              About Us
            </span>

            <h2 id="about-heading" className={styles.heading} aria-label={HEADING}>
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

            <span className={styles.underline} data-intro="line" aria-hidden="true" />
          </div>

          <p className={styles.description} data-intro="desc">
            New engine. A complete pivot from passive film-infrastructure
            leasing into one of the world&apos;s fastest-growing security
            categories.
          </p>
        </div>

        {/* ── Before / After cards ── */}
        <div ref={highlightsRef} className={styles.highlights}>
          {HIGHLIGHTS.map((item) => (
            <article
              key={item.title}
              className={styles.highlightCard}
              data-highlight-card
            >
              <h3 className={styles.highlightTitle}>{item.title}</h3>
              <ul className={styles.highlightList}>
                {item.points.map((point) => (
                  <li key={point} className={styles.highlightItem}>
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* ── Desktop & tablet grid ── */}
        <div ref={gridRef} className={styles.grid}>
          <div className={`${styles.column} ${styles.areaWho}`} data-grid-col>
            <WhoWeAre sizes="(max-width: 1024px) 50vw, 33vw" />
          </div>

          <div
            className={`${styles.cardCenter} ${styles.areaCenter}`}
            data-grid-col
            data-reveal-img
          >
            <Recognition sizes="(max-width: 1024px) 100vw, 34vw" />
          </div>

          <div className={`${styles.column} ${styles.areaReport}`} data-grid-col>
            <Report sizes="(max-width: 1024px) 50vw, 33vw" />
          </div>
        </div>

        {/* ── Mobile swipe slider ── */}
        <div ref={carouselRef} className={styles.carouselViewport}>
          <div className={styles.carouselTrack}>
            <div className={styles.slideItem}>
              <WhoWeAre sizes="100vw" />
            </div>

            <div className={styles.slideItem}>
              <div className={styles.cardCenterMobileWrapper}>
                <div className={styles.cardCenter}>
                  <Recognition sizes="100vw" />
                </div>
              </div>
            </div>

            <div className={styles.slideItem}>
              <Report sizes="100vw" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}