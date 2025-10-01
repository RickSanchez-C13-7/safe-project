import React from "react";
import restaurantInterior from "@/assets/restaurant-interior.jpg";

const RestaurantShowcase = () => {
  return (
    <section className="w-full pt-0 pb-8 sm:pb-12 bg-background" id="showcase">
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-12 animate-on-scroll">
          <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-primary mb-3 sm:mb-4">
            Gemütlichkeit & Tradition
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground">
            Treten Sie ein in eine Welt voller Wärme, wo jede Ecke eine Geschichte erzählt 
            und jeder Gast Teil unserer Familie wird.
          </p>
        </div>
        
        <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-elegant mx-auto max-w-4xl animate-on-scroll">
          <div className="w-full">
            <img 
              src={restaurantInterior} 
              alt="Gemütliches Restaurant-Interieur mit traditionellem deutschen Ambiente" 
              className="w-full h-auto object-cover"
            />
          </div>
          <div className="bg-card p-6 sm:p-8 border-t border-border">
            <h3 className="text-xl sm:text-2xl font-display font-semibold mb-3 sm:mb-4 text-primary">
              Ein Ort zum Verweilen
            </h3>
            <p className="text-muted-foreground text-sm sm:text-base">
              Unser Restaurant verbindet rustikalen Charme mit herzlicher Gastfreundschaft. 
              Von unseren handgeschnitzten Holztischen bis zu den traditionellen Dekorationen – 
              jedes Detail wurde sorgfältig ausgewählt, um Ihnen ein authentisches deutsches 
              Esserlebnis zu bieten.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RestaurantShowcase;
