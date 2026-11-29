import { Backdrop } from "@/components/landing/Backdrop";
import { LandingChrome } from "@/components/landing/LandingChrome";
import { Hero } from "@/components/landing/Hero";
import { ProjectExplorer } from "@/components/landing/ProjectExplorer";
import { About, Contact, Journey, Skills, StackWall } from "@/components/landing/Sections";

export default function Home() {
  return (
    <>
      <Backdrop />
      <LandingChrome />
      <main className="relative z-10">
        <Hero />
        <About />
        <ProjectExplorer />
        <StackWall />
        <Skills />
        <Journey />
        <Contact />
      </main>
    </>
  );
}
