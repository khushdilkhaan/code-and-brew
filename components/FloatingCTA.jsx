'use client';
import { Coffee, ArrowRight, Zap } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function FloatingCTA() {
  const [ctaState, setCtaState] = useState({ text: 'Explore the Space', icon: Coffee });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show button after initial delay
    const timer = setTimeout(() => setIsVisible(true), 2000);

    // Throttled scroll listener
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          const maxScroll = document.body.scrollHeight - window.innerHeight;
          const progress = scrollY / maxScroll;

          if (progress < 0.3) {
            setCtaState({ text: 'Explore the Space', icon: Coffee });
          } else if (progress < 0.7) {
            setCtaState({ text: 'See Availability', icon: Zap });
          } else {
            setCtaState({ text: 'Book Your Seat Now', icon: ArrowRight });
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const Icon = ctaState.icon;

  return (
    <div className={`fixed bottom-6 left-6 md:bottom-8 md:left-8 z-50 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
      <button
        className="bg-[var(--accent-orange)] text-black font-bold py-2 px-4 md:py-3 md:px-5 rounded-full shadow-[0_10px_20px_rgba(0,0,0,0.5)] flex items-center gap-2 group overflow-hidden relative transition-transform duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,123,0,0.5)] active:scale-95"
      >
        {/* Shine effect - CSS Animated */}
        <div 
          className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12 animate-[shine_5s_ease-in-out_infinite]"
        />
        
        <div className="flex items-center gap-2 relative z-10">
          <Icon size={16} className="group-hover:rotate-12 transition-transform duration-300" />
          <span className="text-xs md:text-sm whitespace-nowrap transition-opacity duration-300">{ctaState.text}</span>
        </div>
      </button>
    </div>
  );
}
