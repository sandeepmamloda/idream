"use client";

import { useRef, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./StrategicInterventions.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/* After each animation finishes, GSAP removes the inline styles it added,
   so the section ends up styled only by StrategicInterventions.module.css. */
const CLEAR = "transform,opacity,visibility";

const interventions = [
  {
    icon: "/icons/focus.png",
    title: "Focus Areas",
    description:
      "Concentrating on high-growth segments with strong market potential and competitive advantages.",
  },
  {
    icon: "/icons/innovation.png",
    title: "Innovation",
    description:
      "Investing in cutting-edge technologies and innovative solutions to stay ahead of industry trends.",
  },
  {
    icon: "/icons/partnerships.png",
    title: "Partnerships",
    description:
      "Building strategic alliances to expand capabilities and global market reach.",
  },
  {
    icon: "/icons/value-creation.png",
    title: "Value Creation",
    description:
      "Optimizing operations and capital allocation to maximize long-term stakeholder returns.",
  },
];

/* Heading lines (the <br /> from before sits between them) */
const HEADING_LINES = ["Strategic Interventions that", "Unlock Long-Term Value"];
const HEADING_LABEL = HEADING_LINES.join(" ");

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

export default function StrategicInterventions() {
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      /* ── Scroll animations ──────────────────────────── */
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Plays when the block scrolls into view, reverses when you scroll back above it
        const trigger = (el: Element | null, start = "top 80%") => ({
          trigger: el,
          start,
          toggleActions: "play none none reverse",
        });

        /* 1. Dark panel rises in, then the header plays inside it */
        const panel = panelRef.current;
        const header = headerRef.current;
        if (panel && header) {
          gsap
            .timeline({
              scrollTrigger: trigger(panel),
              defaults: { ease: "power3.out" },
            })
            .from(panel, {
              y: 40,
              scale: 0.98,
              autoAlpha: 0,
              duration: 0.9,
              clearProps: CLEAR,
            })
            .from(
              header.querySelector("[data-si='eyebrow']"),
              {
                y: 16,
                autoAlpha: 0,
                duration: 0.6,
                clearProps: CLEAR,
              },
              "-=0.45"
            )
            .from(
              header.querySelectorAll("[data-word]"),
              {
                yPercent: 110,
                duration: 0.9,
                stagger: 0.05,
                ease: "power4.out",
                clearProps: "transform",
              },
              "-=0.35"
            )
            .from(
              header.querySelector("[data-si='line']"),
              {
                scaleX: 0,
                transformOrigin: "left center",
                duration: 0.9,
                ease: "power2.inOut",
                clearProps: "transform,transformOrigin",
              },
              "-=0.5"
            );
        }

        /* 2. Cards rise one by one, icons pop */
        const grid = gridRef.current;
        if (grid) {
          gsap
            .timeline({
              scrollTrigger: trigger(grid, "top 85%"),
              defaults: { ease: "power3.out" },
            })
            .from(grid.querySelectorAll("[data-si='card']"), {
              y: 40,
              autoAlpha: 0,
              duration: 0.8,
              stagger: 0.12,
              clearProps: CLEAR,
            })
            .from(
              grid.querySelectorAll("[data-si='icon']"),
              {
                scale: 0,
                autoAlpha: 0,
                duration: 0.5,
                stagger: 0.12,
                ease: "back.out(2)",
                clearProps: CLEAR,
              },
              0.25
            );
        }

        /* 3. Diamond pointer — GSAP reads its CSS rotation, so the
              45° angle (and mobile centring) stays exactly as in the CSS */
        const badge = badgeRef.current;
        if (badge) {
          gsap.from(badge, {
            scale: 0.5,
            autoAlpha: 0,
            duration: 0.6,
            ease: "back.out(2)",
            clearProps: CLEAR,
            scrollTrigger: trigger(badge, "top 95%"),
          });
        }
      });

      /* ── Card hover lift (replaces Framer's whileHover, mouse devices only) ── */
      mm.add(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          const cards = gsap.utils.toArray<HTMLElement>("[data-si='card']");

          const handlers = cards.map((card) => {
            const enter = () =>
              gsap.to(card, {
                y: -6,
                duration: 0.25,
                ease: "power3.out",
                overwrite: "auto",
              });
            const leave = () =>
              gsap.to(card, {
                y: 0,
                duration: 0.25,
                ease: "power3.out",
                overwrite: "auto",
                clearProps: "transform",
              });

            card.addEventListener("mouseenter", enter);
            card.addEventListener("mouseleave", leave);
            return { card, enter, leave };
          });

          return () => {
            handlers.forEach(({ card, enter, leave }) => {
              card.removeEventListener("mouseenter", enter);
              card.removeEventListener("mouseleave", leave);
            });
          };
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className={styles.section}>
      <div ref={panelRef} className={styles.container}>
        {/* Header Block */}
        <div ref={headerRef}>
          {/* Top Meta Tag */}
          <span className={styles.subheading} data-si="eyebrow">
            Our Philosophy
          </span>

          {/* Title and Accent Rule Wrapper */}
          <div className={styles.headerWrapper}>
            <h2 className={styles.heading} aria-label={HEADING_LABEL}>
              {HEADING_LINES.map((line, lineIndex) => {
                const words = line.split(" ");
                return (
                  <span key={line} aria-hidden="true">
                    {words.map((word, i) => (
                      <span key={`${word}-${i}`}>
                        <span style={wordMaskStyle}>
                          <span data-word style={wordStyle}>
                            {word}
                          </span>
                        </span>
                        {i < words.length - 1 ? " " : null}
                      </span>
                    ))}
                    {lineIndex < HEADING_LINES.length - 1 ? (
                      <>
                        {" "}
                        <br />
                      </>
                    ) : null}
                  </span>
                );
              })}
            </h2>
            <div className={styles.accentLine} data-si="line" />
          </div>
        </div>

        {/* Column Grid */}
        <div ref={gridRef} className={styles.grid}>
          {interventions.map((item) => (
            <div key={item.title} className={styles.card} data-si="card">
              <div className={styles.iconWrapper} data-si="icon">
                <img src={item.icon} alt={item.title} className={styles.icon} />
              </div>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardText}>{item.description}</p>
            </div>
          ))}
        </div>

        {/* Bottom Decorative Diamond */}
        <div ref={badgeRef} className={styles.diamondBadge} />
      </div>
    </section>
  );
}