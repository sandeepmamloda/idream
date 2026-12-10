import { defineTab, folder, pdfs } from "./helpers";

/* PDFs yahan hain: public/files/investor/Material Subsidiary/<company>/ */
const DIR = "Material Subsidiary";

export default defineTab({
  id: "material-subsidiary",
  label: "Material Subsidiary",
  subtitle: "Audited financial statements of the material subsidiary.",
  folders: [
    folder("AHA Parks Limited", {
      files: pdfs(`${DIR}/AHA PARKS LIMITED`, [
        ["Audited-Financial-Statement-2024-25.pdf", "Audited Financial Statement FY 2024-25"],
        ["Audited-Financial-Statement-2023-24.pdf", "Audited Financial Statement FY 2023-24"],
        ["Audited-Financial-Statement-2022-23.pdf", "Audited Financial Statement FY 2022-23"],
        ["Audited-Financial-Statement-2021-22.pdf", "Audited Financial Statement FY 2021-22"],
        ["Audited-Financial-Statement-2020-21.pdf", "Audited Financial Statement FY 2020-21"],
      ], "AHA Parks Limited"),
    }),

    /* Nayi subsidiary aaye to aisa hi ek aur folder:
    folder("Company Name", {
      files: pdfs(`${DIR}/COMPANY FOLDER`, ["file.pdf"], "Company Name"),
    }),
    */
  ],
});
