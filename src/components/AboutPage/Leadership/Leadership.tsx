"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./Leadership.module.css";

interface TeamMember {
  name: string;
  role: string;
  image?: string; // photo path; na ho to initials dikhenge
  badge?: string; // small label in the open card, e.g. "DIN: 00711152"
  bio?: string[]; // shown when the card is opened — har item ek paragraph
  otherPositions?: string; // "Other directorships/positions:" wala paragraph
  tags?: string[]; // row at the bottom of the open card
}

/* "Mr. Baljit Singh" -> "BS" (photo na ho to) */
function initialsOf(name: string): string {
  const words = name
    .replace(/^(Mr|Ms|Mrs|Dr)\.?\s+/i, "")
    .split(/\s+/)
    .filter((part) => /^[A-Za-z]{2,}/.test(part)); // "S." jaise initials skip
  if (words.length === 0) return "";
  const first = words[0][0];
  const last = words.length > 1 ? words[words.length - 1][0] : "";
  return (first + last).toUpperCase();
}

type TabKey = "board" | "management";

/* ─── Content — change here ───────────────────────────── */
const DESCRIPTION_LINE_1 = "The Board of Directors was reconstituted with effect";
const DESCRIPTION_LINE_2 = "from 24th June 2026. Meet our Directors and Key Managerial Personnel.";

const TEAM: Record<TabKey, TeamMember[]> = {
  board: [
    {
      name: "Mr. Baljit Singh",
      role: "Additional Director (Non-Executive, Non-Independent)",
      badge: "DIN: 00711152",
      // image: "/images/board-baljit-singh.png",
      bio: [
        "Mr. Baljit Singh is an accomplished entrepreneur with over twenty-six years of experience in leading and managing businesses across India, Singapore, Australia, the Philippines and the Middle East. He is the Chairman and Chief Executive Officer of Northvale Capital Partners Pte. Ltd., Singapore, the Company’s promoter, and an alumnus of the National Defence Academy. He possesses extensive expertise in business operations, strategic growth and corporate leadership, supported by a strong international network spanning North America, the Middle East and Asia. He currently serves as Chairman and Director on the boards of various public companies and charitable organisations. He leads the Northvale Group’s cross-border investments in technology, infrastructure and industrial businesses.",
      ],
      otherPositions:
        "Chairman and Director, Norfolk Technology Services Limited; Chairman, VSE Stock Services Limited; Director, Integra Switchgear Limited; Chairman and CEO, Northvale Capital Partners Pte. Ltd.",
    },
    {
      name: "Ms. Honey Baljit Singh",
      role: "Additional Director (Non-Executive, Non-Independent)",
      badge: "DIN: 02589597",
      // image: "/images/board-honey-baljit-singh.png",
      bio: [
        "Ms. Honey Baljit Singh possesses significant experience in digital marketing, sales, and entrepreneurial leadership. She brings strong communication skills and strategic acumen in guiding organisations towards achieving their present and future objectives. She plays a pivotal role in maintaining effective communication with regulatory authorities and government agencies.",
      ],
    },
    {
      name: "Ms. Upveen Harpal",
      role: "Additional Director (Non-Executive, Non-Independent)",
      badge: "DIN: 06800217",
      // image: "/images/board-upveen-harpal.png",
      bio: [
        "Ms. Upveen Harpal has more than ten years of experience in senior management roles, with expertise in policy formulation, resource management, risk management, and corporate governance. She has demonstrated capabilities in developing strategic goals, business plans, and organisational policies. Her analytical approach and attention to detail enable effective identification and resolution of operational and governance issues.",
      ],
    },
    {
      name: "Mr. Ross William Brierty",
      role: "Independent Director",
      badge: "DIN: 10911462",
      // image: "/images/board-ross-william-brierty.png",
      bio: [
        "Mr. Ross William Brierty is an accomplished business leader, entrepreneur, and senior executive with over twenty-five years of experience in corporate management, strategic leadership, financial governance, international business development, sustainability consulting, infrastructure project execution, and regulatory compliance.",
        "His appointment as an Independent Director is subject to the approval of the shareholders at the ensuing General Meeting. Upon approval, he shall hold office for a term of five consecutive years with effect from 24 June 2026.",
      ],
    },
    {
      name: "Ms. Prerana S. Bokil",
      role: "Independent Director",
      badge: "DIN: 10272554",
      // image: "/images/board-prerana-s-bokil.png",
      bio: [
        "Ms. Prerana S. Bokil is a qualified Company Secretary with over a decade of experience in corporate, legal, and secretarial compliances. She also serves as an Independent Director on the boards of various listed entities. She possesses extensive experience in corporate governance, corporate restructuring, regulatory compliance, and strategic advisory matters, thereby contributing valuable insights towards strengthening the Company’s governance framework and decision-making processes.",
        "Her appointment as an Independent Director is subject to the approval of the shareholders at the ensuing General Meeting. Upon approval, she shall hold office for a term of five consecutive years with effect from 24 June 2026.",
      ],
    },
  ],
  management: [
    {
      name: "Mr. YungKug Kim",
      role: "Chief Executive Officer (CEO)",
      badge: "With effect from 1st July, 2026",
      image: "/images/team1.png",
      bio: [
        "Mr. YungKug Kim is a seasoned technology entrepreneur and business leader with over 15 years of experience in establishing and scaling technology-driven enterprises across Asia. He has led the development and commercialization of innovative biometric authentication solutions with global patent protection and international certifications. He possesses extensive expertise in strategic business development, technology commercialization, investor relations, and cross-border operations, and has been appointed as part of the Company’s leadership restructuring following the change in management.",
      ],
    },
    {
      name: "Mr. Jaswinder Singh",
      role: "Chief Financial Officer (CFO)",
      badge: "With effect from 1st July, 2026",
      image: "/images/team2.png",
      bio: [
        "Mr. Jaswinder Singh is a finance professional with over 14 years of experience in strategic finance, financial planning, budgeting, and corporate finance. He possesses strong expertise in financial modelling, valuation, investor reporting, and business restructuring. He has worked extensively with listed entities and growth-oriented businesses, supporting acquisitions, compliance, and strategic decision-making, and oversees the Company’s financial management, accounting, compliance, and reporting functions.",
      ],
    },
    {
      name: "Ms. Santosee Narayan Majhi",
      role: "Company Secretary & Compliance Officer",
      badge: "With effect from 24th June, 2026",
      image: "/images/team3.png",
      bio: [
        "Ms. Santosee Narayan Majhi is an Associate Member of The Institute of Company Secretaries of India (ICSI) with over 8 years of experience in corporate secretarial, legal, and regulatory compliance matters. She has extensive expertise in handling Board and Committee matters, corporate governance, Companies Act compliances, RBI/NHB regulatory compliances, and statutory filings. She advises the Board on governance matters and ensures effective communication with regulators and stakeholders.",
      ],
    },
  ],
};

