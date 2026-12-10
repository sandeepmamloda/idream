import React from 'react';
import styles from './InvestorContact.module.css';

interface ContactBlock {
  id: string;
  roleTag: string;
  name: string;
  subDetail: string;
  email: string;
  phone: string;
  phoneHref: string; // tel: friendly format
  address?: string;  // Optional — RTA card has no address
  fullWidth?: boolean;
}

const contactData: ContactBlock[] = [
  {
    id: 'compliance-officer',
    roleTag: 'Compliance Officer',
    name: 'Ms. Santosee Narayan Majhi',
    subDetail: 'Company Secretary & Compliance Officer',
    email: 'investor.relations@idreamfilminfra.in',
    phone: '+91 22 4890 5600',
    phoneHref: '+912248905600',
    address: 'A-409, Royal Sands, New Link Road, Behind City Mall, Andheri (West), Mumbai 400053',
  },
  {
    id: 'reg-30-kmp',
    roleTag: 'KMP authorised under Reg 30(5) to determine materiality:',
    name: 'Ms. Santosee Narayan Majhi',
    subDetail: 'Company Secretary & Compliance Officer',
    email: 'investor.relations@idreamfilminfra.in',
    phone: '+91 22 4890 5600',
    phoneHref: '+912248905600',
    address: 'A-409, Royal Sands, New Link Road, Behind City Mall, Andheri (West), Mumbai 400053',
  },
  {
    id: 'rta',
    roleTag: 'Registrar & Transfer Agent',
    name: 'KFin Technologies Limited',
    subDetail: 'Unit: IDream Film Infrastructure Co. Ltd',
    email: 'kfintech@kfintech.com',
    phone: '1800-309-4001',
    phoneHref: '18003094001',
    fullWidth: true,
  },
];

/* ---------- Icons ---------- */
const MailIcon = () => (
  <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

const PhoneIcon = () => (
  <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const PinIcon = () => (
  <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

export default function InvestorContact() {
  return (
    <section className={styles.sectionContainer} aria-labelledby="investor-contact-heading">
      {/* Header */}
      <div className={styles.headerGroup}>
        <span className={styles.redTag}>Contact</span>
        <h2 id="investor-contact-heading" className={styles.title}>
          Investor Contact
        </h2>
      </div>

      {/* Cards Grid: 2 cards on top, RTA card full width below */}
      <div className={styles.gridContainer}>
        {contactData.map((item) => (
          <article
            key={item.id}
            className={`${styles.contactCard} ${item.fullWidth ? styles.fullWidth : ''}`}
          >
            <h3 className={styles.cardRoleTag}>{item.roleTag}</h3>
            <p className={styles.nameHeading}>{item.name}</p>
            <p className={styles.roleDetail}>{item.subDetail}</p>

            <ul className={styles.detailsGroup}>
              <li className={styles.infoLine}>
                <MailIcon />
                <a href={`mailto:${item.email}`} className={styles.infoLink}>
                  {item.email}
                </a>
              </li>

              <li className={styles.infoLine}>
                <PhoneIcon />
                <a href={`tel:${item.phoneHref}`} className={styles.infoLink}>
                  {item.phone}
                </a>
              </li>

              {item.address && (
                <li className={`${styles.infoLine} ${styles.addressLine}`}>
                  <PinIcon />
                  <address className={styles.infoText}>{item.address}</address>
                </li>
              )}
            </ul>
          </article>
        ))}
      </div>

      {/* Grievance Redressal Note */}
      <p className={styles.grievanceNote}>
        For grievance redressal, write to{' '}
        <a href="mailto:investor.relations@idreamfilminfra.in" className={styles.grievanceLink}>
          investor.relations@idreamfilminfra.in
        </a>
        . Escalation: <span className={styles.grievanceLabel}>SEBI SCORES:</span>{' '}
        <a
          href="https://scores.sebi.gov.in"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.grievanceLink}
        >
          https://scores.sebi.gov.in
        </a>
        . <span className={styles.grievanceLabel}>SMART ODR:</span>{' '}
        <a
          href="https://smartodr.in/login"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.grievanceLink}
        >
          https://smartodr.in/login
        </a>
      </p>
    </section>
  );
}