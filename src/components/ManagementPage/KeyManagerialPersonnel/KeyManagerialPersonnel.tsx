import React from 'react';
import styles from './KeyManagerialPersonnel.module.css';

interface KmpMember {
  initials: string;
  avatarBg: string;
  name: string;
  role: string;
  description: string;
  appointedDate: string; // Display text
  appointedISO: string;  // Machine-readable date for <time>
  metaId?: string;       // Optional (DIN / PAN / Membership No.)
}

const kmpData: KmpMember[] = [
  {
    initials: 'YK',
    avatarBg: '#0F192E',
    name: 'Mr. YungKug Kim',
    role: 'Chief Executive Officer (CEO)',
    description:
      "Mr. YungKug Kim is a seasoned technology entrepreneur and business leader with over 15 years of experience in establishing and scaling technology-driven enterprises across Asia. He has led the development and commercialization of innovative biometric authentication solutions with global patent protection and international certifications. He possesses extensive expertise in strategic business development, technology commercialization, investor relations, and cross-border operations, and has been appointed as part of the Company's leadership restructuring following the change in management.",
    appointedDate: '1st July, 2026',
    appointedISO: '2026-07-01',
  },
  {
    initials: 'JS',
    avatarBg: '#BD1E1E',
    name: 'Mr. Jaswinder Singh',
    role: 'Chief Financial Officer (CFO)',
    description:
      "Mr. Jaswinder Singh is a finance professional with over 14 years of experience in strategic finance, financial planning, budgeting, and corporate finance. He possesses strong expertise in financial modelling, valuation, investor reporting, and business restructuring. He has worked extensively with listed entities and growth-oriented businesses, supporting acquisitions, compliance, and strategic decision-making, and oversees the Company's financial management, accounting, compliance, and reporting functions.",
    appointedDate: '1st July, 2026',
    appointedISO: '2026-07-01',
  },
  {
    initials: 'SM',
    avatarBg: '#1E6B8A',
    name: 'Ms. Santosee Narayan Majhi',
    role: 'Company Secretary & Compliance Officer',
    description:
      'Ms. Santosee Narayan Majhi is an Associate Member of The Institute of Company Secretaries of India (ICSI) with over 8 years of experience in corporate secretarial, legal, and regulatory compliance matters. She has extensive expertise in handling Board and Committee matters, corporate governance, Companies Act compliances, RBI/NHB regulatory compliances, and statutory filings. She advises the Board on governance matters and ensures effective communication with regulators and stakeholders.',
    appointedDate: '24th June, 2026',
    appointedISO: '2026-06-24',
    // TODO: Confirm with compliance — this PAN looks like the old placeholder value.
    metaId: 'PAN: ABCPS1234D',
  },
];

const kmpNote =
  '*Note: This Key Management Team reflects the restructuring of the Board of Directors and Key Managerial Personnel pursuant to the takeover of the Company under the Share Purchase Agreement dated 22nd December, 2025, executed between Northvale Capital Partners Pte. Ltd., IDream Film Infrastructure Company Limited, and AHA Holdings Private Limited.';

export default function KeyManagerialPersonnel() {
  return (
    <section className={styles.kmpSection} aria-labelledby="kmp-heading">
      {/* Header */}
      <div className={styles.headerBox}>
        <span className={styles.tagline}>KMP</span>
        <h2 id="kmp-heading" className={styles.heading}>
          Key Managerial Personnel
        </h2>
        {/* <p className={styles.subheading}>
          Statutory officers of the company as required under the Companies Act, 2013.
        </p> */}
      </div>

      {/* Cards */}
      <ul className={styles.listContainer}>
        {kmpData.map((member) => (
          <li key={member.name} className={styles.card}>
            {/* Avatar */}
            <div
              className={styles.avatar}
              style={{ backgroundColor: member.avatarBg }}
              aria-hidden="true"
            >
              {member.initials}
            </div>

            {/* Content */}
            <div className={styles.cardContent}>
              {/* Top Row: Name/Role & Appointed */}
              <div className={styles.topRow}>
                <div className={styles.nameRoleBox}>
                  <h3 className={styles.memberName}>{member.name}</h3>
                  <p className={styles.memberRole}>{member.role}</p>
                </div>
                <div className={styles.appointedBox}>
                  <span className={styles.appointedLabel}>Appointed</span>
                  <time className={styles.appointedDate} dateTime={member.appointedISO}>
                    {member.appointedDate}
                  </time>
                </div>
              </div>

              <hr className={styles.divider} />

              {/* Bottom Row: Description & optional Meta ID */}
              <div className={styles.bottomRow}>
                <p className={styles.description}>{member.description}</p>
                {member.metaId && <span className={styles.metaId}>{member.metaId}</span>}
              </div>
            </div>
          </li>
        ))}
      </ul>

      {/* Footnote */}
      {/* <p className={styles.note}>{kmpNote}</p> */}
    </section>
  );
}