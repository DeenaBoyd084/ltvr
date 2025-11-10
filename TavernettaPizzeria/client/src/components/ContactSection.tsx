import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import EditableText from "@/components/EditableText";

export default function ContactSection() {
  const hours = {
    lokal: [
      { days: "Ponedeljak – Četvrtak", time: "09:00 – 00:00" },
      { days: "Petak – Subota", time: "09:00 – 01:00" },
      { days: "Nedelja", time: "12:00 – 00:00" },
    ],
    dostava: [
      { days: "Ponedeljak – Petak", time: "09:00 – 22:00" },
      { days: "Subota – Nedelja", time: "12:00 – 22:00" },
    ],
  };

  return (
    <section id="contact" className="py-20 md:py-32 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <EditableText
            section="contact"
            contentKey="title"
            defaultValue="Kontakt i Radno Vreme"
            className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4"
            as="h2"
          />
          <EditableText
            section="contact"
            contentKey="subtitle"
            defaultValue="Posetite nas ili naručite dostavu"
            className="text-lg text-muted-foreground"
            as="p"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Card data-testid="card-hours-lokal">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-serif">
                <Clock className="w-5 h-5 text-primary" />
                Radno Vreme - Lokal
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {hours.lokal.map((item, index) => (
                <div key={index} className="flex justify-between items-center" data-testid={`text-hours-lokal-${index}`}>
                  <span className="text-foreground/80">{item.days}</span>
                  <span className="font-semibold text-primary">{item.time}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card data-testid="card-hours-delivery">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-serif">
                <Clock className="w-5 h-5 text-accent" />
                Radno Vreme - Dostava
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {hours.dostava.map((item, index) => (
                <div key={index} className="flex justify-between items-center" data-testid={`text-hours-delivery-${index}`}>
                  <span className="text-foreground/80">{item.days}</span>
                  <span className="font-semibold text-accent">{item.time}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="font-serif">Kontakt Informacije</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <a 
                  href="https://maps.google.com/?q=Dimitrija+Tucovića+119,+Beograd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 hover-elevate active-elevate-2 p-3 rounded-lg -m-3"
                  data-testid="link-address"
                >
                  <MapPin className="w-5 h-5 text-primary shrink-0 mt-1" />
                  <div>
                    <div className="font-medium">Adresa</div>
                    <div className="text-sm text-muted-foreground">
                      Dimitrija Tucovića 119<br />
                      Beograd (Zvezdara)
                    </div>
                  </div>
                </a>

                <a 
                  href="tel:0112405320"
                  className="flex items-start gap-3 hover-elevate active-elevate-2 p-3 rounded-lg -m-3"
                  data-testid="link-phone"
                >
                  <Phone className="w-5 h-5 text-primary shrink-0 mt-1" />
                  <div>
                    <div className="font-medium">Telefon</div>
                    <div className="text-sm text-muted-foreground">011/240-5320</div>
                  </div>
                </a>

                <a 
                  href="mailto:tavernetta.info@gmail.com"
                  className="flex items-start gap-3 hover-elevate active-elevate-2 p-3 rounded-lg -m-3"
                  data-testid="link-email"
                >
                  <Mail className="w-5 h-5 text-primary shrink-0 mt-1" />
                  <div>
                    <div className="font-medium">Email</div>
                    <div className="text-sm text-muted-foreground">tavernetta.info@gmail.com</div>
                  </div>
                </a>
              </CardContent>
            </Card>
          </div>

          <div>
            <Card className="h-full overflow-hidden">
              <CardContent className="p-0">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2830.1234567890!2d20.5123456!3d44.8012345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDTCsDQ4JzA0LjQiTiAyMMKwMzAnNDQuNCJF!5e0!3m2!1sen!2srs!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: "350px" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="La Tavernetta Location"
                  data-testid="iframe-map"
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
