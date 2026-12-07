// src/app/page.tsx
import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import VisionMissionSection from "@/components/sections/VisionMissionSection";
import FounderSection from "@/components/sections/FounderSection";
import AdvantagesSection from "@/components/sections/AdvantagesSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import MapSectionLoader from "@/components/sections/MapSectionLoader";
import TeamSection from "@/components/sections/TeamSection";
import Footer from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <main className="bg-[#0B131E] min-h-screen text-slate-100 font-sans selection:bg-[#D4AF37] selection:text-[#0B131E]">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <VisionMissionSection />
      <FounderSection />
      <TeamSection />
      <AdvantagesSection />
      <ProjectsSection />
      <TestimonialsSection />
      <MapSectionLoader />
      <Footer />

      {/* Placeholder for future phases */}
      <section id="contact" className="py-16 text-center text-slate-500 border-t border-white/5">
        <p className="text-sm uppercase tracking-wider">Footer (Phase 5 Placeholder)</p>
      </section>
    </main>
  );
}