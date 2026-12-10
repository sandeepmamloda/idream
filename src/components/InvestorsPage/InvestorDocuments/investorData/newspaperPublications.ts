import { defineTab } from "./helpers";

/* Abhi koi PDF nahi hai, isliye ye tab website par nahi dikhega.
   PDFs aane par aise jodo (public/files/investor/<folder>/ mein rakh ke):

   import { defineTab, pdfs } from "./helpers";
   ...
   files: pdfs("Folder Name", ["file-1.pdf", "file-2.pdf"], "Newspaper Publications"),
*/
export default defineTab({
  id: "newspaper-publications",
  label: "Newspaper Publications",
  subtitle: "Public notices and newspaper advertisements published by the Company.",
  files: [],
});
