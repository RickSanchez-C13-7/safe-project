import React, { useEffect, useMemo, useState } from "react";
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import restaurantHero from "@/assets/restaurant-hero.jpg";
import restaurantInterior from "@/assets/restaurant-interior.jpg";
import germanFoodSpread from "@/assets/german-food-spread.jpg";
import chefCooking from "@/assets/chef-cooking.jpg";

const Hero = () => {
  const [scrollY, setScrollY] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const slides = useMemo(
    () => [
      {
        id: 0,
        tag: "Authentische Deutsche Küche",
        headline: "Willkommen bei",
        highlight: "Mutter Habe Nicht",
        description:
          "Erleben Sie die Wärme echter Braunschweiger Gastfreundschaft mit Klassikern, die seit Generationen verfeinert wurden.",
        primaryCta: { label: "Jetzt reservieren", href: "#reservation" },
        secondaryCta: { label: "Unsere Speisekarte", href: "#menu" },
        asset: restaurantHero,
      },
      {
        id: 1,
        tag: "Handwerk & Atmosphäre",
        headline: "Genießen Sie den Abend",
        highlight: "im historischen Gasthaus",
        description:
          "Von der gemütlichen Stube bis zur stimmungsvollen Terrasse – jedes Detail ist liebevoll gestaltet.",
        primaryCta: { label: "Ambiente entdecken", href: "#gallery" },
        secondaryCta: { label: "Über uns", href: "#about" },
        asset: restaurantInterior,
      },
      {
        id: 2,
        tag: "Regionale Spezialitäten",
        headline: "Tradition auf dem Teller",
        highlight: "mit modernen Akzenten",
        description:
          "Braunschweiger Mumme, Grünkohl mit Pinkel oder BBQ-Ribs – wir servieren Vielfalt mit Charakter.",
        primaryCta: { label: "Gerichte ansehen", href: "#full-menu" },
        secondaryCta: { label: "Chef empfiehlt", href: "#menu" },
        asset: germanFoodSpread,
      },
      {
        id: 3,
        tag: "Team mit Herz",
        headline: "Kochen aus Leidenschaft",
        highlight: "für unsere Gäste",
        description:
          "Unser Küchenteam vereint Erfahrung, Innovationsfreude und viel Gefühl für Zutaten und Gäste.",
        primaryCta: { label: "Team kennenlernen", href: "#features" },
        secondaryCta: { label: "Feedback geben", href: "#contact" },
        asset: chefCooking,
      },
    ],
    []
  );

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 7000);

    return () => window.clearInterval(interval);
  }, [isAutoPlaying, slides.length]);

  const goToSlide = (index: number) => {
    setIsAutoPlaying(false);
    setCurrentSlide((index + slides.length) % slides.length);
  };

  const goToNext = () => {
    goToSlide(currentSlide + 1);
  };

  const goToPrevious = () => {
    goToSlide(currentSlide - 1);
  };

  const activeSlide = slides[currentSlide];

  return (
    <section 
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-cover bg-center" 
      id="hero"
    >
      <div className="absolute inset-0">
        {slides.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-[1200ms] ease-out`}
            style={{
              opacity: idx === currentSlide ? 1 : 0,
              backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.55), rgba(0, 0, 0, 0.35)), url(${slide.asset})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <span className="hero-orb hero-orb-1" />
        <span className="hero-orb hero-orb-2" />
        <span className="hero-orb hero-orb-3" />
      </div>

      <div className="container px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center hero-glass">
          <div 
            className="restaurant-chip mb-6 opacity-0 animate-fade-in inline-flex bg-primary/10 text-primary border border-primary/20"
            style={{ animationDelay: "0.1s" }}
          >
            <span>{activeSlide.tag}</span>
          </div>
          
          <h1 
            className="text-4xl sm:text-5xl lg:text-7xl font-display font-bold leading-tight text-white mb-6 opacity-0 animate-fade-in" 
            style={{ 
              animationDelay: "0.3s",
              transform: `translateY(${scrollY * 0.2}px)`
            }}
          >
            {activeSlide.headline}
            <br />
            <span className="text-gold-gradient">{activeSlide.highlight}</span>
          </h1>
          
          <p 
            style={{ animationDelay: "0.5s" }} 
            className="text-xl sm:text-2xl mb-10 leading-relaxed opacity-0 animate-fade-in text-white/90 font-normal max-w-2xl mx-auto"
          >
            {activeSlide.description}
          </p>
          
          <div 
            className="flex flex-col sm:flex-row gap-4 justify-center opacity-0 animate-fade-in" 
            style={{ animationDelay: "0.7s" }}
          >
            <a 
              href={activeSlide.primaryCta.href}
              className="button-primary button-magnetic hover-elevate inline-flex items-center justify-center group"
            >
              {activeSlide.primaryCta.label}
              <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a 
              href={activeSlide.secondaryCta.href}
              className="button-secondary button-magnetic hover-elevate inline-flex items-center justify-center bg-white/90 text-primary border-white hover:bg-white"
            >
              {activeSlide.secondaryCta.label}
            </a>
          </div>
        </div>
      </div>

      {/* Carousel Controls */}
      <div className="absolute inset-x-0 bottom-28 sm:bottom-24 flex flex-col items-center gap-4 z-10">
        <div className="flex items-center gap-3">
          <button
            onClick={goToPrevious}
            className="w-12 h-12 rounded-full bg-white/20 border border-white/40 text-white backdrop-blur hover:bg-white/30 transition-all duration-300 flex items-center justify-center"
            aria-label="Vorherige Aufnahme"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={goToNext}
            className="w-12 h-12 rounded-full bg-white/20 border border-white/40 text-white backdrop-blur hover:bg-white/30 transition-all duration-300 flex items-center justify-center"
            aria-label="Nächste Aufnahme"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              onClick={() => goToSlide(idx)}
              className={`h-2 rounded-full transition-all duration-500 ${
                idx === currentSlide ? 'w-14 bg-white/90' : 'w-6 bg-white/40 hover:bg-white/60'
              }`}
              aria-label={`Zu Slide ${idx + 1} springen`}
            />
          ))}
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
