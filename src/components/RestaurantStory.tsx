import React, { useEffect, useMemo, useRef, useState } from "react";

const RestaurantStory = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [isIntersecting, setIsIntersecting] = useState(false);
  const ticking = useRef(false);
  const [viewportWidth, setViewportWidth] = useState<number>(() =>
    typeof window !== "undefined" ? window.innerWidth : 0
  );

  useEffect(() => {
    const handleResize = () => {
      setViewportWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isMobile = viewportWidth < 768;

  const cardStyle = useMemo(() => ({
    height: isMobile ? "52vh" : "60vh",
    maxHeight: isMobile ? "520px" : "600px",
    borderRadius: "20px",
    transition:
      "transform 0.5s cubic-bezier(0.19, 1, 0.22, 1), opacity 0.5s cubic-bezier(0.19, 1, 0.22, 1)",
    willChange: "transform, opacity"
  }), [isMobile]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        setIsIntersecting(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    
    const handleScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(() => {
          if (!sectionRef.current) return;
          
          const sectionRect = sectionRef.current.getBoundingClientRect();
          const viewportHeight = window.innerHeight;
          const totalScrollDistance = viewportHeight * 2;
          
          let progress = 0;
          if (sectionRect.top <= 0) {
            progress = Math.min(1, Math.max(0, Math.abs(sectionRect.top) / totalScrollDistance));
          }
          
          if (progress >= 0.66) {
            setActiveCardIndex(2);
          } else if (progress >= 0.33) {
            setActiveCardIndex(1);
          } else {
            setActiveCardIndex(0);
          }
          
          ticking.current = false;
        });
        
        ticking.current = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const isFirstCardVisible = isIntersecting;
  const isSecondCardVisible = activeCardIndex >= 1;
  const isThirdCardVisible = activeCardIndex >= 2;

  return (
    <div 
      ref={sectionRef} 
      className="relative" 
      style={{ height: isMobile ? '220vh' : '300vh' }}
      id="about"
    >
      <section className="w-full h-screen py-10 md:py-16 sticky top-0 overflow-hidden bg-background">
        <div className="container px-4 sm:px-6 lg:px-8 mx-auto h-full flex flex-col">
          <div className="mb-2 md:mb-3">
            <div className="flex items-center gap-4 mb-2 md:mb-2 pt-8 sm:pt-6 md:pt-4">
              <div className="restaurant-chip opacity-0 animate-fade-in" style={{ animationDelay: "0.1s" }}>
                <span>Inside SAFE</span>
              </div>
            </div>
            
            <h2 className="section-title text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-1 md:mb-2 text-primary">
              Ein Refugium aus Sound, Licht & Rauch
            </h2>
          </div>
          
          <div className="relative flex-1 perspective-1000">
            {/* First Card */}
            <div 
              className={`absolute inset-0 overflow-hidden shadow-xl ${isFirstCardVisible ? 'animate-card-enter' : ''}`} 
              style={{
                ...cardStyle,
                transform: `translateY(${isFirstCardVisible ? (isMobile ? '60px' : '90px') : '200px'}) scale(${isMobile ? 0.92 : 0.9})`,
                opacity: isFirstCardVisible ? 0.9 : 0
              }}
            >
              <div
                className="absolute inset-0 z-0"
                style={{
                  backgroundImage: "linear-gradient(200deg, rgba(13,16,22,0.75), rgba(108,65,104,0.65)), url(/story/safe-inside-lounge.svg)",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundBlendMode: "overlay"
                }}
              ></div>
              
              <div className="relative z-10 p-5 sm:p-6 md:p-8 h-full flex items-center">
                <div className="max-w-lg">
                  <h3 className="text-xl sm:text-3xl md:text-4xl font-display text-white font-bold leading-tight mb-4">
                    Samtige Booths, stimmungsvolles Licht und kuratierte Kunstinstallationen heißen jede Nachteule willkommen.
                  </h3>
                </div>
              </div>
            </div>
            
            {/* Second Card */}
            <div 
              className={`absolute inset-0 overflow-hidden shadow-xl ${isSecondCardVisible ? 'animate-card-enter' : ''}`} 
              style={{
                ...cardStyle,
                zIndex: 20,
                transform: `translateY(${isSecondCardVisible ? (activeCardIndex === 1 ? (isMobile ? '38px' : '55px') : (isMobile ? '28px' : '45px')) : '200px'}) scale(${isMobile ? 0.96 : 0.95})`,
                opacity: isSecondCardVisible ? 1 : 0
              }}
            >
              <div
                className="absolute inset-0 z-0"
                style={{
                  backgroundImage: "linear-gradient(210deg, rgba(24,28,38,0.85), rgba(209,138,37,0.55)), url(/story/safe-inside-mixology.svg)",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundBlendMode: "overlay"
                }}
              ></div>
              
              <div className="absolute top-4 right-4 z-20">
                <div className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-white">
                  <span className="text-sm font-medium">Mixology</span>
                </div>
              </div>
              
              <div className="relative z-10 p-5 sm:p-6 md:p-8 h-full flex items-center">
                <div className="max-w-lg">
                  <h3 className="text-xl sm:text-3xl md:text-4xl font-display text-white font-bold leading-tight mb-4">
                    Flüssige Alchemie von rarem Spirituosenhandwerk bis Zero-Proof-Sensationen, perfekt für lange Gespräche.
                  </h3>
                </div>
              </div>
            </div>
            
            {/* Third Card */}
            <div 
              className={`absolute inset-0 overflow-hidden shadow-xl ${isThirdCardVisible ? 'animate-card-enter' : ''}`} 
              style={{
                ...cardStyle,
                zIndex: 30,
                transform: `translateY(${isThirdCardVisible ? (activeCardIndex === 2 ? (isMobile ? '10px' : '15px') : '0') : '200px'}) scale(1)`,
                opacity: isThirdCardVisible ? 1 : 0
              }}
            >
              <div
                className="absolute inset-0 z-0"
                style={{
                  backgroundImage: "linear-gradient(220deg, rgba(25,28,37,0.85), rgba(108,65,104,0.6)), url(/story/safe-inside-entertainment.svg)",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundBlendMode: "overlay"
                }}
              ></div>
              
              <div className="absolute top-4 right-4 z-20">
                <div className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-white">
                  <span className="text-sm font-medium">Entertainment</span>
                </div>
              </div>
              
              <div className="relative z-10 p-5 sm:p-6 md:p-8 h-full flex items-center">
                <div className="max-w-lg">
                  <h3 className="text-xl sm:text-3xl md:text-4xl font-display text-white font-bold leading-tight mb-4">
                    Wöchentliche DJ-Residencies, Live-Instrumentalist:innen und immersive Lightshows halten die Nacht lebendig.
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default RestaurantStory;
