'use client';
import { useRef, useEffect } from 'react';
import { Database, Server, ShieldCheck, Code2, Cpu, Wifi, Lock, Terminal, Github, Figma, Slack, Trello } from 'lucide-react';

/* ==========================================================================
   PHILOSOPHY DATA CONFIGURATION
   Customize the features, text, and video assets here.
   ========================================================================== */
const PHILOSOPHY_CONTENT = {
  headline: {
    prefix: "Engineered for",
    highlight: "Flow State."
  },
  description: "We treat coffee brewing exactly like compiling a production build. Strict typing on our bean selection, zero-downtime espresso machines, and a garbage collector that actually cleans the tables.",
  video: {
    src: "/WorkingMin.mp4",
    title: "Micro-Services at Work",
    subtitle: "Our dedicated background workers processing your brew with precision."
  },
  features: [
    { icon: <Database size={32} />, title: "Cached Beans", desc: "Roasted locally, served instantly.", video: "/99e4a592abafdc4fac5a2e7d1bb698a5_720w.mp4" },
    { icon: <Server size={32} />, title: "Load Balanced", desc: "Multiple baristas to handle high traffic.", video: "/898b452729faca283e63774a676a7f07.mp4" },
    { icon: <ShieldCheck size={32} />, title: "Type Safe", desc: "You get exactly what you ordered.", video: "/3ccca526b48445aee97a9aa0a57ab0a4_720w_t3.mp4" },
    { icon: <Code2 size={32} />, title: "Clean Code", desc: "No artificial syrups or spaghetti logic.", video: "/547243cfc1e100ef7838f1ab4272b904.mp4" },
    { icon: <Cpu size={32} />, title: "Multi-Threaded", desc: "Concurrent brewing for zero blocking.", video: "/75a736480235989842c8a1fd9b20f6a1.mp4" },
    { icon: <Wifi size={32} />, title: "Low Latency", desc: "From bean to cup in < 10ms.", video: "/bdbf34a63a8c534f6f4a400a80995bc6_t5.mp4" },
    { icon: <Lock size={32} />, title: "Secure Sips", desc: "End-to-end encrypted coffee delivery.", video: "/pouring.mp4" },
    { icon: <Terminal size={32} />, title: "CLI Ordering", desc: "Order via terminal. GUI is for decaf.", video: "/WorkingMin.mp4" }
  ]
};

