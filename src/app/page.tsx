import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { Cursor } from "@/components/ui/Cursor";
import { MotionRoot } from "@/components/ui/MotionRoot";
import { Preloader } from "@/components/ui/Preloader";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { SelectedWorks } from "@/components/sections/SelectedWorks";
import { Approach } from "@/components/sections/Approach";
import { Skills } from "@/components/sections/Skills";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <MotionRoot />
      <Cursor />
      <Preloader />
      <Navigation />
      <main>
        <Hero />
        <About />
        <SelectedWorks />
        <Approach />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
