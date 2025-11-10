import { SiInstagram, SiFacebook } from "react-icons/si";
import logoCircle from "@assets/logo latavernetta_1762806756453.png";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logoCircle} alt="La Tavernetta" className="h-12 w-12" />
              <span className="font-serif text-xl font-semibold">La Tavernetta</span>
            </div>
            <p className="text-sm text-muted-foreground font-accent italic">
              Duh Italije u Beogradu
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Brzi Linkovi</h3>
            <div className="space-y-2">
              <a 
                href="#menu" 
                className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-footer-menu"
              >
                Meni
              </a>
              <a 
                href="#about" 
                className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-footer-about"
              >
                O Nama
              </a>
              <a 
                href="#contact" 
                className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-footer-contact"
              >
                Kontakt
              </a>
              <a 
                href="https://wolt.com/sr/srb/belgrade/restaurant/la-tavernetta" 
                target="_blank"
                rel="noopener noreferrer"
                className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-footer-wolt"
              >
                Poruči na Wolt
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Pratite Nas</h3>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/la_tavernetta_belgrade/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-secondary p-3 rounded-lg hover-elevate active-elevate-2 transition-all"
                data-testid="link-instagram"
                aria-label="Instagram"
              >
                <SiInstagram className="w-5 h-5" />
              </a>
              <a
                href="https://www.facebook.com/LaTavernettaBeograd/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-secondary p-3 rounded-lg hover-elevate active-elevate-2 transition-all"
                data-testid="link-facebook"
                aria-label="Facebook"
              >
                <SiFacebook className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <div>
              © {currentYear} La Tavernetta d.o.o. Beograd-Zvezdara. Sva prava zadržana.
            </div>
            <div className="text-xs">
              PIB: 111463619 | MB: 21486337
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
