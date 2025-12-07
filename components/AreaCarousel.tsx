import React from 'react';
import { ArrowRight } from 'lucide-react';

const AREAS = [
  {
    title: "Marbella New Developments",
    count: "42 Properties",
    image: "https://storage.googleapis.com/msgsndr/9m2UBN29nuaCWceOgW2Z/media/6934d9c2e0f0922cd10f8ec9.jpg"
  },
  {
    title: "Golden Mile Villas",
    count: "18 Exclusive Homes",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop"
  },
  {
    title: "Costa del Sol Luxury",
    count: "150+ Listings",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1600&auto=format&fit=crop"
  },
  {
    title: "Puerto Banús Waterfront",
    count: "12 Apartments",
    image: "https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?q=80&w=1600&auto=format&fit=crop"
  }
];

export const AreaCarousel: React.FC = () => {
  return (
    <section className="py-20 md:py-32 bg-[#0a0a0a] text-white overflow-hidden relative">
      {/* Ambient Background Glow */}
      <div className="absolute top-0 right-0 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-luxury-orange/5 rounded-full blur-[80px] md:blur-[120px] pointer-events-none mix-blend-screen"></div>

      <div className="container mx-auto px-6 mb-10 md:mb-16 relative z-10 flex flex-col md:flex-row items-end justify-between gap-6 md:gap-8">
        <div className="w-full">
           <span className="text-luxury-orange uppercase tracking-[0.2em] text-[10px] font-bold mb-3 block">Curated Collections</span>
           <h2 className="font-serif text-3xl md:text-6xl leading-tight">Explore More <br /> Developments</h2>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
            <div className="w-8 md:w-12 h-[1px] bg-white/20 my-auto"></div>
            <p className="text-[10px] md:text-xs text-gray-500 uppercase tracking-widest">Swipe to Discover</p>
        </div>
      </div>

      <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 md:gap-8 px-6 pb-12 md:pb-20 no-scrollbar relative z-10">
        {AREAS.map((area, idx) => (
          <div 
            key={idx} 
            className="snap-center shrink-0 w-[85vw] md:w-[400px] group cursor-pointer"
          >
            <div className="relative aspect-[3/4] rounded-[1.5rem] md:rounded-[2rem] overflow-hidden transition-all duration-700 ease-out transform group-hover:-translate-y-2 md:group-hover:-translate-y-4 group-hover:shadow-[0_20px_60px_-15px_rgba(255,159,28,0.3)] shadow-2xl border border-white/5 bg-gray-900">
              
              {/* Image */}
              <div className="absolute inset-0 w-full h-full">
                <img 
                    src={area.image} 
                    alt={area.title} 
                    className="w-full h-full object-cover transition-transform duration-[1.5s] ease-in-out group-hover:scale-110"
                />
              </div>

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>

              {/* Content */}
              <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
                <div className="transform transition-transform duration-500 translate-y-2 group-hover:translate-y-0">
                    <div className="overflow-hidden mb-2">
                        <span className="text-luxury-orange text-[10px] font-bold uppercase tracking-widest translate-y-0 md:translate-y-full md:group-hover:translate-y-0 transition-transform duration-500 block">
                            {area.count}
                        </span>
                    </div>
                    <h3 className="font-serif text-2xl md:text-3xl text-white leading-tight mb-4 md:mb-6 group-hover:text-luxury-orange transition-colors duration-300">
                        {area.title}
                    </h3>
                    
                    {/* Glass Circular Button */}
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/30 bg-white/5 backdrop-blur-sm flex items-center justify-center group-hover:bg-luxury-orange group-hover:border-luxury-orange group-hover:scale-110 transition-all duration-300 shadow-lg">
                            <ArrowRight size={16} className="text-white transform -rotate-45 group-hover:rotate-0 transition-transform duration-500" />
                        </div>
                        <span className="text-[10px] md:text-xs uppercase tracking-widest opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500 md:-translate-x-2 md:group-hover:translate-x-0 font-bold">
                            View Properties
                        </span>
                    </div>
                </div>
              </div>
            </div>
          </div>
        ))}
        {/* Spacer */}
        <div className="w-4 shrink-0"></div>
      </div>
    </section>
  );
};