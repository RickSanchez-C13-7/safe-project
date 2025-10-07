import React from 'react';
import { Award, Star, Trophy, Shield, Heart, ThumbsUp } from 'lucide-react';

const TrustBadges = () => {
  const badges = [
    {
      icon: <Award className="w-8 h-8" />,
      title: "Mixology Spotlight",
      description: "Best Signature Bar 2024",
      color: "from-red-500 to-orange-500"
    },
    {
      icon: <Star className="w-8 h-8" />,
      title: "5.0 Sterne",
      description: "Google & Instagram",
      color: "from-amber-500 to-yellow-500"
    },
    {
      icon: <Trophy className="w-8 h-8" />,
      title: "Best of Nightlife",
      description: "Braunschweig Awards",
      color: "from-primary to-accent"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Hygiene Excellence",
      description: "DIN ISO 2023",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "1200+ Members",
      description: "VIP Club Community",
      color: "from-pink-500 to-rose-500"
    },
    {
      icon: <ThumbsUp className="w-8 h-8" />,
      title: "100% Empfehlung",
      description: "Concierge Partner",
      color: "from-blue-500 to-cyan-500"
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-background to-secondary/20 border-y border-border">
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        <div className="text-center mb-12">
          <h3 className="text-2xl sm:text-3xl font-display font-bold text-primary mb-2">
            SAFE Awards & Recognitions
          </h3>
          <p className="text-muted-foreground">
            Kuratierte Qualität, der Szene und Presse vertrauen
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {badges.map((badge, index) => (
            <div
              key={index}
              className="group relative opacity-0 fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="glass-card-enhanced p-6 text-center hover:scale-105 transition-all duration-300 cursor-pointer">
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${badge.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl`} />
                
                {/* Icon */}
                <div className={`relative mx-auto mb-3 w-16 h-16 rounded-full bg-gradient-to-br ${badge.color} flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300`}>
                  {badge.icon}
                </div>

                {/* Text */}
                <h4 className="font-display font-bold text-sm text-primary mb-1 group-hover:text-accent transition-colors">
                  {badge.title}
                </h4>
                <p className="text-xs text-muted-foreground">
                  {badge.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Statement */}
        <div className="mt-12 text-center max-w-3xl mx-auto">
          <div className="glass-card-enhanced p-8">
            <p className="text-lg italic text-muted-foreground leading-relaxed">
              "SAFE Lounge kuratiert jede Nacht mit Liebe zum Detail – von Signature Shishas über Mixology Rituals bis hin zu immersiven Sounds. Unsere Awards sind Bestätigung, doch das wahre Prädikat vergeben unsere Stammgäste."
            </p>
            <p className="text-sm font-semibold text-primary mt-4">
              - SAFE Lounge Management
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustBadges;
