import React from 'react';
import { Button } from './ui/Button';

export const Hero: React.FC = () => {
  const scrollToForm = () => {
    document.getElementById('brochure-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative w-full h-[100dvh] min-h-[550px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="https://storage.googleapis.com/msgsndr/9m2UBN29nuaCWceOgW2Z/media/6934dba1e6551c5c06cb9196.png" 
          alt="Marbella Luxury Villa" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 md:px-6 max-w-5xl mx-auto space-y-4 md:space-y-6 flex flex-col items-center">
        <h1 className="font-sans font-bold text-3xl sm:text-4xl md:text-6xl lg:text-7xl text-white tracking-tight animate-fade-in-up drop-shadow-lg leading-tight">
          MARBELLA SERENITY <br /> RESIDENCES
        </h1>
        
        <p className="font-serif italic text-xl md:text-3xl text-white/90 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          Marbella, Costa del Sol
        </p>

        <div className="pt-6 md:pt-8 animate-fade-in-up w-full md:w-auto" style={{ animationDelay: '0.4s' }}>
          <Button 
            onClick={scrollToForm}
            variant="primary" 
            className="w-full md:w-auto bg-black hover:bg-gray-900 border-none rounded-full px-8 md:px-10 py-4 shadow-2xl text-sm md:text-xs"
          >
            VIEW BROCHURE
          </Button>
        </div>
      </div>
    </section>
  );
};