import React, { useEffect, useRef, useState } from 'react';
import { Crown, Sparkles, GlassWater, Music4, ShieldCheck, Users2 } from 'lucide-react';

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
        group relative glass-card-enhanced layered-card p-8 card-tilt cursor-pointer
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
      `}
      style={{ 
        transitionDelay: `${index * 0.15}s`,
      }}
    >
      {/* Icon Container with Gradient */}
      <div className="relative mb-6">
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent opacity-10 rounded-2xl blur-xl group-hover:opacity-20 transition-opacity duration-500" />
        <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center text-primary transition-transform duration-500 group-hover:scale-105 group-hover:-translate-y-1">
          <div className="transition-transform duration-500 group-hover:rotate-6">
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
      icon: <Crown className="w-8 h-8" />,
      title: "VIP Bottle Service",
      description: "Dedicated hosts, premium bottles on ice, and bespoke rituals for every celebration tier."
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Signature Shisha Lab",
      description: "Curated tobacco pairings, natural charcoal, and seasonal infusions crafted by our shisha sommeliers."
    },
    {
      icon: <GlassWater className="w-8 h-8" />,
      title: "Mixology Collective",
      description: "Champagne towers, molecular cocktails, and zero-proof elixirs designed to match every mood."
    },
    {
      icon: <Music4 className="w-8 h-8" />,
      title: "Immersive Sound",
      description: "Resident DJs, guest performers, and adaptive lighting translate music into atmosphere."
    },
    {
      icon: <Users2 className="w-8 h-8" />,
      title: "Private Lounges",
      description: "Velvet-clad suites with personalized audio, bottle safes, and concierge service for intimate groups."
    },
    {
      icon: <ShieldCheck className="w-8 h-8" />,
      title: "Discreet Security",
      description: "Entrance control and on-floor security ensure a relaxed, exclusive night from arrival to farewell."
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
            <span>Why nights stay SAFE</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-display font-bold mb-4 text-primary opacity-0 fade-in-up" style={{ animationDelay: '0.1s' }}>
            More than an evening out
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto opacity-0 fade-in-up" style={{ animationDelay: '0.2s' }}>
            Immerse yourself in bespoke service, atmospheric design, and experiences engineered for late-night legends.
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
            Reserve ahead to unlock signature booths and host-level perks
          </p>
          <a
            href="#reservation"
            className="button-primary button-magnetic inline-flex items-center gap-2"
          >
            Secure your night
          </a>
        </div>
      </div>
    </section>
  );
};

export default EnhancedFeatures;
