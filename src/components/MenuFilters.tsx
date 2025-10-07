import React from 'react';
import { Leaf, Flame, ChefHat, Sparkles } from 'lucide-react';

interface MenuFiltersProps {
  activeFilters: string[];
  onFilterChange: (filters: string[]) => void;
}

const MenuFilters: React.FC<MenuFiltersProps> = ({ activeFilters, onFilterChange }) => {
  const filters = [
    { id: 'all', label: 'Alle Gerichte', icon: null },
    { id: 'chefs-pick', label: "Chef's Pick", icon: <ChefHat className="w-4 h-4" /> },
    { id: 'vegetarian', label: 'Vegetarisch', icon: <Leaf className="w-4 h-4" /> },
    { id: 'spicy', label: 'Scharf', icon: <Flame className="w-4 h-4" /> },
    { id: 'seasonal', label: 'Saisonal', icon: <Sparkles className="w-4 h-4" /> },
  ];

  const toggleFilter = (filterId: string) => {
    if (filterId === 'all') {
      onFilterChange([]);
      return;
    }

    if (activeFilters.includes(filterId)) {
      onFilterChange(activeFilters.filter(f => f !== filterId));
    } else {
      onFilterChange([...activeFilters, filterId]);
    }
  };

  const isActive = (filterId: string) => {
    if (filterId === 'all') return activeFilters.length === 0;
    return activeFilters.includes(filterId);
  };

  return (
    <div className="flex flex-wrap gap-3 justify-center mb-12">
      {filters.map((filter, index) => (
        <button
          key={filter.id}
          onClick={() => toggleFilter(filter.id)}
          className={`
            group relative px-6 py-3 rounded-full font-medium text-sm transition-all duration-300
            ${isActive(filter.id)
              ? "bg-primary text-primary-foreground shadow-glow scale-105"
              : "bg-white/90 text-slate-900 hover:bg-primary/10 hover:text-primary shadow-md hover:shadow-lg"
            }
            opacity-0 fade-in-up
          `}
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <span className="flex items-center gap-2">
            {filter.icon && (
              <span className={`transition-transform duration-300 ${
                isActive(filter.id) ? 'scale-110 rotate-12' : 'group-hover:scale-110'
              }`}>
                {filter.icon}
              </span>
            )}
            {filter.label}
          </span>
          
          {/* Active indicator pulse */}
          {isActive(filter.id) && filter.id !== 'all' && (
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full animate-ping" />
          )}
        </button>
      ))}
    </div>
  );
};

export default MenuFilters;
