import { defineTab, folder, pdfs } from "./helpers";

/* PDFs yahan hain:
   public/files/investor/AGM/<41st AGM ... 45th AGM>/
   public/files/investor/Other/EGM/ */
const AGM = "AGM";
const EGM = "Other/EGM";

export default defineTab({
  id: "agm-eogm",
  label: "AGM / EGM",
  subtitle: "Notices, annual reports, voting results, and proceedings of general meetings.",
  notice: "Select a meeting to see its documents.",
  layout: "tabs", // har meeting ek tab

  folders: [
    /* ===================== 45th AGM ===================== */
    folder("45th AGM", {
      files: pdfs(`${AGM}/45th AGM`, [
        "Notice_45th_AGM.pdf",
        "Notice_revised_45th_AGM.pdf",
        ["AGM_Notice_weblink_45th.pdf", "AGM Notice – Weblink"],
        "Advertisement-AGM-Notice.pdf",
        ["Notice-2.-I-Vote-E-voting-instructions_AGM_EGM-through-VC.pdf", "Notice – i-Vote e-Voting Instructions (AGM / EGM through VC)"],
        ["Intimation-Cut-off-date-and-period-of-e-voting-for-45th-AGM.pdf", "Intimation of Cut-off Date and e-Voting Period for 45th AGM"],
        ["IDREAM_Newspaper-advertisement-for-email-updation.pdf", "Newspaper Advertisement for Email Updation"],
        ["Annual_report_45th.pdf", "Annual Report – 45th AGM"],
        ["Annual_report_resubmission_45th.pdf", "Annual Report (Resubmission) – 45th AGM"],
        ["Intimation_AGM-Updates_29-09-2026.pdf", "Intimation of AGM Updates – 29-09-2026"],
        ["Summary-of-45th-AGM_Idream_29-09-2026.pdf", "Summary of 45th AGM – 29-09-2026"],
        "Outcome_45th_AGM.pdf",
        ["Outcome-Disclosure-of-Voting-Results_45th.pdf", "Outcome – Disclosure of Voting Results"],
        ["BSE-Intimation-voting-results_.pdf", "BSE Intimation – Voting Results"],
        "Scrutinizers-Report_45th_AGM.pdf",
        ["Intimation-of-Scrutinizer-report.pdf", "Intimation of Scrutinizer Report"],
        "Intimation_Appointment-of-Statutory-Auditor.pdf",
        "Intimation_Appointment-of-Secretarial-Auditor.pdf",
        ["Intimation_Change-in-directors.pdf", "Intimation – Change in Directors"],
        ["Intimation-to-BSE_MOA-AOA.pdf", "Intimation to BSE – MOA & AOA"],
      ], "45th AGM"),
    }),

    /* ===================== 44th AGM ===================== */
    folder("44th AGM", {
      files: pdfs(`${AGM}/44th AGM`, [
        ["Intimation_44th_AGM_2024-25.pdf", "Intimation of 44th AGM (2024-25)"],
        "Newspaper_44th-AGM.pdf",
        ["Annual-report-44th-AGM.pdf", "Annual Report – 44th AGM"],
        ["AGM_summary_44th.pdf", "Summary of 44th AGM"],
        "Outcome_44th-AGM.pdf",
        "Scrutinizers-Report-44th_AGM.pdf",
        ["Scrutinizers-Report-_pcs_44th-AGM.pdf", "Scrutinizers Report (PCS) 44th AGM"],
      ], "44th AGM"),
    }),

    /* ===================== 43rd AGM ===================== */
    folder("43rd AGM", {
      files: pdfs(`${AGM}/43rd AGM`, [
        ["Intimation_43rd_AGM_.pdf", "Intimation of 43rd AGM"],
        "Newspaper_43rd-AGM.pdf",
        ["Annual-report-43rd-AGM.pdf", "Annual Report – 43rd AGM"],
        "Outcome-43rd-AGM.pdf",
        "Scrutinizers-Report-43rd-AGM.pdf",
      ], "43rd AGM"),
    }),

    /* ===================== 42nd AGM ===================== */
    folder("42nd AGM", {
      files: pdfs(`${AGM}/42nd AGM`, [
        ["Intimation-42nd-AGM.pdf", "Intimation of 42nd AGM"],
        ["Newspaper-intimation-42nd-AGM.pdf", "Newspaper Intimation 42nd AGM"],
        ["Annual-report-42nd-AGM.pdf", "Annual Report – 42nd AGM"],
        "Outcome-42nd-AGM.pdf",
        ["Scrutiner-report-42nd-AGM.pdf", "Scrutinizer Report 42nd AGM"],
      ], "42nd AGM"),
    }),

    /* ===================== 41st AGM ===================== */
    folder("41st AGM", {
      files: pdfs(`${AGM}/41st AGM`, [
        "Intimation-of-41st-AGM.pdf",
        "Newspaper_41st-AGM.pdf",
        ["Annual-report_41st-AGM.pdf", "Annual Report – 41st AGM"],
        ["Outcome_AGM_41st-AGM.pdf", "Outcome of 41st AGM"],
        ["Scrutinizers-Report_-41st_AGM.pdf", "Scrutinizers Report 41st AGM"],
      ], "41st AGM"),
    }),

    /* ===================== EGM ===================== */
    folder("EGM 2025", {
      files: pdfs(EGM, [
        ["NOTICE_EGM-2025.pdf", "Notice of EGM 2025"],
        ["CORRIGENDUM_EGM-NOTICE.pdf", "Corrigendum to EGM Notice"],
        ["2ND-CORRIGENDUM_EGM_NOTICE.pdf", "2nd Corrigendum to EGM Notice"],
        ["Adjournment-Of-EGM.pdf", "Adjournment of EGM"],
        ["Intimation-of-Notice-of-adjourned_EGM.pdf", "Intimation of Notice of Adjourned EGM"],
        ["Proceedings_EGM.pdf", "Proceedings of EGM"],
        ["Voting-Results-_EGM.pdf", "Voting Results of EGM"],
      ], "EGM 2025"),
    }),
  ],
});
