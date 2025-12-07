import React, { useState, useRef, useEffect } from 'react';
import { Phone, Mail, ArrowRight, Instagram, Facebook, Linkedin } from 'lucide-react';
import { Button } from './ui/Button';

export const Contact: React.FC = () => {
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
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <section 
      id="contact" 
      ref={sectionRef}
      className="relative bg-brand-dark min-h-screen flex flex-col"
    >
      <div className="flex-grow flex flex-col-reverse lg:flex-row">
        
        {/* Left: Form & Content */}
        <div className="w-full lg:w-1/2 p-8 lg:p-24 flex flex-col justify-center relative z-10 bg-brand-dark">
          <div className={`max-w-xl mx-auto space-y-12 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            
            {/* Header */}
            <div className="space-y-6">
              <div className="inline-block px-4 py-1 rounded-full bg-gold-400/10 border border-gold-400/20 mb-2">
                 <span className="text-gold-400 text-[10px] uppercase tracking-widest font-bold">Get in Touch</span>
              </div>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white leading-tight">
                Begin Your <br />
                <span className="text-gold-400 italic">Costa del Sol Journey</span> Today.
              </h2>
              <p className="font-sans font-light text-gray-300 text-lg leading-relaxed">
                Whether you're relocating, investing, or searching for your dream vacation home, we're here to guide you from the first conversation to the moment you open the door.
              </p>
            </div>

            {/* Contact Details */}
            <div className="flex flex-col md:flex-row gap-6 md:gap-12 py-8 border-t border-b border-white/5">
              <div className="flex items-center gap-4 group cursor-pointer p-4 rounded-2xl hover:bg-white/5 transition-colors">
                <div className="p-3 rounded-full bg-white/5 text-gold-400 group-hover:bg-gold-400 group-hover:text-brand-dark transition-all">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-gray-500 mb-1">Call Us</p>
                  <p className="font-serif text-xl text-white">+34 613 578 416</p>
                </div>
              </div>

              <div className="flex items-center gap-4 group cursor-pointer p-4 rounded-2xl hover:bg-white/5 transition-colors">
                <div className="p-3 rounded-full bg-white/5 text-gold-400 group-hover:bg-gold-400 group-hover:text-brand-dark transition-all">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-gray-500 mb-1">Email Us</p>
                  <p className="font-serif text-xl text-white">info@delsolprimehomes.com</p>
                </div>
              </div>
            </div>

            {/* Form */}
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs uppercase tracking-widest text-gold-400 ml-4">Name</label>
                  <input 
                    type="text" 
                    id="name"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-gold-400/50 focus:bg-white/10 transition-all font-serif text-lg placeholder-white/20"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs uppercase tracking-widest text-gold-400 ml-4">Email</label>
                  <input 
                    type="email" 
                    id="email"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-gold-400/50 focus:bg-white/10 transition-all font-serif text-lg placeholder-white/20"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-xs uppercase tracking-widest text-gold-400 ml-4">Phone</label>
                  <input 
                    type="tel" 
                    id="phone"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-gold-400/50 focus:bg-white/10 transition-all font-serif text-lg placeholder-white/20"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="subject" className="text-xs uppercase tracking-widest text-gold-400 ml-4">Interest</label>
                  <div className="relative">
                    <select 
                        id="subject"
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-gold-400/50 focus:bg-white/10 transition-all font-serif text-lg appearance-none cursor-pointer [&>option]:bg-brand-dark"
                    >
                        <option>Buying Property</option>
                        <option>Selling Property</option>
                        <option>General Inquiry</option>
                    </select>
                    <div className="absolute right-6 top-1/2 transform -translate-y-1/2 pointer-events-none">
                        <ArrowRight size={16} className="text-gray-400 rotate-90" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-xs uppercase tracking-widest text-gold-400 ml-4">Message</label>
                <textarea 
                  id="message"
                  rows={4}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-gold-400/50 focus:bg-white/10 transition-all font-serif text-lg placeholder-white/20 resize-none"
                  placeholder="Tell us about your dream home..."
                ></textarea>
              </div>

              <div className="pt-4">
                <Button variant="primary" className="w-full md:w-auto min-w-[200px] flex items-center justify-center gap-2 shadow-lg hover:shadow-glow-lg">
                  Send Message <ArrowRight size={16} />
                </Button>
              </div>
            </form>
          </div>
        </div>

        {/* Right: Image Side */}
        <div className="w-full lg:w-1/2 relative min-h-[50vh] lg:min-h-screen overflow-hidden">
          <div className="absolute inset-0 bg-brand-dark/20 z-10 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-transparent to-transparent z-10 pointer-events-none lg:block hidden" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent z-10 pointer-events-none lg:hidden block" />
          
          <img 
            src="https://images.unsplash.com/photo-1536514072410-50c9a871096f?q=80&w=2670&auto=format&fit=crop" 
            alt="Mediterranean Sunset" 
            className="w-full h-full object-cover transform scale-105 hover:scale-100 transition-transform duration-[30s]"
          />

          {/* Quote Overlay on Image */}
          <div className="absolute bottom-12 right-12 z-20 hidden lg:block text-right">
             <div className="glass-panel p-8 rounded-3xl rounded-br-none backdrop-blur-xl border border-white/10 max-w-md ml-auto">
                <p className="font-serif text-3xl text-white italic drop-shadow-lg">
                "The sea, once it casts its spell, holds one in its net of wonder forever."
                </p>
                <div className="flex items-center justify-end gap-3 mt-4">
                    <div className="h-[1px] w-12 bg-gold-400"></div>
                    <p className="text-gold-400 text-[10px] uppercase tracking-widest font-bold">Jacques Yves Cousteau</p>
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* Footer / Copyright */}
      <footer className="w-full py-10 border-t border-white/5 bg-brand-dark relative z-20">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-gray-500 text-xs uppercase tracking-widest font-medium">
            © {new Date().getFullYear()} Del Sol Prime Homes. All rights reserved.
          </div>
          
          <div className="flex items-center gap-4">
            {[Instagram, Facebook, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-gold-400 hover:text-brand-dark transition-all duration-300">
                    <Icon size={16} />
                </a>
            ))}
          </div>

          <div className="flex items-center gap-8 text-[10px] uppercase tracking-widest text-gray-500 font-bold">
            <a href="#" className="hover:text-gold-400 transition-colors">Privacy</a>
            <a href="#" className="hover:text-gold-400 transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </section>
  );
};