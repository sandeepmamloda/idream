import { defineTab, folder, doc, type DocOptions } from "./helpers";

/* PDFs yahan hain: public/files/investor/financial-information/<FY folder>/
   (helpers.ts mein BASE_PATH = "/files/investor") */
const DIR = "financial-information";

/* Quarter kis date ko khatam hota hai */
const QUARTER_END = {
  June: "06-30",
  September: "09-30",
  December: "12-31",
  March: "03-31",
} as const;

type QuarterMonth = keyof typeof QUARTER_END;

/**
 * "Financial Results - <Month> <Year>.pdf"
 * result("2025-26", "June", 2025)
 *   -> file:  financial-information/2025-26/Financial Results - June 2025.pdf
 *   -> date:  2025-06-30,  meta: "Quarter ended Jun 2025 · PDF"
 */
const result = (fy: string, month: QuarterMonth, year: number, opts: DocOptions = {}) =>
  doc(`Financial Results – ${month} ${year}`, {
    dir: `${DIR}/${fy}`,
    file: `Financial Results - ${month} ${year}.pdf`,
    date: `${year}-${QUARTER_END[month]}`,
    meta: `${month === "March" ? "Quarter & year" : "Quarter"} ended ${month.slice(0, 3)} ${year} · PDF`,
    ...opts,
  });

/* financial-information/ ke andar seedhi padi PDF (kisi year folder mein nahi) */
const direct = (title: string, opts: DocOptions = {}) => doc(title, { dir: DIR, ...opts });

export default defineTab({
  id: "financial-information",
  label: "Financial Information",
  subtitle: "Financial results by financial year, board meeting outcomes, and annual reports.",
  notice: "Select a tab to see its documents. Latest documents appear first.",
  layout: "tabs", // har financial year ek tab

  folders: [
    /* ===== financial-information/ ke andar ki direct PDFs (8) ===== */
    folder("Outcomes & Reports", {
      files: [
        direct("Outcome of Board Meeting – 13.08.2026", {
          file: "Outcome-of-Board-Meeting_13.08.2026.pdf",
          date: "2026-08-13",
        }),
        direct("Financial Results – June 2026 (Newspaper Advertisement)", {
          file: "Financial-results-June-2026_Newspaper-Ad.pdf",
          date: "2026-06-30",
          meta: "Quarter ended Jun 2026 · PDF",
        }),
        direct("Annual Report FY 2025-26", {
          file: "Annual-report-2025-26.pdf",
          date: "2026-03-31",
          meta: "FY 2025-26 · PDF",
        }),
        direct("Outcome of Board Meeting – September 2025", {
          file: "Outcome-of-Sept-2025.pdf",
          date: "2025-09-30",
          meta: "Quarter ended Sep 2025 · PDF",
        }),
        direct("Outcome of Board Meeting – June 2025", {
          file: "Outcome-of-June-2025.pdf",
          date: "2025-06-30",
          meta: "Quarter ended Jun 2025 · PDF",
        }),
        direct("Outcome of Board Meeting – March 2025", {
          file: "Outcome-of-March-2025.pdf",
          date: "2025-03-31",
          meta: "Quarter ended Mar 2025 · PDF",
        }),
        direct("Outcome of Board Meeting – December 2024", {
          file: "Outcome-of-Dec-2024.pdf",
          date: "2024-12-31",
          meta: "Quarter ended Dec 2024 · PDF",
        }),
        /* Date nahi pata, isliye list mein sabse neeche.
           Date pata chale to date: "YYYY-MM-DD" jod dena. */
        direct("Outcome of the Board Meeting (Signed)", {
          file: "Outcome-of-the-Board-Meeting_Signed.pdf",
        }),
      ],
    }),

    /* ===== Year folders ===== */
    folder("FY 2026-27", {
      files: [
        result("2026-27", "June", 2026),
      ],
    }),

    folder("FY 2025-26", {
      files: [
        result("2025-26", "March", 2026),
        result("2025-26", "December", 2025),
        result("2025-26", "September", 2025),
        result("2025-26", "June", 2025),
      ],
    }),

    folder("FY 2024-25", {
      files: [
        result("2024-25", "March", 2025),
        result("2024-25", "December", 2024),
        result("2024-25", "September", 2024),
        result("2024-25", "June", 2024),
      ],
    }),

    folder("FY 2023-24", {
      files: [
        result("2023-24", "March", 2024),
        result("2023-24", "December", 2023),
        result("2023-24", "September", 2023),
        result("2023-24", "June", 2023),
      ],
    }),

    folder("FY 2022-23", {
      files: [
        result("2022-23", "March", 2023),
        result("2022-23", "December", 2022),
        result("2022-23", "September", 2022),
        result("2022-23", "June", 2022),
      ],
    }),

    folder("FY 2021-22", {
      files: [
        result("2021-22", "March", 2022),
        /* ⚠ March 2022 ki do files hain. Agar dono same hain to ye line hata do */
        result("2021-22", "March", 2022, {
          file: "Financial-Results-March-2022.pdf",
          meta: "Quarter & year ended Mar 2022 · PDF (2)",
        }),
        result("2021-22", "December", 2021),
        result("2021-22", "September", 2021),
        doc("Outcome of Board Meeting (Financial Results) – 13.08.2021", {
          dir: `${DIR}/2021-22`,
          file: "Outcome-of-BM-FR-13.08.2021-1.pdf",
          date: "2021-08-13",
        }),
        result("2021-22", "June", 2021),
      ],
    }),
  ],
});
