import { defineTab, doc } from "./helpers";

/* Ye PDFs Stock Exchange ke 2026-27 quarter folders mein hain */
const SE = "Stock Exchange Notification/2026-27";

export default defineTab({
  id: "corporate-governance-report",
  label: "Corporate Governance Report",
  subtitle: "Quarterly corporate governance reports filed with the stock exchange.",
  files: [
    doc("Integrated Governance Report – September 2026", {
      dir: `${SE}/QTR 2- SEPT 2026`,
      file: "Integrated Governance_Report Sept 2026.pdf",
      meta: "Quarter ended September 2026 · PDF",
    }),
    doc("Integrated Governance Report – June 2026", {
      dir: `${SE}/QTR 1-JUNE 2026`,
      file: "Integrated Governance_Report June 2026.pdf",
      meta: "Quarter ended June 2026 · PDF",
    }),
  ],
});
