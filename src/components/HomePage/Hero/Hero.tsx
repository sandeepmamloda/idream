"use client";

import { useRef, type CSSProperties } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./Hero.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const HEADING = "iDream Film Infrastructure Company Limited";

/* Bottom news strip — change text / link here */
const NEWS = {
  text: "iDream Film Infrastructure acquires ETUNNEL Inc., South Korea",
  href: "/news-room",
};

/* Each heading word sits in a clipping "mask" and slides up into view.
   Inline styles so Hero.module.css stays exactly the same. */
const wordMaskStyle: CSSProperties = {
  display: "inline-block",
  overflow: "hidden",
  verticalAlign: "top",
  paddingBottom: "0.1em", // keeps descenders (g, p) from being clipped
  marginBottom: "-0.1em",
};

const wordStyle: CSSProperties = {
  display: "inline-block",
  willChange: "transform",
};

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const mediaWrapRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const newsRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      /* ── Full animation ─────────────────────────────── */
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        // container starts hidden (inline style) so nothing flashes before GSAP runs
        tl.set(containerRef.current, { autoAlpha: 1 })

          // 1. Eyebrows
          .from("[data-hero='eyebrow']", {
            y: 24,
            autoAlpha: 0,
            duration: 0.8,
            stagger: 0.12,
          })

          // 2. Heading — words rise out of their masks
          .from(
            "[data-hero-word]",
            {
              yPercent: 110,
              duration: 1,
              stagger: 0.06,
              ease: "power4.out",
            },
            "-=0.45"
          )

          // 3. Lead + body text
          .from(
            "[data-hero='text']",
            {
              y: 20,
              autoAlpha: 0,
              duration: 0.8,
              stagger: 0.12,
            },
            "-=0.6"
          )

          // 4. Buttons pop in.
          //    CSS transition is switched off while GSAP moves them (otherwise
          //    the two fight and it stutters), then both are cleared so the
          //    normal CSS hover effect works again.
          .set("[data-hero='btn']", { transition: "none" }, "<")
          .from(
            "[data-hero='btn']",
            {
              y: 20,
              scale: 0.96,
              autoAlpha: 0,
              duration: 0.7,
              stagger: 0.1,
              ease: "back.out(1.6)",
              clearProps: "transform,transition",
            },
            "-=0.5"
          )

          // 5. Video card slides in from the right, runs alongside the text
          .from(
            mediaRef.current,
            {
              x: 60,
              scale: 0.94,
              autoAlpha: 0,
              duration: 1.2,
              ease: "power3.out",
              clearProps: "transform", // restores the CSS translateZ(0) Safari fix
            },
            0.35
          )

          // 6. Video settles from a slight zoom inside the card
          .from(
            videoRef.current,
            {
              scale: 1.15,
              duration: 1.8,
              ease: "power2.out",
            },
            0.35
          )

          // 7. News strip rises from the bottom edge (hero clips it)
          .fromTo(
            newsRef.current,
            { yPercent: 100, autoAlpha: 0 },
            {
              yPercent: 0,
              autoAlpha: 1,
              duration: 0.9,
              ease: "power3.out",
              clearProps: "transform",
            },
            0.9
          );
      });

      /* ── Gentle scroll parallax (desktop only) ──────── */
      mm.add(
        "(min-width: 1025px) and (prefers-reduced-motion: no-preference)",
        () => {
          const scrollOpts = {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          };

          gsap.to(contentRef.current, {
            yPercent: -8,
            ease: "none",
            scrollTrigger: scrollOpts,
          });

          gsap.to(mediaWrapRef.current, {
            yPercent: -14,
            ease: "none",
            scrollTrigger: { ...scrollOpts },
          });
        }
      );

      /* ── Reduced motion: just show everything ───────── */
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set([containerRef.current, newsRef.current], { autoAlpha: 1 });
        videoRef.current?.pause();
      });
    },
    { scope: sectionRef }
  );

  const words = HEADING.split(" ");

  return (
    <section
      ref={sectionRef}
      id="home"
      className={styles.hero}
      aria-labelledby="hero-heading"
    >
      <div
        ref={containerRef}
        className={styles.container}
        style={{ visibility: "hidden" }}
      >
        {/* ── Left: text ── */}
        <div ref={contentRef} className={styles.content}>
          <p className={styles.eyebrow} data-hero="eyebrow">
            Listed on BSE Limited · Scrip Code 504375
          </p>

          {/* <p
            className={`${styles.eyebrow} ${styles.eyebrowSecondary}`}
            data-hero="eyebrow"
          >
            The Transformation Deal · 2026
          </p> */}

          <h1 id="hero-heading" className={styles.heading} aria-label={HEADING}>
            {words.map((word, i) => (
              <span key={`${word}-${i}`} aria-hidden="true">
                <span style={wordMaskStyle}>
                  <span data-hero-word style={wordStyle}>
                    {word}
                  </span>
                </span>
                {i < words.length - 1 ? " " : null}
              </span>
            ))}
          </h1>

          {/* <p className={styles.lead} data-hero="text">
            From a Mumbai studio house to a Seoul biometric champion.
          </p> */}

          <p className={styles.body} data-hero="text">
            Building infrastructure for creative industries and trusted digital identity, now with ETUNNEL, Korea’s biometric and data-security specialist.
          </p>

          <div className={styles.buttons}>
            <Link href="/our-bussinesses" className={styles.btn} data-hero="btn">
              Our Businesses
            </Link>

            <Link href="/investors" className={styles.btn} data-hero="btn">
              Investor Relations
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

        {/* ── Right: video card ── */}
        <div ref={mediaWrapRef} className={styles.mediaWrap}>
          <div ref={mediaRef} className={styles.media}>
            <video
              ref={videoRef}
              className={styles.video}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              disablePictureInPicture
              aria-hidden="true"
              tabIndex={-1}
            >
              {/* Apni video ka path yahan daalo */}
              <source src="/videos/hero.webm" type="video/webm" />
              <source src="/videos/hero.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </div>

      {/* ── Bottom: news strip ── */}
      <aside
        ref={newsRef}
        className={styles.news}
        style={{ visibility: "hidden" }}
        aria-label="Latest news"
      >
        <div className={styles.newsInner}>
          <p className={styles.newsText}>{NEWS.text}</p>
          <Link
            href="/news-room"
            className={styles.newsLink}
            aria-label={`Read more: ${NEWS.text}`}
          >
            <span aria-hidden="true">[</span>
            Read more
            <span className={styles.newsArrow} aria-hidden="true">
              →
            </span>
            <span aria-hidden="true">]</span>
          </Link>
        </div>
      </aside>

      {/* If JavaScript is off, still show the content */}
      <noscript>
        <style>{`.${styles.container},.${styles.news}{visibility:visible !important}`}</style>
      </noscript>
    </section>
  );
}