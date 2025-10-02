import React, { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import RestaurantStory from "@/components/RestaurantStory";
import EnhancedMenuHighlights from "@/components/EnhancedMenuHighlights";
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
        <EnhancedMenuHighlights />
        <ImageGallery />
        <EnhancedReservation />
        <EnhancedFeatures />
        <TestimonialsCarousel />
        <ChefSection />
      </main>
      <EnhancedFooter />
      <FloatingActionButton />
    </div>
  );
};

export default Index;
