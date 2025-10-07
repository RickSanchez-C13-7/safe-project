import React, { useMemo, useState } from 'react';
import {
  Phone,
  Calendar,
  Menu as MenuIcon,
  X,
  LifeBuoy,
  MessageCircle,
  Mail,
  Star,
} from 'lucide-react';

const FloatingActionButton = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [mode, setMode] = useState<'support' | 'feedback'>('support');

  const toggleOptions = useMemo(
    () => [
      {
        id: 'support' as const,
        label: 'Support',
        icon: <LifeBuoy className="w-4 h-4" />,
      },
      {
        id: 'feedback' as const,
        label: 'Feedback',
        icon: <MessageCircle className="w-4 h-4" />,
      },
    ],
    []
  );

  const supportActions = useMemo(
    () => [
      { icon: <Phone className="w-5 h-5" />, label: 'Anrufen', href: 'tel:+4953145956' },
      { icon: <Calendar className="w-5 h-5" />, label: 'Reservieren', href: '#reservation' },
      { icon: <MenuIcon className="w-5 h-5" />, label: 'Menü', href: '#menu' },
    ],
    []
  );

  const feedbackActions = useMemo(
    () => [
      { icon: <MessageCircle className="w-5 h-5" />, label: 'Feedback geben', href: '#contact' },
      { icon: <Mail className="w-5 h-5" />, label: 'E-Mail senden', href: 'mailto:mutter-habenicht@t-online.de' },
      { icon: <Star className="w-5 h-5" />, label: 'Bewertung abgeben', href: '#testimonials' },
    ],
    []
  );

  const actions = mode === 'support' ? supportActions : feedbackActions;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Action Buttons */}
      <div className={`flex flex-col gap-3 mb-3 transition-all duration-300 ${
        isExpanded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}>
        <div className="flex justify-end">
          <div className="glass-card-enhanced glass-nav-base glass-nav-active card-tilt-active rounded-full px-1 py-1 flex items-center gap-1 shadow-sm">
            {toggleOptions.map((option) => {
              const isActive = mode === option.id;
              return (
                <button
                  key={option.id}
                  onClick={() => setMode(option.id)}
                  className={`
                    flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wide transition-all duration-300
                    ${isActive ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-primary hover:bg-primary/10'}
                  `}
                  aria-pressed={isActive}
                >
                  <span className="hidden sm:inline-flex">{option.label}</span>
                  <span className="sm:hidden">{option.icon}</span>
                </button>
              );
            })}
          </div>
        </div>

        {actions.map((action, index) => (
          <a
            key={index}
            href={action.href}
            className="group relative flex items-center gap-3 bg-white/95 text-slate-900 backdrop-blur rounded-full shadow-dramatic hover:shadow-glow transition-all duration-300 card-tilt"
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
