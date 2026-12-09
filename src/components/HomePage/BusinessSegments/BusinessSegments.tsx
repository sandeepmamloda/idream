"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./BusinessSegments.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/* After each animation finishes, GSAP removes the inline styles it added,
   so the section ends up styled only by BusinessSegments.module.css. */
const CLEAR = "transform,opacity,visibility";

const segments = [
  {
    title: "Film & Media Infrastructure",
    icon: "/images/icon-film.png",
    image: "/images/studio-infrastructure.png",
    description:
      "film and entertainment infrastructure, covering film production, distribution, exhibition, digital content and studio operations. Currently under development.",
    features: [
      "Chips: Production ",
      "Distribution",
      "Exhibition",
      "Studio operations",
    ],
  },
  {
    title: "Technology & Security Solutions",
    icon: "/images/icon-tv.png",
    image: "/images/studio-infrastructure.png",
    description:
      `a "Total Security Solution" across physical and cyber security. `,
    features: [
      "Chips: Finger vein devices",
      "Biometric PC Log-on",
      "Fingerprint smart ID cards",
      "DocStory",
    ],
  },
];

export default function BusinessSegments() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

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

        /* ── 1. Header: heading → line grows from the centre → sub-heading ── */
        const header = headerRef.current;
        if (header) {
          gsap
            .timeline({
              scrollTrigger: trigger(header),
              defaults: { ease: "power3.out" },
            })
            .from(header.querySelector("[data-bs='heading']"), {
              y: 30,
              autoAlpha: 0,
              duration: 0.8,
              clearProps: CLEAR,
            })
            .from(
              header.querySelector("[data-bs='line']"),
              {
                scaleX: 0, // grows out from the centre
                duration: 1,
                ease: "power2.inOut",
                clearProps: "transform",
              },
              "-=0.5"
            )
            .from(
              header.querySelector("[data-bs='sub']"),
              {
                y: 20,
                autoAlpha: 0,
                duration: 0.7,
                clearProps: CLEAR,
              },
              "-=0.6"
            );
        }

        /* ── 2. Cards: card rises → image wipes open → title, text, features ── */
        const grid = gridRef.current;
        if (grid) {
          grid.querySelectorAll("[data-bs='card']").forEach((card, i) => {
            // Each card has its own trigger, so on mobile (cards stacked) the
            // second card waits until it's actually on screen
            const tl = gsap.timeline({
              scrollTrigger: trigger(card, "top 80%"),
              defaults: { ease: "power3.out" },
              delay: i * 0.15, // side by side on desktop → second card follows the first
            });

            tl.from(card, {
              y: 50,
              autoAlpha: 0,
              duration: 0.9,
              clearProps: CLEAR,
            })
              .fromTo(
                card.querySelector("[data-bs='image-wrap']"),
                { clipPath: "inset(100% 0% 0% 0%)" },
                {
                  clipPath: "inset(0% 0% 0% 0%)",
                  duration: 1.1,
                  ease: "power3.inOut",
                  clearProps: "clipPath",
                },
                0.1
              )
              .from(
                card.querySelector("[data-bs='image-wrap'] img"),
                {
                  scale: 1.2,
                  duration: 1.4,
                  ease: "power2.out",
                  clearProps: "transform", // only transform — next/image keeps its own inline styles
                },
                0.1
              )
              .from(
                card.querySelector("[data-bs='title-row']"),
                {
                  y: 20,
                  autoAlpha: 0,
                  duration: 0.7,
                  clearProps: CLEAR,
                },
                0.55
              )
              .from(
                card.querySelector("[data-bs='desc']"),
                {
                  y: 20,
                  autoAlpha: 0,
                  duration: 0.7,
                  clearProps: CLEAR,
                },
                0.65
              )
              .from(
                card.querySelectorAll("[data-bs='feature']"),
                {
                  y: 14,
                  autoAlpha: 0,
                  duration: 0.5,
                  stagger: 0.07,
                  clearProps: CLEAR,
                },
                0.8
              );
          });
        }

        /* ── 3. CTA (the wrapper moves, so the button's own CSS hover is untouched) ── */
        const cta = ctaRef.current;
        if (cta) {
          gsap.from(cta, {
            y: 24,
            autoAlpha: 0,
            duration: 0.7,
            ease: "power3.out",
            clearProps: CLEAR,
            scrollTrigger: trigger(cta, "top 90%"),
          });
        }
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} id="services" className={styles.section}>
      <div className={styles.container}>
        {/* Header */}
        <div ref={headerRef}>
          <h2 className={styles.heading} data-bs="heading">
            Our Two Segments
          </h2>
          <div className={styles.underline} data-bs="line" />
          <p className={styles.subHeading} data-bs="sub">
            Comprehensive solutions across the entertainment value chain
          </p>
        </div>

        {/* Business Cards Grid */}
        <div ref={gridRef} className={styles.grid}>
          {segments.map((segment) => (
            <div key={segment.title} className={styles.card} data-bs="card">
              <div className={styles.imageWrap} data-bs="image-wrap">
                <Image
                  src={segment.image}
                  alt={segment.title}
                  fill
                  className={styles.image}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              </div>
              <div className={styles.cardBody}>
                <div className={styles.titleRow} data-bs="title-row">
                  <div className={styles.iconContainer}>
                    <Image
                      src={segment.icon}
                      alt=""
                      width={52}
                      height={52}
                      className={styles.icon}
                    />
                  </div>
                  <h3 className={styles.cardTitle}>{segment.title}</h3>
                </div>

                <p className={styles.cardDescription} data-bs="desc">
                  {segment.description}
                </p>

                <ul className={styles.featureList}>
                  {segment.features.map((feature) => (
                    <li key={feature} className={styles.featureItem} data-bs="feature">
                      <span className={styles.dot} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div ref={ctaRef} className={styles.ctaWrap}>
          <Link href="/our-bussinesses" className={styles.ctaButton}>
            Learn More
          </Link>
        </div>
      </div>
    </section>
  );
}