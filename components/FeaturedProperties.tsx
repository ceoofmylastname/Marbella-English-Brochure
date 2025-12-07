import React, { useRef, useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, MapPin, Eye } from 'lucide-react';

interface Property {
  id: string;
  title: string;
  price: string;
  location: string;
  specs: string;
  imageUrl: string;
}

const PROPERTIES: Property[] = [
  {
    id: 'prop-1',
    title: 'Villa Serenity',
    price: '€2,500,000',
    location: 'Marbella',
    specs: '5 Beds • 6 Baths • 850m²',
    imageUrl: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1600&auto=format&fit=crop'
  },
  {
    id: 'prop-2',
    title: 'Azure Heights Penthouse',
    price: '€1,850,000',
    location: 'Benalmádena',
    specs: '3 Beds • 3 Baths • 220m²',
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1600&auto=format&fit=crop'
  },
  {
    id: 'prop-3',
    title: 'The Golden Mile Estate',
    price: '€5,900,000',
    location: 'Sierra Blanca',
    specs: '7 Beds • 8 Baths • 1,200m²',
    imageUrl: 'https://images.unsplash.com/photo-1600596542815-e32c215972f7?q=80&w=1600&auto=format&fit=crop'
  },
  {
    id: 'prop-4',
    title: 'Casa del Mar',
    price: '€3,200,000',
    location: 'Estepona',
    specs: '4 Beds • 5 Baths • 500m²',
    imageUrl: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1600&auto=format&fit=crop'
  }
];

export const FeaturedProperties: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -400 : 400;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="properties" 
      ref={sectionRef}
      className="py-32 bg-white relative overflow-hidden text-brand-dark"
    >
      <div className="absolute inset-0 bg-gray-50/[0.5] -skew-y-3 transform origin-top-left scale-110 pointer-events-none"></div>
      
      <div className="container mx-auto px-6 mb-12 flex flex-col md:flex-row items-end justify-between gap-8 relative z-10">
        {/* Header Content */}
        <div className={`space-y-4 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-block px-4 py-1 rounded-full border border-brand-dark/10 mb-2 bg-white">
            <span className="text-gold-500 uppercase tracking-[0.2em] text-[10px] font-bold">
                Exclusive Collection
            </span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl text-brand-dark">
            Featured Luxury Properties
          </h2>
        </div>

        {/* Navigation Controls */}
        <div className={`hidden md:flex items-center gap-4 transition-all duration-1000 delay-200 ease-out ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <button 
            onClick={() => scroll('left')}
            className="p-4 rounded-full border border-brand-dark/10 text-brand-dark hover:bg-brand-dark hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-xl"
            aria-label="Scroll left"
          >
            <ArrowLeft size={20} />
          </button>
          <button 
            onClick={() => scroll('right')}
            className="p-4 rounded-full border border-brand-dark/10 text-brand-dark hover:bg-brand-dark hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-xl"
            aria-label="Scroll right"
          >
            <ArrowRight size={20} />
          </button>
        </div>
      </div>

      {/* Horizontal Scroll Container */}
      <div 
        ref={scrollRef}
        className={`flex overflow-x-auto snap-x snap-mandatory gap-8 pb-16 px-6 md:px-[calc((100vw-1200px)/2)] scrollbar-hide transition-all duration-1000 delay-300 ease-out relative z-10 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {PROPERTIES.map((property) => (
          <div 
            key={property.id}
            className="snap-center shrink-0 w-[85vw] md:w-[450px] group rounded-[2rem] overflow-hidden bg-white border border-gray-100 shadow-lg hover:shadow-2xl hover:border-white/0 transition-all duration-500 hover:-translate-y-3"
          >
            {/* Image Wrapper */}
            <div className="relative aspect-[4/3] overflow-hidden cursor-pointer">
              <img 
                src={property.imageUrl} 
                alt={property.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-6 py-2 rounded-full text-brand-dark font-serif tracking-wide shadow-lg border border-gray-100 z-10">
                {property.price}
              </div>

              {/* Quick View Overlay Button */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/20 backdrop-blur-[2px]">
                 <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center transform scale-50 group-hover:scale-100 transition-transform duration-300 shadow-2xl">
                    <Eye size={24} className="text-brand-dark" />
                 </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-8 space-y-4">
              <div className="flex items-center text-gold-500 text-xs uppercase tracking-widest gap-2 font-bold">
                <MapPin size={12} />
                {property.location}
              </div>
              
              <h3 className="font-serif text-2xl text-brand-dark group-hover:text-gold-600 transition-colors">
                {property.title}
              </h3>

              <div className="text-gray-500 text-sm font-light pb-6 border-b border-brand-dark/5">
                {property.specs}
              </div>

              <div className="pt-2">
                <button className="w-full py-4 rounded-full border border-brand-dark text-brand-dark uppercase tracking-[0.2em] text-xs font-bold hover:bg-brand-dark hover:text-white transition-all duration-300 group-hover:shadow-lg">
                  View Listing
                </button>
              </div>
            </div>
          </div>
        ))}
        
        {/* Spacer for right padding */}
        <div className="w-1 md:w-[calc((100vw-1200px)/2)] shrink-0" />
      </div>
    </section>
  );
};