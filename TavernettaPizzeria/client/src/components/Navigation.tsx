import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import logoCircle from "@assets/logo latavernetta_1762806756453.png";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  const navItems = [
    { label: "Početna", id: "hero" },
    { label: "Meni", id: "menu" },
    { label: "O Nama", id: "about" },
    { label: "Kontakt", id: "contact" },
  ];

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-background/95 backdrop-blur-lg border-b border-border shadow-lg" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => scrollToSection('hero')}
              className="flex items-center gap-3 hover-elevate active-elevate-2 rounded-md p-2 -ml-2"
              data-testid="button-logo"
            >
              <img src={logoCircle} alt="La Tavernetta" className="h-10 w-10" />
              <span className="font-serif text-xl font-semibold text-foreground hidden sm:block">
                La Tavernetta
              </span>
            </button>

            <div className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-foreground/80 hover:text-foreground font-medium transition-colors"
                  data-testid={`link-${item.id}`}
                >
                  {item.label}
                </button>
              ))}
              <Button 
                onClick={() => window.open('https://wolt.com/sr/srb/belgrade/restaurant/la-tavernetta', '_blank')}
                data-testid="button-order-nav"
              >
                Poruči
              </Button>
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 hover-elevate active-elevate-2 rounded-md"
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-background/98 backdrop-blur-lg pt-20 px-6">
            <div className="flex flex-col gap-6">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-2xl font-serif font-semibold text-foreground hover:text-primary transition-colors text-left py-4"
                  data-testid={`link-mobile-${item.id}`}
                >
                  {item.label}
                </button>
              ))}
              <Button 
                size="lg"
                onClick={() => {
                  window.open('https://wolt.com/sr/srb/belgrade/restaurant/la-tavernetta', '_blank');
                  setIsMobileMenuOpen(false);
                }}
                className="mt-4"
                data-testid="button-order-mobile"
              >
                Poruči Dostavu
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
