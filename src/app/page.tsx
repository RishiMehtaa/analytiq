import ScrollProgress from "@/components/layout/ScrollProgress";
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
import ConsultationSection from "@/components/sections/ConsultationSection";
import Footer from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#FAF8F5] dark:bg-[#0A121C] text-[#0F1B29] dark:text-slate-100 font-sans selection:bg-[#186A97] selection:text-white dark:selection:bg-[#E87A24] transition-colors duration-300">
      <ScrollProgress />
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
      <ConsultationSection />
      <Footer />
    </main>
  );
}