import React from "react";
import {
  Soup,
  Salad,
  Sandwich,
  UtensilsCrossed,
  Drumstick,
  Flame,
  CakeSlice,
  Leaf,
  Sparkles,
} from "lucide-react";

type MenuItem = {
  name: string;
  price: string;
  description: string;
  translation: string;
  image: string;
  highlight?: boolean;
  vegetarian?: boolean;
  spicy?: boolean;
};

type MenuSection = {
  id: string;
  title: string;
  icon: React.ReactNode;
  description: string;
  items: MenuItem[];
};

const menuSections: MenuSection[] = [
  {
    id: "soups",
    title: "Suppen & Vorspeisen",
    icon: <Soup className="w-5 h-5" />,
    description:
      "Warme Klassiker für den perfekten Auftakt – kräftig, herzhaft und mit viel Liebe gekocht.",
    items: [
      {
        name: "Tomatensuppe mit Sahnehäubchen",
        price: "6,60 €",
        description: "Samtige Tomatensuppe mit feinem Sahnetopping und frischen Kräutern.",
        translation: "Tomato soup topped with whipped cream.",
        image:
          "https://images.unsplash.com/photo-1543353071-10c8ba85a904?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Französische Zwiebelsuppe",
        price: "6,90 €",
        description: "Rustikale Zwiebelsuppe mit geschmolzenem Käse und knusprigem Baguette.",
        translation: "French onion soup, gratinated and deeply caramelised.",
        image:
          "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Feuertopf",
        price: "7,30 €",
        description: "Feuriger Eintopf mit reichlich Fleisch vom Schwein und pikanten Gewürzen.",
        translation: "A spicy stew with plenty of pork.",
        image:
          "https://images.unsplash.com/photo-1563371351-e53ebb744a1f?auto=format&fit=crop&w=900&q=80",
        spicy: true,
      },
      {
        name: "Camembert im Bierteig",
        price: "11,50 €",
        description: "Ausgebackener Camembert im goldbraunen Bierteig, serviert mit Butter und Preiselbeeren.",
        translation: "Fried camembert with butter, cranberry sauce and toast.",
        image:
          "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=900&q=80",
        vegetarian: true,
      },
    ],
  },
  {
    id: "salads",
    title: "Salate & Vegetarisches",
    icon: <Salad className="w-5 h-5" />,
    description:
      "Frisch, bunt und voller Aromen – knackige Salate und vegetarische Highlights.",
    items: [
      {
        name: "Salat \"Meister Müller\"",
        price: "14,75 €",
        description: "Großer gemischter Salat mit Mandarinen und zarten Putenbruststreifen.",
        translation: "Large mixed salad with mandarin and strips of turkey breast.",
        image:
          "https://images.unsplash.com/photo-1464306076886-da185f6a9d05?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "\"Bruder Franz\"",
        price: "11,60 €",
        description: "Im Ofen gebackener Feta mit Tomaten, Zwiebeln und Paprika, dazu Baguette.",
        translation: "Baked feta cheese with tomatoes, onions and peppers served with baguette.",
        image:
          "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
        vegetarian: true,
      },
      {
        name: "Gemüse-Frikadellen",
        price: "12,95 €",
        description: "Zwei vegetarische Frikadellen mit Süßkartoffel-Pommes und Kräuterdip.",
        translation: "Vegetable patties with sweet potato fries and herb dip.",
        image:
          "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
        vegetarian: true,
      },
    ],
  },
  {
    id: "toast",
    title: "Ofen & Pfannenspezialitäten",
    icon: <Sandwich className="w-5 h-5" />,
    description:
      "Herzhafte Gerichte aus Pfanne und Ofen – knusprig, würzig und sättigend.",
    items: [
      {
        name: "Toast \"Mutter Habenicht\"",
        price: "13,60 €",
        description: "Drei Schweinefilets mit Champignons in cremiger Sauce auf Toast.",
        translation: "Three pork fillets with mushroom cream sauce on toast.",
        image:
          "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Witwe Boltes Bratkartoffeln",
        price: "Variationen",
        description: "Hausgemachte Bratkartoffeln – wahlweise mit traditionellen Spezialitäten.",
        translation: "Home fried potatoes with a choice of German specialities.",
        image:
          "https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=900&q=80",
        highlight: true,
      },
      {
        name: "Fleischkäse mit zwei Spiegeleiern",
        price: "12,65 €",
        description: "Deftiger Leberkäse aus dem Ofen, gekrönt von zwei Spiegeleiern.",
        translation: "Bavarian leberkäse topped with two fried eggs.",
        image:
          "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Braunschweiger Sauerfleisch",
        price: "13,75 €",
        description: "Gepökeltes Schweinefleisch in feiner Sülze, kalt serviert.",
        translation: "Pickled pork steak in tangy aspic, served cold.",
        image:
          "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Matjes Mix",
        price: "14,40 €",
        description: "Drei Matjes-Spezialitäten: geräuchert, Sherry und nordische Art.",
        translation: "Three salted herring styles – smoked eel, sherry and Nordic.",
        image:
          "https://images.unsplash.com/photo-1612871946574-152aec1c12eb?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Hoppel Poppel",
        price: "10,60 €",
        description: "Bratkartoffeln mit Schinken und Rührei – herzhaft und sättigend.",
        translation: "Home fried potatoes with ham and scrambled eggs.",
        image:
          "https://images.unsplash.com/photo-1543337207-41bbd9c1cf93?auto=format&fit=crop&w=900&q=80",
      },
    ],
  },
  {
    id: "classics",
    title: "Hausklassiker",
    icon: <UtensilsCrossed className="w-5 h-5" />,
    description:
      "Unsere beliebtesten Klassiker – traditionell zubereitet und großzügig portioniert.",
    items: [
      {
        name: "Max",
        price: "19,95 €",
        description: "Paniertes Schweineschnitzel mit Champignons in Rahmsauce.",
        translation: "Breaded pork chop with mushrooms in cream sauce.",
        image:
          "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Moritz",
        price: "19,95 €",
        description: "Paniertes Schweineschnitzel, belegt mit zwei Spiegeleiern.",
        translation: "Breaded pork chop topped with two fried eggs.",
        image:
          "https://images.unsplash.com/photo-1625940425422-dc93b7521a73?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Hans Huckebein",
        price: "19,95 €",
        description: "Paniertes Putenschnitzel mit Erbsen, Möhren und Sauce Béarnaise.",
        translation: "Breaded turkey steak with peas, carrots and sauce béarnaise.",
        image:
          "https://images.unsplash.com/photo-1589308078053-f842a1f67871?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "BBQ Spare Ribs",
        price: "22,95 €",
        description: "Zarte Schweinerippchen mit BBQ-Sauce und Pommes frites.",
        translation: "Pork ribs with BBQ sauce and French fries.",
        image:
          "https://images.unsplash.com/photo-1553163147-622ab57be1c7?auto=format&fit=crop&w=900&q=80",
        spicy: true,
      },
      {
        name: "Holzfäller Steak",
        price: "18,95 €",
        description: "Saftiges Schweinenackensteak mit Röstzwiebeln und Bratkartoffeln.",
        translation: "Roasted pork neck steak with onions and fried potatoes.",
        image:
          "https://images.unsplash.com/photo-1553163147-622ab57be1c7?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Schneider Böck",
        price: "20,80 €",
        description: "Drei Schweinefilets mit Erbsen, Möhren und Champignons in Rahmsauce.",
        translation: "Three pork fillets with peas, carrots and mushroom cream sauce.",
        image:
          "https://images.unsplash.com/photo-1589308078053-f842a1f67871?auto=format&fit=crop&w=900&q=80",
      },
    ],
  },
  {
    id: "rustic",
    title: "Rustikale Spezialitäten",
    icon: <Drumstick className="w-5 h-5" />,
    description:
      "Deftig, traditionell und typisch Mutter Habenicht – für echte Genießer.",
    items: [
      {
        name: "Mutters Haxe",
        price: "15,55 €",
        description: "Knusprige Schweinshaxe auf Sauerkraut mit dunkler Sauce und Brot.",
        translation: "Crispy pork knuckle with sauerkraut, dark gravy and bread.",
        image:
          "https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Bauer Mecke",
        price: "21,45 €",
        description: "Gemischter Grillteller mit Schwein, Rind, Pute, Wurst & Bacon, serviert mit Bratkartoffeln.",
        translation: "Mixed grill with pork, beef, turkey, sausage, bacon and fried potatoes.",
        image:
          "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Lehrer Lämpel",
        price: "30,50 €",
        description: "Zartes Rumpsteak (12 oz) mit Kräuterbutter, Pommes frites und kleinem Salat.",
        translation: "Tender rump steak with herb butter, fries and a side salad.",
        image:
          "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=900&q=80",
        highlight: true,
      },
    ],
  },
  {
    id: "desserts",
    title: "Süßes Finale",
    icon: <CakeSlice className="w-5 h-5" />,
    description:
      "Hausgemachte Desserts zum Dahinschmelzen – krönen Sie Ihr Menü mit etwas Süßem.",
    items: [
      {
        name: "Vanilleeis mit heißen Kirschen",
        price: "7,75 €",
        description: "Cremiges Vanilleeis mit heißen Kirschen und Sahnehaube.",
        translation: "Vanilla ice cream with hot cherries and whipped cream.",
        image:
          "https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=900&q=80",
        vegetarian: true,
      },
      {
        name: "Belgische Waffel mit heißen Kirschen",
        price: "7,75 €",
        description: "Frische Waffel mit heißen Kirschen, Puderzucker und Sahne.",
        translation: "Belgian waffle with hot cherries, icing sugar and whipped cream.",
        image:
          "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=80",
        vegetarian: true,
      },
      {
        name: "Extra Kugel Vanilleeis",
        price: "2,40 €",
        description: "Eine zusätzliche Kugel unseres cremigen Vanilleeises.",
        translation: "Add an extra scoop of vanilla ice cream.",
        image:
          "https://images.unsplash.com/photo-1505253758473-96b7015fcd40?auto=format&fit=crop&w=900&q=80",
        vegetarian: true,
      },
    ],
  },
];

