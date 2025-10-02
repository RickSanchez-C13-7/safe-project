import React, { useState } from 'react';
import { Phone, Calendar, Menu as MenuIcon, X } from 'lucide-react';

const FloatingActionButton = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const actions = [
    { icon: <Phone className="w-5 h-5" />, label: 'Anrufen', href: 'tel:+4989123456' },
    { icon: <Calendar className="w-5 h-5" />, label: 'Reservieren', href: '#reservation' },
    { icon: <MenuIcon className="w-5 h-5" />, label: 'Menü', href: '#menu' },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Action Buttons */}
      <div className={`flex flex-col gap-3 mb-3 transition-all duration-300 ${
        isExpanded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}>
        {actions.map((action, index) => (
          <a
            key={index}
            href={action.href}
            className="group flex items-center gap-3 bg-white rounded-full shadow-dramatic hover:shadow-glow transition-all duration-300"
            style={{ transitionDelay: `${index * 50}ms` }}
          >
            <div className="bg-primary text-white p-3 rounded-full">
              {action.icon}
            </div>
            <span className="pr-4 font-medium text-sm whitespace-nowrap">
              {action.label}
            </span>
          </a>
        ))}
      </div>

      {/* Main FAB Button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent shadow-dramatic hover:shadow-glow text-white flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95"
        aria-label={isExpanded ? 'Schließen' : 'Schnellaktionen'}
      >
        <div className={`transition-transform duration-300 ${isExpanded ? 'rotate-90' : ''}`}>
          {isExpanded ? <X className="w-6 h-6" /> : <Phone className="w-6 h-6" />}
        </div>
      </button>
    </div>
  );
};

export default FloatingActionButton;
