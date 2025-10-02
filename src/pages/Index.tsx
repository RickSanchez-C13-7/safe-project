import React, { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import RestaurantStory from "@/components/RestaurantStory";
import ImpressumSection from "@/components/ImpressumSection";
import FullMenuSection from "../components/FullMenuSection";
import EnhancedReservation from "@/components/EnhancedReservation";
import ImageGallery from "@/components/ImageGallery";
import EnhancedFeatures from "@/components/EnhancedFeatures";
import TestimonialsCarousel from "@/components/TestimonialsCarousel";
import TrustBadges from "@/components/TrustBadges";
import ChefSection from "@/components/ChefSection";
import EnhancedFooter from "@/components/EnhancedFooter";
import ScrollProgress from "@/components/ScrollProgress";
import FloatingActionButton from "@/components/FloatingActionButton";

const Index = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    
    const elements = document.querySelectorAll(".animate-on-scroll");
    elements.forEach((el) => observer.observe(el));
    
    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  useEffect(() => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href')?.substring(1);
        if (!targetId) return;
        
        const targetElement = document.getElementById(targetId);
        if (!targetElement) return;
        
        const offset = window.innerWidth < 768 ? 100 : 80;
        
        window.scrollTo({
          top: targetElement.offsetTop - offset,
          behavior: 'smooth'
        });
      });
    });
  }, []);

  return (
    <div className="min-h-screen">
      <ScrollProgress />
      <Navbar />
      <main className="space-y-0">
        <Hero />
        <RestaurantStory />
        <TrustBadges />
        <FullMenuSection />
        <ImageGallery />
        <EnhancedReservation />
        <EnhancedFeatures />
        <TestimonialsCarousel />
        <ChefSection />
        <ImpressumSection />
        <section id="privacy" className="w-full bg-secondary/30 py-12">
          <div className="container px-4 sm:px-6 lg:px-8 mx-auto text-center">
            <h2 className="text-2xl font-display font-semibold text-primary mb-4">Datenschutz</h2>
            <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
              Ausführliche Informationen zu unserem Umgang mit personenbezogenen Daten folgen in Kürze. Bitte kontaktieren Sie uns telefonisch für aktuelle Hinweise zu Datenschutz und Datenverarbeitung.
            </p>
          </div>
        </section>
        <section id="terms" className="w-full bg-background py-12">
          <div className="container px-4 sm:px-6 lg:px-8 mx-auto text-center">
            <h2 className="text-2xl font-display font-semibold text-primary mb-4">AGB</h2>
            <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
              Unsere Allgemeinen Geschäftsbedingungen werden derzeit aktualisiert. Für verbindliche Informationen wenden Sie sich bitte direkt an unser Restaurantteam.
            </p>
          </div>
        </section>
      </main>
      <EnhancedFooter />
      <FloatingActionButton />
    </div>
  );
};

export default Index;
