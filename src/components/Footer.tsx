import React from "react";

const Footer = () => {
  return (
    <footer className="w-full bg-background border-t border-border py-8">
      <div className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-display font-bold text-lg text-primary mb-4">Mutter Habe Nicht</h3>
            <p className="text-muted-foreground text-sm">
              Authentische deutsche Küche mit Herz und Tradition seit 1985.
            </p>
          </div>
          
          <div>
            <h3 className="font-display font-bold text-lg text-primary mb-4">Öffnungszeiten</h3>
            <div className="text-muted-foreground text-sm space-y-1">
              <p>Mo-Fr: 11:00 - 22:00 Uhr</p>
              <p>Sa-So: 12:00 - 23:00 Uhr</p>
              <p className="text-primary font-semibold mt-2">Küche bis 21:30 Uhr</p>
            </div>
          </div>
          
          <div>
            <h3 className="font-display font-bold text-lg text-primary mb-4">Kontakt</h3>
            <div className="text-muted-foreground text-sm space-y-1">
              <p>Bahnhofstraße 42</p>
              <p>80335 Braunschweig</p>
              <p className="mt-2">Tel: +49 89 1234 5678</p>
              <p>info@mutter-habe-nicht.de</p>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border">
          <p className="text-center text-muted-foreground text-sm">
            © {new Date().getFullYear()} Mutter Habe Nicht. Alle Rechte vorbehalten.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
