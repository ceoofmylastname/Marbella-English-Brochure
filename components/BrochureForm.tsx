import React from 'react';
import { Button } from './ui/Button';

export const BrochureForm: React.FC = () => {
  return (
    <section id="brochure-form" className="py-20 md:py-32 bg-white text-center">
      <div className="container mx-auto px-6 max-w-2xl">
        
        <h2 className="font-serif text-4xl md:text-5xl text-gray-900 mb-4 md:mb-6 uppercase">View Brochure</h2>
        <p className="text-gray-500 font-sans mb-10 md:mb-12 text-base md:text-lg">
          Fill out the form below to receive & view the brochure via WhatsApp
        </p>

        <form className="space-y-4 md:space-y-6 text-left" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-gray-400 font-bold ml-1">First Name</label>
              <input 
                type="text" 
                className="w-full bg-gray-50 border border-gray-200 rounded-lg px-6 py-4 text-gray-900 text-base focus:outline-none focus:border-luxury-orange focus:bg-white transition-all appearance-none"
                placeholder="Name"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-gray-400 font-bold ml-1">Last Name</label>
              <input 
                type="text" 
                className="w-full bg-gray-50 border border-gray-200 rounded-lg px-6 py-4 text-gray-900 text-base focus:outline-none focus:border-luxury-orange focus:bg-white transition-all appearance-none"
                placeholder="Surname"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-gray-400 font-bold ml-1">Email</label>
            <input 
              type="email" 
              className="w-full bg-gray-50 border border-gray-200 rounded-lg px-6 py-4 text-gray-900 text-base focus:outline-none focus:border-luxury-orange focus:bg-white transition-all appearance-none"
              placeholder="email@example.com"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-gray-400 font-bold ml-1">Phone</label>
            <input 
              type="tel" 
              className="w-full bg-gray-50 border border-gray-200 rounded-lg px-6 py-4 text-gray-900 text-base focus:outline-none focus:border-luxury-orange focus:bg-white transition-all appearance-none"
              placeholder="+1 234 567 8900"
            />
          </div>

          <div className="pt-6">
            <Button variant="primary" className="w-full py-5 text-sm rounded-full bg-black shadow-lg hover:shadow-xl transition-all">
              View Brochure
            </Button>
          </div>
          
          <p className="text-xs text-center text-gray-400 mt-4 px-4">
            By submitting this form you agree to our privacy policy and terms of service.
          </p>
        </form>

      </div>
    </section>
  );
};