import { defineTab, doc } from "./helpers";

/* Annual reports alag-alag folders mein hain:
   - FY 2025-26:      public/files/investor/financial-information/
   - 41st–45th AGM:  public/files/investor/AGM/<AGM folder>/
   (AGM wali reports "AGM / EGM" tab mein bhi dikhti hain) */

export default defineTab({
  id: "annual-reports",
  label: "Annual Reports",
  subtitle: "Annual reports published for shareholders.",
  files: [
    doc("Annual Report FY 2025-26", {
      dir: "financial-information",
      file: "Annual-report-2025-26.pdf",
      meta: "FY 2025-26 · PDF",
    }),
    doc("Annual Report – 45th AGM", {
      dir: "AGM/45th AGM",
      file: "Annual_report_45th.pdf",
      meta: "45th AGM · PDF",
    }),
    doc("Annual Report – 44th AGM", {
      dir: "AGM/44th AGM",
      file: "Annual-report-44th-AGM.pdf",
      meta: "44th AGM · PDF",
    }),
    doc("Annual Report – 43rd AGM", {
      dir: "AGM/43rd AGM",
      file: "Annual-report-43rd-AGM.pdf",
      meta: "43rd AGM · PDF",
    }),
    doc("Annual Report – 42nd AGM", {
      dir: "AGM/42nd AGM",
      file: "Annual-report-42nd-AGM.pdf",
      meta: "42nd AGM · PDF",
    }),
    doc("Annual Report – 41st AGM", {
      dir: "AGM/41st AGM",
      file: "Annual-report_41st-AGM.pdf",
      meta: "41st AGM · PDF",
    }),
  ],
});
