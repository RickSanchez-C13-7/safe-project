import React, { useEffect, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import restaurantHero from "@/assets/restaurant-hero.jpg";

const Hero = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section 
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-cover bg-center" 
      id="hero"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.3)), url(${restaurantHero})`
      }}
    >
      <div className="container px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div 
            className="restaurant-chip mb-6 opacity-0 animate-fade-in inline-flex bg-primary-foreground/90" 
            style={{ animationDelay: "0.1s" }}
          >
            <span>Authentische Deutsche Küche</span>
          </div>
          
          <h1 
            className="text-4xl sm:text-5xl lg:text-7xl font-display font-bold leading-tight text-white mb-6 opacity-0 animate-fade-in" 
            style={{ 
              animationDelay: "0.3s",
              transform: `translateY(${scrollY * 0.2}px)`
            }}
          >
            Willkommen bei<br />
            <span className="text-gold-gradient">Mutter Habe Nicht</span>
          </h1>
          
          <p 
            style={{ animationDelay: "0.5s" }} 
            className="text-xl sm:text-2xl mb-10 leading-relaxed opacity-0 animate-fade-in text-white font-normal max-w-2xl mx-auto"
          >
            Erleben Sie die Wärme und Tradition echter deutscher Gastfreundschaft mit Gerichten, die von Herzen kommen.
          </p>
          
          <div 
            className="flex flex-col sm:flex-row gap-4 justify-center opacity-0 animate-fade-in" 
            style={{ animationDelay: "0.7s" }}
          >
            <a 
              href="#reservation" 
              className="button-primary button-magnetic inline-flex items-center justify-center group"
            >
              Jetzt Reservieren
              <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a 
              href="#menu" 
              className="button-secondary button-magnetic inline-flex items-center justify-center bg-white/90 text-primary border-white hover:bg-white"
            >
              Unsere Speisekarte
            </a>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="scroll-indicator">
        <div className="w-8 h-12 border-2 border-white/50 rounded-full flex justify-center p-2">
          <ChevronDown className="w-4 h-4 text-white/70 animate-bounce" />
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent"></div>
    </section>
  );
};

export default Hero;
