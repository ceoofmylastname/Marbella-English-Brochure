import React, { useState, useEffect } from 'react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToForm = () => {
    document.getElementById('brochure-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-3 md:py-4' : 'bg-transparent py-6 md:py-8'}`}
    >
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        <div className="flex items-center">
          <img 
            src="https://storage.googleapis.com/msgsndr/9m2UBN29nuaCWceOgW2Z/media/6926151522d3b65c0becbaf4.png" 
            alt="Del Sol Prime Homes" 
            className={`w-auto transition-all duration-500 object-contain ${
              isScrolled 
                ? 'h-10 md:h-20 brightness-0' 
                : 'h-12 md:h-24 brightness-0 invert'
            }`}
          />
        </div>
        
        <button 
          onClick={scrollToForm}
          className={`px-5 py-2.5 md:px-6 md:py-2 rounded-full border text-[10px] md:text-xs uppercase font-bold tracking-widest transition-colors ${
            isScrolled 
              ? 'border-black text-black hover:bg-black hover:text-white' 
              : 'border-white text-white hover:bg-white hover:text-black'
          }`}
        >
          Enquire
        </button>
      </div>
    </nav>
  );
};