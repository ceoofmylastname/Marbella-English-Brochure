import React, { useEffect, useRef, useState } from 'react';
import { Check, Globe, ShieldCheck } from 'lucide-react';

export const AboutBrand: React.FC = () => {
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
        threshold: 0.2,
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

  const features = [
    {
      icon: <Check size={20} />,
      title: "No Fee to Buyers",
      desc: "Our service is completely free for you. Developers cover our fees, ensuring you get unbiased advice without extra cost."
    },
    {
      icon: <Globe size={20} />,
      title: "Remote Buying Support",
      desc: "Virtual tours, digital paperwork, and Power of Attorney services allow you to buy securely from anywhere in the world."
    },
    {
      icon: <ShieldCheck size={20} />,
      title: "Independent Safety",
      desc: "We provide fully independent legal and tax support, ensuring every deposit is bank-guaranteed and safe."
    }
  ];

  return (
    <section 
      id="about" 
      ref={sectionRef}
      className="py-24 md:py-32 bg-white text-brand-dark relative overflow-hidden rounded-t-[3rem] -mt-10 z-20"
    >
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          
          {/* Content Column */}
          <div className={`w-full lg:w-1/2 space-y-10 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="space-y-6">
              <span className="px-4 py-2 rounded-full bg-gold-400/10 text-gold-900 text-[10px] uppercase tracking-[0.2em] font-bold inline-block">
                Who We Are
              </span>
              <h2 className="font-serif text-4xl md:text-6xl text-brand-dark leading-none">
                35 Years of <br />
                <span className="text-gold-500 italic">Expertise.</span>
              </h2>
              
              <p className="font-sans font-light text-gray-600 text-lg leading-relaxed">
                Del Sol Prime Homes specialises in simplifying the Spanish buying process for international buyers. We help you find, compare, and purchase premium new-build properties across the Costa del Sol.
              </p>
              
              <p className="font-sans font-light text-gray-600 text-lg leading-relaxed">
                We avoid overwhelming you with hundreds of listings. Instead, we curate the top developments based on build quality, financial safety, and long-term value.
              </p>
            </div>

            {/* Feature List */}
            <div className="grid gap-6 pt-8">
              {features.map((feature, idx) => (
                <div 
                  key={idx} 
                  className="flex gap-6 p-6 rounded-2xl hover:bg-gray-50 transition-all duration-300 hover:shadow-lg group"
                >
                  <div className="w-12 h-12 rounded-full bg-gold-100 text-gold-600 flex items-center justify-center shrink-0 group-hover:bg-gold-500 group-hover:text-white transition-colors duration-300">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="font-serif text-xl text-brand-dark mb-2 group-hover:text-gold-600 transition-colors">{feature.title}</h4>
                    <p className="font-sans text-sm text-gray-500 leading-relaxed max-w-sm">
                      {feature.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image/Visual Column */}
          <div className={`w-full lg:w-1/2 relative transition-all duration-1000 delay-200 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
            <div className="relative z-10 h-full min-h-[500px] flex items-center justify-center lg:justify-end">
               {/* Editorial Image Composition */}
               <div className="relative w-[90%] aspect-[3/4] rounded-[2rem] overflow-hidden shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-700">
                 <img 
                    src="https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?q=80&w=2000&auto=format&fit=crop" 
                    alt="Luxury Interior" 
                    className="w-full h-full object-cover"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
               </div>
               
               {/* Floating Stat Card */}
               <div className="absolute bottom-12 left-4 md:left-12 bg-white/95 backdrop-blur-xl p-8 shadow-card rounded-2xl max-w-xs text-brand-dark border border-white/20 transform hover:-translate-y-2 transition-transform duration-300">
                 <p className="font-serif text-5xl text-gold-500 mb-2">10+</p>
                 <p className="text-xs uppercase tracking-widest text-gray-400 mb-4 font-bold">Service Areas</p>
                 <div className="h-[1px] w-full bg-gray-100 mb-4"></div>
                 <p className="font-sans text-sm font-light text-gray-500 leading-relaxed">
                   From Sotogrande to Torremolinos, plus hidden micro-locations with high value.
                 </p>
               </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};