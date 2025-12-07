import React from 'react';

export const IntroCopy: React.FC = () => {
  return (
    <section className="py-16 md:py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-10 md:gap-16 items-start">
          
          {/* Left: Copy */}
          <div className="w-full lg:w-2/3 space-y-6 md:space-y-8">
            <h2 className="font-serif text-3xl md:text-4xl text-gray-900 leading-tight">
              Welcome to <span className="italic">Marbella Serenity Residences</span>
            </h2>
            <div className="w-16 md:w-20 h-1 bg-luxury-orange"></div>
            
            <div className="space-y-4 md:space-y-6 text-gray-600 font-sans font-light leading-relaxed text-base md:text-lg">
              <p>
                An exclusive collection of luxury homes located in the heart of Marbella — one of the Costa del Sol’s most prestigious and sought-after destinations. Designed for modern Mediterranean living, these residences blend architectural elegance with open-plan interiors, floor-to-ceiling windows, gourmet kitchens, and refined finishes throughout.
              </p>
              <p>
                Every home features spacious private terraces, tranquil gardens, and optional rooftop solariums with panoramic sea or mountain views. Inside the gated community, residents enjoy resort-style amenities including a serene pool, landscaped communal areas, wellness spaces, and seamless smart-home technology.
              </p>
              <p>
                Just minutes from Marbella’s Golden Mile, Puerto Banús marina, championship golf courses, and iconic beaches, Marbella Serenity Residences offer the perfect harmony of lifestyle, convenience, and timeless luxury. A rare opportunity to own a contemporary home in one of Marbella’s most prime locations.
              </p>
            </div>
          </div>

          {/* Right: Price Block */}
          <div className="w-full lg:w-1/3 flex justify-center lg:justify-end mt-4 lg:mt-0">
            <div className="bg-gray-50 p-8 md:p-10 rounded-2xl shadow-soft text-center w-full max-w-sm border border-gray-100">
              <span className="uppercase tracking-[0.2em] text-xs font-bold text-gray-400 mb-2 block">
                Exclusive
              </span>
              <h3 className="font-serif text-2xl md:text-3xl text-gray-900 mb-3 md:mb-4">Resort Living</h3>
              <p className="text-3xl md:text-4xl font-bold text-luxury-orange font-serif">
                From: €899,950
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};