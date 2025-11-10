import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import MenuSection from "@/components/MenuSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import EditModeToggle from "@/components/EditModeToggle";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background" id="hero">
      <Navigation />
      <EditModeToggle />
      <HeroSection />
      <MenuSection />
      <AboutSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
