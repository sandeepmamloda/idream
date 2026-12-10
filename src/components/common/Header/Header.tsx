"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import styles from "./Header.module.css";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Businesses", href: "/our-bussinesses" },
  { label: "Subsidiaries", href: "/subsidiaries" },
  { label: "Board & Management", href: "/management" },
  { label: "Investor Relations", href: "/investors" },
  { label: "Newsroom", href: "/news-room" },
];

const CONTACT_HREF = "/contact-us";
// Extra px kept free so links never touch the logo / CTA
const FIT_SAFETY = 8;

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState(false);
  const [ready, setReady] = useState(false);
  const pathname = usePathname();

  const containerRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);

  const closeMenu = () => setMenuOpen(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname?.startsWith(`${href}/`);

  /*
    Fit check: a hidden copy of the desktop row (links + CTA) is measured with the
    current sizing tokens. If it is wider than the space left after padding + logo,
    switch to the drawer. Works whatever font / zoom / scrollbar the user has.
  */
  const checkFit = useCallback(() => {
    const container = containerRef.current;
    const measure = measureRef.current;
    if (!container || !measure) return;

    const cs = getComputedStyle(container);
    const token = (name: string) => parseFloat(cs.getPropertyValue(name)) || 0;

    const available =
      container.clientWidth - 2 * token("--pad") - token("--logo-w") - token("--row-gap");
    const needed = measure.getBoundingClientRect().width;

    setDrawerMode(needed + FIT_SAFETY > available);
    setReady(true);
  }, []);

  useIsoLayoutEffect(() => {
    checkFit();
    const ro = new ResizeObserver(checkFit);
    if (containerRef.current) ro.observe(containerRef.current);
    if (measureRef.current) ro.observe(measureRef.current);
    // Re-check once web fonts finish loading (text width changes)
    document.fonts?.ready.then(checkFit);
    return () => ro.disconnect();
  }, [checkFit]);

  // Close drawer on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Leaving drawer mode closes the drawer
  useEffect(() => {
    if (!drawerMode) setMenuOpen(false);
  }, [drawerMode]);

  // Lock body scroll + Escape to close while drawer is open
  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const headerClass = [
    styles.header,
    drawerMode ? styles.drawerMode : "",
    ready ? styles.ready : "",
  ].join(" ");

  return (
    <header className={headerClass}>
      <div className={styles.container} ref={containerRef}>
        <Link href="/" className={styles.logoContainer} onClick={closeMenu} aria-label="IDREAM home">
          <Image
            src="/images/logo.png"
            alt="IDREAM Logo"
            width={180}
            height={40}
            className={styles.logoImage}
            priority
          />
        </Link>

        <nav
          id="primary-navigation"
          className={`${styles.nav} ${menuOpen ? styles.navOpen : ""}`}
          aria-label="Primary"
        >
          <ul className={styles.navList}>
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`${styles.navLink} ${active ? styles.navLinkActive : ""}`}
                    aria-current={active ? "page" : undefined}
                    onClick={closeMenu}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Drawer-only CTA */}
          <div className={styles.mobileCtaWrapper}>
            <Link href={CONTACT_HREF} className={styles.ctaButton} onClick={closeMenu}>
              Contact Us
            </Link>
          </div>
        </nav>

        {/* Desktop CTA */}
        <Link href={CONTACT_HREF} className={`${styles.ctaButton} ${styles.desktopCta}`}>
          Contact Us
        </Link>

        <button
          type="button"
          className={`${styles.menuToggle} ${menuOpen ? styles.menuOpen : ""}`}
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
        >
          <span />
          <span />
          <span />
        </button>

        {/* Invisible measuring copy of the desktop row (links + CTA) */}
        <div className={styles.measureBox} aria-hidden="true">
          <div ref={measureRef} className={styles.measureRow}>
            <ul className={styles.navList}>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <span
                    className={`${styles.navLink} ${isActive(link.href) ? styles.navLinkActive : ""}`}
                  >
                    {link.label}
                  </span>
                </li>
              ))}
            </ul>
            <span className={`${styles.ctaButton} ${styles.measureCta}`}>Contact Us</span>
          </div>
        </div>
      </div>

      {/* Backdrop behind the drawer */}
      <div
        className={`${styles.backdrop} ${menuOpen ? styles.backdropVisible : ""}`}
        onClick={closeMenu}
        aria-hidden="true"
      />
    </header>
  );
}