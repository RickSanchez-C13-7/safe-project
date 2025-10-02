import React from "react";
import germanFoodSpread from "@/assets/german-food-spread.jpg";

const MenuHighlights = () => {
  return (
    <section className="w-full py-12 sm:py-16 bg-background" id="menu">
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        <div className="flex items-center gap-4 mb-8 sm:mb-12">
          <div className="restaurant-chip">
            <span>Speisekarte</span>
          </div>
          <div className="flex-1 h-[1px] bg-border"></div>
        </div>
        
        <div className="max-w-5xl pl-4 sm:pl-8 mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight mb-6 text-primary">
            Von Schnitzel bis Spätzle – jedes Gericht erzählt eine Geschichte
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl">
            Unsere Küche vereint traditionelle deutsche Rezepte mit frischen, regionalen Zutaten. 
            Jedes Gericht wird mit Hingabe und Respekt vor der kulinarischen Tradition zubereitet.
          </p>
        </div>

        <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-elegant">
          <img 
            src={germanFoodSpread} 
            alt="Traditionelle deutsche Gerichte"
            className="w-full h-auto object-cover"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="glass-card-enhanced p-6 opacity-0 fade-in-up" style={{ animationDelay: '0.1s' }}>
            <div className="text-4xl mb-4">🥨</div>
            <h3 className="text-xl font-display font-bold mb-2 text-primary">Vorspeisen</h3>
            <p className="text-muted-foreground mb-4">Laugenbrezel • Käsespätzle • Kartoffelsalat</p>
          </div>
          <div className="glass-card-enhanced p-6 opacity-0 fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="text-4xl mb-4">🍖</div>
            <h3 className="text-xl font-display font-bold mb-2 text-primary">Hauptgerichte</h3>
            <p className="text-muted-foreground mb-4">Schnitzel • Sauerbraten • Bratwurst • Schweinebraten</p>
          </div>
          <div className="glass-card-enhanced p-6 opacity-0 fade-in-up" style={{ animationDelay: '0.3s' }}>
            <div className="text-4xl mb-4">🍰</div>
            <h3 className="text-xl font-display font-bold mb-2 text-primary">Desserts</h3>
            <p className="text-muted-foreground mb-4">Apfelstrudel • Schwarzwälder Kirschtorte • Kaiserschmarrn</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MenuHighlights;
