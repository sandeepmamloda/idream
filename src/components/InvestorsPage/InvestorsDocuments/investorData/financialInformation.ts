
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
 */
const result = (
  fy: string,
  month: QuarterMonth,
  year: number,
  opts: DocOptions = {}
) =>
  doc(`Financial Results – ${month} ${year}`, {
    dir: `${DIR}/${fy}`,
    file: `Financial Results - ${month} ${year}.pdf`,
    date: `${year}-${QUARTER_END[month]}`,
    meta: `${month === "March" ? "Quarter & year" : "Quarter"} ended ${month.slice(0, 3)} ${year} · PDF`,
    ...opts,
  });

/* financial-information/ ke andar seedhi padi PDFs */
const direct = (title: string, opts: DocOptions = {}) =>
  doc(title, { dir: DIR, ...opts });

export default defineTab({
  id: "financial-information",
  label: "Financial Information",
  subtitle:
    "Financial results by financial year, board meeting outcomes, and annual reports.",
  notice: "Select a tab to see its documents. Latest documents appear first.",
  layout: "tabs",

  folders: [
    /* ===== Direct PDFs ===== */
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

        direct("Outcome of the Board Meeting (Signed)", {
          file: "Outcome-of-the-Board-Meeting_Signed.pdf",
        }),
      ],
    }),

    /* ===== FY 2026-27 ===== */
    folder("FY 2026-27", {
      files: [
        result("2026-27", "June", 2026),

        doc("Financial Results – 30th 2026", {
          dir: `${DIR}/2026-27`,
          file: "Financial-result-30th-2026.pdf",
          meta: "FY 2026-27 · PDF",
        }),
      ],
    }),

    /* ===== FY 2025-26 ===== */
    folder("FY 2025-26", {
      files: [
        result("2025-26", "March", 2026),
        result("2025-26", "December", 2025),
        result("2025-26", "September", 2025),
        result("2025-26", "June", 2025),

        doc("Annual Return 2025", {
          dir: `${DIR}/2025-26`,
          file: "Annual-Return-2025.pdf",
          meta: "FY 2024-25 · PDF",
        }),
      ],
    }),

    /* ===== FY 2024-25 ===== */
    folder("FY 2024-25", {
      files: [
        result("2024-25", "March", 2025),
        result("2024-25", "December", 2024),
        result("2024-25", "September", 2024),
        result("2024-25", "June", 2024),

        doc("Annual Return 2024", {
          dir: `${DIR}/2024-25`,
          file: "Annual-Return-2024.pdf",
          meta: "FY 2023-24 · PDF",
        }),
      ],
    }),

    /* ===== FY 2023-24 ===== */
    folder("FY 2023-24", {
      files: [
        result("2023-24", "March", 2024),
        result("2023-24", "December", 2023),
        result("2023-24", "September", 2023),
        result("2023-24", "June", 2023),

        doc("Annual Return 2023", {
          dir: `${DIR}/2023-24`,
          file: "Annual-Return-2023.pdf",
          meta: "FY 2022-23 · PDF",
        }),
      ],
    }),

    /* ===== FY 2022-23 ===== */
    folder("FY 2022-23", {
      files: [
        result("2022-23", "March", 2023),
        result("2022-23", "December", 2022),
        result("2022-23", "September", 2022),
        result("2022-23", "June", 2022),

        doc("Annual Return 2022", {
          dir: `${DIR}/2022-23`,
          file: "Annual-Return-2022.pdf",
          meta: "FY 2021-22 · PDF",
        }),
      ],
    }),

    /* ===== FY 2021-22 ===== */
    folder("FY 2021-22", {
      files: [
        result("2021-22", "March", 2022),
        result("2021-22", "December", 2021),
        result("2021-22", "September", 2021),
        result("2021-22", "June", 2021),

        doc("Annual Return 2021", {
          dir: `${DIR}/2021-22`,
          file: "Annual-Return-2021.pdf",
          meta: "FY 2020-21 · PDF",
        }),
      ],
    }),
  ],
});
