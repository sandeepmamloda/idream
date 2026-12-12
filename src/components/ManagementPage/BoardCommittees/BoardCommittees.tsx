import React from 'react';
import styles from './BoardCommittees.module.css';

interface CommitteeData {
  title: string;
  chairperson: string;
  members: string[]; // screen par "|" se alag dikhenge
  role: string;
}

/* ─── Content — change here ───────────────────────────── */
const committeesList: CommitteeData[] = [
  {
    title: 'Audit Committee',
    chairperson: 'Mr. Ross William Brierty (Independent Director)',
    members: ['Mr. Baljit Singh', 'Ms. Prerana S Bokil'],
    role: 'Oversees financial reporting, internal audit, and risk management.',
  },
  {
    title: 'Nomination & Remuneration',
    chairperson: 'Ms. Prerana S Bokil (Independent Director)',
    members: ['Mr. Baljit Singh', 'Ms. Honey Baljit Singh', 'Mr. Ross William Brierty'],
    role: 'Board appointments, performance evaluation, and remuneration policy.',
  },
  {
    title: 'Stakeholders Relationship',
    chairperson: 'Ms. Upveen Harpal (Non-Independent Director)',
    members: ['Mr. Baljit Singh', 'Ms. Honey Baljit Singh', 'Ms. Prerana S Bokil'],
    role: 'Investor grievance redressal and stakeholder communication.',
  },
];

export default function BoardCommittees() {
  return (
    <section className={styles.committeesSection} aria-labelledby="board-committees-heading">
      {/* Header Block */}
      <div className={styles.headerBox}>
        <span className={styles.tagline}>Committees</span>
        <h2 id="board-committees-heading" className={styles.heading}>
          Board Committees
        </h2>
        {/* <p className={styles.subheading}>
          Specialized committees ensuring focused oversight of critical governance areas.
        </p> */}
      </div>

      {/* 2-column grid — aakhri card akela ho to poori width le leta hai */}
      <div className={styles.gridContainer}>
        {committeesList.map((item) => (
          <article key={item.title} className={styles.card}>
            <h3 className={styles.cardTitle}>{item.title}</h3>

            <div className={styles.cardBody}>
              {/* Chairperson Group */}
              <div className={styles.infoGroup}>
                <span className={styles.labelRed}>Chairperson</span>
                <p className={styles.valueWhite}>{item.chairperson}</p>
              </div>

              {/* Members Group */}
              <div className={styles.infoGroup}>
                <span className={styles.labelGrey}>Members</span>
                <ul className={styles.memberList}>
                  {item.members.map((member) => (
                    <li key={member} className={styles.memberItem}>
                      {member}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Divider Line */}
              <div className={styles.divider} aria-hidden="true" />

              {/* Committee Role Group */}
              <div className={`${styles.infoGroup} ${styles.roleGroup}`}>
                <span className={styles.labelGrey}>Committee Role</span>
                <p className={styles.valueRole}>{item.role}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}