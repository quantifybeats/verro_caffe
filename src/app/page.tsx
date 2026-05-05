import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { MenuSection } from "@/components/MenuSection";
import { ScheduleSection } from "@/components/ScheduleSection";
import { AboutSection } from "@/components/AboutSection";
import { LocationSection } from "@/components/LocationSection";
import { Footer } from "@/components/Footer";
import { DottedSurface } from "@/components/ui/dotted-surface";

export default function Home() {
  return (
    <main className="min-h-screen bg-background relative overflow-hidden">
      <DottedSurface />
      <div className="relative z-10">
        <Navbar />
        <HeroSection />
        <MenuSection />
        <ScheduleSection />
        <AboutSection />
        <LocationSection />
        <Footer />
      </div>
    </main>
  );
}
