'use client';
import Image from 'next/image';
import { Coffee, Zap, Moon, GitMerge, TerminalSquare, BugOff } from 'lucide-react';
import { useRef, useEffect } from 'react';

/* ==========================================================================
   MENU DATA CONFIGURATION
   Easily customize the menu items, prices, and media here.
   ========================================================================== */
const MENU_ITEMS = [
  { 
    id: 1, 
    title: 'The Async Await', 
    desc: 'A slow-drip cold brew that takes 12 hours to resolve. Worth the wait. No unhandled rejections.', 
    price: '$5.00', 
    tag: 'const brew = await drip()', 
    icon: <Coffee color="var(--accent-orange)" />, 
    media: '/3ccca526b48445aee97a9aa0a57ab0a4_720w_t3.mp4' 
  },
  { 
    id: 2, 
    title: 'Stack Overflow Espresso', 
    desc: 'A double shot of panic-driven development. Guaranteed to help you close 42 browser tabs.', 
    price: '$3.50', 
    tag: 'import { panic }', 
    icon: <Zap color="var(--accent-orange)" />, 
    media: '/547243cfc1e100ef7838f1ab4272b904.mp4' 
  },
  { 
    id: 3, 
    title: 'Dark Mode Decaf', 
    desc: 'For when it\'s 3 AM, the bugs are gone, and you just want to sleep(28800).', 
    price: '$4.00', 
    tag: '// no-op', 
    icon: <Moon color="var(--accent-orange)" />, 
    media: '/75a736480235989842c8a1fd9b20f6a1.mp4' 
  },
  { 
    id: 4, 
    title: 'Merge Conflict Macchiato', 
    desc: 'Two contrasting roasts forced into the same cup. You\'ll have to resolve the flavor yourself.', 
    price: '$4.50', 
    tag: 'git merge --squash', 
    icon: <GitMerge color="var(--accent-orange)" />,
    media: '/bdbf34a63a8c534f6f4a400a80995bc6_t5.mp4'
  },
  { 
    id: 5, 
    title: 'Terminal Tea', 
    desc: 'A soothing matcha blend for when the console logs are just too red.', 
    price: '$4.00', 
    tag: 'clear()', 
    icon: <TerminalSquare color="var(--accent-orange)" />,
    media: '/pouring.mp4'
  },
  { 
    id: 6, 
    title: 'Bug-Free Flat White', 
    desc: 'Smooth, predictable, and perfectly typed. Passes all unit tests on the first sip.', 
    price: '$4.75', 
    tag: 'expect(coffee).toBe(hot)', 
    icon: <BugOff color="var(--accent-orange)" />,
    media: '/WorkingMin.mp4'
  },
];

/* ==========================================================================
   EXPANDABLE CARD COMPONENT - Optimized with CSS
   ========================================================================== */
const ExpandableCard = ({ item }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.75;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            videoRef.current?.play().catch(() => {});
          } else {
            videoRef.current?.pause();
          }
        });
      },
      { threshold: 0.1 }
    );

    if (videoRef.current) {
      observer.observe(videoRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="w-full group">
      <div className="relative w-full rounded-[2rem] bg-[#1a1a1a] cursor-pointer flex flex-col border border-white/5 hover:border-white/10 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_-10px_rgba(255,123,0,0.15)]">
        {/* Media Container */}
        <div className="relative w-full h-[350px] p-3 z-10 bg-white/5 rounded-[2rem]">
          <div className="relative w-full h-full rounded-3xl overflow-hidden flex items-center justify-center bg-[#111]">
            {item.media && item.media.endsWith('.mp4') ? (
              <video 
                ref={videoRef}
                src={item.media} 
                loop 
                muted 
                playsInline 
                preload="metadata"
                className="w-full h-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105 will-change-transform" 
              />
            ) : item.media ? (
              <div className="w-full h-full relative transition-transform duration-700 group-hover:scale-105 will-change-transform">
                <Image src={item.media} alt={item.title} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover opacity-80" referrerPolicy="no-referrer" />
              </div>
            ) : (
              <div className="w-24 h-24 rounded-2xl flex items-center justify-center bg-[var(--coffee-main)] shadow-inner transition-transform duration-500 group-hover:scale-105 group-hover:rotate-2 will-change-transform">
                {item.icon}
              </div>
            )}
            {/* Subtle overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-transparent to-transparent opacity-60" />
          </div>
          
          {/* The '+' Button */}
          <div className="absolute bottom-6 right-6 w-12 h-12 bg-black rounded-full flex items-center justify-center text-white shadow-[0_0_15px_rgba(0,0,0,0.5)] border border-white/10 transition-all duration-300 group-hover:opacity-0 group-hover:scale-75 group-hover:rotate-90">
            <span className="text-3xl leading-none font-light mb-1">+</span>
          </div>
        </div>

        {/* Expandable Content Panel - CSS Transitions */}
        <div className="w-full text-white rounded-b-[2rem] flex flex-col overflow-hidden max-h-0 opacity-0 transition-all duration-500 ease-in-out group-hover:max-h-[300px] group-hover:opacity-100">
          <div className="p-6 pt-4 flex flex-col gap-3">
            <div className="flex items-center gap-3 mb-1">
              <div className="p-2 bg-white/5 rounded-xl border border-white/5">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold">{item.title}</h3>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              {item.desc}
            </p>
            <div className="flex justify-between items-center mt-2 pt-4 border-t border-white/10">
              <span className="font-mono font-bold text-[var(--accent-orange)]">{item.price}</span>
              <span className="font-mono text-xs text-gray-500 bg-white/5 px-2 py-1 rounded border border-white/5">{item.tag}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ==========================================================================
   MAIN MENU SECTION
   ========================================================================== */
export default function Menu() {
  return (
    <section id="menu" className="py-24 relative" style={{ background: 'var(--bg-dark)' }}>
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--accent-orange)] opacity-[0.02] blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">API <span style={{ color: 'var(--accent-orange)' }}>Endpoints</span></h2>
          <p className="mono text-[var(--text-muted)]">GET /api/v1/coffee --header &quot;Authorization: Bearer Caffeine&quot;</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MENU_ITEMS.map((item, idx) => (
            <div
              key={item.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${idx * 0.1}s`, animationFillMode: 'both' }}
            >
              <ExpandableCard item={item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
