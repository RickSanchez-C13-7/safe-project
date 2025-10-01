import React from "react";
import chefCooking from "@/assets/chef-cooking.jpg";

const ChefSection = () => {
  return (
    <section id="chef-section" className="w-full bg-background py-0">
      <div className="section-container opacity-0 animate-on-scroll pb-2">
        <div className="w-full rounded-2xl sm:rounded-3xl overflow-hidden relative mt-6 sm:mt-8 shadow-elegant">
          <div 
            className="bg-cover bg-center p-8 sm:p-12 min-h-[300px] sm:min-h-[400px] flex flex-col justify-between relative"
            style={{
              backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.6)), url(${chefCooking})`
            }}
          >
            <div className="flex items-center text-white mb-8">
              <svg className="w-8 h-8 mr-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.05-1.54 5 5 0 0 1 7.08 0A5.11 5.11 0 0 1 16.59 6 4 4 0 0 1 18 13.87V21H6Z"/>
                <line x1="6" y1="17" x2="18" y2="17"/>
              </svg>
              <span className="text-white text-2xl font-display font-semibold">Aus der Küche</span>
            </div>
            
            <div className="relative z-10">
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-playfair text-white italic font-thin mb-6">
                Mit Liebe gekocht, <br className="hidden sm:block" />mit Herz serviert
              </h2>
              <p className="text-lg sm:text-xl text-white/90 max-w-2xl">
                Jedes Gericht, das unsere Küche verlässt, ist ein Liebesbrief an die deutsche Tradition 
                und ein Versprechen an unsere Gäste.
              </p>
            </div>
            
            <div className="w-[120%] bg-background h-10 rounded-t-lg absolute left-[-10%] bottom-0"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChefSection;
