import React from 'react';
import styles from './AboutOverview.module.css';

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

        {/* Left Side: Eyebrow, Big Serif Header, Our Reach */}
        <div className={styles.leftContent}>
          <span className={styles.eyebrow}>Our Subsidiary</span>

          <h1 className={styles.mainHeading}>
            A legacy of experience <br className={styles.desktopOnly} />
            and vision
          </h1>

          {/* Our Reach Section */}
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
        </div>

        {/* Right Side: Description */}
        <div className={styles.rightContent}>
          <p className={styles.description}>
            iDream Film Infrastructure Company Limited was incorporated on 3 October 1981
            under the Companies Act, 1956 and is deemed to exist under the Companies Act,
            2013. Its equity shares are listed on BSE Limited.
          </p>
          <p className={styles.description}>
            The Company&rsquo;s reporting currency is the Indian Rupee (&#8377;). The Company
            is part of the Northvale Group. Its promoter, Northvale Capital Partners Pte.
            Ltd., Singapore, is a private investment holding firm that makes cross-border
            investments in technology, infrastructure and industrial businesses across
            India, Korea, the Middle East and Southeast Asia.
          </p>
        </div>

      </div>
    </section>
  );
}