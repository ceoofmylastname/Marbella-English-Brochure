import React, { useEffect, useRef, useState } from 'react';
import { Scale, FileText, Key, Building2 } from 'lucide-react';

export const BuyingGuide: React.FC = () => {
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
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  const steps = [
    {
      number: "01",
      title: "Reservation",
      desc: "Secures the property temporarily. The reservation fee is usually €6,000 - €10,000.",
      icon: <Key size={24} />
    },
    {
      number: "02",
      title: "Private Contract",
      desc: "A binding contract defining timelines and specs. Approx 30% payment.",
      icon: <FileText size={24} />
    },
    {
      number: "03",
      title: "Staged Payments",
      desc: "Payments made during construction. All off-plan payments are bank guaranteed.",
      icon: <Building2 size={24} />
    },
    {
      number: "04",
      title: "Completion",
      desc: "Signing of title deeds at the Notary. Keys in hand and final payment.",
      icon: <Scale size={24} />
    }
  ];

  return (
    <section 
      id="process" 
      ref={sectionRef}
      className="py-32 bg-brand-dark relative border-t border-white/5 overflow-hidden"
    >
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-gold-500/5 blur-[120px] rounded-full mix-blend-screen"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className={`mb-24 flex flex-col md:flex-row justify-between items-end gap-8 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="max-w-2xl">
            <span className="px-4 py-1 rounded-full bg-gold-400/10 border border-gold-400/20 text-gold-400 text-[10px] uppercase tracking-[0.2em] font-bold block mb-6 w-fit">
              The Buying Journey
            </span>
            <h2 className="font-serif text-4xl md:text-6xl text-white leading-tight">
              A Transparent & <br />
              <span className="text-gold-400 italic">Secure Process.</span>
            </h2>
          </div>
          <div className="max-w-sm text-gray-400 font-sans font-light text-sm leading-relaxed glass-panel p-6 rounded-2xl border-l-2 border-l-gold-400/50">
            We guide you through every legal and financial step, ensuring a smooth transition to your new life in Spain.
          </div>
        </div>

        {/* Timeline Steps */}
        <div className="relative mb-24">
            {/* Connecting Line (Desktop) */}
            <div className={`hidden lg:block absolute top-24 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold-500/30 to-transparent transition-all duration-1000 delay-500 ${isVisible ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'}`}></div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, idx) => (
                <div 
                key={idx} 
                className={`group relative p-8 rounded-[2rem] bg-white/[0.02] border border-white/5 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:bg-white/[0.04] hover:border-gold-400/20 hover:shadow-glow ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}
                style={{ transitionDelay: `${idx * 150}ms` }}
                >
                {/* Shine Gradient overlay on hover */}
                <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-white/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-gold-400/10 to-transparent border border-white/5 flex items-center justify-center text-gold-400 mb-8 group-hover:scale-110 group-hover:bg-gold-400 group-hover:text-brand-dark transition-all duration-300 shadow-lg">
                    {step.icon}
                </div>
                
                <div className="absolute top-6 right-8 text-7xl font-serif text-white/[0.02] font-bold select-none group-hover:text-white/[0.05] transition-colors">
                    {step.number}
                </div>
                
                <h3 className="text-xl font-serif text-white mb-4 group-hover:text-gold-200 transition-colors">{step.title}</h3>
                <p className="text-sm text-gray-400 font-light leading-relaxed group-hover:text-gray-300 transition-colors">
                    {step.desc}
                </p>
                </div>
            ))}
            </div>
        </div>

        {/* Legal & Safety Section */}
        <div className={`glass-panel p-8 md:p-12 rounded-[2.5rem] transition-all duration-1000 delay-500 ease-out border border-gold-500/10 relative overflow-hidden group ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
          <div className="absolute -right-20 -top-20 w-80 h-80 bg-gold-500/10 rounded-full blur-[80px] group-hover:bg-gold-500/20 transition-all duration-700"></div>
          
          <div className="flex flex-col md:flex-row gap-12 items-start relative z-10">
             <div className="md:w-1/3">
               <h3 className="font-serif text-3xl text-white mb-4">Legal & Safety</h3>
               <div className="inline-block px-4 py-2 rounded-full bg-gold-500/10 border border-gold-500/20">
                 <p className="text-gold-400 text-[10px] uppercase tracking-widest font-bold flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse"></span>
                    Partner: Mael Abogados
                 </p>
               </div>
             </div>
             
             <div className="md:w-2/3 grid md:grid-cols-2 gap-10">
               <div className="space-y-4">
                 <h4 className="text-white font-serif text-xl border-b border-white/10 pb-2">Independent Checks</h4>
                 <p className="text-gray-400 text-sm font-light leading-relaxed">
                   Buying is 100% safe with independent legal checks. Our partners review all contracts, licences, and ensure your deposit is protected.
                 </p>
               </div>
               <div className="space-y-4">
                 <h4 className="text-white font-serif text-xl border-b border-white/10 pb-2">Bank Guarantees</h4>
                 <p className="text-gray-400 text-sm font-light leading-relaxed">
                   Required by law, bank guarantees protect all off-plan payments. We ensure these are in place before you sign.
                 </p>
               </div>
             </div>
          </div>
        </div>

      </div>
    </section>
  );
};