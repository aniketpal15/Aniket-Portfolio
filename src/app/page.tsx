import DotGrid from "@/components/DotGrid";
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
      <DotGrid
        activeColor="#b9b9ff"
        baseColor="#111024"
        bounce={0.3}
        clickShock
        dotSize={3}
        fade={0.55}
        gap={14}
        glow={0.45}
        intro
        mouseInteraction
        opacity={1}
        proximity={155}
        returnDuration={1.6}
        shape="circle"
        shockRadius={350}
        shockStrength={3.5}
        strength={0.5}
        stretch={0.15}
        swell={0.65}
        tension={0.35}
      />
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
