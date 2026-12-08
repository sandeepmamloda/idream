"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./InvestorRelations.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/* After each animation finishes, GSAP removes the inline styles it added,
   so the section ends up styled only by InvestorRelations.module.css. */
const CLEAR = "transform,opacity,visibility";

/* Same feel as the old Framer easing [0.16, 1, 0.3, 1] */
const EASE = "expo.out";

const tabs = ["Overview", "Financial", "News", "Governance"] as const;
type Tab = (typeof tabs)[number];

const tabContent: Record<
  Tab,
  {
    cards: { label: string; mainValue: string; subValue: string }[];
    whyInvestTitle: string;
    highlights: { title: string; subtitle: string }[];
  }
> = {
  Overview: {
    cards: [
      { label: "STOCK EXCHANGE", mainValue: "BSE", subValue: "Bombay Stock Exchange" },
      { label: "INCORPORATED", mainValue: "1981", subValue: "45+ Years of Excellence" },
      { label: "SECTOR", mainValue: "Media", subValue: "Film & Entertainment" },
    ],
    whyInvestTitle: "Why Invest in IDream?",
    highlights: [
      { title: "Established Track Record", subtitle: "Over 45 years of industry leadership and expertise" },
      { title: "Strategic Position", subtitle: "Well-positioned in high-growth entertainment sector" },
      { title: "Transformation Focus", subtitle: "Active strategic realignment for enhanced value" },
      { title: "Strong Governance", subtitle: "Commitment to transparency and best practices" },
    ],
  },
  Financial: { cards: [], whyInvestTitle: "", highlights: [] },
  News: { cards: [], whyInvestTitle: "", highlights: [] },
  Governance: { cards: [], whyInvestTitle: "", highlights: [] },
};

const financialDocuments = [
  "Annual Reports",
  "Quarterly Reports",
  "Financial Statements",
  "Investor Presentations",
];

const governanceDocuments = [
  "Board of Directors",
  "Code of Conduct",
  "Policies & Procedures",
  "Shareholder Information",
];

const newsItems = [
  {
    date: "April 24, 2026",
    title: "Strategic Realignment Initiative Announced",
    description:
      "Company announces comprehensive strategic realignment to enhance stakeholders value.",
  },
  {
    date: "April 24, 2026",
    title: "Strategic Realignment Initiative Announced",
    description:
      "Company announces comprehensive strategic realignment to enhance stakeholders value.",
  },
  {
    date: "April 24, 2026",
    title: "Strategic Realignment Initiative Announced",
    description:
      "Company announces comprehensive strategic realignment to enhance stakeholders value.",
  },
];

/* ─── Hover effects (replace Framer's whileHover / whileTap) ───────────────
   Put data-hover="…" on an element:
     lift     → moves up 6px      lift-sm  → up 4px
     nudge    → right 4px         nudge-lg → right 6px
     press    → grows to 1.02, presses to 0.98 on click                    */
const HOVER = {
  lift: { y: -6 },
  "lift-sm": { y: -4 },
  nudge: { x: 4 },
  "nudge-lg": { x: 6 },
  press: { scale: 1.02 },
} as const;

type HoverType = keyof typeof HOVER;

/* Some elements have `transition: all` in the CSS. If GSAP moves them while
   CSS is also transitioning `transform`, the two fight and it stutters.
   This swaps `all` for the same list minus `transform` (same duration and
   easing), so colours/borders still fade exactly as before. */
function keepCssTransitionsOffTransform(el: HTMLElement) {
  const cs = getComputedStyle(el);
  const props = cs.transitionProperty;
  if (!props.includes("all") && !props.includes("transform")) return () => {};

  const duration = cs.transitionDuration.split(",")[0].trim();
  const timing = cs.transitionTimingFunction.split(/,(?![^(]*\))/)[0].trim();
  const list = ["background-color", "color", "border-color", "box-shadow", "opacity"]
    .map((p) => `${p} ${duration} ${timing}`)
    .join(", ");

  const previous = el.style.transition;
  el.style.transition = list;
  return () => {
    el.style.transition = previous;
  };
}

