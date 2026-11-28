import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { ExpandSection } from "@/components/ExpandSection";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { ParallaxBand } from "@/components/ParallaxBand";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Skills } from "@/components/Skills";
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
        <Works />
        <ParallaxBand />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
