import Navbar from "@/components/ui/Navbar";
import ScrollProgress from "@/components/ui/ScrollProgress";
import HeroClient from "@/components/sections/HeroClient";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import BajaSAE from "@/components/sections/BajaSAE";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Education from "@/components/sections/Education";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <HeroClient />
        <About />
        <Experience />
        <BajaSAE />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
    </>
  );
}