export default function Philosophy() {
  const containerRef = useRef(null);

  useEffect(() => {
    // Intersection Observer to pause/play videos only when in viewport
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const videos = entry.target.querySelectorAll('video');
          if (entry.isIntersecting) {
            videos.forEach(v => v.play().catch(() => {}));
          } else {
            videos.forEach(v => v.pause());
          }
        });
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={containerRef} className="py-24 relative overflow-hidden bg-[var(--bg-dark)]">
      
      {/* Social Proof Banner - Optimized CSS Animation */}
      <div className="w-full border-y border-white/5 bg-black/20 backdrop-blur-sm py-8 mb-24 overflow-hidden flex">
        <div 
          className="flex gap-16 items-center whitespace-nowrap px-8 animate-[carouselRotate_20s_linear_infinite]"
          style={{ animationName: 'marquee', animationDuration: '20s', animationTimingFunction: 'linear', animationIterationCount: 'infinite' }}
        >
          <style>{`
            @keyframes marquee {
              0% { transform: translateX(0%); }
              100% { transform: translateX(-50%); }
            }
          `}</style>
          {/* Duplicate items for seamless loop */}
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex gap-16 items-center">
              <span className="text-sm font-bold text-gray-500 uppercase tracking-widest mr-8">Trusted by teams at</span>
              <div className="flex items-center gap-2 text-gray-400"><Github size={24}/> <span className="font-bold text-lg">GitHub</span></div>
              <div className="flex items-center gap-2 text-gray-400"><Figma size={24}/> <span className="font-bold text-lg">Figma</span></div>
              <div className="flex items-center gap-2 text-gray-400"><Slack size={24}/> <span className="font-bold text-lg">Slack</span></div>
              <div className="flex items-center gap-2 text-gray-400"><Trello size={24}/> <span className="font-bold text-lg">Trello</span></div>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="mb-16 text-center animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
            {PHILOSOPHY_CONTENT.headline.prefix} <span className="text-[var(--accent-orange)]">{PHILOSOPHY_CONTENT.headline.highlight}</span>
          </h2>
          <p className="text-lg text-[var(--text-muted)] max-w-3xl mx-auto leading-relaxed">
            {PHILOSOPHY_CONTENT.description}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Video Section */}
          <div className="relative rounded-2xl overflow-hidden glass-panel border border-[var(--glass-border)] shadow-2xl h-[500px]">
            <video 
              src={PHILOSOPHY_CONTENT.video.src} 
              loop muted playsInline preload="metadata"
              className="w-full h-full object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-dark)] via-transparent to-transparent opacity-80" />
            <div className="absolute bottom-8 left-8 right-8">
              <h4 className="text-2xl font-bold text-white mb-2">{PHILOSOPHY_CONTENT.video.title}</h4>
              <p className="text-sm text-[var(--text-muted)]">{PHILOSOPHY_CONTENT.video.subtitle}</p>
            </div>
          </div>

          {/* 3D Rotating Carousel Section - Optimized with CSS */}
          <div className="relative w-full h-[500px] flex items-center justify-center overflow-hidden">
            {/* Tilted Container for 3D perspective */}
            <div style={{ transformStyle: 'preserve-3d', transform: 'rotateX(-10deg) rotateZ(5deg) scale(0.8)' }}>
              {/* Rotating Cylinder - CSS Animation */}
              <div
                className="relative w-[220px] h-[300px] animate-carousel"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {PHILOSOPHY_CONTENT.features.map((item, i) => {
                  const angle = (i / PHILOSOPHY_CONTENT.features.length) * 360;
                  const floatClass = i % 2 === 0 ? 'animate-float-even' : 'animate-float-odd';
                  return (
                    <div
                      key={i}
                      className="absolute top-0 left-0 w-full h-full"
                      style={{
                        transform: `rotateY(${angle}deg) translateZ(300px)`,
                        transformStyle: 'preserve-3d'
                      }}
                    >
                      {/* Floating Card - CSS Animation */}
                      <div
                        className={`w-full h-full bg-gradient-to-b from-[#222] to-[#0a0a0a] border border-white/10 rounded-[1.5rem] p-6 flex flex-col items-center justify-center text-center shadow-xl backdrop-blur-sm relative overflow-hidden group ${floatClass}`}
                        style={{ backfaceVisibility: 'visible' }}
                      >
                        {/* Background Video */}
                        {item.video && (
                          <div className="absolute inset-0 z-0 opacity-30 group-hover:opacity-60 transition-opacity duration-500">
                            <video 
                              src={item.video} 
                              loop 
                              muted 
                              playsInline 
                              preload="metadata"
                              className="w-full h-full object-cover" 
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/40 to-transparent" />
                          </div>
                        )}

                        <div className="relative z-10 flex flex-col items-center">
                          <div className="w-16 h-16 rounded-full bg-black/50 flex items-center justify-center mb-4 border border-white/5 text-[var(--accent-orange)] shadow-inner">
                            {item.icon}
                          </div>
                          <h4 className="font-bold text-xl text-white mb-2">{item.title}</h4>
                          <p className="text-xs text-gray-300 leading-relaxed">{item.desc}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            {/* Gradient overlays */}
            <div className="absolute inset-y-0 left-0 w-[20%] bg-gradient-to-r from-[var(--bg-dark)] to-transparent pointer-events-none z-10" />
            <div className="absolute inset-y-0 right-0 w-[20%] bg-gradient-to-l from-[var(--bg-dark)] to-transparent pointer-events-none z-10" />
          </div>

        </div>
      </div>
    </section>
  );
}
