import DotMatrixBackground from "@/components/DotMatrixBackground";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutBento from "@/components/AboutBento";
import TechStack from "@/components/TechStack";
import ProjectsPathway from "@/components/ProjectsPathway";
import ExperiencePathway from "@/components/ExperiencePathway";
import ContactSection from "@/components/ContactSection";

export default function HomePage() {
  return (
    <>
      <DotMatrixBackground />
      <Navbar />
      <main>
        <HeroSection />
        <AboutBento />
        <TechStack />
        <ProjectsPathway />
        <ExperiencePathway />
        <ContactSection />
      </main>
    </>
  );
}
