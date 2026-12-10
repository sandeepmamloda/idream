import ContactUsHero from "@/components/ContactUsPage/ContactUsHero/ContactUsHero";
import Contact from "@/components/HomePage/Contact/Contact";
import InvestorContact from "@/components/InvestorsPage/InvestorContact/InvestorContact";


export default function ContactUs(){
    return(
        <>
           <ContactUsHero/>
           <Contact/>
           <InvestorContact/>
        </>
    )
}