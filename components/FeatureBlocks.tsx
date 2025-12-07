import React from 'react';

export const FeatureBlocks: React.FC = () => {
  return (
    <section className="py-8 md:py-10 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-12">
          
          {/* Block 1: Smart Homes */}
          <div className="space-y-4 md:space-y-6">
            <div className="flex items-center gap-4">
              <h3 className="font-serif text-2xl md:text-3xl text-gray-900">Smart Homes</h3>
              <div className="h-[1px] flex-grow bg-gray-200"></div>
            </div>
            
            <div className="rounded-2xl overflow-hidden aspect-[4/3] shadow-lg group cursor-pointer">
              <img 
                src="https://storage.googleapis.com/msgsndr/9m2UBN29nuaCWceOgW2Z/media/6934d754e0f09226e30f51a8.jpg" 
                alt="Smart Homes" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <p className="text-gray-500 font-sans uppercase tracking-widest text-xs md:text-sm font-semibold">Open Layouts</p>
          </div>

          {/* Block 2: Rooftop Solariums */}
          <div className="space-y-4 md:space-y-6 mt-0 md:mt-24">
            <div className="flex items-center gap-4">
              <h3 className="font-serif text-2xl md:text-3xl text-gray-900">Rooftop Solariums</h3>
              <div className="h-[1px] flex-grow bg-gray-200"></div>
            </div>
            
            <div className="rounded-2xl overflow-hidden aspect-[4/3] shadow-lg group cursor-pointer">
              <img 
                src="https://storage.googleapis.com/msgsndr/9m2UBN29nuaCWceOgW2Z/media/6934d6911d466e5ff21cbfb8.jpg" 
                alt="Rooftop Solariums" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <p className="text-gray-500 font-sans uppercase tracking-widest text-xs md:text-sm font-semibold">Panoramic Views</p>
          </div>

        </div>
      </div>
    </section>
  );
};