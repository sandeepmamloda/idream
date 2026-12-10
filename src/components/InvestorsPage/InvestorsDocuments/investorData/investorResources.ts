import { defineTab, pdfs } from "./helpers";

/* PDFs yahan hain: public/files/investor/Investor Resources/ */
const DIR = "Investor Resources";

export default defineTab({
  id: "investor-resources",
  label: "Investor Resources",
  subtitle: "ISR forms, nomination forms, and other shareholder service requests.",
  files: pdfs(DIR, [
    ["Form_ISR-1_REQUEST_FOR_REGISTERING_PAN__KYC_DETAILS_OR_CHANGES__UPDATION.pdf", "Form ISR-1 – Request for Registering PAN, KYC Details or Changes / Updation"],
    ["Form_ISR-2_Confirmation_of_Signature_of_securities_holder_by_the_Banker.pdf", "Form ISR-2 – Confirmation of Signature of Securities Holder by the Banker"],
    ["Form_ISR-3_Declaration_Form_for_Opting-out_of_Nomination.pdf", "Form ISR-3 – Declaration Form for Opting-out of Nomination"],
    ["Form_ISR-4_Duplicate_and_other_serices_in_demat.pdf", "Form ISR-4 – Request for Issue of Duplicate Certificate and Other Service Requests"],
    ["Form_ISR_5.pdf", "Form ISR-5 – Request for Transmission of Securities"],
    ["Form_No._SH-13_Nomination_Form.pdf", "Form SH-13 – Nomination Form"],
    ["Form_No._SH-14_Cancellation_or_Variation_of_Nomination.pdf", "Form SH-14 – Cancellation or Variation of Nomination"],
  ], "Investor Form"),
});
