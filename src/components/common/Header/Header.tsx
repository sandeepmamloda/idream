"use client";

import { useEffect, useState } from "react";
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

const CONTACT_HREF = "/contact";
// Must match the drawer breakpoint in Header.module.css
const DRAWER_QUERY = "(max-width: 1024px)";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const closeMenu = () => setMenuOpen(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname?.startsWith(`${href}/`);

  // Close drawer on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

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

  // If the window grows past the drawer breakpoint, close the drawer
  useEffect(() => {
    const mq = window.matchMedia(DRAWER_QUERY);
    const onChange = (e: MediaQueryListEvent) => !e.matches && setMenuOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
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