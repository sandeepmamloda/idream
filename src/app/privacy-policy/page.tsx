import LegalPage from "@/components/LegalPage/LegalPage";
import styles from "@/components/LegalPage/LegalPage.module.css";

export default function PrivacyPolicy() {
  const sidebarNavTree = [
    { id: "data-collection", label: "What Data We Collect" },
    { id: "data-usage", label: "How We Use It" },
    { id: "third-party", label: "Third-Party Sharing" },
    { id: "retention", label: "Data Retention" },
    { id: "dpdp-rights", label: "Your Rights – DPDP Act" },
    { id: "grievance-officer", label: "Grievance Officer" },
  ];

  return (
    <LegalPage
      title="Privacy Policy"
      description="How IDREAM collects, uses, and protects personal data in connection with its film infrastructure, production, and digital identity services."
      introParagraph='IDREAM Film Infrastructure Private Limited ("IDREAM", "we", "us") is committed to protecting your personal data. This policy describes what we collect, why we collect it, and how you can exercise your rights under the Digital Personal Data Protection Act, 2023 ("DPDP Act"), the Digital Personal Data Protection Rules, 2025, and the Information Technology Act, 2000.'
      sidebarItems={sidebarNavTree}
    >
      {/* SECTION 1 */}
      <section id="data-collection">
        <h2>1. What Data We Collect</h2>
        <p>
          We collect only the data necessary to provide our services, engage with clients, vendors
          and shareholders, and meet our legal obligations. Data is gathered in three ways:
          information you provide directly when you contact us, book our facilities or services, or
          onboard as a client or vendor; data generated automatically as you use our website and
          digital services; and information received from authorised intermediaries such as our
          Registrar and Share Transfer Agent.
        </p>
        <p>
          <strong>Identity data</strong> — your full name, date of birth, PAN, and other KYC
          details, required to verify your identity for contractual, tax, and regulatory
          compliance.
        </p>
        <p>
          <strong>Contact data</strong> — email address, mobile number, and postal address, used to
          communicate about bookings, projects, investor matters, and service updates.
        </p>
        <p>
          <strong>Financial data</strong> — bank account details, GSTIN, invoices, and payment
          records relating to facility rentals, production services, and vendor payments.
          Processed to perform our contract with you.
        </p>
        <p>
          <strong>Shareholder data</strong> — folio number, DP ID / Client ID, shareholding
          details, and dividend mandates, processed to service investor requests and meet
          statutory obligations.
        </p>
        <p>
          <strong>Usage and device data</strong> — IP address, browser type, operating system, and
          pages visited, collected automatically for security monitoring, fraud prevention, and
          website improvement.
        </p>
        <p>
          We do not collect biometric or other sensitive personal data unless a specific service
          requires it, and then only with your explicit consent, for that stated purpose alone. If
          you share such information in a support message, we use it only to resolve your query
          and then delete it.
        </p>
      </section>

      {/* SECTION 2 */}
      <section id="data-usage">
        <h2>2. How We Use It</h2>
        <p>
          Personal data is used strictly for the purposes stated in the notice given at the time of
          collection. Where we rely on your consent, we will not use your data for any new purpose
          without first giving you a fresh notice and obtaining your consent.
        </p>

        <ul className={styles.listBlock}>
          <li className={styles.listItem}>
            <strong>Service delivery</strong> — managing studio, equipment and facility bookings, delivering production services, processing payments, and issuing invoices.
          </li>
          <li className={styles.listItem}>
            <strong>Legal compliance</strong> — meeting obligations under the Companies Act, 2013, SEBI regulations, income-tax and GST laws, the Prevention of Money Laundering Act, 2002, and CERT-In directions.
          </li>
          <li className={styles.listItem}>
            <strong>Investor relations</strong> — maintaining shareholder records, processing dividends and corporate actions, and resolving investor grievances.
          </li>
          <li className={styles.listItem}>
            <strong>Security</strong> — detecting unauthorised access, preventing fraud and misuse, and maintaining access and audit logs.
          </li>
          <li className={styles.listItem}>
            <strong>Communications</strong> — sending service and transactional messages, statutory notices, and, with your consent, updates about our businesses (you may opt out at any time).
          </li>
        </ul>

        <p>
          We do not sell personal data or use it to build profiles for third-party advertising. We
          do not make decisions that produce legal or similarly significant effects about you based
          solely on automated processing.
        </p>
      </section>

      {/* SECTION 3 */}
      <section id="third-party">
        <h2>3. Third-Party Sharing</h2>
        <p>
          We share personal data with third parties only where necessary to provide our services,
          comply with a legal obligation, or protect our legitimate interests. We never sell
          personal data.
        </p>
        <p>
          <strong>Cloud hosting and IT service providers</strong> — host our website, email, and
          business systems under written data processing agreements. Data is stored in secure data
          centres, primarily located in India.
        </p>
        <p>
          <strong>Payment gateways and banks</strong> — process payments and refunds. These
          providers are regulated by the Reserve Bank of India and maintain their own security
          certifications.
        </p>
        <p>
          <strong>Registrar and Share Transfer Agent and depositories</strong> — maintain
          shareholder records and process investor service requests on our behalf.
        </p>
        <p>
          <strong>Professional advisers</strong> — auditors, legal counsel, and tax consultants,
          who receive data only as needed and are bound by confidentiality obligations.
        </p>
        <p>
          <strong>Regulators and authorities</strong> — SEBI, stock exchanges, tax authorities,
          courts, and law enforcement agencies, where disclosure is required by law.
        </p>
        <p>
          All Data Processors act only on our documented instructions, maintain reasonable
          security safeguards, and must notify us promptly of any personal data breach. Any
          transfer of personal data outside India is made only to countries not restricted by the
          Central Government under the DPDP Act.
        </p>
      </section>

      {/* SECTION 4 */}
      <section id="retention">
        <h2>4. Data Retention</h2>
        <p>
          We keep personal data only for as long as necessary to fulfil the purpose for which it
          was collected, or as required by applicable law.
        </p>
        <p>
          <strong>Client and engagement data</strong> is retained for the duration of our
          relationship and erased or anonymised once the purpose is fulfilled, subject to the
          minimum periods below.
        </p>
        <p>
          <strong>Books of account and financial records</strong> are retained for eight years, as
          required under the Companies Act, 2013 and applicable tax laws.
        </p>
        <p>
          <strong>Security, access and processing logs</strong> are retained for at least one
          year, as required under the DPDP Rules, 2025 and CERT-In directions, and then deleted
          automatically.
        </p>
        <p>
          <strong>Shareholder records</strong> are retained for the periods prescribed under the
          Companies Act, 2013 and SEBI regulations.
        </p>
        <p>
          <strong>Support and grievance communications</strong> are retained for three years to
          help resolve future disputes and identify recurring issues.
        </p>
        {/* <p>
          You may request erasure of your data at any time by emailing{" "}
          <a href="mailto:privacy@idreamfilminfra.in">privacy@idreamfilminfra.in</a>. Where we
          erase data because its purpose has ended, we will notify you at least 48 hours in
          advance. Certain records must be kept regardless of an erasure request to meet statutory
          obligations.
        </p> */}
      </section>

      {/* SECTION 5 */}
      <section id="dpdp-rights">
        <h2>5. Your Rights – DPDP Act</h2>
        <p>
          As a Data Principal, you have the following rights under the DPDP Act, 2023. All rights
          are free to exercise, and we will respond within 30 days, and in any case within the
          90-day limit set by the DPDP Rules, 2025.
        </p>

        <ul className={styles.listBlock}>
          <li className={styles.listItem}>
            <strong>Right to access information</strong> — obtain a summary of the personal data we process about you and the processing activities involved.
          </li>
          <li className={styles.listItem}>
            <strong>Right to correction and completion</strong> — ask us to correct inaccurate or misleading data, or complete incomplete data.
          </li>
          <li className={styles.listItem}>
            <strong>Right to updating</strong> — ask us to update your personal data.
          </li>
          <li className={styles.listItem}>
            <strong>Right to erasure</strong> — request deletion of data no longer needed, unless retention is required by law.
          </li>
          <li className={styles.listItem}>
            <strong>Right to withdraw consent</strong> — withdraw consent as easily as it was given; this does not affect processing already carried out.
          </li>
          <li className={styles.listItem}>
            <strong>Right to grievance redressal</strong> — raise a grievance with us about how your data has been handled.
          </li>
          <li className={styles.listItem}>
            <strong>Right to nominate</strong> — nominate another person to exercise your rights in the event of your death or incapacity.
          </li>
        </ul>

        {/* <p>
          To exercise any right, email{" "}
          <a href="mailto:privacy@idreamfilminfra.in">privacy@idreamfilminfra.in</a> with the
          subject &quot;Data Principal Request – [Right]&quot;. We may ask you to verify your
          identity first. If you are not satisfied with our response, you may file a complaint with
          the Data Protection Board of India after completing our grievance redressal process.
        </p> */}
      </section>

      {/* SECTION 6 */}
      <section id="grievance-officer">
        <h2>6. Grievance Officer</h2>
        <p>
          IDREAM has appointed a Grievance Officer to answer questions about the processing of
          personal data and to resolve grievances in accordance with the DPDP Act, 2023 and the
          Information Technology Act, 2000.
        </p>
        <p>
          {/* TODO: Grievance Officer ka naam yahan daalo */}
          <strong> Grievance Officer - Ms. Santosee Narayan Majhi</strong>
          <br />
          <a href="mailto:investor.relations@idreamfilminfra.in">investor.relations@idreamfilminfra.in</a>
          <br />
          Response time: acknowledgement within 3 business days
        </p>
        <p>
          {/* <strong>Registered address</strong>
          <br />
          IDREAM Film Infrastructure Private Limited, A-409, Royal Sands, New Link Road, Behind City
          Mall, Andheri (West), Mumbai 400053, Maharashtra, India */}
        </p>

        <p className={styles.reviewText}>
          This policy was last reviewed on 10 December 2026. We will notify you by email or through a notice on our website at least 14 days before any material changes take effect.
        </p>
      </section>
    </LegalPage>
  );
}