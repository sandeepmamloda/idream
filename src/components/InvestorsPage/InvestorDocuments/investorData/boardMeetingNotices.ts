import { defineTab } from "./helpers";

/* Abhi koi PDF nahi hai, isliye ye tab website par nahi dikhega.
   PDFs aane par aise jodo (public/files/investor/<folder>/ mein rakh ke):

   import { defineTab, pdfs } from "./helpers";
   ...
   files: pdfs("Folder Name", ["file-1.pdf", "file-2.pdf"], "Board Meeting Notices"),
*/
export default defineTab({
  id: "board-meeting-notices",
  label: "Board Meeting Notices",
  subtitle: "Prior intimations and notices of Board meetings.",
  files: [],
});
