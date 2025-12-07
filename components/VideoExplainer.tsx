import React, { useRef, useState, useEffect } from 'react';
import { Play, Pause } from 'lucide-react';

export const VideoExplainer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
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

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <section 
      ref={sectionRef}
      className="relative py-24 bg-brand-dark -mt-10 pb-32"
    >
      <div className="container mx-auto px-6">
        
        {/* Header Text */}
        <div className={`text-center mb-16 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="px-4 py-1 rounded-full bg-gold-400/10 border border-gold-400/20 text-gold-400 text-[10px] uppercase tracking-[0.2em] font-bold">
            Experience the Lifestyle
          </span>
          <h2 className="mt-6 font-serif text-4xl md:text-5xl text-white">
            A Glimpse into <span className="italic text-gold-400">Paradise.</span>
          </h2>
        </div>

        {/* Video Container */}
        <div 
          className={`relative max-w-5xl mx-auto rounded-[2.5rem] overflow-hidden shadow-glow-lg border border-white/10 group transition-all duration-1000 delay-200 ease-out ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
        >
          <video
            ref={videoRef}
            className="w-full aspect-video object-cover"
            src="https://storage.googleapis.com/msgsndr/281Nzx90nVL8424QY4Af/media/692660d41dd8c978be81f754.mp4"
            poster="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2500&auto=format&fit=crop"
            playsInline
            controls={isPlaying}
            onPause={() => setIsPlaying(false)}
            onPlay={() => setIsPlaying(true)}
          />

          {/* Custom Overlay (Visible when paused) */}
          {!isPlaying && (
            <div 
              className="absolute inset-0 flex items-center justify-center bg-black/30 backdrop-blur-[2px] cursor-pointer transition-all duration-500 group-hover:bg-black/20"
              onClick={togglePlay}
            >
              {/* Pulse Animation Rings */}
              <div className="absolute w-24 h-24 bg-gold-400/20 rounded-full animate-ping"></div>
              <div className="absolute w-32 h-32 bg-gold-400/10 rounded-full animate-ping delay-150"></div>
              
              {/* Glass Play Button */}
              <div className="relative w-24 h-24 rounded-full glass-panel flex items-center justify-center border border-white/20 group-hover:scale-110 transition-transform duration-300 shadow-2xl">
                <Play className="w-8 h-8 text-white fill-white ml-1" />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};