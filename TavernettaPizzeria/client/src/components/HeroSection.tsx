import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import logoMain from "@assets/La Tavernetta 2_1762806756454.png";
import heroImage from "@assets/generated_images/Wood-fired_pizza_oven_hero_6c48b1a0.png";
import EditableText from "@/components/EditableText";

export default function HeroSection() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-background/95" />
      
      <div className="relative z-10 max-w-5xl mx-auto px-6 py-20 text-center">
        <div className="inline-block bg-white/10 backdrop-blur-md rounded-2xl p-6 mb-8">
          <img 
            src={logoMain} 
            alt="La Tavernetta" 
            className="h-32 md:h-40 mx-auto drop-shadow-2xl"
            data-testid="img-logo"
            style={{ filter: 'drop-shadow(0 4px 12px rgba(0, 0, 0, 0.5))' }}
          />
        </div>
        
        <EditableText
          section="hero"
          contentKey="title"
          defaultValue="Autentična Italijanska Kuhinja"
          className="font-serif text-4xl md:text-6xl font-bold text-foreground mb-6"
          as="h1"
        />
        
        <EditableText
          section="hero"
          contentKey="subtitle"
          type="textarea"
          defaultValue="Duh Italije u Beogradu. Pice iz peći na drva, domaće paste i autentični recepti koji nose tradiciju italijanske tratorije."
          className="text-lg md:text-xl text-foreground/80 mb-12 max-w-3xl mx-auto leading-relaxed"
          as="p"
        />
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg"
            className="px-8 py-6 text-lg bg-primary/90 backdrop-blur-sm hover:bg-primary border-2 border-primary-border"
            onClick={() => scrollToSection('menu')}
            data-testid="button-view-menu"
          >
            Pogledaj Meni
          </Button>
          <Button 
            size="lg"
            variant="outline"
            className="px-8 py-6 text-lg bg-background/20 backdrop-blur-md border-2"
            onClick={() => window.open('https://wolt.com/sr/srb/belgrade/restaurant/la-tavernetta', '_blank')}
            data-testid="button-order-delivery"
          >
            Poruči Dostavu
          </Button>
        </div>
      </div>
      
      <button 
        onClick={() => scrollToSection('menu')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-foreground/60 hover:text-foreground transition-colors"
        data-testid="button-scroll-down"
        aria-label="Scroll down"
      >
        <ChevronDown className="w-8 h-8" />
      </button>
    </section>
  );
}
