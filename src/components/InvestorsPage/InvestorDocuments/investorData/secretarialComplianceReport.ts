import { defineTab } from "./helpers";

/* Abhi koi PDF nahi hai, isliye ye tab website par nahi dikhega.
   PDFs aane par aise jodo (public/files/investor/<folder>/ mein rakh ke):

   import { defineTab, pdfs } from "./helpers";
   ...
   files: pdfs("Folder Name", ["file-1.pdf", "file-2.pdf"], "Secretarial Compliance Report"),
*/
export default defineTab({
  id: "secretarial-compliance-report",
  label: "Secretarial Compliance Report",
  subtitle: "Annual secretarial compliance reports under Regulation 24A of SEBI (LODR).",
  files: [],
});
