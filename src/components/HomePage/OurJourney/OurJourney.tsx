"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./OurJourney.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/* After each animation finishes, GSAP removes the inline styles it added,
   so the section ends up styled only by OurJourney.module.css. */
const CLEAR = "transform,opacity,visibility";

/* Icons:  🎬 journey-1981.png  ·  📈 journey-bse.png  ·  🚀 journey-2026.png */
const milestones = [
  {
    icon: "/images/journey-1981.png",
    year: "03.10.1981",
    label: "Incorporated as Vasudha Trading & Agencies Limited.",
  },
  {
    icon: "/images/journey-1981.png",
    year: "19.03.2003",
    label: "Renamed to Datamatics Global Services Limited",
  },
  {
    icon: "/images/journey-1981.png",
    year: "21.01.2005",
    label: "Renamed to Softbpo Global Services Limited",
  },
  {
    icon: "/images/journey-1981.png",
    year: "17.12.2009",
    label: "Renamed to iDream Film Infrastructure Company Limited",
  },
  {
    icon: "/images/journey-bse.png",
    year: "22.12.2025",
    label: "Share Purchase Agreement with Northvale Capital Partners",
  },
  {
    icon: "/images/journey-2026.png",
    year: "21.05.2026",
    label: "ETUNNEL Inc., South Korea, becomes a wholly owned subsidiary",
  },
  {
    icon: "/images/journey-2026.png",
    year: "24.06.2026",
    label: "Board and KMP reconstituted",
  },
];

export default function OurJourney() {
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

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

        /* ── 1. Journey panel: panel → heading → each milestone ── */
        const panel = panelRef.current;
        if (panel) {
          const tl = gsap.timeline({
            scrollTrigger: trigger(panel),
            defaults: { ease: "power3.out" },
          });

          tl.from(panel, {
            y: 30,
            autoAlpha: 0,
            duration: 0.8,
            clearProps: CLEAR,
          }).from(
            panel.querySelector("[data-journey='heading']"),
            {
              y: 20,
              autoAlpha: 0,
              duration: 0.6,
              clearProps: CLEAR,
            },
            "-=0.4"
          );

          // Each milestone: icon pops in, then year + label rise up
          panel.querySelectorAll("[data-journey='node']").forEach((node, i) => {
            const at = 0.55 + i * 0.18;

            tl.from(
              node.querySelector("[data-journey='icon']"),
              {
                scale: 0,
                autoAlpha: 0,
                duration: 0.6,
                ease: "back.out(1.8)",
                clearProps: CLEAR,
              },
              at
            ).from(
              node.querySelectorAll("[data-journey='text']"),
              {
                y: 16,
                autoAlpha: 0,
                duration: 0.6,
                stagger: 0.08,
                clearProps: CLEAR,
              },
              at + 0.15
            );
          });
        }

        /* ── 2. Mission / Vision / Values cards ── */
        const cards = cardsRef.current;
        if (cards) {
          gsap.from(cards.querySelectorAll("[data-journey='card']"), {
            y: 40,
            autoAlpha: 0,
            duration: 0.8,
            stagger: 0.18,
            ease: "power3.out",
            clearProps: CLEAR,
            scrollTrigger: trigger(cards, "top 85%"),
          });
        }
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} id="journey" className={styles.section}>
      <div className={styles.container}>
        {/* Top Journey Section */}
        <div ref={panelRef} className={styles.topJourneyWrapper}>
          <h2 className={styles.heading} data-journey="heading">
            Our Journey
          </h2>

          {/* Timeline Node Items */}
          <div className={styles.timelineViewportMobile}>
            <div className={styles.timelineRow}>
              {milestones.map((item) => (
                <div
                  key={item.year}
                  className={styles.timelineNode}
                  data-journey="node"
                >
                  <div className={styles.iconCircle} data-journey="icon">
                    <Image
                      src={item.icon}
                      alt=""
                      width={32}
                      height={32}
                      className={styles.iconImage}
                    />
                  </div>

                  <div className={styles.year} data-journey="text">
                    {item.year}
                  </div>
                  <div className={styles.label} data-journey="text">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mission Vision Values Cards Row */}
        <div ref={cardsRef} className={styles.cardsRowViewport}>
          <div className={styles.cardsRow}>
            {/* {milestones.map((item) => (
              <div
                key={item.cardTitle}
                className={`${styles.card} ${item.borderColorClass}`}
                data-journey="card"
              >
                <h3 className={styles.cardTitle}>{item.cardTitle}</h3>
                <p className={styles.cardText}>{item.description}</p>
              </div>
            ))} */}
          </div>
        </div>
      </div>
    </section>
  );
}