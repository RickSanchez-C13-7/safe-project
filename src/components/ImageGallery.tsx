import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import restaurantInterior from "@/assets/restaurant-interior.jpg";
import germanFoodSpread from "@/assets/german-food-spread.jpg";
import chefCooking from "@/assets/chef-cooking.jpg";
import restaurantHero from "@/assets/restaurant-hero.jpg";

interface GalleryImage {
  src: string;
  alt: string;
  category: string;
}

const ImageGallery = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const images: GalleryImage[] = [
    { src: restaurantInterior, alt: "Gemütliches Restaurant-Interieur", category: "interior" },
    { src: germanFoodSpread, alt: "Traditionelle deutsche Gerichte", category: "food" },
    { src: chefCooking, alt: "Unser Chef bei der Arbeit", category: "kitchen" },
    { src: restaurantHero, alt: "Restaurant Außenansicht", category: "interior" },
    { src: restaurantInterior, alt: "Bar Bereich", category: "interior" },
    { src: germanFoodSpread, alt: "Signature Dishes", category: "food" },
  ];

  const categories = [
    { id: 'all', label: 'Alle', icon: '🏠' },
    { id: 'interior', label: 'Interieur', icon: '🪑' },
    { id: 'food', label: 'Speisen', icon: '🍽️' },
    { id: 'kitchen', label: 'Küche', icon: '👨‍🍳' },
  ];

  const filteredImages = activeCategory === 'all' 
    ? images 
    : images.filter(img => img.category === activeCategory);

  const openLightbox = (index: number) => {
    setSelectedImage(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = '';
  };

  const goToNext = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % filteredImages.length);
    }
  };

  const goToPrevious = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage - 1 + filteredImages.length) % filteredImages.length);
    }
  };

  return (
    <section className="py-16 bg-gradient-to-br from-background via-secondary/30 to-background" id="gallery">
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        <div className="text-center mb-12 glass-card-enhanced layered-card p-8">
          <div className="restaurant-chip mx-auto mb-4">
            <span>Galerie</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-display font-bold mb-4 text-primary">
            Einblicke in unser Restaurant
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Entdecken Sie die Atmosphäre und Köstlichkeiten, die Sie erwarten
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 glass-card-enhanced layered-card p-4 sm:p-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`
                px-6 py-3 rounded-full font-medium text-sm transition-all duration-300 backdrop-blur-sm border border-white/20 shadow-sm
                ${activeCategory === cat.id
                  ? 'bg-primary text-white shadow-glow scale-105'
                  : 'bg-white/70 text-muted-foreground hover:bg-secondary/70 hover:text-primary shadow-md'
                }
              `}
            >
              <span className="mr-2">{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image, index) => (
            <div
              key={index}
              className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer shadow-elegant hover:shadow-dramatic transition-all duration-500 opacity-0 reveal-scale glass-card-enhanced layered-card"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => openLightbox(index)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-white font-medium text-lg">{image.alt}</p>
                </div>
              </div>

              {/* Zoom Icon */}
              <div className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-110">
                <ZoomIn className="w-5 h-5 text-primary" />
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage !== null && (
          <div
            className="fixed inset-0 bg-black/95 z-[100] flex items-center justify-center p-4 animate-fade-in"
            onClick={closeLightbox}
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 w-12 h-12 bg-white/10 backdrop-blur-sm hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 group z-50"
              aria-label="Close gallery"
            >
              <X className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
            </button>

            {/* Previous Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                goToPrevious();
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-sm hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 group"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
            </button>

            {/* Image */}
            <div className="max-w-6xl max-h-[90vh] relative" onClick={(e) => e.stopPropagation()}>
              <img
                src={filteredImages[selectedImage].src}
                alt={filteredImages[selectedImage].alt}
                className="max-w-full max-h-[90vh] object-contain rounded-xl shadow-2xl"
              />
              
              {/* Caption */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 rounded-b-xl">
                <p className="text-white text-lg font-medium">
                  {filteredImages[selectedImage].alt}
                </p>
                <p className="text-white/70 text-sm mt-1">
                  {selectedImage + 1} / {filteredImages.length}
                </p>
              </div>
            </div>

            {/* Next Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                goToNext();
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-sm hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 group"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ImageGallery;
