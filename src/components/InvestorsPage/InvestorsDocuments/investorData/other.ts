import { defineTab, folder, pdfs } from "./helpers";

/* PDFs yahan hain: public/files/investor/Other/ (EGM, Preferential Issue, AOA, MOA) */
const DIR = "Other";

export default defineTab({
  id: "other",
  label: "Other",
  subtitle: "EGM, preferential issue, and charter documents.",

  /* Other/ folder ke andar seedhi padi PDFs */
  files: pdfs(DIR, [
    ["MOA_IDREAM.pdf", "Memorandum of Association (MOA)"],
    ["AOA_IDREAM.pdf", "Articles of Association (AOA)"],
  ], "Charter Document"),

  folders: [
    /* ===================== EGM ===================== */
    folder("EGM", {
      files: pdfs(`${DIR}/EGM`, [
        ["NOTICE_EGM-2025.pdf", "Notice of EGM 2025"],
        ["CORRIGENDUM_EGM-NOTICE.pdf", "Corrigendum to EGM Notice"],
        ["2ND-CORRIGENDUM_EGM_NOTICE.pdf", "2nd Corrigendum to EGM Notice"],
        ["Adjournment-Of-EGM.pdf", "Adjournment of EGM"],
        ["Intimation-of-Notice-of-adjourned_EGM.pdf", "Intimation of Notice of Adjourned EGM"],
        ["Proceedings_EGM.pdf", "Proceedings of EGM"],
        ["Voting-Results-_EGM.pdf", "Voting Results of EGM"],
      ], "EGM 2025"),
    }),

    folder("Preferential Issue", {
      files: pdfs(`${DIR}/Preferential Issue`, [
        "0.1.-Intimation-of-Deferment-of-Board-Meeting.pdf",
        "1.-Intimation-of-rescheduling-of-Board-Meeting.pdf",
        "2.-Open-Offer-for-acquisition.pdf",
        ["3.-Open-Offer-for-acquisition_Newspaper-Publication.pdf", "Open Offer for Acquisition – Newspaper Publication"],
        ["5.-SUBMISSION-OF-DRAFT-LETTER-OF-OFFER.pdf", "Submission of Draft Letter of Offer"],
        ["10.-Intimation_Receipt-of-SEBIs-Observation-letter.pdf", "Intimation – Receipt of SEBI's Observation Letter"],
        "11.-Application-for-Change-of-name.pdf",
        "12.-Submission-of-Post-Offer-Advertisement.pdf",
        "13.-Intimation-of-Change-in-Name-of-the-Company.pdf",
        ["14.-Intimation-of-In-Principle-Approval-for-the-issue-and-allotment.pdf", "Intimation of In-Principle Approval for the Issue and Allotment"],
        ["15.-Acquisition-of-Shares-of-e-Tunnel.pdf", "Acquisition of Shares of eTunnel"],
        ["EGM-Notice.pdf", "EGM Notice"],
        ["EGM-Notice-Corrigendum.pdf", "EGM Notice – Corrigendum"],
        ["Notice-of-EGM-Corrigendum-2-1.pdf", "Notice of EGM – Corrigendum 2"],
        ["Intimation-of-Notice-of-adjourned-EGM.pdf", "Intimation of Notice of Adjourned EGM"],
        ["Covering-letter-of-the-Newspaper-Publication_30122025.pdf", "Covering Letter of Newspaper Publication – 30.12.2025"],
        ["Covering-letter-of-the-Newspaper-Publication-Corrigendum-17012026.pdf", "Covering Letter of Newspaper Publication (Corrigendum) – 17.01.2026"],
        ["Covering-letter-of-the-Newspaper-Publication-With-Newspaper_19012026.pdf", "Covering Letter of Newspaper Publication with Newspaper – 19.01.2026"],
        ["Covering-Letter-with-Newspaper-Cuttings_21012026.pdf", "Covering Letter with Newspaper Cuttings – 21.01.2026"],
        ["IDream-Film-Infrastructures-DPS-AD-29-12-2025-N1-1-1.pdf", "Detailed Public Statement – 29.12.2025"],
        ["Idream-Certificate-for-PI_Cash_PCS_Signed.pdf", "PCS Certificate for Preferential Issue (Cash)"],
        ["Idream-Certificate-for-PI_Non-Cash_PCS_Signed.pdf", "PCS Certificate for Preferential Issue (Non-Cash)"],
        ["PCA-Certificates.pdf", "PCA Certificates"],
        "Valuation-Report.pdf",
        ["MOA-Change-Intimation-1-1.pdf", "MOA Change Intimation"],
      ], "Preferential Issue"),
    }),
  ],
});
