import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import EventWebsites from "@/components/EventWebsites";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <WhyUs />
        <Services />
        <EventWebsites />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
