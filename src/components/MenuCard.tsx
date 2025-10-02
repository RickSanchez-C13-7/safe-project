import React, { useState } from 'react';
import { ChefHat, Leaf, Flame, Star } from 'lucide-react';

interface MenuCardProps {
  name: string;
  description: string;
  price: string;
  image: string;
  category: string;
  tags?: string[];
  ingredients?: string[];
  isChefsPick?: boolean;
  isVegetarian?: boolean;
  isSpicy?: boolean;
  isSeasonal?: boolean;
}

const MenuCard: React.FC<MenuCardProps> = ({
  name,
  description,
  price,
  image,
  category,
  tags = [],
  ingredients = [],
  isChefsPick = false,
  isVegetarian = false,
  isSpicy = false,
  isSeasonal = false,
}) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="relative h-96 perspective-1000 cursor-pointer group layered-card"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div 
        className={`relative w-full h-full transition-transform duration-700 preserve-3d ${
          isFlipped ? 'rotate-y-180' : ''
        }`}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Front of Card */}
        <div 
          className="absolute inset-0 backface-hidden rounded-2xl overflow-hidden shadow-dramatic"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="relative h-full">
            <img 
              src={image} 
              alt={name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: 'radial-gradient(circle at 15% 15%, rgba(255,255,255,0.2), transparent 55%)' }} />
            
            {/* Badges */}
            <div className="absolute top-4 right-4 flex flex-col gap-2">
              {isChefsPick && (
                <div className="bg-accent text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 animate-pulse-slow">
                  <ChefHat className="w-3 h-3" />
                  Chef's Pick
                </div>
              )}
              {isSeasonal && (
                <div className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold float-gentle">
                  🌱 Saisonal
                </div>
              )}
            </div>
            
            {/* Tag Icons */}
            <div className="absolute top-4 left-4 flex gap-2">
              {isVegetarian && (
                <div className="bg-green-500/90 backdrop-blur-sm p-2 rounded-full">
                  <Leaf className="w-4 h-4 text-white" />
                </div>
              )}
              {isSpicy && (
                <div className="bg-red-500/90 backdrop-blur-sm p-2 rounded-full">
                  <Flame className="w-4 h-4 text-white" />
                </div>
              )}
            </div>
            
            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div className="text-xs text-accent font-semibold mb-2 uppercase tracking-wider">
                {category}
              </div>
              <h3 className="text-2xl font-display font-bold text-white mb-2">
                {name}
              </h3>
              <p className="text-white/80 text-sm mb-4 line-clamp-2">
                {description}
              </p>
              <div className="flex items-center justify-between">
                <div className="text-3xl font-display font-bold text-accent">
                  {price}
                </div>
                <div className="text-white/60 text-sm">
                  Tippen für Details →
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Back of Card */}
        <div 
          className="absolute inset-0 backface-hidden rounded-2xl overflow-hidden shadow-dramatic bg-gradient-to-br from-background to-secondary rotate-y-180"
          style={{ 
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)'
          }}
        >
          <div className="h-full p-6 flex flex-col">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-display font-bold text-primary mb-1">
                  {name}
                </h3>
                <div className="text-sm text-muted-foreground">{category}</div>
              </div>
              <div className="text-2xl font-display font-bold text-primary">
                {price}
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto space-y-4">
              <div>
                <h4 className="font-semibold text-sm text-primary mb-2">Beschreibung</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {description}
                </p>
              </div>
              
              {ingredients.length > 0 && (
                <div>
                  <h4 className="font-semibold text-sm text-primary mb-2">Zutaten</h4>
                  <div className="flex flex-wrap gap-2">
                    {ingredients.map((ingredient, idx) => (
                      <span 
                        key={idx}
                        className="bg-primary/10 text-primary px-2 py-1 rounded-full text-xs"
                      >
                        {ingredient}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              
              {tags.length > 0 && (
                <div>
                  <h4 className="font-semibold text-sm text-primary mb-2">Merkmale</h4>
                  <div className="flex flex-wrap gap-2">
                    {tags.map((tag, idx) => (
                      <span 
                        key={idx}
                        className="bg-accent/10 text-accent px-2 py-1 rounded-full text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            <div className="mt-4 pt-4 border-t border-border">
              <div className="text-xs text-muted-foreground text-center">
                Tippen um zurückzudrehen
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuCard;
