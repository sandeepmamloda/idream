import Hero from "@/components/HomePage/Hero/Hero";
import Pioneering from "@/components/HomePage/Pioneering/Pioneering";
import OurJourney from "@/components/HomePage/OurJourney/OurJourney";
import BusinessSegments from "@/components/HomePage/BusinessSegments/BusinessSegments";
import StrategicInterventions from "@/components/HomePage/StrategicInterventions/StrategicInterventions";
import Statistics from "@/components/Statistics/Statistics";
import StrategicRealignment from "@/components/HomePage/StrategicRealignment/StrategicRealignment";
import InvestorRelations from "@/components/HomePage/InvestorRelations/InvestorRelations";
import CTABanner from "@/components/HomePage/CTABanner/CTABanner";
import GlobalExpansion from "@/components/HomePage/GlobalExpentions/GlobalExpentions";
import TechnologyMoat from "@/components/HomePage/TechnologyMoat/TechnologyMoat";
// import Careers from "@/components/Careers/Careers";
import Contact from "@/components/HomePage/Contact/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Pioneering />
      <OurJourney />
      <GlobalExpansion/>
      <TechnologyMoat/>
      <BusinessSegments />
      <StrategicInterventions />
      <Statistics />
      <StrategicRealignment />
      <InvestorRelations />
      <CTABanner />
      {/* <Careers /> */}
      <Contact />
    </>
  );
}