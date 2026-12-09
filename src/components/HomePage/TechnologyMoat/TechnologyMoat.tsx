"use client";

import { useRef, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./TechnologyMoat.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/* After each animation finishes, GSAP removes the inline styles it added,
   so the section ends up styled only by TechnologyMoat.module.css. */
const CLEAR = "transform,opacity,visibility";

/* ─── Content ─────────────────────────────────────────── */
const HEADING = "P2N2 Core Technology · ETUNNEL's products combine advanced biometric recognition with secure and convenient digital access.";

const MODALITIES = [
  {
    no: "01",
    title: "Finger vein authentication devices",
    text: "For secure access, identity verification and authentication across enterprise and government environments.",
  },
  {
    no: "02",
    title: "Biometric login solutions",
    text: "For secure access, identity verification and authentication across enterprise and government environments.",
  },
  {
    no: "03",
    title: "Fingerprint-enabled smart ID cards and card readers",
    text: "For secure access, identity verification and authentication across enterprise and government environments.",
  },
  {
    no: "04",
    title: "Multimodal identity verification systems.",
    text: "For secure access, identity verification and authentication across enterprise and government environments.",
  },
];

const PRODUCTS = [
  {
    name: "Vein + fingerprint smart-locks",
    text: "Next-generation residential & enterprise access control devices with on-edge authentication.",
  },
  {
    name: "Secure PC logon devices",
    text: "Passwordless, phishing-resistant corporate workforce authentication using vein scanners.",
  },
  {
    name: "Biometric ID smart cards",
    text: "Flagship UN/ITU contract deployment — servicing 1M end-users across 193 member nations.",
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

export default function TechnologyMoat() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const portfolioRef = useRef<HTMLDivElement>(null);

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
        const header = headerRef.current;
        if (header) {
          gsap
            .timeline({
              scrollTrigger: trigger(header),
              defaults: { ease: "power3.out" },
            })
            .from(header.querySelector("[data-tm='eyebrow']"), {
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
              header.querySelector("[data-tm='line']"),
              {
                scaleX: 0, // transform-origin: left comes from the CSS
                duration: 1.1,
                ease: "power2.inOut",
                clearProps: "transform",
              },
              "-=0.6"
            )
            .from(
              header.querySelector("[data-tm='desc']"),
              {
                y: 20,
                autoAlpha: 0,
                duration: 0.8,
                clearProps: CLEAR,
              },
              "-=0.8"
            );
        }

        /* ── 2. Dark modality cards rise in, then their numbers slide up ── */
        const cards = cardsRef.current;
        if (cards) {
          const cardEls = cards.querySelectorAll("[data-tm='card']");

          gsap
            .timeline({
              scrollTrigger: {
                ...trigger(cards),
              },
              defaults: { ease: "power3.out" },
            })
            // CSS transition off while GSAP moves the cards (otherwise they fight),
            // cleared afterwards so the CSS hover lift still works
            .set(cardEls, { transition: "none" })
            .from(cardEls, {
              y: 50,
              autoAlpha: 0,
              duration: 0.8,
              stagger: 0.12,
              clearProps: `${CLEAR},transition`,
            })
            .from(
              cards.querySelectorAll("[data-tm='no']"),
              {
                y: 16,
                autoAlpha: 0,
                duration: 0.6,
                stagger: 0.12,
                clearProps: CLEAR,
              },
              0.25
            );
        }

        /* ── 3. Product portfolio: panel → heading → each product (dot pops) ── */
        const portfolio = portfolioRef.current;
        if (portfolio) {
          const tl = gsap.timeline({
            scrollTrigger: trigger(portfolio, "top 85%"),
            defaults: { ease: "power3.out" },
          });

          tl.from(portfolio, {
            y: 30,
            autoAlpha: 0,
            duration: 0.8,
            clearProps: CLEAR,
          }).from(
            portfolio.querySelector("[data-tm='portfolio-head']"),
            {
              y: 16,
              autoAlpha: 0,
              duration: 0.6,
              clearProps: CLEAR,
            },
            "-=0.4"
          );

          portfolio.querySelectorAll("[data-tm='product']").forEach((item, i) => {
            const at = 0.55 + i * 0.12;

            tl.from(
              item.querySelector("[data-tm='dot']"),
              {
                scale: 0,
                duration: 0.45,
                ease: "back.out(2.5)",
                clearProps: "transform",
              },
              at
            ).from(
              item.querySelector("[data-tm='product-text']"),
              {
                x: -14,
                autoAlpha: 0,
                duration: 0.6,
                clearProps: CLEAR,
              },
              at + 0.05
            );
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
      id="technology"
      className={styles.section}
      aria-labelledby="technology-heading"
    >
      <div className={styles.container}>
        <div className={styles.panel}>
          {/* ── Header block ── */}
          <header ref={headerRef} className={styles.header}>
            <span className={styles.eyebrow} data-tm="eyebrow">
              P2N2 Core Technology
            </span>

            <h2 id="technology-heading" className={styles.heading} aria-label={HEADING}>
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

            <span className={styles.underline} data-tm="line" aria-hidden="true" />

            <p className={styles.description} data-tm="desc">
              Most biometric vendors do one modality well. eTunnel fuses four — and ships it inside locks, terminals and ID cards.
            </p>
          </header>

          {/* ── 4 modality cards ── */}
          <div ref={cardsRef} className={styles.cards}>
            {MODALITIES.map((item) => (
              <article key={item.no} className={styles.card} data-tm="card">
                <span className={styles.cardNo} aria-hidden="true" data-tm="no">
                  {item.no}
                </span>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardText}>{item.text}</p>
              </article>
            ))}
          </div>

          {/* ── Product portfolio ── */}
          <div ref={portfolioRef} className={styles.portfolio}>
            <div className={styles.portfolioHead} data-tm="portfolio-head">
              <span className={styles.portfolioEyebrow}>
                Hardware &amp; Platforms
              </span>
              <h3 className={styles.portfolioTitle}>
                Product Portfolio In-Market Today
              </h3>
            </div>

            <ul className={styles.productList}>
              {PRODUCTS.map((product) => (
                <li
                  key={product.name}
                  className={styles.productItem}
                  data-tm="product"
                >
                  <span className={styles.dot} aria-hidden="true" data-tm="dot" />
                  <p className={styles.productText} data-tm="product-text">
                    <strong className={styles.productName}>
                      {product.name}
                    </strong>{" "}
                    — {product.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}