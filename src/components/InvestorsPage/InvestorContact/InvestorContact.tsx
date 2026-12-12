import React from 'react';
import styles from './InvestorContact.module.css';

/* ---------- Types ---------- */
interface Phone {
  display: string; // screen par dikhne wala number
  href: string; // tel: ke liye (sirf digits / +)
}

interface Person {
  name: string;
  subDetail?: string; // naam ke neeche (designation) — optional
  address?: string[]; // har item desktop par nayi line
  email?: string;
  phones?: Phone[]; // ek se zyada ho to " / " se alag dikhenge
}

interface ContactBlock {
  id: string;
  roleTag: string;
  people: Person[]; // ek card mein ek ya zyada log
  fullWidth?: boolean;
}

/* ---------- Content — change here ---------- */
/* Order: Row 1 → Designated Officials | KMP,  Row 2 → Compliance Officer | RTA */
const contactData: ContactBlock[] = [
  {
    id: 'designated-officials',
    roleTag: 'Contact Information of Designated Officials',
    people: [
      {
        name: 'Mr. Baljit Singh',
        subDetail: 'Non-Executive - Non Independent Director',
        email: 'bsingh@northvalecapital.com',
      },
      {
        name: 'Ms. Santosee Narayan Majhi',
        subDetail: 'Company Secretary & Compliance Officer',
        email: 'companysecretary@idreamfilminfra.in',
        phones: [{ display: '+91 84888 28229', href: '+918488828229' }],
      },
    ],
  },
  {
    id: 'reg-30-kmp',
    roleTag: 'KMP authorised under Reg 30(5) to determine materiality:',
    people: [
      {
        name: 'Mr. Jaswinder Singh',
        subDetail: 'Chief Financial Officer',
        email: 'jsingh@northvalecapital.com',
      },
      {
        name: 'Ms. Santosee Narayan Majhi',
        subDetail: 'Company Secretary & Compliance Officer',
        email: 'companysecretary@idreamfilminfra.in',
      },
    ],
  },
  {
    id: 'compliance-officer',
    roleTag: 'Investors’ grievances',
    people: [
      {
        name: 'Ms. Santosee Narayan Majhi',
        subDetail: 'Company Secretary & Compliance Officer',
        email: 'investor.relations@idreamfilminfra.in',
        phones: [{ display: '+91 84888 28229', href: '+918488828229' }],
      },
    ],
  },
  {
    id: 'rta',
    roleTag: 'Registrar & Transfer Agent',
    people: [
      {
        name: 'Bigshare Services Pvt. Ltd.',
        address: [
          '1st Floor, Bharat Tin Works Building,',
          'Opp. Vasant Oasis, Makwana Road, Marol,',
          'Andheri (East), Mumbai, Maharashtra, 400059',
        ],
        email: 'info@bigshareonline.com',
        phones: [
          { display: '022 - 40430200', href: '02240430200' },
          { display: '62638200', href: '02262638200' },
        ],
      },
    ],
    // fullWidth: true → card poori width le leta hai (abhi 4 cards hain, isliye 2 x 2 grid)
  },
];

const GRIEVANCE_EMAIL = 'investor.relations@idreamfilminfra.in';
const SEBI_SCORES_URL = 'https://scores.sebi.gov.in';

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

      {/* Cards Grid: 2 x 2 (Designated Officials | KMP, Compliance Officer | RTA) */}
      <div className={styles.gridContainer}>
        {contactData.map((item) => (
          <article
            key={item.id}
            className={`${styles.contactCard} ${item.fullWidth ? styles.fullWidth : ''}`}
          >
            <h3 className={styles.cardRoleTag}>{item.roleTag}</h3>

            {item.people.map((person) => (
              <div key={person.name + (person.email ?? '')} className={styles.person}>
                <p
                  className={`${styles.nameHeading} ${person.subDetail ? '' : styles.nameNoDetail}`}
                >
                  {person.name}
                </p>
                {person.subDetail && <p className={styles.roleDetail}>{person.subDetail}</p>}

                <ul className={styles.detailsGroup}>
                  {person.address && (
                    <li className={`${styles.infoLine} ${styles.addressLine}`}>
                      <PinIcon />
                      <address className={styles.infoText}>
                        {person.address.map((line, i) => (
                          <span key={i} className={styles.addressPart}>
                            {line}
                            {i < person.address!.length - 1 ? ' ' : null}
                          </span>
                        ))}
                      </address>
                    </li>
                  )}

                  {person.email && (
                    <li className={styles.infoLine}>
                      <MailIcon />
                      <a href={`mailto:${person.email}`} className={styles.infoLink}>
                        {person.email}
                      </a>
                    </li>
                  )}

                  {person.phones && person.phones.length > 0 && (
                    <li className={styles.infoLine}>
                      <PhoneIcon />
                      <span className={styles.infoText}>
                        {person.phones.map((phone, i) => (
                          <React.Fragment key={phone.href}>
                            {i > 0 && ' / '}
                            <a href={`tel:${phone.href}`} className={styles.infoLink}>
                              {phone.display}
                            </a>
                          </React.Fragment>
                        ))}
                      </span>
                    </li>
                  )}
                </ul>
              </div>
            ))}
          </article>
        ))}
      </div>

      {/* Grievance Redressal Note */}
      <p className={styles.grievanceNote}>
        For grievance redressal, write to{' '}
        <a href={`mailto:${GRIEVANCE_EMAIL}`} className={styles.grievanceLink}>
          {GRIEVANCE_EMAIL}
        </a>
        . Escalation: <span className={styles.grievanceLabel}>SEBI SCORES:</span>{' '}
        <a
          href={SEBI_SCORES_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.grievanceLink}
        >
          {SEBI_SCORES_URL}
        </a>
      </p>
    </section>
  );
}