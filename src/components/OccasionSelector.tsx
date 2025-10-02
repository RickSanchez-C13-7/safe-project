import React from 'react';
import { Heart, Users, Briefcase, PartyPopper, Coffee, Wine } from 'lucide-react';

interface OccasionSelectorProps {
  selected: string;
  onSelect: (occasion: string) => void;
}

const OccasionSelector: React.FC<OccasionSelectorProps> = ({ selected, onSelect }) => {
  const occasions = [
    {
      id: 'casual',
      label: 'Casual Dining',
      icon: <Coffee className="w-6 h-6" />,
      color: 'from-blue-500 to-cyan-500',
      description: 'Entspanntes Essen',
    },
    {
      id: 'date',
      label: 'Date Night',
      icon: <Heart className="w-6 h-6" />,
      color: 'from-pink-500 to-rose-500',
      description: 'Romantisches Dinner',
    },
    {
      id: 'business',
      label: 'Business',
      icon: <Briefcase className="w-6 h-6" />,
      color: 'from-gray-600 to-gray-800',
      description: 'Geschäftsessen',
    },
    {
      id: 'celebration',
      label: 'Feier',
      icon: <PartyPopper className="w-6 h-6" />,
      color: 'from-amber-500 to-orange-500',
      description: 'Besondere Anlässe',
    },
    {
      id: 'family',
      label: 'Familie',
      icon: <Users className="w-6 h-6" />,
      color: 'from-green-500 to-emerald-500',
      description: 'Familientreffen',
    },
    {
      id: 'wine-tasting',
      label: 'Weinprobe',
      icon: <Wine className="w-6 h-6" />,
      color: 'from-purple-500 to-violet-500',
      description: 'Mit Weinbegleitung',
    },
  ];

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-display font-semibold text-primary mb-2">
          Anlass wählen
        </h3>
        <p className="text-sm text-muted-foreground">
          Wir bereiten alles perfekt für Sie vor
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {occasions.map((occasion) => (
          <button
            key={occasion.id}
            onClick={() => onSelect(occasion.id)}
            className={`
              group relative p-4 rounded-xl border-2 transition-all duration-300 overflow-hidden
              ${selected === occasion.id
                ? 'border-primary shadow-glow scale-105'
                : 'border-border hover:border-primary/50 hover:scale-102'
              }
            `}
          >
            {/* Gradient Background */}
            <div className={`
              absolute inset-0 bg-gradient-to-br ${occasion.color} opacity-0 transition-opacity duration-300
              ${selected === occasion.id ? 'opacity-10' : 'group-hover:opacity-5'}
            `} />

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center text-center gap-2">
              <div className={`
                transition-transform duration-300
                ${selected === occasion.id ? 'scale-110 text-primary' : 'text-muted-foreground group-hover:scale-110 group-hover:text-primary'}
              `}>
                {occasion.icon}
              </div>
              <div>
                <div className={`
                  font-semibold text-sm
                  ${selected === occasion.id ? 'text-primary' : 'text-foreground'}
                `}>
                  {occasion.label}
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  {occasion.description}
                </div>
              </div>
            </div>

            {/* Checkmark */}
            {selected === occasion.id && (
              <div className="absolute top-2 right-2 w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default OccasionSelector;