const FullMenuSection = () => {
  return (
    <section
      id="full-menu"
      className="w-full py-16 sm:py-24 bg-gradient-to-br from-background via-secondary/40 to-background"
    >
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="restaurant-chip mx-auto mb-4">
            <span>Gesamte Speisekarte</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-primary mb-4">
            Traditionelle Klassiker & moderne Lieblingsgerichte
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Entdecken Sie unser vollständiges Angebot – vom herzhaften Feuertopf bis zum süßen Finale.
            Jede Speise wird nach Originalrezepten und mit den besten Zutaten für Sie zubereitet.
          </p>
        </div>

        <div className="hidden lg:flex justify-center gap-4 mb-10 glass-card-enhanced layered-card p-4">
          {menuSections.map((section) => (
            <a
              key={section.id}
              href={`#section-${section.id}`}
              className="px-4 py-2 rounded-full bg-white/80 border border-border text-sm text-muted-foreground hover:text-primary hover:border-primary transition-colors backdrop-blur-sm"
            >
              {section.title}
            </a>
          ))}
        </div>

        <div className="space-y-12">
          {menuSections.map((section) => (
            <article
              key={section.id}
              id={`section-${section.id}`}
              className="glass-card-enhanced layered-card overflow-hidden card-tilt"
            >
              <div className="grid md:grid-cols-[1.2fr_1fr] gap-0">
                <div className="p-6 sm:p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                      {section.icon}
                    </div>
                    <div>
                      <h3 className="text-2xl font-display font-semibold text-primary">
                        {section.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {section.description}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    {section.items.map((item) => (
                      <div
                        key={item.name}
                        className="border border-border/60 rounded-xl p-5 bg-white/70 hover:bg-white transition-colors"
                      >
                        <div className="flex items-start justify-between gap-4 flex-wrap">
                          <div>
                            <h4 className="text-lg font-semibold text-foreground">
                              {item.name}
                            </h4>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                              {item.description}
                            </p>
                            <p className="text-xs text-muted-foreground/80 mt-1 uppercase tracking-wide">
                              {item.translation}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            {item.vegetarian && (
                              <span className="inline-flex items-center gap-1 px-2 py-1 text-xs rounded-full bg-green-100 text-green-700">
                                <Leaf className="w-3 h-3" />
                                Vegetarisch
                              </span>
                            )}
                            {item.spicy && (
                              <span className="inline-flex items-center gap-1 px-2 py-1 text-xs rounded-full bg-red-100 text-red-600">
                                <Flame className="w-3 h-3" />
                                Scharf
                              </span>
                            )}
                            {item.highlight && (
                              <span className="inline-flex items-center gap-1 px-2 py-1 text-xs rounded-full bg-accent/20 text-accent">
                                <Sparkles className="w-3 h-3" />
                                Empfehlung
                              </span>
                            )}
                            <span className="text-lg font-display font-semibold text-primary">
                              {item.price}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative h-full min-h-[320px]">
                  <div className="absolute inset-0">
                    <img
                      src={section.items[0]?.image}
                      alt={section.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent" />
                  </div>
                  <div className="relative z-10 flex flex-col justify-end h-full p-6 sm:p-8 text-white">
                    <h4 className="text-2xl font-display font-semibold">
                      {section.items[0]?.name}
                    </h4>
                    <p className="text-sm text-white/80">
                      {section.items[0]?.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium">
                      <UtensilsCrossed className="w-4 h-4" />
                      Lieblingsgericht unserer Stammgäste
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#reservation"
            className="button-primary button-magnetic inline-flex items-center justify-center"
          >
            Jetzt Tisch reservieren
          </a>
          <p className="text-xs text-muted-foreground mt-4">
            Preise in EURO inkl. Bedienung & MwSt. – Angebote gelten, solange der Vorrat reicht.
          </p>
        </div>
      </div>
    </section>
  );
};

export default FullMenuSection;
