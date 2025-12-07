import React, { useEffect, useRef, useState } from 'react';

interface Location {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
}

const LOCATIONS: Location[] = [
  {
    id: 'marbella',
    name: 'Marbella',
    description: 'The heart of Mediterranean luxury — golden beaches, designer shopping, and exclusive living.',
    imageUrl: 'https://images.unsplash.com/photo-1563725627728-66a987640c5f?q=80&w=1600&auto=format&fit=crop'
  },
  {
    id: 'estepona',
    name: 'Estepona',
    description: 'Authentic charm meets modern sophistication along a beautifully preserved coastline.',
    imageUrl: 'https://images.unsplash.com/photo-1534008764434-6663f27f8842?q=80&w=1600&auto=format&fit=crop'
  },
  {
    id: 'benahavis',
    name: 'Benahavís',
    description: 'A mountain village haven for foodies and golf lovers, just minutes from the coast.',
    imageUrl: 'https://images.unsplash.com/photo-1629215886695-0373d578201a?q=80&w=1600&auto=format&fit=crop'
  },
  {
    id: 'sotogrande',
    name: 'Sotogrande',
    description: 'Exclusive, gated luxury living with world-famous golf and deep-water marina access.',
    imageUrl: 'https://images.unsplash.com/photo-1593351415075-3bac9f45c877?q=80&w=1600&auto=format&fit=crop'
  },
  {
    id: 'mijas',
    name: 'Mijas',
    description: 'Picturesque mountain views, whitewashed villages, and serene luxury homes.',
    imageUrl: 'https://images.unsplash.com/photo-1596919020478-f3d30006368d?q=80&w=1600&auto=format&fit=crop'
  },
  {
    id: 'benalmadena',
    name: 'Benalmádena',
    description: 'A vibrant blend of beaches, marinas, and family-friendly attractions.',
    imageUrl: 'https://images.unsplash.com/photo-1596426992224-b1cb0c441b4e?q=80&w=1600&auto=format&fit=crop'
  },
  {
    id: 'casares',
    name: 'Casares',
    description: 'Rolling green hills, peaceful countryside, and modern luxury resorts.',
    imageUrl: 'https://images.unsplash.com/photo-1616013467652-3269b2b5286d?q=80&w=1600&auto=format&fit=crop'
  },
  {
    id: 'fuengirola',
    name: 'Fuengirola',
    description: 'Urban beach lifestyle with endless dining, culture, and seaside living.',
    imageUrl: 'https://images.unsplash.com/photo-1559494007-9f5847c49d94?q=80&w=1600&auto=format&fit=crop'
  },
  {
    id: 'manilva',
    name: 'Manilva',
    description: 'Quiet, spacious coastal living with stunning sea views and growing luxury developments.',
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600&auto=format&fit=crop'
  }
];

export const FeaturedLocations: React.FC = () => {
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
      {
        threshold: 0.1,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section 
      id="locations" 
      ref={sectionRef}
      className="py-32 bg-brand-dark relative"
    >
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className={`text-center mb-16 space-y-4 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-block px-4 py-1 rounded-full border border-white/10 mb-4">
             <span className="text-gold-400 uppercase tracking-[0.2em] text-[10px] font-bold">
               From Torremolinos to Sotogrande
             </span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl text-white">
            Prime Locations
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {LOCATIONS.map((location, index) => (
            <div 
              key={location.id}
              className={`group relative overflow-hidden rounded-[2rem] aspect-[3/4] cursor-pointer transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'} hover:shadow-2xl hover:-translate-y-2`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <div className="absolute inset-0 w-full h-full">
                <img 
                  src={location.imageUrl} 
                  alt={location.name} 
                  className="w-full h-full object-cover transition-transform duration-[1.5s] ease-in-out group-hover:scale-110"
                />
              </div>

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end transform transition-transform duration-500">
                <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <h3 className="font-serif text-3xl text-white mb-2 relative inline-block">
                    {location.name}
                    </h3>
                    <div className="w-12 h-[2px] bg-gold-400 mb-4 group-hover:w-24 transition-all duration-500"></div>
                    <p className="font-sans text-sm text-gray-200 font-light leading-relaxed opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100 max-w-[90%]">
                    {location.description}
                    </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};