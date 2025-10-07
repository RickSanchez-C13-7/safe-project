import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

interface Testimonial {
  content: string;
  author: string;
  role: string;
  rating: number;
  image?: string;
  date: string;
}

const testimonials: Testimonial[] = [
  {
    content:
      "SAFE ist mein neues Wohnzimmer. Tiefblaue Booths, eigens gemixte Signature-Smokes und ein Service, der jede Stimmung spürt – jedes Mal ein Erlebnis.",
    author: "Mara \"Glow\" Lehmann",
    role: "Event-Kuratorin & VIP-Gast",
    rating: 5,
    date: "Vor 4 Tagen"
  },
  {
    content:
      "Die Mixology-Crew serviert Kunst im Glas. Rauchige Old Fashioneds, flambierte Citrus-Sours – und alles perfekt abgestimmt auf unsere Pfeifen-Auswahl.",
    author: "Sami Delacroix",
    role: "Founder, Midnight Mix Society",
    rating: 5,
    date: "Vor 2 Wochen"
  },
  {
    content:
      "Wir haben den SAFE Loft für ein Brand-Launch gebucht. Private DJ, Champagner-Fontäne, kuratiertes Fingerfood – unsere Gäste sprechen bis heute darüber.",
    author: "Studio K",
    role: "Creative Agency",
    rating: 5,
    date: "Vor 6 Tagen"
  },
  {
    content:
      "Resident Thursdays sind Pflicht. Deep House, Saxophon-Loops und Signature Shishas mit gefrorenem Mundstück – perfekte Equation aus Sound und Flow.",
    author: "DJ LYA",
    role: "Resident Artist",
    rating: 5,
    date: "Vor 1 Woche"
  },
  {
    content:
      "Als Hotelconcierge schicke ich anspruchsvolle Gäste nur noch hierher. Die Lounge liefert Luxus ohne Attitüde und nimmt Special Requests ernst.",
    author: "Sven Rens",
    role: "Concierge, Hotel am Dom",
    rating: 5,
    date: "Vor 3 Tagen"
  }
];

const TestimonialsCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const goToPrevious = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToSlide = (index: number) => {
    setIsAutoPlaying(false);
    setCurrentIndex(index);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="py-16 bg-gradient-to-br from-secondary/30 to-background relative overflow-hidden" id="testimonials">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-64 h-64 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent rounded-full blur-3xl" />
      </div>

      <div className="container px-4 sm:px-6 lg:px-8 mx-auto relative z-10">
        <div className="text-center mb-12">
          <div className="restaurant-chip mx-auto mb-4 fade-in-up">
            <span>Gästestimmen</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-display font-bold mb-4 text-primary fade-in-up" style={{ animationDelay: '0.1s' }}>
            Was unsere Gäste sagen
          </h2>
          <div className="flex items-center justify-center gap-2 fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-accent text-accent" />
              ))}
            </div>
            <span className="text-lg font-semibold text-primary">5.0</span>
            <span className="text-muted-foreground">({testimonials.length} Rezensionen)</span>
          </div>
        </div>

        {/* Main Carousel Card */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Testimonial Card */}
            <div className="glass-card-enhanced p-8 sm:p-12 min-h-[400px] flex flex-col justify-between">
              {/* Quote Icon */}
              <Quote className="w-16 h-16 text-accent/20 mb-6" />

              {/* Content */}
              <div className="flex-1">
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(currentTestimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                  ))}
                </div>

                {/* Text */}
                <p className="text-xl sm:text-2xl text-foreground leading-relaxed mb-8 italic">
                  "{currentTestimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-xl font-display font-bold text-primary">
                      {currentTestimonial.author.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <div className="font-display font-bold text-lg text-primary">
                      {currentTestimonial.author}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {currentTestimonial.role} • {currentTestimonial.date}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={goToPrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow-dramatic hover:shadow-glow flex items-center justify-center transition-all duration-300 hover:scale-110 group"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
            </button>

            <button
              onClick={goToNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow-dramatic hover:shadow-glow flex items-center justify-center transition-all duration-300 hover:scale-110 group"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
            </button>
          </div>

          {/* Pagination Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`transition-all duration-300 ${
                  index === currentIndex
                    ? 'w-12 h-3 bg-primary'
                    : 'w-3 h-3 bg-border hover:bg-primary/50'
                } rounded-full`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          {/* Auto-play toggle */}
          <div className="text-center mt-6">
            <button
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              {isAutoPlaying ? '⏸️ Pause' : '▶️ Play'} Auto-Rotation
            </button>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-4xl mx-auto">
          <div className="text-center p-4 glass-card-enhanced">
            <div className="text-3xl font-display font-bold text-primary mb-1">1200+</div>
            <div className="text-sm text-muted-foreground">Nächtliche Gäste im Monat</div>
          </div>
          <div className="text-center p-4 glass-card-enhanced">
            <div className="text-3xl font-display font-bold text-primary mb-1">5.0</div>
            <div className="text-sm text-muted-foreground">Google & Instagram Rating</div>
          </div>
          <div className="text-center p-4 glass-card-enhanced">
            <div className="text-3xl font-display font-bold text-primary mb-1">18</div>
            <div className="text-sm text-muted-foreground">Signature Shishas & Cocktails</div>
          </div>
          <div className="text-center p-4 glass-card-enhanced">
            <div className="text-3xl font-display font-bold text-primary mb-1">7</div>
            <div className="text-sm text-muted-foreground">Nächte pro Woche geöffnet</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsCarousel;
