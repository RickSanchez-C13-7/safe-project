import React from 'react';
import { User, Users, UsersRound } from 'lucide-react';

interface PartySizeSelectorProps {
  size: number;
  onSizeChange: (size: number) => void;
}

const PartySizeSelector: React.FC<PartySizeSelectorProps> = ({ size, onSizeChange }) => {
  const quickSizes = [
    { value: 1, label: '1 Person', icon: <User className="w-5 h-5" /> },
    { value: 2, label: '2 Personen', icon: <Users className="w-5 h-5" /> },
    { value: 4, label: '4 Personen', icon: <UsersRound className="w-5 h-5" /> },
    { value: 6, label: '6 Personen', icon: <UsersRound className="w-6 h-6" /> },
  ];

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-display font-semibold text-primary mb-2">
          Anzahl der Gäste
        </h3>
        <p className="text-sm text-muted-foreground">
          Für wie viele Personen möchten Sie reservieren?
        </p>
      </div>

      {/* Quick Select Buttons */}
      <div className="grid grid-cols-4 gap-2">
        {quickSizes.map((item) => (
          <button
            key={item.value}
            onClick={() => onSizeChange(item.value)}
            className={`
              p-3 rounded-lg border-2 transition-all duration-300 flex flex-col items-center gap-1
              ${size === item.value
                ? 'border-primary bg-primary/10 shadow-md scale-105'
                : 'border-border hover:border-primary/50 hover:bg-secondary'
              }
            `}
          >
            <div className={size === item.value ? 'text-primary' : 'text-muted-foreground'}>
              {item.icon}
            </div>
            <span className={`text-xs font-medium whitespace-nowrap ${
              size === item.value ? 'text-primary' : 'text-muted-foreground'
            }`}>
              {item.value}
            </span>
          </button>
        ))}
      </div>

      {/* Custom Number Selector */}
      <div className="flex items-center justify-center gap-4 p-4 bg-secondary/50 rounded-xl">
        <button
          onClick={() => onSizeChange(Math.max(1, size - 1))}
          className="w-10 h-10 rounded-full bg-white border-2 border-primary text-primary font-bold hover:bg-primary hover:text-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={size <= 1}
        >
          −
        </button>
        
        <div className="flex flex-col items-center min-w-[120px]">
          <div className="text-4xl font-display font-bold text-primary">
            {size}
          </div>
          <div className="text-sm text-muted-foreground">
            {size === 1 ? 'Gast' : 'Gäste'}
          </div>
        </div>

        <button
          onClick={() => onSizeChange(Math.min(20, size + 1))}
          className="w-10 h-10 rounded-full bg-primary text-white font-bold hover:bg-primary/90 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={size >= 20}
        >
          +
        </button>
      </div>

      {/* Visual Guest Icons */}
      <div className="flex flex-wrap gap-2 justify-center p-4 bg-gradient-to-br from-primary/5 to-accent/5 rounded-xl">
        {[...Array(Math.min(size, 12))].map((_, idx) => (
          <div
            key={idx}
            className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center opacity-0 fade-in-up"
            style={{ animationDelay: `${idx * 0.05}s` }}
          >
            <User className="w-4 h-4 text-primary" />
          </div>
        ))}
        {size > 12 && (
          <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-white text-xs font-bold">
            +{size - 12}
          </div>
        )}
      </div>

      {size >= 8 && (
        <div className="p-3 bg-accent/10 border border-accent/20 rounded-lg">
          <p className="text-sm text-accent font-medium text-center">
            🎉 Perfekt für größere Gruppen! Wir reservieren einen eigenen Bereich für Sie.
          </p>
        </div>
      )}
    </div>
  );
};

export default PartySizeSelector;
