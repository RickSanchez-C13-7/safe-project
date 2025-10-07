import React from "react";
import {
  Wind,
  Wine,
  GlassWater,
  Pizza,
  UtensilsCrossed,
  CakeSlice,
  Sparkles,
  Leaf,
  Flame,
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
    id: "shisha",
    title: "Signature Shisha-Auswahl",
    icon: <Wind className="w-5 h-5" />,
    description:
      "Handverlesene Tabakmischungen mit Naturkohle, kristallklaren Bowls und gekühlten Schläuchen.",
    items: [
      {
        name: "Happy Hour Pfeife",
        price: "10,00 €",
        description: "Täglich 16–18 Uhr: Jede Sorte für einen entspannten Lounge-Start.",
        translation: "All flavours during happy hour",
        image: "/menu/safe-shisha-luxury.svg",
        highlight: true,
      },
      {
        name: "Doppelapfel",
        price: "15,00 €",
        description: "Al Fakher Klassiker mit warmer Anisnote und seidiger Apfelsüße.",
        translation: "Double apple by Al Fakher",
        image: "/menu/safe-shisha-luxury.svg",
      },
      {
        name: "Black Nana",
        price: "15,00 €",
        description: "Nameless Tobacco vereint dunkle Traube mit frischer Minze – perfekt balanciert.",
        translation: "Grape & mint by Nameless Tobacco",
        image: "/menu/safe-shisha-luxury.svg",
      },
      {
        name: "Artic Line",
        price: "15,00 €",
        description: "True Passion mit Limette und knackigem Menthol für einen frostigen Kick.",
        translation: "Lime & menthol by True Passion",
        image: "/menu/safe-shisha-luxury.svg",
        spicy: true,
      },
      {
        name: "Love 66",
        price: "15,00 €",
        description: "Adalya Favorit mit Wassermelone, Honigmelone, Passionsfrucht und Minze.",
        translation: "Watermelon, melon, passionfruit & mint",
        image: "/menu/safe-shisha-luxury.svg",
        highlight: true,
      },
    ],
  },
  {
    id: "cocktails",
    title: "Cocktails & Klassiker",
    icon: <Wine className="w-5 h-5" />,
    description:
      "Signature-Drinks mit Premium-Spirits, frischen Säften und Bühnenmoment für den Abend.",
    items: [
      {
        name: "Sex on the Beach",
        price: "8,90 €",
        description: "Vodka, Pfirsichlikör, Orange und Ananas mit leuchtendem Grenadine-Finish.",
        translation: "Vodka, peach, orange & pineapple",
        image: "/menu/safe-signature-cocktails.svg",
      },
      {
        name: "Mai Tai",
        price: "8,90 €",
        description: "Heller & dunkler Rum, Triple Sec, Mandel und Zitrus – kraftvoller Tiki-Charme.",
        translation: "Rum duo with almond and citrus",
        image: "/menu/safe-signature-cocktails.svg",
      },
      {
        name: "Berry Cherry",
        price: "8,90 €",
        description: "Cranberry, Waldbeeren, Limette und Gin auf crushed Ice.",
        translation: "Gin with berries and lime",
        image: "/menu/safe-signature-cocktails.svg",
      },
      {
        name: "Safe Weekend",
        price: "8,90 €",
        description: "Malibu, Vodka, Blaubeere und frische Minze – verlängert mit spritzigem Lemon-Lime.",
        translation: "Blueberry coconut highball",
        image: "/menu/safe-signature-cocktails.svg",
        highlight: true,
      },
      {
        name: "Paloma",
        price: "8,90 €",
        description: "Bacardi, Limette und Pink Grapefruit Soda – klar, frisch, elegant.",
        translation: "Rum & grapefruit highball",
        image: "/menu/safe-signature-cocktails.svg",
      },
    ],
  },
  {
    id: "mocktails",
    title: "Zero-Proof Signatures",
    icon: <GlassWater className="w-5 h-5" />,
    description:
      "Vitalisierende Mocktails mit kaltgepressten Säften, Kräutern und feinen Sirups.",
    items: [
      {
        name: "Solero",
        price: "6,90 €",
        description: "Maracuja, Orange, Vanille-Erdbeer-Sirup und ein Hauch Sahne.",
        translation: "Passion fruit-orange mocktail",
        image: "/menu/safe-zero-proof.svg",
      },
      {
        name: "Ipanema",
        price: "6,90 €",
        description: "Limette, Rohrzucker und Ginger Ale – brasilianisch frisch ohne Alkohol.",
        translation: "Virgin caipirinha with ginger ale",
        image: "/menu/safe-zero-proof.svg",
      },
      {
        name: "Moskito",
        price: "6,90 €",
        description: "Gartenminze, Limette, Rohrzucker und Ginger Ale – herrlich botanisch.",
        translation: "Mint & lime highball",
        image: "/menu/safe-zero-proof.svg",
      },
      {
        name: "Tropical",
        price: "6,90 €",
        description: "Orange, Maracuja, Ananas und Limette, geschichtet mit Grenadine.",
        translation: "Tropical fruit punch",
        image: "/menu/safe-zero-proof.svg",
      },
      {
        name: "Freezy Fresh",
        price: "6,90 €",
        description: "Zitrone, Orange, Limette und Bitter Lemon für den prickelnden Frischekick.",
        translation: "Citrus & bitter lemon refresher",
        image: "/menu/safe-zero-proof.svg",
      },
    ],
  },
  {
    id: "pizza",
    title: "Stone-Baked Pizza",
    icon: <Pizza className="w-5 h-5" />,
    description:
      "28 cm Steinofenpizza mit italienischer Tomate, Gouda und Lounge-Toppings.",
    items: [
      {
        name: "Margherita",
        price: "8,90 €",
        description: "Tomatensugo und goldener Gouda – puristisch und satisfying.",
        translation: "Tomato & cheese classic",
        image: "/menu/safe-stone-baked.svg",
      },
      {
        name: "Shianto",
        price: "14,50 €",
        description: "Hähnchenbrust, rote Zwiebel, Sauce Hollandaise und Jalapeños.",
        translation: "Chicken & jalapeño pizza",
        image: "/menu/safe-stone-baked.svg",
        spicy: true,
      },
      {
        name: "Primavera",
        price: "11,90 €",
        description: "Schinken, Salami und Champignons auf geschmolzenem Käse.",
        translation: "Ham, salami & mushroom pizza",
        image: "/menu/safe-stone-baked.svg",
      },
      {
        name: "Tonno",
        price: "11,90 €",
        description: "Thunfisch, Mozzarella und Kräuter – mediterran und herzhaft.",
        translation: "Tuna pizza",
        image: "/menu/safe-stone-baked.svg",
      },
      {
        name: "Spinaci",
        price: "9,90 €",
        description: "Feta, Spinat und Knoblauch als vegetarischer Favorit.",
        translation: "Spinach & feta pizza",
        image: "/menu/safe-stone-baked.svg",
        vegetarian: true,
      },
    ],
  },
  {
    id: "pasta",
    title: "Pasta After Dark",
    icon: <UtensilsCrossed className="w-5 h-5" />,
    description:
      "Soulfood für späte Stunden – cremig, herzhaft und perfekt zum Teilen.",
    items: [
      {
        name: "Spaghetti Carbonara",
        price: "10,90 €",
        description: "Sahnesauce, Ei und Schinken, veredelt mit frisch geriebenem Käse.",
        translation: "Creamy ham carbonara",
        image: "/menu/safe-pasta-after-dark.svg",
      },
      {
        name: "Spaghetti Bolognese",
        price: "10,90 €",
        description: "Langsam geschmorter Rinder-Ragù auf al dente Spaghetti.",
        translation: "Classic beef ragù",
        image: "/menu/safe-pasta-after-dark.svg",
      },
      {
        name: "Spaghetti Di Mare",
        price: "11,90 €",
        description: "Meeresfrüchte, Knoblauch und Tomatensauce mit Küsten-Aromen.",
        translation: "Seafood spaghetti",
        image: "/menu/safe-pasta-after-dark.svg",
      },
      {
        name: "Penne al Forno",
        price: "11,90 €",
        description: "Überbackene Penne mit Bolognese, Schinken, Pilzen und Käsekruste.",
        translation: "Oven-baked penne with bolognese",
        image: "/menu/safe-pasta-after-dark.svg",
        highlight: true,
      },
    ],
  },
  {
    id: "dessert",
    title: "Sweet Goodnight",
    icon: <CakeSlice className="w-5 h-5" />,
    description:
      "Das finale Funkeln: süße Begleiter zu Cocktail, Espresso oder Shisha.",
    items: [
      {
        name: "Tageskuchen",
        price: "5,90 €",
        description: "Hausgemachter Kuchen, täglich wechselnd – frage nach der aktuellen Kreation.",
        translation: "Daily changing homemade cake",
        image: "/menu/safe-dessert-suite.svg",
        highlight: true,
      },
      {
        name: "Hygiene Upgrade",
        price: "+ 1,00 €",
        description: "Einwegschlauch für dein persönliches Shisha-Erlebnis.",
        translation: "Disposable hose upgrade",
        image: "/menu/safe-dessert-suite.svg",
      },
      {
        name: "Saisonale Begleitung",
        price: "Marktpreis",
        description: "Empfohlene Schokoladen-, Früchte- oder Sorbet-Pairings passend zur Pfeife.",
        translation: "Seasonal dessert pairing",
        image: "/menu/safe-dessert-suite.svg",
        vegetarian: true,
      },
    ],
  },
];

const FullMenuSection = () => {
  return (
    <section
      id="full-menu"
      className="relative w-full py-16 sm:py-24 overflow-hidden bg-background"
    >
      <div className="menu-background" aria-hidden="true"></div>
      <div className="menu-background-tint" aria-hidden="true"></div>
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="restaurant-chip mx-auto mb-4">
            <span>SAFE Lounge Menü</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-primary mb-4">
            Von Signature-Shishas bis Mitternachtsgenuss
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Entdecke SAFE’s kuratiertes Angebot aus Pfeifen, Cocktails, Mocktails und Comfort-Food – gemacht
            für leuchtende Nächte und unvergessliche Gespräche.
          </p>
        </div>

        <div className="hidden lg:flex justify-center gap-4 mb-10 glass-card-enhanced layered-card p-4">
          {menuSections.map((section) => (
            <a
              key={section.id}
              href={`#section-${section.id}`}
              className="menu-nav-pill"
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
              className="glass-card-enhanced menu-card layered-card overflow-hidden card-tilt"
            >
              <div className="grid md:grid-cols-[1.2fr_1fr] gap-0">
                <div className="p-6 sm:p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="menu-icon-pill">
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
                        className="menu-item-card"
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
