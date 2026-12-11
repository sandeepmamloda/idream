import { defineTab, pdfs } from "./helpers";

/* PDFs yahan hain: public/files/investor/Our Board/Board of Directors/ */
const DIR = "Our Board/Board of Directors";

export default defineTab({
  id: "our-board",
  label: "Our Board",
  subtitle: "Composition of the Board of Directors.",
  files: pdfs(DIR, [
    ["Board-of-Directors.pdf", "Board of Directors"],
    ["Brief Profile and Directorship of Board.pdf","Brief Profile and Directorship of Board"]
  ], "Board of Directors"),
});
