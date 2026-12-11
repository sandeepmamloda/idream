"use client";

import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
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

/* ─── Contact links — change here ─────────────────────── */
const INVESTOR_EMAIL = "investor.relations@idreamfilminfra.in"; // TODO: confirm the real address
const INVESTOR_PAGE = "/investors";

/* ─── Tabs & their panels ─────────────────────────────── */
const tabs = [
  "Financial Results",
  "Shareholding Pattern",
  "Stock Exchange Disclosures",
  "Policies & Disclosures",
] as const;
type Tab = (typeof tabs)[number];

type MetricCard = { label: string; value: string; sub?: string };
type NewsItem = { date: string; title: string; description: string };

type Panel =
  | { kind: "cards"; cards: MetricCard[] }
  | { kind: "documents"; title: string; items: string[] }
  | { kind: "news"; title: string; items: NewsItem[] };

const panels: Record<Tab, Panel> = {
  "Financial Results": {
    kind: "cards",
    cards: [
      { label: "Stock Exchange", value: "BSE LIMITED", sub: "Bombay Stock Exchange" },
      {
        label: "Scrip Code / ISIN",
        value: "Scrip Code 504375 / Scrip ID IDREAM / ISIN INE459E01012",
      },
      { label: "Incorporated", value: "3rd October 1981", sub: "45+ Years" },
      { label: "Segments", value: "Film Infrastructure Technology & Security Solutions" },
    ],
  },
  "Shareholding Pattern": {
    kind: "documents",
    title: "Shareholding Pattern",
    items: [
      "Quarterly Shareholding Pattern",
      "Promoter & Promoter Group Holding",
      "Public Shareholding",
      "Shareholder Information",
    ],
  },
  "Stock Exchange Disclosures": {
    kind: "news",
    title: "Latest Announcements",
    items: [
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
    ],
  },
  "Policies & Disclosures": {
    kind: "documents",
    title: "Policies & Disclosures",
    items: [
      "Board of Directors",
      "Code of Conduct",
      "Policies & Procedures",
      "Shareholder Information",
    ],
  },
};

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
   This swaps `all` for the same list minus `transform`. */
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

/* Attaches hover listeners to every [data-hover] inside `root` */
function bindHover(root: Element, contextSafe: (fn: () => void) => () => void) {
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
}

const tabId = (i: number) => `ir-tab-${i}`;
const PANEL_ID = "ir-panel";

