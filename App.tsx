import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { IntroCopy } from './components/IntroCopy';
import { FeatureBlocks } from './components/FeatureBlocks';
import { FeaturesList } from './components/FeaturesList';
import { BrochureForm } from './components/BrochureForm';
import { AreaCarousel } from './components/AreaCarousel';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white selection:bg-luxury-orange selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <IntroCopy />
        <FeatureBlocks />
        <FeaturesList />
        
        {/* Interior Lifestyle Spread Image */}
        <section className="w-full aspect-[4/3] md:aspect-[21/9] overflow-hidden">
          <img 
            src="https://storage.googleapis.com/msgsndr/9m2UBN29nuaCWceOgW2Z/media/6934d9c2e0f0922cd10f8ec9.jpg" 
            alt="Interior Lifestyle" 
            className="w-full h-full object-cover parallax-img"
          />
        </section>

        <BrochureForm />
        <AreaCarousel />
      </main>
      
      <footer className="bg-black text-white py-12 md:py-16 text-center">
        <div className="flex justify-center mb-6 md:mb-8">
            <img 
                src="https://storage.googleapis.com/msgsndr/9m2UBN29nuaCWceOgW2Z/media/6926151522d3b65c0becbaf4.png" 
                alt="Del Sol Prime Homes" 
                className="h-10 md:h-12 w-auto brightness-0 invert opacity-50 hover:opacity-100 transition-opacity duration-300"
            />
        </div>
        <p className="text-[10px] md:text-xs uppercase tracking-widest text-gray-500">© 2025 Marbella Serenity Residences</p>
      </footer>
    </div>
  );
};

export default App;