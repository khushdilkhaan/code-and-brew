'use client';
import { useEffect, useState } from 'react';

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          const maxScroll = document.body.scrollHeight - window.innerHeight;
          setProgress(maxScroll > 0 ? scrollY / maxScroll : 0);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Initial call to set progress if not at top
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 right-0 h-1 bg-[var(--accent-orange)] origin-left z-[100] shadow-[0_0_15px_rgba(255,123,0,0.8)] transition-transform duration-100 ease-out"
      style={{ transform: `scaleX(${progress})` }}
    />
  );
}
