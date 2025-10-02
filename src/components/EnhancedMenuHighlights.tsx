import React, { useState } from 'react';
import MenuCard from './MenuCard';
import MenuFilters from './MenuFilters';

const EnhancedMenuHighlights = () => {
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  const menuItems = [
    // === VORSPEISEN (Appetizers) ===
    {
      name: 'Braunschweiger Mumme-Suppe',
      description: 'Traditionelle dunkle Biersuppe mit geröstetem Brot und Speckwürfeln, ein Braunschweiger Original',
      price: '€8.90',
      image: '/placeholder.svg',
      category: 'Vorspeise',
      tags: ['Regional', 'Braunschweiger Spezialität'],
      ingredients: ['Mumme-Bier', 'Rinderfond', 'Speck', 'Roggenbrot', 'Zwiebeln'],
      isChefsPick: true,
      isVegetarian: false,
      isSpicy: false,
      isSeasonal: false,
    },
    {
      name: 'Matjes nach Hausfrauen Art',
      description: 'Zarter Matjeshering mit Äpfeln, Zwiebeln, saurer Sahne und Bratkartoffeln',
      price: '€9.50',
      image: '/placeholder.svg',
      category: 'Vorspeise',
      tags: ['Norddeutsch', 'Klassiker'],
      ingredients: ['Matjes', 'Äpfel', 'Zwiebeln', 'Saure Sahne', 'Kartoffeln'],
      isChefsPick: false,
      isVegetarian: false,
      isSpicy: false,
      isSeasonal: true,
    },
    {
      name: 'Flädlesuppe',
      description: 'Klare Rinderbrühe mit hauchdünnen Pfannkuchenstreifen und frischen Kräutern',
      price: '€7.50',
      image: '/placeholder.svg',
      category: 'Vorspeise',
      tags: ['Suppe', 'Leicht'],
      ingredients: ['Rinderbrühe', 'Eierpfannkuchen', 'Schnittlauch', 'Petersilie'],
      isChefsPick: false,
      isVegetarian: false,
      isSpicy: false,
      isSeasonal: false,
    },
    {
      name: 'Obatzda mit Brezel',
      description: 'Bayerischer Käseaufstrich mit Camembert, Butter, Paprika und frischer Laugenbrezel',
      price: '€8.90',
      image: '/placeholder.svg',
      category: 'Vorspeise',
      tags: ['Bayerisch', 'Vegetarisch', 'Biergarten'],
      ingredients: ['Camembert', 'Butter', 'Zwiebeln', 'Paprika', 'Laugenbrezel'],
      isChefsPick: false,
      isVegetarian: true,
      isSpicy: false,
      isSeasonal: false,
    },

    // === HAUPTGERICHTE (Main Courses) ===
    {
      name: 'Braunschweiger Spargel mit Schnitzel',
      description: 'Weißer Spargel mit Butter-Hollandaise, Schinken und paniertem Kalbsschnitzel',
      price: '€24.90',
      image: '/placeholder.svg',
      category: 'Hauptgericht',
      tags: ['Saisonal', 'Regional', 'Premium'],
      ingredients: ['Weißer Spargel', 'Kalbsschnitzel', 'Schinken', 'Hollandaise', 'Petersilienkartoffeln'],
      isChefsPick: true,
      isVegetarian: false,
      isSpicy: false,
      isSeasonal: true,
    },
    {
      name: 'Sauerbraten nach Omas Rezept',
      description: 'Drei Tage mariniertes Rindfleisch in Rotwein-Rosinen-Sauce, Rotkohl und Kartoffelklöße',
      price: '€21.90',
      image: '/placeholder.svg',
      category: 'Hauptgericht',
      tags: ['Klassiker', 'Hausgemacht', 'Slow Food'],
      ingredients: ['Rindfleisch', 'Rotwein', 'Rosinen', 'Lebkuchen', 'Rotkohl', 'Klöße'],
      isChefsPick: true,
      isVegetarian: false,
      isSpicy: false,
      isSeasonal: false,
    },
    {
      name: 'Königsberger Klopse',
      description: 'Hackbällchen in weißer Kapern-Sauce, serviert mit Salzkartoffeln und Rote Bete',
      price: '€17.90',
      image: '/placeholder.svg',
      category: 'Hauptgericht',
      tags: ['Norddeutsch', 'Comfort Food'],
      ingredients: ['Hackfleisch', 'Sardellen', 'Kapern', 'Sahne', 'Kartoffeln'],
      isChefsPick: false,
      isVegetarian: false,
      isSpicy: false,
      isSeasonal: false,
    },
    {
      name: 'Wiener Schnitzel vom Kalb',
      description: 'Original Wiener Schnitzel, goldbraun paniert, mit Preiselbeeren, Zitrone und Bratkartoffeln',
      price: '€23.50',
      image: '/placeholder.svg',
      category: 'Hauptgericht',
      tags: ['Klassiker', 'Premium'],
      ingredients: ['Kalbfleisch', 'Paniermehl', 'Ei', 'Butter', 'Preiselbeeren', 'Zitrone'],
      isChefsPick: true,
      isVegetarian: false,
      isSpicy: false,
      isSeasonal: false,
    },
    {
      name: 'Roulade mit Rotkohl',
      description: 'Gefüllte Rinderroulade mit Speck, Zwiebeln und Gurke, dazu Rotkohl und Kartoffelpüree',
      price: '€19.50',
      image: '/placeholder.svg',
      category: 'Hauptgericht',
      tags: ['Traditionell', 'Omas Küche'],
      ingredients: ['Rindfleisch', 'Speck', 'Zwiebeln', 'Gewürzgurke', 'Senf', 'Rotkohl'],
      isChefsPick: false,
      isVegetarian: false,
      isSpicy: false,
      isSeasonal: false,
    },
    {
      name: 'Schweinebraten mit Knödel',
      description: 'Krustenbraten vom Schwein mit dunkler Biersauce, Semmelknödeln und Sauerkraut',
      price: '€18.90',
      image: '/placeholder.svg',
      category: 'Hauptgericht',
      tags: ['Bayerisch', 'Deftig'],
      ingredients: ['Schweinekrustenbraten', 'Dunkelbier', 'Semmelknödel', 'Sauerkraut'],
      isChefsPick: false,
      isVegetarian: false,
      isSpicy: false,
      isSeasonal: false,
    },
    {
      name: 'Braunschweiger Grünkohl mit Pinkel',
      description: 'Traditioneller Grünkohl mit Kohlwurst, Kassler und Bratkartoffeln',
      price: '€17.90',
      image: '/placeholder.svg',
      category: 'Hauptgericht',
      tags: ['Regional', 'Winter', 'Deftig'],
      ingredients: ['Grünkohl', 'Pinkelwurst', 'Kassler', 'Bratkartoffeln', 'Senf'],
      isChefsPick: true,
      isVegetarian: false,
      isSpicy: false,
      isSeasonal: true,
    },
    {
      name: 'Käsespätzle mit Röstzwiebeln',
      description: 'Handgeschabte Spätzle mit drei Käsesorten überbacken, dazu knusprige Röstzwiebeln',
      price: '€15.90',
      image: '/placeholder.svg',
      category: 'Hauptgericht',
      tags: ['Vegetarisch', 'Schwäbisch', 'Comfort Food'],
      ingredients: ['Spätzle', 'Emmentaler', 'Bergkäse', 'Gouda', 'Röstzwiebeln'],
      isChefsPick: false,
      isVegetarian: true,
      isSpicy: false,
      isSeasonal: false,
    },
    {
      name: 'Maultaschen in Brühe',
      description: 'Schwäbische Maultaschen in klarer Rinderbrühe mit Suppengemüse und Schnittlauch',
      price: '€14.50',
      image: '/placeholder.svg',
      category: 'Hauptgericht',
      tags: ['Schwäbisch', 'Leicht'],
      ingredients: ['Maultaschen', 'Rinderbrühe', 'Suppengemüse', 'Schnittlauch'],
      isChefsPick: false,
      isVegetarian: false,
      isSpicy: false,
      isSeasonal: false,
    },
    {
      name: 'Currywurst Spezial',
      description: 'Hausmacher Bratwurst mit unserer geheimen Curry-Gewürzmischung und Pommes Frites',
      price: '€13.90',
      image: '/placeholder.svg',
      category: 'Hauptgericht',
      tags: ['Street Food', 'Scharf'],
      ingredients: ['Bratwurst', 'Curry-Sauce', 'Pommes', 'Zwiebeln'],
      isChefsPick: false,
      isVegetarian: false,
      isSpicy: true,
      isSeasonal: false,
    },

    // === BEILAGEN (Side Dishes) ===
    {
      name: 'Bratkartoffeln',
      description: 'Knusprige Bratkartoffeln mit Speck und Zwiebeln',
      price: '€5.50',
      image: '/placeholder.svg',
      category: 'Beilage',
      tags: ['Klassiker'],
      ingredients: ['Kartoffeln', 'Speck', 'Zwiebeln', 'Petersilie'],
      isChefsPick: false,
      isVegetarian: false,
      isSpicy: false,
      isSeasonal: false,
    },

    // === DESSERTS ===
    {
      name: 'Rote Grütze mit Vanillesauce',
      description: 'Norddeutsche Spezialität aus roten Beeren mit cremiger Vanillesauce',
      price: '€7.50',
      image: '/placeholder.svg',
      category: 'Dessert',
      tags: ['Norddeutsch', 'Fruchtig'],
      ingredients: ['Erdbeeren', 'Himbeeren', 'Johannisbeeren', 'Kirschen', 'Vanillesauce'],
      isChefsPick: false,
      isVegetarian: true,
      isSpicy: false,
      isSeasonal: true,
    },
    {
      name: 'Schwarzwälder Kirschtorte',
      description: 'Original Schwarzwälder mit Schokoladenbiskuit, Kirschen, Sahne und Kirschwasser',
      price: '€8.50',
      image: '/placeholder.svg',
      category: 'Dessert',
      tags: ['Klassiker', 'Hausgemacht'],
      ingredients: ['Schokolade', 'Kirschen', 'Sahne', 'Kirschwasser'],
      isChefsPick: true,
      isVegetarian: true,
      isSpicy: false,
      isSeasonal: false,
    },
    {
      name: 'Warmer Apfelstrudel',
      description: 'Hausgemachter Apfelstrudel mit Vanilleeis und Zimtzucker',
      price: '€7.90',
      image: '/placeholder.svg',
      category: 'Dessert',
      tags: ['Warm', 'Hausgemacht'],
      ingredients: ['Äpfel', 'Blätterteig', 'Rosinen', 'Zimt', 'Vanilleeis'],
      isChefsPick: false,
      isVegetarian: true,
      isSpicy: false,
      isSeasonal: false,
    },
    {
      name: 'Kaiserschmarrn',
      description: 'Zerrissener Pfannkuchen mit Puderzucker, Zwetschgenröster und Sahne',
      price: '€9.50',
      image: '/placeholder.svg',
      category: 'Dessert',
      tags: ['Österreichisch', 'Süß'],
      ingredients: ['Eier', 'Mehl', 'Milch', 'Rosinen', 'Zwetschgen', 'Schlagsahne'],
      isChefsPick: true,
      isVegetarian: true,
      isSpicy: false,
      isSeasonal: false,
    },
    {
      name: 'Milchreis mit Zimtzucker',
      description: 'Cremiger Milchreis nach Omas Rezept mit Butter, Zimtzucker und Apfelmus',
      price: '€6.50',
      image: '/placeholder.svg',
      category: 'Dessert',
      tags: ['Comfort Food', 'Klassiker'],
      ingredients: ['Rundkornreis', 'Milch', 'Butter', 'Zimt', 'Zucker', 'Apfelmus'],
      isChefsPick: false,
      isVegetarian: true,
      isSpicy: false,
      isSeasonal: false,
    },
  ];

  const filteredItems = menuItems.filter(item => {
    if (activeFilters.length === 0) return true;
    
    return activeFilters.every(filter => {
      switch (filter) {
        case 'chefs-pick':
          return item.isChefsPick;
        case 'vegetarian':
          return item.isVegetarian;
        case 'spicy':
          return item.isSpicy;
        case 'seasonal':
          return item.isSeasonal;
        default:
          return true;
      }
    });
  });

  return (
    <section className="w-full py-12 sm:py-16 bg-warm-gradient" id="menu">
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        <div className="text-center mb-12">
          <div className="restaurant-chip mx-auto mb-4">
            <span>Unsere Speisekarte</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold leading-tight mb-6 text-primary">
            Entdecken Sie unsere{' '}
            <span className="text-gold-gradient">Köstlichkeiten</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            Jedes Gericht wird mit Liebe zubereitet und erzählt eine Geschichte
          </p>
        </div>

        <MenuFilters 
          activeFilters={activeFilters}
          onFilterChange={setActiveFilters}
        />

        {filteredItems.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-muted-foreground">
              Keine Gerichte gefunden. Versuchen Sie andere Filter.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item, index) => (
              <div
                key={index}
                className="opacity-0 reveal-scale"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <MenuCard {...item} />
              </div>
            ))}
          </div>
        )}

        <div className="mt-16 text-center">
          <p className="text-sm text-muted-foreground mb-4">
            💡 Tipp: Klicken Sie auf eine Karte für mehr Details
          </p>
          <a 
            href="#reservation"
            className="button-primary button-magnetic inline-flex items-center"
          >
            Jetzt Tisch reservieren
          </a>
        </div>
      </div>
    </section>
  );
};

export default EnhancedMenuHighlights;
