import React, { useEffect, useRef, useState } from 'react';

export const LifestyleShowcase: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);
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

    const handleScroll = () => {
        if (sectionRef.current) {
            const rect = sectionRef.current.getBoundingClientRect();
            setScrollY(window.innerHeight - rect.top);
        }
    };

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    window.addEventListener('scroll', handleScroll);

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section 
      id="lifestyle" 
      ref={sectionRef}
      className="relative w-full py-24 bg-brand-dark overflow-hidden"
    >
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row gap-12 items-center">
            
            {/* Left: Image Side with Parallax */}
            <div className={`w-full md:w-1/2 relative min-h-[500px] transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
                <div className="w-full h-[600px] rounded-[3rem] overflow-hidden relative shadow-2xl">
                    <img 
                    src="https://images.unsplash.com/photo-1544550581-5f7ceaf7f992?q=80&w=2500&auto=format&fit=crop" 
                    alt="Costa del Sol Lifestyle" 
                    className="w-full h-full object-cover"
                    style={{ 
                        transform: `scale(1.2) translateY(${scrollY * 0.05}px)`, 
                        transition: 'transform 0.1s linear'
                    }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 to-transparent pointer-events-none"></div>
                </div>
                
                {/* Floating Badge */}
                <div className="absolute top-12 -right-6 glass-panel p-6 rounded-2xl shadow-glow transform rotate-3 hidden md:block animate-float">
                   <p className="font-serif text-2xl text-white">Live the Dream</p>
                </div>
            </div>

            {/* Right: Content Side */}
            <div className="w-full md:w-1/2 relative">
                <div className={`glass-panel p-8 md:p-12 rounded-[2rem] transition-all duration-1000 delay-300 ease-out hover:bg-white/5 border border-white/5 shadow-2xl ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <h2 className="font-serif text-5xl md:text-6xl leading-[1.1] text-white mb-8">
                        Customised <br />
                        <span className="italic text-gold-400 font-light">Viewing Trips.</span>
                    </h2>

                    <p className="font-sans font-light text-gray-300 text-lg leading-loose tracking-wide mb-8">
                        We don't just show properties; we introduce you to your future life. Our customised viewing trips include property tours, area orientation, and lifestyle matching to find the perfect rhythm for you.
                    </p>

                    <div className="grid grid-cols-2 gap-6 pt-4">
                        {[
                            { title: "Golf Communities", sub: "Championship Courses" },
                            { title: "Beachfront Living", sub: "Direct Sea Access" },
                            { title: "Pueblo Charm", sub: "Authentic Culture" },
                            { title: "Resort Luxury", sub: "Gated & Secure" }
                        ].map((item, i) => (
                            <div key={i} className="bg-white/5 p-4 rounded-xl border border-white/5 hover:border-gold-400/30 transition-colors">
                                <h4 className="text-white font-serif text-lg mb-1">{item.title}</h4>
                                <p className="text-[10px] text-gray-400 uppercase tracking-wider">{item.sub}</p>
                            </div>
                        ))}
                    </div>

                    <div className="pt-10">
                        <button className="text-xs uppercase tracking-[0.25em] text-white hover:text-gold-400 transition-all duration-300 flex items-center gap-2 group">
                            Plan Your Visit
                            <span className="w-8 h-[1px] bg-white group-hover:bg-gold-400 transition-colors"></span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};