// src/app/about/page.tsx
import AboutHero from "@/components/AboutPage/AboutHero/AboutHero";
import AboutOverview from "@/components/AboutPage/AboutOverview/AboutOverview";
import Mission from "@/components/AboutPage/Mission/Mission";
import OurValues from "@/components/AboutPage/OurValues/OurValues";
import ContactDetails from "@/components/AboutPage/ContactDetails/ContactDetails";
import BusinessInDetails from "@/components/AboutPage/BusinessInDetails/BusinessInDetails";
import Leadership from "@/components/AboutPage/Leadership/Leadership";
import GroupStructure from "@/components/AboutPage/GroupStructure/GroupStructure";
import Committees from "@/components/AboutPage/Committees/Committees";
import Approach from "@/components/AboutPage/Approach/Approach";
import NameChange from "@/components/AboutPage/NameChange/NameChange";
// import Milestones from "@/components/AboutPage/Milestones/Milestones";

export default function AboutPage() {
  return (
    <>
      <AboutOverview />
      <AboutHero />
      {/* <Mission /> */}
      {/* <OurValues /> */}
      <ContactDetails/>
      <BusinessInDetails/>
      <Leadership />
      {/* <GroupStructure/> */}
      {/* <Committees /> */}
      {/* <Approach /> */}
      <NameChange/> 
    </>
  );
}