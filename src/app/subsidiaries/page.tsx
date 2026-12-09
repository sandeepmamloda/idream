import type { Metadata } from "next";
import SubsidiariesHero from "@/components/SubsiDiariesPage/SubsiDiariesHero/SubsiDiariesHero";
import GroupCompanies from "@/components/SubsiDiariesPage/GroupCompanies/GroupCompanies";
import FinancialResults from "@/components/SubsiDiariesPage/FinacialStatements/FinacialStatements";
import InvestorInfo from "@/components/SubsiDiariesPage/InvestorInfo/InvestorInfo";
import ForShareholders from "@/components/SubsiDiariesPage/ForShareholders/ForShareholders"

export const metadata: Metadata = {
  title: "Subsidiaries | Idream",
  description:
    "ETUNNEL Inc., iDream's wholly owned subsidiary in the Republic of Korea, and the proposed Etunnel Technologies Limited.",
};

export default function SubsidiariesPage() {
  return (
    <>
      <SubsidiariesHero />
      <GroupCompanies/>
      {/* <FinancialResults/> */}
      <InvestorInfo/>
      <ForShareholders/>
    </>
  );
}