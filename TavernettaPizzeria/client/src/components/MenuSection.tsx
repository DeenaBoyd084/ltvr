import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Flame } from "lucide-react";

interface MenuItem {
  name: string;
  ingredients: string;
  price: number;
  popular?: boolean;
}

interface MenuCategory {
  id: string;
  name: string;
  items: MenuItem[];
}

const menuData: MenuCategory[] = [
  {
    id: "pizza-32",
    name: "Pice 32cm",
    items: [
      { name: "Margarita", ingredients: "pelat, kačkavalj, bosiljak", price: 1200 },
      { name: "Capricciosa", ingredients: "pelat, kačkavalj, šunka, pečurke, masline, origano", price: 1300, popular: true },
      { name: "Diavola", ingredients: "pelat, kačkavalj, kulen, masline, origano", price: 1350, popular: true },
      { name: "Ceasar Pizza", ingredients: "pelat, kačkavalj, pileći file, Caesar dresing, iceberg, masline", price: 1540, popular: true },
      { name: "Quattro Formaggi", ingredients: "četiri vrste sira, origano", price: 1450 },
      { name: "Vesuvio", ingredients: "pelat, kačkavalj, šunka, kulen, paprika, ljute papričice", price: 1380 },
    ],
  },
  {
    id: "pizza-42",
    name: "Pice 42cm",
    items: [
      { name: "Capricciosa", ingredients: "pelat, kačkavalj, šunka, pečurke, masline, origano", price: 1940 },
      { name: "Quattro Formaggi", ingredients: "četiri vrste sira, origano", price: 2200 },
      { name: "Bergamo", ingredients: "pančeta, pršuta, dimljena pečenica, jaje, pavlaka", price: 2250 },
      { name: "Vesuvio", ingredients: "pelat, kačkavalj, šunka, kulen, paprika, ljute papričice", price: 1920 },
    ],
  },
  {
    id: "pasta",
    name: "Paste",
    items: [
      { name: "Pasta Carbonara", ingredients: "pančeta, jaje, parmezan, pavlaka", price: 990 },
      { name: "Lazanja al forno", ingredients: "mleveno meso, bešamel, pelat, kačkavalj", price: 1150 },
      { name: "Pasta Bolognese", ingredients: "mleveno meso, pelat, parmezan", price: 980 },
    ],
  },
  {
    id: "salate",
    name: "Salate",
    items: [
      { name: "Šopska salata", ingredients: "paradajz, krastavac, paprika, luk, sir", price: 490, popular: true },
      { name: "Cezar salata", ingredients: "zelena salata, piletina, kreton, parmezan, dressing", price: 650 },
      { name: "Grčka salata", ingredients: "paradajz, krastavac, masline, feta sir, luk", price: 520 },
    ],
  },
  {
    id: "ostalo",
    name: "Sendviči i Prilozi",
    items: [
      { name: "Italian Deli sendvič", ingredients: "pršuta, mozzarella, rukola, paradajz", price: 800, popular: true },
      { name: "Pekarski krompir", ingredients: "200g", price: 350, popular: true },
      { name: "Onion rings", ingredients: "150g", price: 450 },
    ],
  },
];

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("pizza-32");

  const currentCategory = menuData.find(cat => cat.id === activeCategory);

  return (
    <section id="menu" className="py-20 md:py-32 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Naš Meni
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Sve pice se prave u tradicionalnoj peći na drva, sa autentičnim italijanskim receptima
          </p>
        </div>

        <div className="flex gap-2 mb-12 overflow-x-auto pb-4 scrollbar-thin">
          {menuData.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-lg font-medium whitespace-nowrap transition-all ${
                activeCategory === category.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-card text-card-foreground hover-elevate"
              }`}
              data-testid={`button-category-${category.id}`}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {currentCategory?.items.map((item, index) => (
            <Card key={index} className="hover-elevate active-elevate-2 transition-all" data-testid={`card-menu-item-${index}`}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-4">
                  <CardTitle className="font-serif text-xl font-semibold flex items-center gap-2">
                    {item.name}
                    {item.popular && (
                      <Badge variant="destructive" className="gap-1" data-testid={`badge-popular-${index}`}>
                        <Flame className="w-3 h-3" />
                        Popularno
                      </Badge>
                    )}
                  </CardTitle>
                  <span className="font-bold text-lg text-primary shrink-0" data-testid={`text-price-${index}`}>
                    {item.price} RSD
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{item.ingredients}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
