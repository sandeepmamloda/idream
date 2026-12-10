import { defineTab, folder, doc, type InvestorFolder } from "./helpers";

/* PDFs yahan hain: public/files/investor/Stock Exchange Notification/<FY>/<section>/
   (helpers.ts mein BASE_PATH = "/files/investor") */
const ROOT = "Stock Exchange Notification";

/* =========================================================
   Helpers
   ========================================================= */

/** File ka naam ya [file ka naam, screen par dikhne wala title] */
type PdfEntry = string | [file: string, title: string];

/* "Outcome of BM-FR-13.08.2021.pdf" -> "Outcome of Board Meeting (Financial Results) – 13.08.2021" */
function prettyTitle(fileName: string): string {
  const text = fileName
    .replace(/\.pdf$/i, "")
    .replace(/BM-FR[-\s]*/g, "Board Meeting (Financial Results) – ")
    .replace(/_/g, " ")
    .replace(/\s+-\s+/g, " – ")
    .replace(/\s+/g, " ")
    .trim();
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/**
 * Ek quarter ka folder.
 * @param title  screen par folder ka naam
 * @param dir    server par folder path (FY ke andar), bilkul same spelling
 * @param label  har PDF ke neeche dikhne wala text
 * @param pdfs   file names, upar se neeche isi order mein dikhenge
 */
function section(title: string, dir: string, label: string, pdfs: PdfEntry[]): InvestorFolder {
  return folder(title, {
    files: pdfs.map((entry) => {
      const [file, customTitle] = typeof entry === "string" ? [entry, ""] : entry;
      return doc(customTitle || prettyTitle(file), {
        dir: `${ROOT}/${dir}`,
        file,
        meta: `${label} · PDF`,
      });
    }),
  });
}

/* =========================================================
   Data — latest FY pehle; har FY mein latest quarter pehle
   ========================================================= */

export default defineTab({
  id: "stock-exchange-notification",
  label: "Stock Exchange Notification",
  subtitle: "Intimations, outcomes, and other disclosures filed with the stock exchange.",
  notice: "Select a financial year, then open a quarter to see its filings.",
  layout: "tabs",

  folders: [
    /* ======================= FY 2026-27 ======================= */
    folder("FY 2026-27", {
      folders: [
        section("Q3 – December 2026", "2026-27/Q3", "Quarter ended December 2026", [
          [
            "Intimation_Reg-30_Incorporation-of-Company_09.12.2026.pdf",
            "Intimation under Regulation 30 – Incorporation of Company – 09.12.2026",
          ],
        ]),
        section("Q2 – September 2026", "2026-27/QTR 2- SEPT 2026", "Quarter ended September 2026", [
          "Closure of Trading Window - September 2026.pdf",
          "Intimation of BM-FR-05.11.2026.pdf",
          "Integrated Governance_Report Sept 2026.pdf",
          "SHP Sept 2026.pdf",
          "Re-classification application Promoters.pdf",
        ]),
        section("Q1 – June 2026", "2026-27/QTR 1-JUNE 2026", "Quarter ended June 2026", [
          "Closure of Trading Window - June 2026.pdf",
          "Intimation of BM-FR-13.08.2026.pdf",
          "Outcome of BM-FR 13.08.2026.pdf",
          "Integrated Governance_Report June 2026.pdf",
          "Shareholding Pattern June 2026.pdf",
          "SHP June 2026.pdf",
        ]),
      ],
    }),

    /* ======================= FY 2025-26 ======================= */
    folder("FY 2025-26", {
      folders: [
        section("Q4 – March 2026", "2025-26/QTR 4-MAR 2026", "Quarter ended March 2026", [
          "Closure of Trading Window - March 2026.pdf",
          "Intimation of BM-FR-26.05.2026.pdf",
          "Outcome of BM-FR-26.05.2026.pdf",
          "Newspaper Publication for Financial Results - March 2026.pdf",
          "Shareholding Pattern_March 2026.pdf",
          "SDD_march_2026.pdf",
        ]),
        section("Q3 – December 2025", "2025-26/QTR 3-DEC 2025", "Quarter ended December 2025", [
          "Intimation of BM-FR-13.02.2026.pdf",
          "Outcome of BM-FR-13.02.2026.pdf",
          "Newspaper Publication for Financial Results - December 2025.pdf",
          "Shareholding Pattern - December 2025.pdf",
          "SDD-December 2025.pdf",
        ]),
        section("Q2 – September 2025", "2025-26/QTR 2- SEPT 2025", "Quarter ended September 2025", [
          "Closure of Trading Window - September 2025.pdf",
          "Intimation of BM-FR-13.11.2025.pdf",
          "Outcome of BM-FR-13.11.2025.pdf",
          "Newspaper Publication for Financial Results - September 2025.pdf",
          "Share holding Pattern_September 2025.pdf",
          "SDD_September _2025_pcs.pdf",
          "SDD_September _2025_pcs2.0.pdf",
        ]),
        section("Q1 – June 2025", "2025-26/QTR 1-JUNE 2025", "Quarter ended June 2025", [
          "Closure of Trading Window - June 2025.pdf",
          "Intimation of BM-FR-14.08.2025.pdf",
          "Outcome of BM-FR-14.08.2025.pdf",
          "Newspaper Publication for Financial Results - June 2025.pdf",
          "Share Holding Pattern_June 2025.pdf",
        ]),
      ],
    }),

    /* ======================= FY 2024-25 ======================= */
    folder("FY 2024-25", {
      folders: [
        section("Q4 – March 2025", "2024-25/Q4__MAR 2025", "Quarter ended March 2025", [
          "Closure of Trading Window - March 2025.pdf",
          "Intimation of BM-FR-23.05.2025.pdf",
          "Outcome of BM-FR-23.05.2025.pdf",
          "Newspaper Publication for Financial Results - March 2025.pdf",
          "SDD_March_2025.pdf",
          ["SHP-March-2025.pdf", "Shareholding Pattern – Quarter ended March 2025"],
        ]),
        section("Q3 – December 2024", "2024-25/Q3_DEC 2024", "Quarter ended December 2024", [
          "Closure of Trading Window - December 2024.pdf",
          "Intimation of BM-FR-12.02.2025.pdf",
          "Outcome of BM-FR-12.02.2025.pdf",
          "Newspaper Publication for Financial Results - December 2024.pdf",
          "SDD_December_2024.pdf",
          ["SHP-December-2024.pdf", "Shareholding Pattern – Quarter ended December 2024"],
        ]),
        section("Q2 – September 2024", "2024-25/Q2_SEPT 2024", "Quarter ended September 2024", [
          "Closure of Trading Window - September 2024.pdf",
          "Intimation of BM-FR-14.11.2024.pdf",
          "Outcome of BM-FR-14.11.2024.pdf",
          "Newspaper Publication for Financial Results - September 2024.pdf",
          "SDD_September _2024.pdf",
          ["SHP-September-2024.pdf", "Shareholding Pattern – Quarter ended September 2024"],
        ]),
        section("Q1 – June 2024", "2024-25/Q1_JUNE 2024", "Quarter ended June 2024", [
          "Closure of Trading Window - June 2024.pdf",
          "Intimation of BM-FR-13.08.2024.pdf",
          "Outcome of BM-FR-13.08.2024.pdf",
          "Newspaper Publication for Financial Results - June 2024.pdf",
          "SDD_QTR_June_2024.pdf",
          ["SHP-June-2024.pdf", "Shareholding Pattern – Quarter ended June 2024"],
        ]),
      ],
    }),

    /* ======================= FY 2023-24 ======================= */
    folder("FY 2023-24", {
      folders: [
        section("Q4 – March 2024", "2023-24/QTR 4-MAR 2024", "Quarter ended March 2024", [
          ["trading window.pdf", "Closure of Trading Window – March 2024"],
          "Intimation of BM-FR-10.05.2024.pdf",
          "Outcome of BM-FR-10.05.2024.pdf",
          "Newspaper Publication for Financial Results - march 2024_audited.pdf",
          "SDD_march_2024.pdf",
          ["SHP-March-2024.pdf", "Shareholding Pattern – Quarter ended March 2024"],
        ]),
        section("Q3 – December 2023", "2023-24/QTR 3-DEC 2023", "Quarter ended December 2023", [
          "Closure of Trading Window - December 2023.pdf",
          "Intimation of BM-FR-14.02.2024.pdf",
          "Outcome of BM-FR-14.02.2024.pdf",
          "Newspaper Publication for Financial Results - December 2023.pdf",
          "SDD_December_2023.pdf",
          /* Server par file ke naam mein "2023" ke baad "-" hai */
          ["SHP-December-2023-.pdf", "Shareholding Pattern – Quarter ended December 2023"],
        ]),
        section("Q2 – September 2023", "2023-24/QTR 2- SEPT 2023", "Quarter ended September 2023", [
          "Closure of Trading Window - September 2023.pdf",
          "Intimation of BM-FR-07.11.2023.pdf",
          "Outcome of BM-FR-07.11.2023.pdf",
          "Newspaper Publication for Financial Results - September 2023.pdf",
          "SDD_September_2023.pdf",
          ["SHP-September-2023.pdf", "Shareholding Pattern – Quarter ended September 2023"],
        ]),
        section("Q1 – June 2023", "2023-24/QTR 1-JUNE 2023", "Quarter ended June 2023", [
          ["trading window.pdf", "Closure of Trading Window – June 2023"],
          "Intimation of BM-FR-07.08.2023.pdf",
          "Outcome of BM-FR-07.08.2023.pdf",
          "Newspaper Publication for Financial Results - June 2023.pdf",
          "SDD_june_2023.pdf",
          ["SHP-June-2023.pdf", "Shareholding Pattern – Quarter ended June 2023"],
        ]),
      ],
    }),

    /* ======================= FY 2022-23 ======================= */
    folder("FY 2022-23", {
      folders: [
        section("Q4 – March 2023", "2022-23/QTR 4-MAR 2023", "Quarter ended March 2023", [
          "Closure of Trading Window - March 2023.pdf",
          "Intimation of BM-FR-25.05.2023.pdf",
          "Outcome of BM-FR-25.05.2023.pdf",
          "Newspaper Publication for Financial Results - March 2023_audited.pdf",
          "SDD_march_2023.pdf",
          ["SHP-March-2023.pdf", "Shareholding Pattern – Quarter ended March 2023"],
        ]),
        section("Q3 – December 2022", "2022-23/QTR 3 DEC 2022", "Quarter ended December 2022", [
          "Closure of Trading Window - December 2022.pdf",
          "Intimation of BM-FR-09.02.2023.pdf",
          "Outcome of BM-FR-09.02.2023.pdf",
          "Newspaper Publication for Financial Results - December 2022.pdf",
          "SDD_December 2022.pdf",
          ["SHP-December-2022.pdf", "Shareholding Pattern – Quarter ended December 2022"],
        ]),
        section("Q2 – September 2022", "2022-23/QTR 2 SEPT 2022", "Quarter ended September 2022", [
          "Closure of Trading Window - September 2022.pdf",
          "Intimation of BM-FR-14.11.2022.pdf",
          "Outcome of BM-FR-14.11.2022.pdf",
          "Newspaper Publication for Financial Results - September 2022.pdf",
          "SDD_September 2022.pdf",
          ["SHP-September-2022.pdf", "Shareholding Pattern – Quarter ended September 2022"],
        ]),
        section("Q1 – June 2022", "2022-23/QTR 1 JUNE 2022", "Quarter ended June 2022", [
          "Closure of Trading Window - June 2022.pdf",
          "Intimation of BM-FR-08.08.2022.pdf",
          "Outcome of BM-FR-08.08.2022.pdf",
          "Newspaper Publication for Financial Results - June 2022.pdf",
          ["Shareholding Pattern-Qtr-June 22-change.pdf", "Shareholding Pattern – Quarter ended June 2022"],
        ]),
      ],
    }),

    /* ======================= FY 2021-22 ======================= */
    folder("FY 2021-22", {
      folders: [
        section("Q4 – March 2022", "2021-22/Q4_MAR 2022", "Quarter ended March 2022", [
          "Closure of Trading Window - March 2022.pdf",
          "Intimation of BM-FR-30.05.2022.pdf",
          "Outcome of BM-FR-30.05.2022.pdf",
          /* ⚠ Is quarter mein bhi "December 2021" wali newspaper file hai — galat file to nahi? */
          "Newspaper Publication for Financial Results - December 2021.pdf",
          ["Shareholding Pattern-Qtr-March 22_change.pdf", "Shareholding Pattern – Quarter ended March 2022"],
        ]),
        section("Q3 – December 2021", "2021-22/Q3_DEC 2021", "Quarter ended December 2021", [
          "Closure of Trading Window - December 2021.pdf",
          "Intimation of BM-FR-11.02.2022.pdf",
          "Outcome of BM-FR-11.02.2022.pdf",
          "Newspaper Publication for Financial Results - December 2021.pdf",
          ["Shareholding Pattern-Qtr-December 21.pdf", "Shareholding Pattern – Quarter ended December 2021"],
        ]),
        section("Q2 – September 2021", "2021-22/Q2_SEPT 2021", "Quarter ended September 2021", [
          "Closure of Trading Window - September 2021.pdf",
          "Intimation of BM-FR-12.11.2021.pdf",
          /* ⚠ Intimation 12.11.2021 ki hai, lekin outcome file 13.08.2021 naam ki hai — galat file to nahi? */
          "Outcome of BM-FR-13.08.2021.pdf",
          "Newspaper Publication for Financial Results - September 2021.pdf",
          ["Shareholding Pattern-Qtr-September 21.pdf", "Shareholding Pattern – Quarter ended September 2021"],
        ]),
        section("Q1 – June 2021", "2021-22/Q1_JUNE 2021", "Quarter ended June 2021", [
          "Closure of Trading Window - June 2021.pdf",
          "Intimation of BM-FR-13.08.2021.pdf",
          "Outcome of BM-FR-13.08.2021.pdf",
          "Newspaper Publication for Financial Results - Qtr-June 2021.pdf",
          ["Shareholding Pattern- Qtr june 21.pdf", "Shareholding Pattern – Quarter ended June 2021"],
        ]),
      ],
    }),
  ],
});