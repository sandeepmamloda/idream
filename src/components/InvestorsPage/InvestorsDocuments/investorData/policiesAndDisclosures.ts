import { defineTab, pdfs } from "./helpers";

/* PDFs yahan hain: public/files/investor/Policies and Disclosures/ */
const DIR = "Policies and Disclosures";

export default defineTab({
  id: "policies-and-disclosures",
  label: "Policies and Disclosures",
  subtitle: "Policies adopted by the Board of Directors.",
  files: pdfs(DIR, [
    ["Policy-for-determination-of-Material-Events-or-information.pdf", "Policy for Determination of Material Events or Information"],
    ["Related-Party-Policy.pdf", "Related Party Transactions Policy"],
    ["IFICL_Material-Subsidiary-policy.pdf", "Policy for Determining Material Subsidiary"],
    ["Vigil-Mechanism-Policy.pdf", "Vigil Mechanism Policy"],
    ["Preservation-of-Records-Policy.pdf", "Preservation of Records Policy"],
    ["Archival-Policy.pdf", "Archival Policy"],
    ["Code of Conduct for Directors & Senior Management.pdf","Code of Conduct for Directors & Senior Management"],
    ["Criteria for making payment to Non Executive Director.pdf","Criteria for making payment to Non - Executive Director"],
    ["Terms and conditions of Appointment of  independent directors.pdf","Terms and conditions of Appointment of  Independent Directors"]
  ], "Policy"),
});
