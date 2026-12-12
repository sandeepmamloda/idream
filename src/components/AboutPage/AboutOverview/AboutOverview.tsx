import React from 'react';
import styles from './AboutOverview.module.css';

/* Design mein "Our Reach" (offices) nahi hai, isliye abhi band hai.
   Wapas dikhana ho to true kar do. */
const SHOW_OUR_REACH = false;

const OFFICES = [
  {
    title: 'Registered Office:',
    address:
      'A-409, Royal Sands, New Link Road, Behind City Mall, Andheri (West), Mumbai, Maharashtra 400053, India',
  },
  {
    title: 'Corporate Office:',
    address: '45, Basant Lok, 3rd Floor, Vasant Vihar, New Delhi 110057, India',
  },
];

export default function AboutOverview() {
  return (
    <section className={styles.overviewContainer}>
      <div className={styles.gridContainer}>

        {/* Left Side: Eyebrow, Big Serif Header, line (+ Our Reach, agar on ho) */}
        <div className={styles.leftContent}>
          <span className={styles.eyebrow}>About us</span>

          <h1 className={styles.mainHeading}>
            A legacy of experience <br className={styles.desktopOnly} />
            and vision
          </h1>

          {/* Thin line under the heading (design) */}
          <span className={styles.divider} aria-hidden="true" />

          {/* Our Reach Section */}
          {SHOW_OUR_REACH && (
            <div className={styles.reachWrapper}>
              <h2 className={styles.reachTitle}>Our Reach</h2>

              <div className={styles.officesGrid}>
                {OFFICES.map((office) => (
                  <div key={office.title} className={styles.officeBox}>
                    <h3 className={styles.officeTitle}>{office.title}</h3>
                    <address className={styles.officeAddress}>{office.address}</address>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Side: Description */}
        <div className={styles.rightContent}>
          <p className={styles.description}>
            The Company operates in two segments: Film Infrastructure, which is under development, and Technology & Security Solutions, through its wholly owned subsidiaries ETUNNEL Inc., Republic of Korea, and eTunnel Technologies Private Limited, India.
          </p>
        </div>

      </div>
    </section>
  );
}