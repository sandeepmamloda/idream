"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./Leadership.module.css";

interface TeamMember {
  name: string;
  role: string;
  image: string;
  badge?: string; // small label in the open card, e.g. "DIRECTOR"
  bio?: string; // shown when the card is opened
  tags?: string[]; // row at the bottom of the open card
}

type TabKey = "board" | "management";

/* ─── Content — change here ───────────────────────────── */
const DESCRIPTION_LINE_1 = "The Board of Directors was reconstituted with effect";
const DESCRIPTION_LINE_2 = "from 24 June 2026. Meet our Directors and Key Managerial Personnel.";

const TEAM: Record<TabKey, TeamMember[]> = {
  board: [
    {
      name: "Mr. YungKug Kim",
      role: "Chief Executive Officer",
      image: "/images/team1.png",
      // bio: "…",
    },
    {
      name: "Mr. Jaswinder Singh",
      role: "Chief Financial Officer",
      image: "/images/team2.png",
      // bio: "…",
    },
    {
      name: "Ms. Santosee Narayan Majhi",
      role: "Company Secretary & Compliance Officer",
      image: "/images/team3.png",
      // bio: "…",
    },
  ],
  management: [
    // Add management team members here — same shape as above
  ],
};

const TABS: { key: TabKey; label: string }[] = [
  { key: "board", label: "Board of Director" },
  { key: "management", label: "Management Team" },
];

export default function Leadership() {
  const [activeTab, setActiveTab] = useState<TabKey>("board");
  const [openCardIndex, setOpenCardIndex] = useState<number | null>(null);

  const currentMembers = TEAM[activeTab];

  const selectTab = (key: TabKey) => {
    setActiveTab(key);
    setOpenCardIndex(null);
  };

  const toggleCardOverlay = (index: number) => {
    setOpenCardIndex((current) => (current === index ? null : index));
  };

  // Escape closes an open card
  useEffect(() => {
    if (openCardIndex === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenCardIndex(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openCardIndex]);

  return (
    <section className={styles.leadershipSection} aria-labelledby="leadership-title">
      <div className={styles.container}>
        {/* Header: title left, description right */}
        <div className={styles.headerBlock}>
          <h2 id="leadership-title" className={styles.title}>
            <span aria-hidden="true">// </span>
            Our Leadership
          </h2>
          <p className={styles.description}>
            {DESCRIPTION_LINE_1} <br className={styles.desktopOnly} />
            {DESCRIPTION_LINE_2}
          </p>
        </div>

        {/* Tabs */}
        <div className={styles.tabToggleRow} role="tablist" aria-label="Leadership groups">
          {TABS.map((tab) => {
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls="leadership-panel"
                onClick={() => selectTab(tab.key)}
                className={`${styles.tabBtn} ${active ? styles.activeTab : styles.inactiveTab}`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Cards */}
        <div id="leadership-panel" role="tabpanel">
          {currentMembers.length === 0 ? (
            <p className={styles.emptyState}>Details will be updated shortly.</p>
          ) : (
            <div className={styles.teamGrid}>
              {currentMembers.map((member, index) => {
                const isOverlayOpen = openCardIndex === index;
                const overlayId = `leader-${activeTab}-${index}`;

                return (
                  <article key={member.name} className={styles.cardContainer}>
                    {/* Photo + footer */}
                    <div className={styles.imageFrame}>
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        sizes="(max-width: 599px) 100vw, (max-width: 1023px) 50vw, 33vw"
                        className={styles.avatar}
                      />
                    </div>

                    <div className={styles.cardFooter}>
                      <div className={styles.metaTexts}>
                        <h3 className={styles.memberName}>{member.name}</h3>
                        <span className={styles.memberRole}>{member.role}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleCardOverlay(index)}
                        className={styles.actionBtn}
                        aria-label={`${isOverlayOpen ? "Close" : "Open"} profile of ${member.name}`}
                        aria-expanded={isOverlayOpen}
                        aria-controls={overlayId}
                      >
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                          <path d="M6 1V11M1 6H11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                      </button>
                    </div>

                    {/* Sliding profile sheet */}
                    <div
                      id={overlayId}
                      className={`${styles.slidingOverlay} ${isOverlayOpen ? styles.overlayOpened : ""}`}
                    >
                      <div className={styles.overlayTop}>
                        {member.badge ? (
                          <span className={styles.overlayPartnerBadge}>
                            <span className={styles.dot} aria-hidden="true">●</span>
                            {member.badge}
                          </span>
                        ) : (
                          <span />
                        )}
                        <button
                          type="button"
                          onClick={() => setOpenCardIndex(null)}
                          className={styles.closeBtn}
                          aria-label={`Close profile of ${member.name}`}
                        >
                          ×
                        </button>
                      </div>

                      <div className={styles.overlayBody}>
                        <p className={styles.overlayName}>{member.name}</p>

                        <div className={styles.roleBadgeWrapper}>
                          <span className={styles.overlayRoleBadge}>{member.role}</span>
                        </div>

                        {member.bio && <p className={styles.overlayBioText}>{member.bio}</p>}
                      </div>

                      {member.tags && member.tags.length > 0 && (
                        <div className={styles.overlayFooterTags}>
                          {member.tags.map((tag) => (
                            <span key={tag} className={styles.footerTagItem}>
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}