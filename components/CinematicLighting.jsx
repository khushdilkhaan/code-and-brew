'use client';
import { useEffect, useRef } from 'react';

export default function CinematicLighting() {
  const lightRef = useRef(null);

  useEffect(() => {
    let ticking = false;
    
    const handleMouseMove = (e) => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (lightRef.current) {
            lightRef.current.style.setProperty('--mouse-x', `${e.clientX}px`);
            lightRef.current.style.setProperty('--mouse-y', `${e.clientY}px`);
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    
    // Initialize to center of screen
    if (lightRef.current) {
      lightRef.current.style.setProperty('--mouse-x', `${window.innerWidth / 2}px`);
      lightRef.current.style.setProperty('--mouse-y', `${window.innerHeight / 2}px`);
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      {/* Subtle Spotlight tracking the cursor */}
      <div
        ref={lightRef}
        className="pointer-events-none fixed inset-0 z-30 mix-blend-screen transition-[background] duration-500 ease-out"
        style={{
          background: 'radial-gradient(800px circle at var(--mouse-x, 50vw) var(--mouse-y, 50vh), rgba(255,123,0,0.04), transparent 80%)'
        }}
      />
      {/* Edge Vignette to focus attention to the center */}
      <div className="pointer-events-none fixed inset-0 z-20 shadow-[inset_0_0_150px_rgba(0,0,0,0.9)]" />
    </>
  );
}