/* Cards ke neeche dikhne wala note (sirf us tab mein) */
const TAB_NOTES: Partial<Record<TabKey, string>> = {
  management:
    "Note: This Key Management Team reflects the restructuring of the Board of Directors and Key Managerial Personnel pursuant to the takeover of the Company under the Share Purchase Agreement dated 22nd December, 2025, executed between Northvale Capital Partners Private Limited, IDream Film Infrastructure Company Limited, and AHA Holdings Private Limited.",
};

const TABS: { key: TabKey; label: string }[] = [
  { key: "board", label: "Board of Directors" },
  { key: "management", label: "Key Managerial Personnel" },
];

export default function Leadership() {
  const [activeTab, setActiveTab] = useState<TabKey>("board");
  const [openCardIndex, setOpenCardIndex] = useState<number | null>(null);

  const currentMembers = TEAM[activeTab];
  const currentNote = TAB_NOTES[activeTab];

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
                      {member.image ? (
                        <Image
                          src={member.image}
                          alt={member.name}
                          fill
                          sizes="(max-width: 599px) 100vw, (max-width: 1023px) 50vw, 33vw"
                          className={styles.avatar}
                        />
                      ) : (
                        <span className={styles.initials} aria-hidden="true">
                          {initialsOf(member.name)}
                        </span>
                      )}
                    </div>

                    <div className={styles.cardFooter}>
                      <div className={styles.metaTexts}>
                        <h3 className={styles.memberName}>{member.name}</h3>
                        <span className={styles.memberRole}>{member.role}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleCardOverlay(index)}
                        className={`${styles.actionBtn} ${isOverlayOpen ? styles.actionBtnOpen : ""}`}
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

                        {member.bio?.map((paragraph) => (
                          <p key={paragraph.slice(0, 32)} className={styles.overlayBioText}>
                            {paragraph}
                          </p>
                        ))}

                        {member.otherPositions && (
                          <p className={styles.overlayBioText}>
                            <strong className={styles.overlayBioLabel}>
                              Other directorships/positions:
                            </strong>{" "}
                            {member.otherPositions}
                          </p>
                        )}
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

          {currentNote && <p className={styles.tabNote}>{currentNote}</p>}
        </div>
      </div>
    </section>
  );
}