'use client';
import { useRef, useEffect } from 'react';

export default function Magnetic({ children, className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let ticking = false;

    const handleMouseMove = (e) => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const { clientX, clientY } = e;
          const { height, width, left, top } = element.getBoundingClientRect();
          const middleX = clientX - (left + width / 2);
          const middleY = clientY - (top + height / 2);
          
          element.style.setProperty('--mag-x', `${middleX * 0.3}px`);
          element.style.setProperty('--mag-y', `${middleY * 0.3}px`);
          
          ticking = false;
        });
        ticking = true;
      }
    };

    const handleMouseLeave = () => {
      window.requestAnimationFrame(() => {
        element.style.setProperty('--mag-x', '0px');
        element.style.setProperty('--mag-y', '0px');
      });
    };

    element.addEventListener('mousemove', handleMouseMove, { passive: true });
    element.addEventListener('mouseleave', handleMouseLeave, { passive: true });

    return () => {
      element.removeEventListener('mousemove', handleMouseMove);
      element.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div
      className={className}
      style={{ 
        position: 'relative', 
        transform: 'translate(var(--mag-x, 0px), var(--mag-y, 0px))',
        transition: 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
      }}
      ref={ref}
    >
      {children}
    </div>
  );
}
