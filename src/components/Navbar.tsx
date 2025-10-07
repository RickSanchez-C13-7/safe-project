import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import safeLogo from "/IMG_8641.jpg";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    document.body.style.overflow = !isMenuOpen ? 'hidden' : '';
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
    
    if (isMenuOpen) {
      setIsMenuOpen(false);
    }
  };

  return (
    <header
      className={cn(
        "glass-nav-base fixed top-0 left-0 right-0 z-50 py-3 md:py-4 transition-all duration-500",
        isScrolled ? "glass-nav-active" : "glass-nav"
      )}
    >
      <div className="container flex items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="group flex items-center space-x-3"
          onClick={(e) => {
            e.preventDefault();
            scrollToTop();
          }}
          aria-label="SAFE Lounge"
        >
          <img
            src={safeLogo}
            alt="SAFE Lounge Logo"
            className="h-12 sm:h-14 drop-shadow-md transition-transform duration-500 group-hover:scale-[1.03] rounded-sm"
          />
          <span className="font-display font-bold text-xl sm:text-2xl text-primary">
            SAFE
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8">
          <a
            href="#"
            className="nav-link"
            onClick={(e) => {
              e.preventDefault();
              scrollToTop();
            }}
          >
            Lounge
          </a>
          <a href="#full-menu" className="nav-link">Signature-Menü</a>
          <a href="#about" className="nav-link">Erlebnis</a>
          <a href="#testimonials" className="nav-link">Stimmen</a>
          <a href="#reservation" className="nav-link">Reservierung</a>
        </nav>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-foreground p-3 focus:outline-none"
          onClick={toggleMenu}
          aria-label={isMenuOpen ? "Menü schließen" : "Menü öffnen"}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-background/95 backdrop-blur-xl flex flex-col md:hidden transition-all duration-300 ease-in-out",
          isMenuOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full pointer-events-none"
        )}
      >
        <div className="flex items-center justify-between px-6 pt-6">
          <span className="font-display text-lg font-semibold text-primary tracking-wide">SAFE Lounge</span>
          <button
            onClick={toggleMenu}
            className="p-2 rounded-full bg-secondary/40 text-foreground hover:bg-secondary/60 transition"
            aria-label="Menü schließen"
          >
            <X size={20} />
          </button>
        </div>
        <nav className="flex flex-col space-y-5 items-center mt-10 px-6 pb-10">
          <a
            href="#"
            className="text-lg font-medium py-3 px-6 w-full text-center rounded-lg hover:bg-secondary/60 transition"
            onClick={(e) => {
              e.preventDefault();
              scrollToTop();
              setIsMenuOpen(false);
              document.body.style.overflow = '';
            }}
          >
            Lounge
          </a>
          <a
            href="#full-menu"
            className="text-lg font-medium py-3 px-6 w-full text-center rounded-lg hover:bg-secondary/60 transition"
            onClick={() => {
              setIsMenuOpen(false);
              document.body.style.overflow = '';
            }}
          >
            Signature-Menü
          </a>
          <a
            href="#about"
            className="text-lg font-medium py-3 px-6 w-full text-center rounded-lg hover:bg-secondary/60 transition"
            onClick={() => {
              setIsMenuOpen(false);
              document.body.style.overflow = '';
            }}
          >
            Erlebnis
          </a>
          <a
            href="#testimonials"
            className="text-lg font-medium py-3 px-6 w-full text-center rounded-lg hover:bg-secondary/60 transition"
            onClick={() => {
              setIsMenuOpen(false);
              document.body.style.overflow = '';
            }}
          >
            Stimmen
          </a>
          <a
            href="#reservation"
            className="text-lg font-medium py-3 px-6 w-full text-center rounded-lg hover:bg-secondary/60 transition"
            onClick={() => {
              setIsMenuOpen(false);
              document.body.style.overflow = '';
            }}
          >
            Reservierung
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
