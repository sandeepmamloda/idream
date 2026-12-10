/* =========================================================
   Investor Documents — sab tabs yahan judte hain.
   Har tab = public/files/investor/ ka ek folder:

   AGM                          -> agm.ts
   financial-information        -> financialInformation.ts
   Investor Resources           -> investorResources.ts
   Material Subsidiary          -> materialSubsidiary.ts
   Other                        -> other.ts
   Our Board                    -> ourBoard.ts
   Policies and Disclosures     -> policiesAndDisclosures.ts
   Stock Exchange Notification  -> stockExchangeNotification.ts
   ========================================================= */

import type { InvestorFolder, InvestorTab } from "./helpers";

import agm from "./agm";
import financialInformation from "./financialInformation";
import investorResources from "./investorResources";
import materialSubsidiary from "./materialSubsidiary";
import other from "./other";
import ourBoard from "./ourBoard";
import policiesAndDisclosures from "./policiesAndDisclosures";
import stockExchangeNotification from "./stockExchangeNotification";

/* Isi order mein tabs dikhenge (pehla tab page khulte hi selected rahega) */
const TAB_ORDER: InvestorTab[] = [
  agm,
  financialInformation,
  investorResources,
  materialSubsidiary,
  other,
  ourBoard,
  policiesAndDisclosures,
  stockExchangeNotification,
];

/* true = jis tab mein ek bhi PDF nahi, wo website par nahi dikhega */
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

export const DEFAULT_TAB: string = (VISIBLE_TABS[0] ?? TAB_ORDER[0]).id;
export const EMPTY_TEXT = "Documents for this section will be published here.";

export { FILE_TYPE } from "./helpers";
export type { InvestorDoc, InvestorFolder, InvestorTab } from "./helpers";