export default function InvestorRelations() {
  const [activeTab, setActiveTab] = useState<Tab>(tabs[0]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [menuMounted, setMenuMounted] = useState(false); // stays mounted while the close animation plays

  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const tabBarRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);
  const firstContentRun = useRef(true);

  const panel = panels[activeTab];
  const activeIndex = tabs.indexOf(activeTab);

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

  /* Arrow keys move between tabs (standard tablist behaviour) */
  const onTabKeyDown = (e: ReactKeyboardEvent<HTMLButtonElement>, i: number) => {
    let next = -1;
    if (e.key === "ArrowRight") next = (i + 1) % tabs.length;
    if (e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = tabs.length - 1;
    if (next < 0) return;
    e.preventDefault();
    setActiveTab(tabs[next]);
    document.getElementById(tabId(next))?.focus();
  };

  /* Close the mobile dropdown on outside click / Escape */
  useEffect(() => {
    if (!dropdownOpen) return;
    const onDown = (e: PointerEvent) => {
      if (!dropdownRef.current?.contains(e.target as Node)) setDropdownOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDropdownOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [dropdownOpen]);

  /* ── 1. Static parts: header, tab bar, dropdown, contact banner ── */
  useGSAP(
    (_context, contextSafe) => {
      const mm = gsap.matchMedia();

      const tabButtons = gsap.utils.toArray<HTMLElement>("[data-tab-button]");
      const restoreTransitions = tabButtons.map(keepCssTransitionsOffTransform);

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const trigger = (el: Element | null, start = "top 80%") => ({
          trigger: el,
          start,
          once: true,
        });

        const header = headerRef.current;
        if (header) {
          gsap
            .timeline({ scrollTrigger: trigger(header), defaults: { ease: EASE } })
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
              { scaleX: 0, duration: 1, ease: "power2.inOut", clearProps: "transform" },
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

        const contact = contactRef.current;
        if (contact) {
          gsap
            .timeline({ scrollTrigger: trigger(contact, "top 85%"), defaults: { ease: EASE } })
            .from(contact, { y: 40, autoAlpha: 0, duration: 0.9, clearProps: CLEAR })
            .from(
              contact.querySelectorAll("[data-contact]"),
              { y: 16, autoAlpha: 0, duration: 0.7, stagger: 0.1, clearProps: CLEAR },
              "-=0.5"
            );
        }
      });

      mm.add(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          const offs: Array<() => void> = [];
          if (tabBarRef.current) offs.push(bindHover(tabBarRef.current, contextSafe!));
          if (contactRef.current) offs.push(bindHover(contactRef.current, contextSafe!));
          return () => offs.forEach((off) => off());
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
          gsap.from(items, {
            ...vars,
            scrollTrigger: { trigger: root, start: "top 85%", once: true },
          });
        } else {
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

  /* ── 3. Mobile dropdown open / close ── */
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
    <section
      ref={sectionRef}
      id="investor-relations"
      className={styles.section}
      aria-labelledby="ir-heading"
    >
      <div className={styles.container}>
        {/* ── Header ── */}
        <div ref={headerRef} className={styles.header}>
          <span className={styles.eyebrow} data-ir="eyebrow">
            Investors
          </span>
          <h2 id="ir-heading" className={styles.title} data-ir="title">
            Investor Relations
          </h2>
          <div className={styles.gradientLine} data-ir="line" aria-hidden="true" />
          <p className={styles.description} data-ir="desc">
            Committed to transparency and creating long-term stakeholder value.
          </p>
        </div>

        {/* ── Desktop / tablet tabs ── */}
        <div ref={tabBarRef} className={styles.tabBar}>
          <div className={styles.tabList} role="tablist" aria-label="Investor information">
            {tabs.map((tab, i) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  id={tabId(i)}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls={PANEL_ID}
                  tabIndex={active ? 0 : -1}
                  className={`${styles.tab} ${active ? styles.tabActive : ""}`}
                  onClick={() => handleTabSelect(tab)}
                  onKeyDown={(e) => onTabKeyDown(e, i)}
                  data-tab-button
                  data-hover="press"
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Mobile dropdown ── */}
        <div ref={dropdownRef} className={styles.mobileDropdown}>
          <button
            className={styles.dropdownTrigger}
            onClick={toggleDropdown}
            type="button"
            aria-expanded={dropdownOpen}
            aria-haspopup="listbox"
          >
            <span>{activeTab}</span>
            <span
              className={`${styles.dropdownArrow} ${dropdownOpen ? styles.arrowRotate : ""}`}
              aria-hidden="true"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M6 9L12 15L18 9"
                  stroke="white"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </button>

          {menuMounted && (
            <div ref={menuRef} className={styles.dropdownMenu} role="listbox">
              {tabs.map((tab) => (
                <button
                  key={`drop-${tab}`}
                  type="button"
                  role="option"
                  aria-selected={activeTab === tab}
                  className={`${styles.dropdownOption} ${activeTab === tab ? styles.optionActive : ""}`}
                  onClick={() => handleTabSelect(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ── Active tab panel ── */}
        <div
          ref={contentRef}
          id={PANEL_ID}
          role="tabpanel"
          aria-labelledby={tabId(activeIndex)}
          className={styles.panel}
        >
          {panel.kind === "cards" && (
            <div className={styles.cardsGrid}>
              {panel.cards.map((card) => (
                <div key={card.label} className={styles.metricCard} data-reveal data-hover="lift">
                  <span className={styles.cardLabel}>{card.label}</span>
                  <span className={styles.cardValue}>{card.value}</span>
                  {card.sub && <span className={styles.cardSub}>{card.sub}</span>}
                </div>
              ))}
            </div>
          )}

          {panel.kind === "documents" && (
            <div className={styles.documentSection} data-reveal>
              <h3 className={styles.documentTitle}>{panel.title}</h3>
              {panel.items.map((item) => (
                <button
                  type="button"
                  className={styles.documentRow}
                  key={item}
                  data-reveal
                  data-hover="nudge-lg"
                >
                  <span>{item}</span>
                  <Image
                    src="/icons/Arrow.png"
                    alt=""
                    width={24}
                    height={24}
                    className={styles.arrowIcon}
                  />
                </button>
              ))}
            </div>
          )}

          {panel.kind === "news" && (
            <div className={styles.newsSection} data-reveal>
              <h3 className={styles.newsHeading}>{panel.title}</h3>
              {panel.items.map((news, index) => (
                <article className={styles.newsCard} key={index} data-reveal data-hover="lift-sm">
                  <p className={styles.newsDate}>{news.date}</p>
                  <h4 className={styles.newsTitle}>{news.title}</h4>
                  <p className={styles.newsDescription}>{news.description}</p>
                </article>
              ))}
              <button
                type="button"
                className={styles.allAnnouncementsBtn}
                data-reveal
                data-hover="press"
              >
                All Announcements
              </button>
            </div>
          )}
        </div>

        {/* ── Investor contact banner ── */}
        <div ref={contactRef} className={styles.contact}>
          <h3 className={styles.contactTitle} data-contact>
            Investor Contact
          </h3>
          <p className={styles.contactText} data-contact>
            For investor relations inquiries, financial information, or corporate
            governance questions, please contact our investor relations team.
          </p>
          <div className={styles.contactActions} data-contact>
            <a href={`mailto:${INVESTOR_EMAIL}`} className={styles.contactBtn} data-hover="press">
              Email Investor Relations
            </a>
            <Link href={INVESTOR_PAGE} className={styles.contactBtn} data-hover="press">
              Go to Investor Relations
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}