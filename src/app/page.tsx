import Hero from "@/components/HomePage/Hero/Hero";
import Pioneering from "@/components/HomePage/Pioneering/Pioneering";
import OurJourney from "@/components/HomePage/OurJourney/OurJourney";
import BusinessSegments from "@/components/HomePage/BusinessSegments/BusinessSegments";
import StrategicInterventions from "@/components/HomePage/StrategicInterventions/StrategicInterventions";
import Statistics from "@/components/Statistics/Statistics";
import StrategicRealignment from "@/components/HomePage/StrategicRealignment/StrategicRealignment";
import InvestorRelations from "@/components/HomePage/InvestorRelations/InvestorRelations";
import CTABanner from "@/components/HomePage/CTABanner/CTABanner";
import OurSubsidary from "@/components/HomePage/OurSubsidary/OurSubsidary";
import TechnologyMoat from "@/components/HomePage/TechnologyMoat/TechnologyMoat";
// import Careers from "@/components/Careers/Careers";
import Contact from "@/components/HomePage/Contact/Contact";
import Introduction from "@/components/HomePage/Introduction/Introduction";
import ContactCta from "@/components/HomePage/ContactCta/ContactCta";

export default function Home() {
  return (
    <>
      <Hero />
      <Introduction/>
      <Pioneering />
      <OurJourney />
      <OurSubsidary/>
      <TechnologyMoat/>
      <BusinessSegments />
      {/* <StrategicInterventions /> */}
      {/* <Statistics /> */}
      {/* <StrategicRealignment /> */}
      <InvestorRelations />
      {/* <CTABanner /> */}
      {/* <Careers /> */}
      {/* <Contact /> */}
      <ContactCta/>
    </>
  );
}