import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Send, Heart } from 'lucide-react';
import safeLogo from '/IMG_8641.jpg';
import { toast } from 'sonner';

const EnhancedFooter = () => {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success('Vielen Dank! Sie erhalten bald unseren Newsletter.');
      setEmail('');
    }
  };

  const socialLinks = [
    { icon: <Instagram className="w-5 h-5" />, href: 'https://www.instagram.com/safe_lounge_bs', label: 'Instagram', color: 'hover:text-pink-500' },
    { icon: <Facebook className="w-5 h-5" />, href: 'https://www.facebook.com/safeloungebraunschweig', label: 'Facebook', color: 'hover:text-blue-500' },
  ];

  const quickLinks = [
    { label: 'Lounge', href: '#' },
    { label: 'Signature-Menü', href: '#menu' },
    { label: 'Erlebnis', href: '#about' },
    { label: 'Reservierung', href: '#reservation' },
    { label: 'Galerie', href: '#gallery' },
    { label: 'Kontakt', href: '#contact' },
  ];

  return (
    <footer className="w-full bg-gradient-to-br from-primary/5 to-accent/5 border-t border-border">
      {/* Main Footer Content */}
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={safeLogo} alt="SAFE Lounge Logo" className="h-12 w-auto drop-shadow-md rounded" loading="lazy" />
              <h3 className="font-display font-bold text-xl text-primary">
                SAFE Lounge Braunschweig
              </h3>
            </div>
            <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
              Die Adresse für luxuriöse Nächte in Braunschweig. Shisha, Drinks und Beats – kuratiert für unvergessliche Momente.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className={`w-10 h-10 rounded-full bg-white border border-border flex items-center justify-center text-muted-foreground transition-all duration-300 hover:scale-110 hover:shadow-md ${social.color}`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-bold text-lg text-primary mb-4">
              Schnellzugriff
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors duration-300 text-sm flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 bg-accent rounded-full group-hover:w-2 transition-all duration-300" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="font-display font-bold text-lg text-primary mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Öffnungszeiten
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between items-center p-2 rounded-lg hover:bg-white/50 transition-colors">
                <span className="text-muted-foreground">Montag – Donnerstag</span>
                <span className="font-semibold text-primary">16:00 - 02:00</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded-lg hover:bg-white/50 transition-colors">
                <span className="text-muted-foreground">Freitag & Samstag</span>
                <span className="font-semibold text-primary">16:00 - 04:00</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded-lg hover:bg-white/50 transition-colors">
                <span className="text-muted-foreground">Sonntag</span>
                <span className="font-semibold text-primary">18:00 - 01:00</span>
              </div>
              <div className="p-2 rounded-lg bg-accent/10 border border-accent/20 mt-3">
                <p className="text-accent font-semibold text-xs">
                  🔥 Küche & Shisha-Service bis 01:00 Uhr (Fr/Sa bis 02:30 Uhr)
                </p>
              </div>
            </div>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h3 className="font-display font-bold text-lg text-primary mb-4">
              Kontakt & Newsletter
            </h3>
            
            {/* Contact Info */}
            <div className="space-y-3 mb-6 text-sm">
              <a 
                href="tel:+4953112837076"
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
              >
                <Phone className="w-4 h-4 group-hover:scale-110 transition-transform" />
                <span>+49 531 128 370 76</span>
              </a>
              <a 
                href="mailto:hello@safe-lounge.de"
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
              >
                <Mail className="w-4 h-4 group-hover:scale-110 transition-transform" />
                <span>hello@safe-lounge.de</span>
              </a>
              <a 
                href="https://maps.google.com/?q=Wendenstra%C3%9Fe+49-50,+38100+Braunschweig"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 text-muted-foreground hover:text-primary transition-colors group"
              >
                <MapPin className="w-4 h-4 mt-0.5 group-hover:scale-110 transition-transform" />
                <span>Wendenstraße 49-50<br />38100 Braunschweig</span>
              </a>
            </div>

            {/* Newsletter Signup */}
            <form onSubmit={handleNewsletterSubmit} className="space-y-2">
              <label className="text-xs font-semibold text-muted-foreground">
                Newsletter abonnieren
              </label>
              <div className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ihre@email.de"
                  className="flex-1 px-3 py-2 rounded-lg border border-border bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  required
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-all duration-300 hover:scale-105 flex items-center gap-1 shadow-md"
                  aria-label="Subscribe to newsletter"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <p className="text-sm text-muted-foreground text-center md:text-left">
              © {new Date().getFullYear()} SAFE Lounge Braunschweig. Alle Rechte vorbehalten.
            </p>

            {/* Made with love */}
            <p className="text-sm text-muted-foreground flex items-center gap-2">
              Made with <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" /> in Braunschweig
            </p>

            {/* Legal Links */}
            <div className="flex gap-4 text-sm">
              <a href="#privacy" className="text-muted-foreground hover:text-primary transition-colors">
                Datenschutz
              </a>
              <a href="#impressum" className="text-muted-foreground hover:text-primary transition-colors">
                Impressum
              </a>
              <a href="#terms" className="text-muted-foreground hover:text-primary transition-colors">
                AGB
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button (could be added) */}
    </footer>
  );
};

export default EnhancedFooter;
