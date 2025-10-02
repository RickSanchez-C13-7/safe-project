import React, { useEffect, useRef, useState } from 'react';
import { Award, Users, Leaf, ChefHat, Home, BookOpen } from 'lucide-react';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
}

const FeatureCard = ({ icon, title, description, index }: FeatureCardProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className={`
        group relative glass-card-enhanced p-8 
        transition-all duration-700 cursor-pointer
        hover:scale-105 hover:shadow-glow
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
      `}
      style={{ 
        transitionDelay: `${index * 0.15}s`,
      }}
    >
      {/* Icon Container with Gradient */}
      <div className="relative mb-6">
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent opacity-10 rounded-2xl blur-xl group-hover:opacity-20 transition-opacity duration-500" />
        <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-500">
          <div className="group-hover:rotate-12 transition-transform duration-500">
            {icon}
          </div>
        </div>
      </div>

      {/* Content */}
      <h3 className="text-xl font-display font-bold mb-3 text-primary group-hover:text-accent transition-colors duration-300">
        {title}
      </h3>
      <p className="text-muted-foreground leading-relaxed group-hover:text-foreground transition-colors duration-300">
        {description}
      </p>

      {/* Hover Border Effect */}
      <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-primary/20 transition-all duration-500" />
    </div>
  );
};

const EnhancedFeatures = () => {
  const features = [
    {
      icon: <Award className="w-8 h-8" />,
      title: "Authentische Rezepte",
      description: "Traditionelle deutsche Gerichte, nach Originalrezepten zubereitet, die über Generationen weitergegeben wurden."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Familiäre Atmosphäre",
      description: "Bei uns fühlt sich jeder willkommen. Genießen Sie herzliche Gastfreundschaft in gemütlicher Umgebung."
    },
    {
      icon: <Leaf className="w-8 h-8" />,
      title: "Regionale Zutaten",
      description: "Wir beziehen unsere Zutaten von lokalen Bauern und Lieferanten, um höchste Qualität zu garantieren."
    },
    {
      icon: <ChefHat className="w-8 h-8" />,
      title: "Erfahrenes Team",
      description: "Unser Koch-Team vereint jahrzehntelange Erfahrung mit Leidenschaft für die deutsche Küche."
    },
    {
      icon: <Home className="w-8 h-8" />,
      title: "Gemütliches Ambiente",
      description: "Traditionelle Holzmöbel, warmes Licht und liebevolle Details schaffen eine einladende Atmosphäre."
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "Vegetarische Optionen",
      description: "Auch für Vegetarier bieten wir eine Auswahl köstlicher deutscher Spezialitäten."
    }
  ];

  return (
    <section className="py-20 relative overflow-hidden" id="features">
      {/* Background Decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-secondary/30 to-background" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="container px-4 sm:px-6 lg:px-8 mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="restaurant-chip mx-auto mb-4 opacity-0 fade-in-up">
            <span>Was uns auszeichnet</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-display font-bold mb-4 text-primary opacity-0 fade-in-up" style={{ animationDelay: '0.1s' }}>
            Mehr als nur ein Restaurant
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto opacity-0 fade-in-up" style={{ animationDelay: '0.2s' }}>
            Entdecken Sie, was Mutter Habe Nicht zu einem besonderen Ort macht.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 opacity-0 fade-in-up" style={{ animationDelay: '1s' }}>
          <p className="text-muted-foreground mb-6">
            Überzeugen Sie sich selbst von unserem einzigartigen Angebot
          </p>
          <a
            href="#reservation"
            className="button-primary button-magnetic inline-flex items-center gap-2"
          >
            Jetzt reservieren
          </a>
        </div>
      </div>
    </section>
  );
};

export default EnhancedFeatures;
