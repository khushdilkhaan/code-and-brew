'use client';
import { MapPin, Navigation } from 'lucide-react';
import Magnetic from './Magnetic';

export default function Location() {
  return (
    <section className="py-24 relative overflow-hidden bg-[var(--bg-dark)]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative w-full h-[600px] rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl group">
          
          {/* Mock Map Background (Using CSS pattern to simulate a stylized map grid) */}
          <div className="absolute inset-0 bg-[#111] transition-transform duration-1000 group-hover:scale-105">
            <div className="absolute inset-0 opacity-20" style={{
              backgroundImage: `
                linear-gradient(to right, #333 1px, transparent 1px),
                linear-gradient(to bottom, #333 1px, transparent 1px)
              `,
              backgroundSize: '50px 50px'
            }} />
            {/* Simulated "Streets" */}
            <div className="absolute top-1/3 left-0 w-full h-4 bg-[#222] rotate-[-5deg] transform origin-left" />
            <div className="absolute top-0 left-1/3 w-6 h-full bg-[#222] rotate-[15deg] transform origin-top" />
            
            {/* Map Pin */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 animate-float-even">
              <div className="relative">
                <MapPin size={48} className="text-[var(--accent-orange)] drop-shadow-[0_0_15px_rgba(255,123,0,0.8)]" />
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-1 bg-black/50 rounded-full blur-sm" />
              </div>
            </div>
          </div>

          {/* Glassmorphic Info Card */}
          <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 max-w-sm w-[calc(100%-4rem)] bg-black/60 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl animate-fade-in-up" style={{ animationDelay: '0.3s', animationFillMode: 'both' }}>
            <h3 className="text-2xl font-bold text-white mb-2">Code & Brew HQ</h3>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              127.0.0.1 Localhost Ave.<br />
              Tech District, Silicon Valley 94025
            </p>
            
            <div className="flex items-center gap-4 text-sm text-gray-300 mb-8">
              <div className="flex flex-col">
                <span className="font-mono text-[var(--accent-orange)]">Mon-Fri</span>
                <span>7:00 AM - 11:00 PM</span>
              </div>
              <div className="w-px h-8 bg-white/10" />
              <div className="flex flex-col">
                <span className="font-mono text-[var(--accent-orange)]">Sat-Sun</span>
                <span>8:00 AM - 10:00 PM</span>
              </div>
            </div>

            <Magnetic>
              <button className="w-full bg-white text-black font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 hover:bg-gray-200 hover:scale-105 active:scale-95">
                <Navigation size={18} />
                Get Directions
              </button>
            </Magnetic>
          </div>

        </div>
      </div>
    </section>
  );
}
