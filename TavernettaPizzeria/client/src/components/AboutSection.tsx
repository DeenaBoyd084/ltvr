import { Card, CardContent } from "@/components/ui/card";
import { Flame, UtensilsCrossed, Clock } from "lucide-react";
import aboutImage from "@assets/generated_images/Italian_trattoria_interior_5dbe2378.png";
import EditableText from "@/components/EditableText";
import EditableImage from "@/components/EditableImage";

export default function AboutSection() {
  const highlights = [
    {
      icon: Flame,
      title: "Peć na drva",
      description: "Tradicionalna italijanska peć koja daje autentičan ukus",
    },
    {
      icon: UtensilsCrossed,
      title: "Autentični recepti",
      description: "Originalne italijanske recepture i kvalitetni sastojci",
    },
    {
      icon: Clock,
      title: "Od 2019. godine",
      description: "Godinama donosimo duh Italije u Beograd",
    },
  ];

  return (
    <section id="about" className="py-20 md:py-32 px-6 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <EditableImage
              section="about"
              contentKey="main-image"
              currentSrc={aboutImage}
              alt="La Tavernetta Interior"
              className="rounded-lg shadow-2xl w-full h-auto"
            />
          </div>

          <div>
            <EditableText
              section="about"
              contentKey="title"
              defaultValue="Naša Priča"
              className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6"
              as="h2"
            />
            <EditableText
              section="about"
              contentKey="paragraph1"
              type="textarea"
              defaultValue="La Tavernetta je italijanski restoran na Zvezdari, poznat po picama iz peći na drva, pastama, sendvičima i salatama. Enterijer je rustičan i topao, sa kombinacijom drveta i crvenih tonova, u stilu tradicionalne italijanske tratorije."
              className="text-lg text-foreground/80 mb-6 leading-relaxed"
              as="p"
            />
            <EditableText
              section="about"
              contentKey="paragraph2"
              type="textarea"
              defaultValue="Poznati smo po autentičnim receptima i kvalitetnim sastojcima. Svaka pica, pasta i salata su napravljene sa pažnjom i ljubavlju prema italijanskoj kulinarskoj tradiciji."
              className="text-lg text-foreground/80 mb-8 leading-relaxed"
              as="p"
            />

            <div className="space-y-4">
              {highlights.map((highlight, index) => (
                <Card key={index} className="hover-elevate" data-testid={`card-highlight-${index}`}>
                  <CardContent className="flex items-start gap-4 p-6">
                    <div className="bg-primary/10 p-3 rounded-lg shrink-0">
                      <highlight.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">{highlight.title}</h3>
                      <p className="text-sm text-muted-foreground">{highlight.description}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
