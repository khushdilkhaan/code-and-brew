'use client';
import { useState, useEffect } from 'react';
import { Terminal, ChevronRight } from 'lucide-react';
import Magnetic from './Magnetic';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-300 h-20 flex items-center animate-fade-in-up ${
        isScrolled 
          ? 'bg-[#141414]/80 backdrop-blur-md border-b border-white/5' 
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center w-full">
        <Magnetic>
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="w-8 h-8 rounded bg-[var(--accent-orange)] flex items-center justify-center text-black">
              <Terminal size={18} strokeWidth={2.5} />
            </div>
            <span className="font-bold text-lg tracking-tight">Code<span className="text-[var(--accent-orange)]">&</span>Brew</span>
          </div>
        </Magnetic>
        
        <div className="hidden md:flex gap-8 items-center text-sm font-medium text-gray-400">
          <Magnetic>
            <a href="#status" className="hover:text-white transition-colors block p-2">Live Status</a>
          </Magnetic>
          <Magnetic>
            <a href="#pricing" className="hover:text-white transition-colors block p-2">Access Tokens</a>
          </Magnetic>
          <Magnetic>
            <a href="#waitlist" className="hover:text-white transition-colors block p-2">Waitlist</a>
          </Magnetic>
        </div>

        <div className="flex items-center gap-4">
          <button className="text-sm font-medium text-gray-300 hover:text-white transition-colors hidden sm:block">
            Sign In
          </button>
          <Magnetic>
            <a 
              href="#waitlist"
              className="flex items-center gap-1 bg-white/10 border border-white/10 text-white text-sm font-medium px-4 py-2 rounded-lg transition-all duration-300 hover:bg-white/20 hover:scale-105 active:scale-95"
            >
              Dashboard <ChevronRight size={14} />
            </a>
          </Magnetic>
        </div>
      </div>
    </nav>
  );
}
