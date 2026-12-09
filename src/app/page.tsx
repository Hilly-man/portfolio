import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Engineering } from "@/components/sections/Engineering";
import { Experience } from "@/components/sections/Experience";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Hero } from "@/components/sections/Hero";
import { Journey } from "@/components/sections/Journey";
import { Marquee } from "@/components/sections/Marquee";
import { ProjectManagement } from "@/components/sections/ProjectManagement";
import { Writing } from "@/components/sections/Writing";
import { homeJsonLd, JsonLd } from "@/lib/structured-data";

export default function Home() {
  return (
    <>
      <JsonLd data={homeJsonLd()} />
      <Navbar variant="home" />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Journey />
        <FeaturedProjects />
        <Engineering />
        <ProjectManagement />
        <Experience />
        <Writing />
        <Contact />
      </main>
      <Footer onHome />
    </>
  );
}
