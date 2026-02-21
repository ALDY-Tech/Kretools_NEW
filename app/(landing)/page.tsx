import { HeroSection } from "./components/home/HeroSection";
import { AboutSection } from "./components/home/AboutSection";
import { ServicesSection } from "./components/home/ServicesSection";
import { PortfolioSection } from "./components/home/PortofolioSection";
import { TestimonialsSection } from "./components/home/TestimonialsSection";
import { ContactSection } from "./components/home/ContactSection";

export default function Home() {
  return (
    // Kita cukup menggunakan div pembungkus biasa tanpa background warna,
    // karena warnanya sudah diatur di dalam masing-masing komponen.
    <div className="font-sans overflow-hidden">
      <main>
        {/* Bagian atas (Biru) */}
        <HeroSection />

        {/* Bagian bawahnya (Putih) */}
        <AboutSection />
        <ServicesSection />
        <PortfolioSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
    </div>
  );
}