export default function InvestorRelations() {
  const [activeTab, setActiveTab] = useState<Tab>("Overview");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [menuMounted, setMenuMounted] = useState(false); // stays mounted while the close animation plays

  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const tabBarRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const firstContentRun = useRef(true);

  const content = tabContent[activeTab];

  const handleTabSelect = (tab: Tab) => {
    setActiveTab(tab);
    setDropdownOpen(false);
  };

  const toggleDropdown = () => {
    if (dropdownOpen) {
      setDropdownOpen(false);
    } else {
      setMenuMounted(true);
      setDropdownOpen(true);
    }
  };

  /* Attaches hover listeners to every [data-hover] inside `root` */
  const bindHover = (
    root: Element,
    contextSafe: (fn: () => void) => () => void
  ) => {
    const offs: Array<() => void> = [];

    root.querySelectorAll<HTMLElement>("[data-hover]").forEach((el) => {
      const type = el.dataset.hover as HoverType;
      const vars = HOVER[type];
      if (!vars) return;
      const isPress = type === "press";

      const enter = contextSafe(() => {
        gsap.to(el, {
          ...vars,
          duration: 0.25,
          ease: isPress ? "back.out(2)" : "power2.out",
          overwrite: "auto",
        });
      });
      const leave = contextSafe(() => {
        gsap.to(el, {
          x: 0,
          y: 0,
          scale: 1,
          duration: 0.25,
          ease: "power2.out",
          overwrite: "auto",
          clearProps: "transform",
        });
      });
      const down = contextSafe(() => {
        gsap.to(el, { scale: 0.98, duration: 0.12, ease: "power2.out", overwrite: "auto" });
      });
      const up = contextSafe(() => {
        gsap.to(el, { scale: 1.02, duration: 0.25, ease: "back.out(2)", overwrite: "auto" });
      });

      el.addEventListener("mouseenter", enter);
      el.addEventListener("mouseleave", leave);
      if (isPress) {
        el.addEventListener("pointerdown", down);
        el.addEventListener("pointerup", up);
      }

      offs.push(() => {
        el.removeEventListener("mouseenter", enter);
        el.removeEventListener("mouseleave", leave);
        if (isPress) {
          el.removeEventListener("pointerdown", down);
          el.removeEventListener("pointerup", up);
        }
      });
    });

    return () => offs.forEach((off) => off());
  };

  /* ── 1. Static parts: header, tab bar, dropdown trigger (scroll-based) ── */
  useGSAP(
    (_context, contextSafe) => {
      const mm = gsap.matchMedia();

      // Tab buttons have `transition: all` in the CSS — keep it off `transform`
      const tabButtons = gsap.utils.toArray<HTMLElement>("[data-tab-button]");
      const restoreTransitions = tabButtons.map(keepCssTransitionsOffTransform);

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const trigger = (el: Element | null, start = "top 80%") => ({
          trigger: el,
          start,
          once: true, // plays a single time — never replays or reverses
        });

        const header = headerRef.current;
        if (header) {
          gsap
            .timeline({
              scrollTrigger: trigger(header),
              defaults: { ease: EASE },
            })
            .from(header.querySelector("[data-ir='eyebrow']"), {
              y: 24,
              autoAlpha: 0,
              duration: 0.8,
              clearProps: CLEAR,
            })
            .from(
              header.querySelector("[data-ir='title']"),
              { y: 30, autoAlpha: 0, duration: 0.9, clearProps: CLEAR },
              "-=0.6"
            )
            .from(
              header.querySelector("[data-ir='line']"),
              {
                scaleX: 0, // grows out from the centre
                duration: 1,
                ease: "power2.inOut",
                clearProps: "transform",
              },
              "-=0.6"
            )
            .from(
              header.querySelector("[data-ir='desc']"),
              { y: 20, autoAlpha: 0, duration: 0.8, clearProps: CLEAR },
              "-=0.7"
            );
        }

        [tabBarRef.current, dropdownRef.current].forEach((el) => {
          if (!el) return;
          gsap.from(el, {
            y: 20,
            autoAlpha: 0,
            duration: 0.8,
            ease: EASE,
            clearProps: CLEAR,
            scrollTrigger: trigger(el, "top 90%"),
          });
        });
      });

      // Hover on the desktop tab buttons (mouse devices only)
      mm.add(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          const tabBar = tabBarRef.current;
          return tabBar ? bindHover(tabBar, contextSafe!) : undefined;
        }
      );

      return () => restoreTransitions.forEach((restore) => restore());
    },
    { scope: sectionRef }
  );

  /* ── 2. Tab content: first time on scroll, then on every tab switch ── */
  useGSAP(
    (_context, contextSafe) => {
      const root = contentRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      // Rows/buttons with `transition: all` in the CSS — keep it off `transform`
      const restoreTransitions = gsap.utils
        .toArray<HTMLElement>("[data-hover]", root)
        .map(keepCssTransitionsOffTransform);

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const items = root.querySelectorAll("[data-reveal]");
        if (!items.length) return;

        const vars: gsap.TweenVars = {
          y: 30,
          autoAlpha: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: EASE,
          clearProps: CLEAR,
        };

        if (firstContentRun.current) {
          // first load: wait until the panel scrolls into view (plays once)
          gsap.from(items, {
            ...vars,
            scrollTrigger: {
              trigger: root,
              start: "top 85%",
              once: true, // plays a single time — never replays or reverses
            },
          });
        } else {
          // tab switch: play straight away
          gsap.from(items, vars);
        }
      });

      mm.add(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => bindHover(root, contextSafe!)
      );

      firstContentRun.current = false;

      return () => restoreTransitions.forEach((restore) => restore());
    },
    { dependencies: [activeTab], scope: contentRef, revertOnUpdate: true }
  );

  /* ── 3. Mobile dropdown open / close (replaces AnimatePresence) ── */
  useGSAP(
    (_context, contextSafe) => {
      const menu = menuRef.current;
      if (!menu) return;

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const duration = reduce ? 0 : 0.2;

      if (dropdownOpen) {
        gsap.fromTo(
          menu,
          { autoAlpha: 0, y: -10, scaleY: 0.95, transformOrigin: "top center" },
          {
            autoAlpha: 1,
            y: 0,
            scaleY: 1,
            duration,
            ease: "power1.out",
            overwrite: true,
            clearProps: `${CLEAR},transformOrigin`,
          }
        );
      } else {
        gsap.to(menu, {
          autoAlpha: 0,
          y: -10,
          scaleY: 0.95,
          transformOrigin: "top center",
          duration,
          ease: "power1.in",
          overwrite: true,
          onComplete: contextSafe!(() => setMenuMounted(false)),
        });
      }
    },
    { dependencies: [dropdownOpen, menuMounted], scope: sectionRef }
  );

  return (
    <section ref={sectionRef} id="investor-relations" className={styles.section}>
      <div className={styles.container}>
        {/* Header Section */}
        <div ref={headerRef} className={styles.headerWrapper}>
          <span className={styles.subTitleText} data-ir="eyebrow">
            INVESTORS
          </span>
          <h2 className={styles.mainTitleText} data-ir="title">
            Investor Relations
          </h2>
          <div className={styles.gradientLineTracker} data-ir="line" />
          <p className={styles.descriptionText} data-ir="desc">
            Committed to transparency and creating long-term stakeholder value
          </p>
        </div>

        {/* Desktop Tab Selector Layout */}
        <div ref={tabBarRef} className={styles.tabBarContainer}>
          <div className={styles.tabGrid}>
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                className={`${styles.tabItemButton} ${activeTab === tab ? styles.tabActive : ""}`}
                onClick={() => handleTabSelect(tab)}
                data-tab-button
                data-hover="press"
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile Dropdown Layout */}
        <div ref={dropdownRef} className={styles.mobileDropdownContainer}>
          <button
            className={styles.dropdownSelectorTrigger}
            onClick={toggleDropdown}
            type="button"
            aria-expanded={dropdownOpen}
          >
            <span>{activeTab}</span>
            <div className={`${styles.dropdownArrowIcon} ${dropdownOpen ? styles.arrowRotate : ""}`}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6 9L12 15L18 9" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </button>

          {menuMounted && (
            <div ref={menuRef} className={styles.dropdownFloatingMenu}>
              {tabs.map((tab) => (
                <button
                  key={`drop-${tab}`}
                  className={`${styles.dropdownOptionRow} ${activeTab === tab ? styles.optionActive : ""}`}
                  onClick={() => handleTabSelect(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Main Content Wrapper Panels */}
        <div ref={contentRef} className={styles.contentBodyWrapper}>
          {activeTab === "Overview" && (
            <>
              {/* Desktop view Grid */}
              <div className={styles.cardsLayoutGrid}>
                {content.cards.map((card, idx) => (
                  <div
                    key={idx}
                    className={styles.metricCard}
                    data-reveal
                    data-hover="lift"
                  >
                    <span className={styles.cardExchangeLabel}>{card.label}</span>
                    <span className={styles.cardBseHeading}>{card.mainValue}</span>
                    <span className={styles.cardBombaySubtext}>{card.subValue}</span>
                  </div>
                ))}
              </div>

              {/* Mobile Native Swipeable Metrics View */}
              <div className={styles.mobileCardsSlider}>
                <div className={styles.sliderClip}>
                  <div className={styles.sliderTrack}>
                    {content.cards.map((card, idx) => (
                      <div key={`slide-${idx}`} className={styles.metricCard}>
                        <span className={styles.cardExchangeLabel}>{card.label}</span>
                        <span className={styles.cardBseHeading}>{card.mainValue}</span>
                        <span className={styles.cardBombaySubtext}>{card.subValue}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Why Invest Feature Blocks */}
              <div className={styles.whyInvestBlock} data-reveal>
                <h3 className={styles.whyInvestTitle} data-reveal>
                  {content.whyInvestTitle}
                </h3>
                <div className={styles.highlightsGridDisplay}>
                  {content.highlights.map((highlight, index) => (
                    <div
                      key={index}
                      className={styles.highlightRowItem}
                      data-reveal
                      data-hover="nudge"
                    >
                      <div className={styles.checkboxContainerSquare}>
                        <svg width="12" height="10" viewBox="0 0 12 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M1 5L4.5 8.5L11 1.5" stroke="#06257E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                      <div className={styles.highlightTextDetails}>
                        <h4 className={styles.highlightHeadingTitle}>{highlight.title}</h4>
                        <p className={styles.highlightParagraphDesc}>{highlight.subtitle}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {activeTab === "Financial" && (
            <div className={styles.documentSection} data-reveal>
              <h3 className={styles.documentTitle}>Financial Information</h3>
              {financialDocuments.map((item) => (
                <button
                  className={styles.documentRow}
                  key={item}
                  data-reveal
                  data-hover="nudge-lg"
                >
                  <span>{item}</span>
                  <Image
                    src="/icons/Arrow.png"
                    alt="Arrow"
                    width={24}
                    height={24}
                    className={styles.arrowIcon}
                  />
                </button>
              ))}
            </div>
          )}

          {activeTab === "Governance" && (
            <div className={styles.documentSection} data-reveal>
              <h3 className={styles.documentTitle}>Corporate Governance</h3>
              {governanceDocuments.map((item) => (
                <button
                  className={styles.documentRow}
                  key={item}
                  data-reveal
                  data-hover="nudge-lg"
                >
                  <span>{item}</span>
                  <Image
                    src="/icons/Arrow.png"
                    alt="Arrow"
                    width={24}
                    height={24}
                    className={styles.arrowIcon}
                  />
                </button>
              ))}
            </div>
          )}

          {activeTab === "News" && (
            <div className={styles.newsSection} data-reveal>
              <h2 className={styles.newsHeading}>Latest Announcements</h2>
              {newsItems.map((news, index) => (
                <div
                  className={styles.newsCard}
                  key={index}
                  data-reveal
                  data-hover="lift-sm"
                >
                  <p className={styles.newsDate}>{news.date}</p>
                  <h3 className={styles.newsTitle}>{news.title}</h3>
                  <p className={styles.newsDescription}>{news.description}</p>
                </div>
              ))}
              <button
                className={styles.allAnnouncementsBtn}
                data-reveal
                data-hover="press"
              >
                All Announcements
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}