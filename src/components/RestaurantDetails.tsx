import React, { useState } from "react";
import { toast } from "sonner";
import restaurantInterior from "@/assets/restaurant-interior.jpg";

const RestaurantDetails = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    date: "",
    guests: "2"
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.date) {
      toast.error("Bitte füllen Sie alle Pflichtfelder aus");
      return;
    }

    toast.success("Reservierung erfolgreich gesendet!");
    setFormData({ name: "", email: "", date: "", guests: "2" });
  };

  return (
    <section id="reservation" className="w-full bg-background py-12">
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        <div className="grid grid-cols-1 gap-6 md:gap-8 lg:grid-cols-2">
          {/* Left Card - Restaurant Promise */}
          <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-elegant bg-card">
            <div 
              className="relative h-48 sm:h-64 p-6 sm:p-8 flex items-end bg-cover bg-center"
              style={{
                backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.5)), url(${restaurantInterior})`
              }}
            >
              <h2 className="text-2xl sm:text-3xl font-display text-white font-bold">
                Unser Versprechen
              </h2>
            </div>
            
            <div className="bg-card p-6 sm:p-8 border border-border">
              <h3 className="text-lg sm:text-xl font-display mb-6 text-primary">
                Qualität und Gemütlichkeit seit 1985
              </h3>

              <div className="space-y-4 sm:space-y-5">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center mt-1 flex-shrink-0">
                    <svg width="14" height="10" viewBox="0 0 14 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 5L5 9L13 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <div className="p-3 rounded-lg bg-secondary/50">
                      <span className="font-semibold">Frische Zutaten:</span> Täglich aus der Region
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center mt-1 flex-shrink-0">
                    <svg width="14" height="10" viewBox="0 0 14 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 5L5 9L13 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <div className="p-3 rounded-lg bg-secondary/50">
                      <span className="font-semibold">Hausgemacht:</span> Alle Gerichte von Grund auf zubereitet
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center mt-1 flex-shrink-0">
                    <svg width="14" height="10" viewBox="0 0 14 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 5L5 9L13 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <div className="p-3 rounded-lg bg-secondary/50">
                      <span className="font-semibold">Gemütlich:</span> Familiäre Atmosphäre mit Charme
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center mt-1 flex-shrink-0">
                    <svg width="14" height="10" viewBox="0 0 14 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 5L5 9L13 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <div className="p-3 rounded-lg bg-secondary/50">
                      <span className="font-semibold">Tradition:</span> Authentische Rezepte seit Generationen
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Card - Reservation Form */}
          <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-elegant bg-card">
            <div 
              className="relative h-48 sm:h-64 p-6 sm:p-8 flex flex-col items-start justify-end bg-primary"
            >
              <div className="inline-block px-6 py-2 border-2 border-white text-white rounded-full text-sm mb-4">
                Tisch reservieren
              </div>
              <h2 className="text-2xl sm:text-3xl font-display text-white font-bold">
                Besuchen Sie uns
              </h2>
            </div>
            
            <div className="bg-card p-6 sm:p-8 border border-border">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <input 
                    type="text" 
                    name="name" 
                    value={formData.name} 
                    onChange={handleChange} 
                    placeholder="Ihr Name" 
                    className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" 
                    required 
                  />
                </div>
                
                <div>
                  <input 
                    type="email" 
                    name="email" 
                    value={formData.email} 
                    onChange={handleChange} 
                    placeholder="E-Mail-Adresse" 
                    className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" 
                    required 
                  />
                </div>
                
                <div>
                  <input 
                    type="date" 
                    name="date" 
                    value={formData.date} 
                    onChange={handleChange} 
                    className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" 
                    required 
                  />
                </div>

                <div>
                  <select
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value="1">1 Person</option>
                    <option value="2">2 Personen</option>
                    <option value="3">3 Personen</option>
                    <option value="4">4 Personen</option>
                    <option value="5">5+ Personen</option>
                  </select>
                </div>
                
                <div>
                  <button 
                    type="submit" 
                    className="button-primary w-full"
                  >
                    Reservierung anfragen
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RestaurantDetails;
