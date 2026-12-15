import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Work from "@/components/Work";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import Process from "@/components/Process";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";

// Single public page. Testimonials render only once screenshots are added (data/content.ts).
export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Work />
      <Testimonials />
      <About />
      <Process />
      <Faq />
      <Contact />
    </>
  );
}
