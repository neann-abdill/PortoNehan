import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { SelectedWorks } from "@/components/sections/SelectedWorks";
import { ScrollStudy } from "@/components/sections/ScrollStudy";
import { Skills } from "@/components/sections/Skills";
import { Approach } from "@/components/sections/Approach";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Navigation />
      <main id="top">
        <Hero />
        <About />
        <SelectedWorks />
        <ScrollStudy />
        <Skills />
        <Approach />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
