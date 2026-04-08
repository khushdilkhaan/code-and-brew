'use client';
import { useEffect, useState } from 'react';
import { Terminal } from 'lucide-react';

export default function Loader() {
  const [isLoading, setIsLoading] = useState(true);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsExiting(true);
      setTimeout(() => setIsLoading(false), 800); // Wait for exit animation
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  if (!isLoading) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[var(--bg-dark)] transition-all duration-800 ease-[cubic-bezier(0.25,1,0.5,1)] ${isExiting ? 'opacity-0 -translate-y-[50px]' : 'opacity-100 translate-y-0'}`}
    >
      <div className="mb-6 animate-[pulseSlow_1.5s_ease-in-out_infinite]">
        <Terminal size={48} color="var(--accent-orange)" />
      </div>
      <div className="flex flex-col items-center gap-2">
        <div className="font-mono text-sm text-[var(--accent-orange)]">Initializing Workspace...</div>
        <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-[var(--accent-orange)] animate-[progress_1.5s_ease-in-out_forwards]"
          />
        </div>
      </div>
    </div>
  );
}
