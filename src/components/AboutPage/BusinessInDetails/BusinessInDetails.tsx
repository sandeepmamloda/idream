"use client";

import { useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./BusinessInDetails.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/* After each animation finishes, GSAP removes the inline styles it added,
   so the section ends up styled only by BusinessInDetails.module.css. */
const CLEAR = "transform,opacity,visibility";

/* ─── Content — change here ───────────────────────────── */
type Business = {
  key: string;
  tab: string;
  title: string;
  image: string;
  imageAlt: string;
  text: string;
};

const BUSINESSES: Business[] = [
  {
    key: "film",
    tab: "Film Infrastructure",
    title: "Film Infrastructure",
    image: "/images/about/business-in-details.jpg",
    imageAlt: "Film crew setting up lights and cameras in a studio",
    text: "iDream’s business interests span film and entertainment infrastructure, covering film production, distribution, exhibition, digital content and studio operations. Its broader business scope also extends to amusement parks, theatres and entertainment facilities, alongside emerging technology sectors such as digital identity, biometric authentication, cybersecurity, financial technology, healthcare, education, smart infrastructure and digital media. The Film Infrastructure segment is currently under development, as the Company explores opportunities across these diverse business areas.",
  },
  {
    key: "tech",
    tab: "Technology & Security Solutions",
    title: "Technology & Security Solutions",
    image: "/images/about/technology-and-security-solutions.png",
    imageAlt: "Biometric security device",
    // TODO: replace with the final copy for this segment
    text: `Through its subsidiary, ETUNNEL Inc., based in Seoul, South Korea, iDream has expanded into biometric authentication and digital security solutions. It develops and supplies a
"Total Security Solution"
across physical and cyber
security. Specialising in
P2N2 core technology,
ETUNNEL develops
products that combine
advanced biometric
recognition with secure and
convenient digital access.
Its portfolio includes finger vein authentication devices,
biometric login solutions,
fingerprint-enabled smart
ID cards, card readers and
multimodal identity
verification systems. These
solutions are designed to
support secure access,
identity verification and
authentication across
enterprise and government
environments. ·
Certifications held by
ETUNNEL include
Mastercard BSOC (2022) for
the fingerprint card, KISA
fingerprint performance
certification, ISO 9001:2015,
and NIS Security Function
Verification for DocStory.
ETUNNEL has supplied
fingerprint smart cards to
the International
Telecommunication Union
(ITU), Geneva.`,
  },
];

const tabId = (i: number) => `bid-tab-${i}`;
const PANEL_ID = "bid-panel";

export default function BusinessInDetails() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const firstPanelRun = useRef(true);

  const business = BUSINESSES[active];

  /* Arrow keys move between tabs (standard tablist behaviour) */
  const onTabKeyDown = (e: ReactKeyboardEvent<HTMLButtonElement>, i: number) => {
    let next = -1;
    if (e.key === "ArrowRight") next = (i + 1) % BUSINESSES.length;
    if (e.key === "ArrowLeft") next = (i - 1 + BUSINESSES.length) % BUSINESSES.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = BUSINESSES.length - 1;
    if (next < 0) return;
    e.preventDefault();
    setActive(next);
    document.getElementById(tabId(next))?.focus();
  };

  /* ── 1. Header + tabs: once, on scroll ── */
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const section = sectionRef.current;
        if (!section) return;

        gsap
          .timeline({
            scrollTrigger: { trigger: section, start: "top 80%", once: true },
            defaults: { ease: "power3.out" },
          })
          .from(section.querySelector("[data-bid='title']"), {
            y: 30,
            autoAlpha: 0,
            duration: 0.8,
            clearProps: CLEAR,
          })
          .from(
            section.querySelector("[data-bid='line']"),
            { scaleX: 0, duration: 1, ease: "power2.inOut", clearProps: "transform" },
            "-=0.5"
          )
          .from(
            section.querySelectorAll("[data-bid='tab']"),
            { y: 16, autoAlpha: 0, duration: 0.6, stagger: 0.1, clearProps: CLEAR },
            "-=0.6"
          );
      });
    },
    { scope: sectionRef }
  );

  /* ── 2. Panel: on scroll the first time, then on every tab switch ── */
  useGSAP(
    () => {
      const panel = panelRef.current;
      if (!panel) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const media = panel.querySelector("[data-bid='media']");
        const img = panel.querySelector("[data-bid='media'] img");
        const texts = panel.querySelectorAll("[data-bid='text']");

        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          ...(firstPanelRun.current
            ? { scrollTrigger: { trigger: panel, start: "top 80%", once: true } }
            : {}),
        });

        if (media) {
          tl.fromTo(
            media,
            { clipPath: "inset(0% 0% 100% 0% round 24px)" },
            {
              clipPath: "inset(0% 0% 0% 0% round 24px)",
              duration: 0.9,
              ease: "power3.inOut",
              clearProps: "clipPath",
            }
          );
        }
        if (img) {
          tl.from(img, { scale: 1.12, duration: 1.3, ease: "power2.out", clearProps: "transform" }, 0);
        }
        if (texts.length) {
          tl.from(texts, { y: 20, autoAlpha: 0, duration: 0.7, stagger: 0.1, clearProps: CLEAR }, 0.35);
        }
      });

      firstPanelRun.current = false;
    },
    { dependencies: [active], scope: panelRef, revertOnUpdate: true }
  );

  return (
    <section
      ref={sectionRef}
      id="businesses-in-detail"
      className={styles.section}
      aria-labelledby="bid-title"
    >
      <div className={styles.container}>
        {/* ── Header ── */}
        <div className={styles.header}>
          <h2 id="bid-title" className={styles.title} data-bid="title">
            Businesses in Detail.
          </h2>
          <span className={styles.gradientLine} data-bid="line" aria-hidden="true" />
        </div>

        {/* ── Tabs ── */}
        <div className={styles.tabs} role="tablist" aria-label="Business segments">
          {BUSINESSES.map((b, i) => {
            const isActive = i === active;
            return (
              <button
                key={b.key}
                id={tabId(i)}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={PANEL_ID}
                tabIndex={isActive ? 0 : -1}
                className={`${styles.tab} ${isActive ? styles.tabActive : ""}`}
                onClick={() => setActive(i)}
                onKeyDown={(e) => onTabKeyDown(e, i)}
                data-bid="tab"
              >
                {b.tab}
              </button>
            );
          })}
        </div>

        {/* ── Active panel ── */}
        <div
          ref={panelRef}
          id={PANEL_ID}
          role="tabpanel"
          aria-labelledby={tabId(active)}
          className={styles.panel}
        >
          <div className={styles.media} data-bid="media">
            <Image
              key={business.image}
              src={business.image}
              alt={business.imageAlt}
              fill
              sizes="(max-width: 1728px) 90vw, 1528px"
              className={styles.image}
            />
          </div>

          <h3 className={styles.panelTitle} data-bid="text">
            {business.title}
          </h3>
          <p className={styles.panelText} data-bid="text">
            {business.text}
          </p>
        </div>
      </div>
    </section>
  );
}