"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./Pioneering.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/* After each animation finishes, GSAP removes the inline styles it added,
   so the section ends up styled only by Pioneering.module.css. */
const CLEAR = "transform,opacity,visibility";

/* ─── Content ─────────────────────────────────────────── */
const HEADING = "About the Company";

/* "Report" (cream) card par click karne se yahan jayenge */
const REPORT_HREF = "/investors";

const HIGHLIGHTS = [
  // {
  //   title: "BEFORE · 1981–2025",
  //   points: [
  //     "Incorporated on 3rd October 1981 as Vasudha Trading & Agencies Limited",
  //     "Name changed to Datamatics Global Services Limited on 19th March 2003",
  //     "Name changed to Softbpo Global Services Limited on 20th January 2005",
  //     "Name changed to iDream Film Infrastructure Company Limited on 17th December 2009"
  //   ],
  // },
  {
    title: "2026 Onwards",
    points: [
      "Promoted by Northvale Capital Partners Pte. Ltd., Singapore",
      "ETUNNEL Inc., Seoul, South Korea [wholly owned subsidiary from 21st May 2026]",
      "Biometric authentication and cyber-security for governments and enterprises",
      "Incorporated ETUNNEL Technologies Private Limited, Wholly Owned Subsidiary on 9th December, 2026."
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
            iDream Recognized as Industry Pioneer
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
      <Link href={REPORT_HREF} className={`${styles.textCard} ${styles.cardLink}`}>
        <div className={styles.reportHeader}>
          <span className={styles.cardLabel}>Report</span>
          {/* Poora card link hai, isliye arrow sirf dikhawati hai (button nahi) */}
          <span className={styles.arrowBtn} aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M4 12L12 4M12 4H6M12 4V10"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>
        <p className={`${styles.cardText} ${styles.cardTextNarrow}`}>
          Annual Report 2025–26 →
        </p>
      </Link>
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

/* ─── Grid items ──────────────────────────────────────────
   Add / remove / reorder items here — the grid adapts on its own:
   1 item = full width, 2 = halves, 3 = thirds (wraps when narrow).
   The mobile slider uses this same list.
   variant "column" → text card + image stacked
   variant "center" → tall image card with gradient overlay
   ──────────────────────────────────────────────────────── */
type GridItem = {
  key: string;
  variant: "column" | "center";
  render: (sizes: string) => ReactNode;
};

const GRID_ITEMS: GridItem[] = [
  // { key: "who", variant: "column", render: (s) => <WhoWeAre sizes={s} /> },
  // { key: "recognition", variant: "center", render: (s) => <Recognition sizes={s} /> },
  { key: "report", variant: "column", render: (s) => <Report sizes={s} /> },
];

/* Image `sizes` hint follows the number of columns actually shown */
const gridCols = Math.max(1, Math.min(GRID_ITEMS.length, 3));
const GRID_SIZES = `(max-width: 768px) 100vw, (max-width: 1024px) ${
  gridCols > 1 ? 50 : 100
}vw, ${Math.round(100 / gridCols)}vw`;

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

        /* ── 3. Image grid: columns rise, images wipe in, overlay slides up ──
           Each step only runs if that kind of element exists, so the grid
           works with any mix / number of items. */
        const grid = gridRef.current;
        if (grid) {
          const cols = grid.querySelectorAll("[data-grid-col]");
          const imageBlocks = grid.querySelectorAll("[data-reveal-img]");
          const images = grid.querySelectorAll("[data-reveal-img] img");
          const overlays = grid.querySelectorAll("[data-overlay]");

          if (cols.length) {
            const tl = gsap
              .timeline({
                scrollTrigger: trigger(grid, "top 75%"),
                defaults: { ease: "power3.out" },
              })
              .from(cols, {
                y: 50,
                autoAlpha: 0,
                duration: 0.9,
                stagger: 0.15,
                clearProps: CLEAR,
              });

            if (imageBlocks.length) {
              tl.fromTo(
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
              );
            }

            if (images.length) {
              tl.from(
                images,
                {
                  scale: 1.2,
                  duration: 1.4,
                  ease: "power2.out",
                  stagger: 0.15,
                  clearProps: "transform", // only transform — next/image keeps its own inline styles
                },
                0.15
              );
            }

            if (overlays.length) {
              tl.from(
                overlays,
                {
                  yPercent: 100,
                  autoAlpha: 0,
                  duration: 0.8,
                  clearProps: CLEAR,
                },
                "-=0.7"
              );
            }
          }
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
            iDream Film Infrastructure Company Limited (formerly Softbpo Global
            Services Limited) is a public company listed on BSE Limited (Scrip
            Code: 504375 | Scrip ID: IDREAM | ISIN: INE459E01012). Incorporated
            on 3rd&nbsp;October&nbsp;1981, the Company is promoted by Northvale
            Capital Partners Pte. Ltd., Singapore, a cross-border investment
            holding group.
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

        {/* ── Desktop & tablet grid (auto-fit: fills the width with any count) ── */}
        {GRID_ITEMS.length > 0 && (
          <div ref={gridRef} className={styles.grid}>
            {GRID_ITEMS.map((item) =>
              item.variant === "center" ? (
                <div
                  key={item.key}
                  className={styles.cardCenter}
                  data-grid-col
                  data-reveal-img
                >
                  {item.render(GRID_SIZES)}
                </div>
              ) : (
                <div key={item.key} className={styles.column} data-grid-col>
                  {item.render(GRID_SIZES)}
                </div>
              )
            )}
          </div>
        )}

        {/* ── Mobile swipe slider (same items) ── */}
        {GRID_ITEMS.length > 0 && (
          <div ref={carouselRef} className={styles.carouselViewport}>
            <div className={styles.carouselTrack}>
              {GRID_ITEMS.map((item) => (
                <div key={item.key} className={styles.slideItem}>
                  {item.variant === "center" ? (
                    <div className={styles.cardCenterMobileWrapper}>
                      <div className={styles.cardCenter}>{item.render("100vw")}</div>
                    </div>
                  ) : (
                    item.render("100vw")
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}