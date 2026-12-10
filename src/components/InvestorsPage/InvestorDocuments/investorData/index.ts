/* =========================================================
   Investor Documents — sab tabs yahan judte hain.
   Naya tab: ek file banao, yahan import karo, TAB_ORDER mein daalo.
   Tab hatana: TAB_ORDER se hata do.
   ========================================================= */

import type { InvestorFolder, InvestorTab } from "./helpers";

import financialResults from "./financialResults";
import annualReports from "./annualReports";
import stockExchangeDisclosures from "./stockExchangeDisclosures";
import agmEogm from "./agmEogm";
import shareholdingPattern from "./shareholdingPattern";
import boardMeetingNotices from "./boardMeetingNotices";
import newspaperPublications from "./newspaperPublications";
import annualReturn from "./annualReturn";
import secretarialComplianceReport from "./secretarialComplianceReport";
import corporateGovernanceReport from "./corporateGovernanceReport";
import subsidiaries from "./subsidiaries";
import ourBoard from "./ourBoard";
import policiesDisclosures from "./policiesDisclosures";
import otherDisclosures from "./otherDisclosures";
import investorResources from "./investorResources";

/* Isi order mein tabs dikhenge */
const TAB_ORDER: InvestorTab[] = [
  financialResults,
  annualReports,
  stockExchangeDisclosures,
  agmEogm,
  shareholdingPattern,
  boardMeetingNotices,
  newspaperPublications,
  annualReturn,
  secretarialComplianceReport,
  corporateGovernanceReport,
  subsidiaries,
  ourBoard,
  policiesDisclosures,
  otherDisclosures,
  investorResources,
];

/* true = jis tab mein ek bhi PDF nahi, wo website par nahi dikhega.
   PDFs jodte hi tab apne aap dikhne lagega. */
const HIDE_EMPTY_TABS = true;

function countDocs(node: InvestorTab | InvestorFolder): number {
  return node.files.length + node.folders.reduce((sum, sub) => sum + countDocs(sub), 0);
}

const VISIBLE_TABS = HIDE_EMPTY_TABS ? TAB_ORDER.filter((t) => countDocs(t) > 0) : TAB_ORDER;

export const tabs: { id: string; label: string }[] = VISIBLE_TABS.map((t) => ({
  id: t.id,
  label: t.label,
}));

export const panels: Record<string, InvestorTab> = Object.fromEntries(
  VISIBLE_TABS.map((t) => [t.id, t])
);

/* Saare tabs (chhupe hue bhi) — sirf PDF check script ke liye */
export const allPanels: Record<string, InvestorTab> = Object.fromEntries(
  TAB_ORDER.map((t) => [t.id, t])
);

export const DEFAULT_TAB: string = (VISIBLE_TABS[0] ?? financialResults).id;
export const EMPTY_TEXT = "Documents for this section will be published here.";

export { FILE_TYPE } from "./helpers";
export type { InvestorDoc, InvestorFolder, InvestorTab } from "./helpers";
