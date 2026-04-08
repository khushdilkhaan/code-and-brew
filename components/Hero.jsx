'use client';
import Image from 'next/image';
import Magnetic from './Magnetic';
import { useEffect, useState } from 'react';

/* ==========================================================================
   HERO CONFIGURATION
   Customize the main headline, subheadline, and call-to-action buttons here.
   ========================================================================== */
const HERO_CONTENT = {
  badgeText: "System initializing...", // Default before time-based greeting
  headline: {
    line1: "Where Code Meets",
    line2: "Caffeine."
  },
  codeSnippet: {
    keyword: "const",
    variable: "fuel",
    value: "await brewCoffee();"
  },
  typewriterText: "Fuel your ideas. One cup at a time.",
  primaryCTA: {
    text: "Explore Menu",
    link: "#menu",
    subtext: "No credit card required."
  },
  secondaryCTA: {
    text: "The Code Lab",
    link: "#lab",
    subtext: "Takes 10 seconds."
  }
};

const TypewriterText = ({ text, delay = 0 }) => {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    let i = 0;
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        setDisplayedText(text.substring(0, i + 1));
        i++;
        if (i >= text.length) clearInterval(interval);
      }, 50);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timer);
  }, [text, delay]);

  return <span>{displayedText}<span className="animate-pulse">_</span></span>;
};

export default function Hero() {
  const [greeting, setGreeting] = useState(HERO_CONTENT.badgeText);

  useEffect(() => {
    const timer = setTimeout(() => {
      const hour = new Date().getHours();
      const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      
      if (hour < 12) setGreeting(`[${timeStr}] Local time detected. Initiating Morning Grind protocol.`);
      else if (hour < 18) setGreeting(`[${timeStr}] Local time detected. Initiating Afternoon Sprint protocol.`);
      else setGreeting(`[${timeStr}] Local time detected. Initiating Late Night Coding protocol.`);
    }, 1500); // Delay to show the "System initializing..." state
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="min-h-[90vh] flex items-center relative overflow-hidden pt-24 pb-12">
      {/* Spicy Tech Background - Optimized */}
      <div className="absolute inset-0 z-0 bg-[var(--bg-dark)] overflow-hidden">
        {/* Background Video */}
        <video 
          src="/75a736480235989842c8a1fd9b20f6a1.mp4" 
          autoPlay loop muted playsInline preload="metadata"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        {/* Optimized Orbs - Removed mix-blend-screen and extreme blur for performance */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[var(--accent-orange)] rounded-full opacity-10 blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-[var(--coffee-light)] rounded-full opacity-10 blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />

        {/* Animated 3D Grid - Optimized */}
        <div className="absolute inset-0" style={{ perspective: '1000px' }}>
          <div 
            className="absolute inset-[-100%] opacity-20 animate-grid-flow"
            style={{
              backgroundImage: 'radial-gradient(circle at center, var(--coffee-main) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
              transform: 'rotateX(60deg)',
              transformOrigin: 'top center',
              willChange: 'transform'
            }}
          />
          {/* Gradient fade for the grid */}
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg-dark)] via-transparent to-[var(--bg-dark)]" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center text-center animate-fade-in-up">
        <div className="mb-4 text-[var(--accent-orange)] font-mono text-sm tracking-widest uppercase bg-black/40 px-4 py-1.5 rounded-full border border-[var(--accent-orange)]/30 backdrop-blur-md">
          {greeting}
        </div>

        <div className="mb-6 relative w-40 h-40 md:w-56 md:h-56">
          <Image 
            src="/b204ac4858adb567ca8553386588bf45-removebg-preview.png" 
            alt="Secret Coffee Society" 
            fill
            sizes="(max-width: 768px) 160px, 224px"
            className="object-contain drop-shadow-xl"
            referrerPolicy="no-referrer"
            priority
          />
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold leading-tight mb-6 tracking-tight">
          {HERO_CONTENT.headline.line1} <br className="hidden md:block" />
          <span className="text-mask-gradient">{HERO_CONTENT.headline.line2}</span>
        </h1>

        <div className="mono text-lg md:text-xl text-left text-[var(--text-muted)] max-w-2xl mb-10 bg-black/40 p-6 rounded-2xl border border-white/10 backdrop-blur-md shadow-2xl">
          <div><span className="text-[var(--accent-orange)]">{HERO_CONTENT.codeSnippet.keyword}</span> <span className="text-blue-400">{HERO_CONTENT.codeSnippet.variable}</span> = <span className="text-green-400">await</span> {HERO_CONTENT.codeSnippet.value}</div>
          <div className="text-gray-400 mt-2">
            <span className="text-gray-500">{`// `}</span>
            <TypewriterText text={HERO_CONTENT.typewriterText} delay={1000} />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-6">
          <div className="flex flex-col items-center gap-3">
            <Magnetic>
              <a 
                href={HERO_CONTENT.primaryCTA.link}
                className="btn justify-center shadow-lg text-lg px-8 py-4 w-full sm:w-auto transition-all duration-300 hover:scale-105 hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(255,123,0,0.4)] active:scale-95 active:translate-y-0"
              >
                {HERO_CONTENT.primaryCTA.text}
              </a>
            </Magnetic>
            <p className="text-xs text-gray-500 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
              {HERO_CONTENT.primaryCTA.subtext}
            </p>
          </div>
          <div className="flex flex-col items-center gap-3">
            <Magnetic>
              <a 
                href={HERO_CONTENT.secondaryCTA.link}
                className="btn btn-outline justify-center bg-black/20 backdrop-blur-md text-lg px-8 py-4 w-full sm:w-auto transition-all duration-300 hover:scale-105 hover:-translate-y-1 hover:bg-white/10 active:scale-95 active:translate-y-0"
              >
                {HERO_CONTENT.secondaryCTA.text}
              </a>
            </Magnetic>
            <p className="text-xs text-gray-500 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
              {HERO_CONTENT.secondaryCTA.subtext}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
