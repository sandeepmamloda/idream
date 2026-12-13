import type { Metadata } from "next";
import BusinessOverview from "@/components/OurBusinessesPage/OurBusinessesHero/OurBusinessesHero";
import Transformation from "@/components/OurBusinessesPage/Transformation/Transformation";
import TechnologyUses from "@/components/OurBusinessesPage/TechnologyUses/TechnologyUses";
import Certifications from "@/components/OurBusinessesPage/Certifications/Certifications";

export const metadata: Metadata = {
  title: "Our Businesses | Idream",
  description:
    "iDream's film infrastructure heritage and ETUNNEL's biometric identity and security technology.",
};

export default function OurBusinessesPage() {
  return (
    <>
      <BusinessOverview />
      <TechnologyUses/>
      {/* <Transformation/> */}
      <Certifications/>
    </>
  );
}