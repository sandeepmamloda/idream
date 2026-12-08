"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./StrategicRealignment.module.css";
import StrategicPillars from "../../StrategicPillars/StrategicPillars";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/* After each animation finishes, GSAP removes the inline styles it added,
   so the section ends up styled only by StrategicRealignment.module.css. */
const CLEAR = "transform,opacity,visibility";

const focusItems = [
  {
    icon: "/icons/focus-1.png",
    title: "Focus Areas",
    description:
      "Concentrating on high-growth segments with strong market potential and competitive advantages.",
  },
  {
    icon: "/icons/focus-2.png",
    title: "Innovation",
    description:
      "Investing in cutting-edge technologies and innovative solutions to stay ahead of industry trends.",
  },
  {
    icon: "/icons/focus-3.png",
    title: "Partnerships",
    description: "Building strategic alliances to expand capabilities and market reach.",
  },
  {
    icon: "/icons/focus-4.png",
    title: "Value Creation",
    description:
      "Optimizing operations and capital allocation to maximize stakeholder returns.",
  },
];

export default function StrategicRealignment() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);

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
            .from(header.querySelector("[data-sr='heading']"), {
              y: 30,
              autoAlpha: 0,
              duration: 0.8,
              clearProps: CLEAR,
            })
            .from(
              header.querySelector("[data-sr='line']"),
              {
                scaleX: 0, // grows out from the centre
                duration: 1,
                ease: "power2.inOut",
                clearProps: "transform",
              },
              "-=0.5"
            )
            .from(
              header.querySelector("[data-sr='sub']"),
              {
                y: 20,
                autoAlpha: 0,
                duration: 0.7,
                clearProps: CLEAR,
              },
              "-=0.6"
            );
        }

        /* ── 2. Left column: heading → paragraphs → quote box wipes in from the left ── */
        const left = leftRef.current;
        if (left) {
          gsap
            .timeline({
              scrollTrigger: trigger(left),
              defaults: { ease: "power3.out" },
            })
            .from(left.querySelector("[data-sr='left-heading']"), {
              y: 24,
              autoAlpha: 0,
              duration: 0.7,
              clearProps: CLEAR,
            })
            .from(
              left.querySelectorAll("[data-sr='text']"),
              {
                y: 20,
                autoAlpha: 0,
                duration: 0.7,
                stagger: 0.12,
                clearProps: CLEAR,
              },
              "-=0.4"
            )
            .fromTo(
              left.querySelector("[data-sr='quote']"),
              { clipPath: "inset(0% 100% 0% 0%)" },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 1,
                ease: "power3.inOut",
                clearProps: "clipPath",
              },
              "-=0.3"
            )
            .from(
              left.querySelector("[data-sr='quote'] p"),
              {
                x: -16,
                autoAlpha: 0,
                duration: 0.7,
                clearProps: CLEAR,
              },
              "-=0.45"
            );
        }

        /* ── 3. Right column (desktop list): items slide in from the right, icons pop ── */
        const list = listRef.current;
        if (list) {
          gsap
            .timeline({
              scrollTrigger: trigger(list),
              defaults: { ease: "power3.out" },
            })
            .from(list.querySelectorAll("[data-sr='item']"), {
              x: 40,
              autoAlpha: 0,
              duration: 0.8,
              stagger: 0.12,
              clearProps: CLEAR,
            })
            .from(
              list.querySelectorAll("[data-sr='icon']"),
              {
                scale: 0,
                duration: 0.5,
                stagger: 0.12,
                ease: "back.out(2)",
                clearProps: "transform",
              },
              0.25
            );
        }

        /* ── 4. Mobile slider (only visible ≤768px) ── */
        const slider = sliderRef.current;
        if (slider) {
          gsap.from(slider, {
            y: 20,
            autoAlpha: 0,
            duration: 0.6,
            ease: "power3.out",
            clearProps: CLEAR,
            scrollTrigger: trigger(slider, "top 85%"),
          });
        }
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className={styles.section}>
      <div className={styles.container}>
        {/* Header Block */}
        <div ref={headerRef} className={styles.headerBlock}>
          <h1 className={styles.mainHeading} data-sr="heading">
            Strategic Realignment
          </h1>
          <div className={styles.gradientLine} data-sr="line" />
          <p className={styles.subHeading} data-sr="sub">
            Transforming our business to unlock long-term stakeholder value
          </p>
        </div>

        {/* Content Row Split */}
        <div className={styles.grid}>
          {/* Left Column */}
          <div ref={leftRef} className={styles.leftCol}>
            <h2 className={styles.heading} data-sr="left-heading">
              Sharpening Our Business Focus
            </h2>
            <div className={styles.textGroup}>
              <p className={styles.text} data-sr="text">
                IDream is currently undertaking a comprehensive strategic realignment
                initiative aimed at sharpening our business focus and positioning the
                company for sustainable growth in the evolving entertainment landscape.
              </p>
              <p className={styles.text} data-sr="text">
                This transformation is driven by our commitment to creating
                exceptional value for all stakeholders while maintaining our leadership
                position in the film and entertainment infrastructure sector.
              </p>
            </div>
            <div className={styles.quoteBox} data-sr="quote">
              <p>
                &ldquo;Our strategic realignment is not just about adaptation—it&apos;s
                about leading the transformation of entertainment infrastructure for the
                digital age.&rdquo;
              </p>
            </div>
          </div>

          {/* Right Column */}
          <div className={styles.rightCol}>
            {/* Desktop View List Container */}
            <div ref={listRef} className={styles.desktopList}>
              {focusItems.map((item, index) => (
                <div
                  key={`desktop-${item.title}`}
                  className={`${styles.item} ${
                    index % 2 === 0 ? styles.itemBlue : styles.itemPink
                  }`}
                  data-sr="item"
                >
                  <div className={styles.itemIconWrap} data-sr="icon">
                    <Image
                      src={item.icon}
                      alt={item.title}
                      width={24}
                      height={24}
                      className={styles.itemIcon}
                    />
                  </div>
                  <div className={styles.itemContent}>
                    <h3 className={styles.itemTitle}>{item.title}</h3>
                    <p className={styles.itemText}>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Mobile Native Swiper Container */}
            <div ref={sliderRef} className={styles.mobileSliderWrapper}>
              <div className={styles.sliderClip}>
                <div className={styles.sliderTrack}>
                  {focusItems.map((item, index) => (
                    <div
                      key={`mobile-${item.title}`}
                      className={`${styles.item} ${
                        index % 2 === 0 ? styles.itemBlue : styles.itemPink
                      }`}
                    >
                      <div className={styles.itemIconWrap}>
                        <Image
                          src={item.icon}
                          alt={item.title}
                          width={24}
                          height={24}
                          className={styles.itemIcon}
                        />
                      </div>
                      <div className={styles.itemContent}>
                        <h3 className={styles.itemTitle}>{item.title}</h3>
                        <p className={styles.itemText}>{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Integrated Pillars Section */}
        <StrategicPillars />
      </div>
    </section>
  );
}