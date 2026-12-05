import { About } from "@/components/About";
import { Activities } from "@/components/Activities";
import { Contact } from "@/components/Contact";
import { ExpandSection } from "@/components/ExpandSection";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { ParallaxBand } from "@/components/ParallaxBand";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Skills } from "@/components/Skills";
import { Traits } from "@/components/Traits";
import { Works } from "@/components/Works";

export default function HomePage() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <ExpandSection />
        <About />
        <Traits />
        <Works />
        <ParallaxBand />
        <Skills />
        <Activities />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
