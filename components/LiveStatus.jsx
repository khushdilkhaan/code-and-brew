'use client';
import { useEffect, useState, useRef } from 'react';
import { Wifi, Users, Zap, Activity, RefreshCw } from 'lucide-react';

export default function LiveStatus() {
  const [speed, setSpeed] = useState(920);
  const [seats, setSeats] = useState(12);
  const lastUpdateRef = useRef(0);
  const [timeAgo, setTimeAgo] = useState('just now');
  const [presence, setPresence] = useState({ show: false, msg: '' });
  const [insight, setInsight] = useState('Stable connection. Low latency detected.');
  const [isSyncing, setIsSyncing] = useState(false);
  const maxSeats = 30;

  // Boot Sequence & Organic Fluctuations - Optimized
  useEffect(() => {
    lastUpdateRef.current = Date.now();
    let isMounted = true;
    let speedTimer;
    let seatTimer;

    // 1. Organic Speed Fluctuation (Throttled)
    const startOrganicSpeed = () => {
      const updateSpeed = () => {
        if (!isMounted) return;
        setSpeed(prev => {
          // Drift between -15 and +20
          const drift = (Math.random() * 35) - 15;
          const newSpeed = Math.max(820, Math.min(990, prev + drift));
          
          if (newSpeed > 950) setInsight("Optimal for heavy Docker pulls & 4K streaming.");
          else if (newSpeed > 900) setInsight("Stable connection. Low latency detected.");
          else setInsight("Network stabilizing. Routing traffic...");
          
          return newSpeed;
        });
        setIsSyncing(true);
        setTimeout(() => { if (isMounted) setIsSyncing(false); }, 800);
        lastUpdateRef.current = Date.now();
        // Increased interval for better performance
        speedTimer = setTimeout(updateSpeed, 5000 + Math.random() * 5000);
      };
      speedTimer = setTimeout(updateSpeed, 2000);
    };

    // 2. Organic Seat Fluctuation (Throttled)
    const startOrganicSeats = () => {
      const updateSeats = () => {
        if (!isMounted) return;
        setSeats(prev => {
          // 50% chance someone books, 30% someone leaves, 20% no change
          const rand = Math.random();
          let change = 0;
          if (rand > 0.5) change = 1;
          else if (rand > 0.2) change = -1;
          
          if (change === 0) {
            seatTimer = setTimeout(updateSeats, 10000 + Math.random() * 10000);
            return prev;
          }
          
          const newSeats = Math.max(4, Math.min(maxSeats - 2, prev + change));
          
          if (newSeats !== prev) {
            setPresence({
              show: true,
              msg: change > 0 ? `1 seat just booked` : `1 seat opened up`
            });
            setTimeout(() => {
              if (isMounted) setPresence(p => ({ ...p, show: false }));
            }, 4000);
            setIsSyncing(true);
            setTimeout(() => { if (isMounted) setIsSyncing(false); }, 800);
            lastUpdateRef.current = Date.now();
          }
          return newSeats;
        });
        // Increased interval for better performance
        seatTimer = setTimeout(updateSeats, 15000 + Math.random() * 15000);
      };
      seatTimer = setTimeout(updateSeats, 5000);
    };

    startOrganicSpeed();
    startOrganicSeats();

    return () => {
      isMounted = false;
      clearTimeout(speedTimer);
      clearTimeout(seatTimer);
    };
  }, []);

  // Time Ago Formatter - Optimized (update less frequently)
  useEffect(() => {
    const interval = setInterval(() => {
      const diffSeconds = Math.floor((Date.now() - lastUpdateRef.current) / 1000);
      if (diffSeconds < 5) setTimeAgo('just now');
      else if (diffSeconds < 60) setTimeAgo(`${diffSeconds}s ago`);
      else setTimeAgo(`${Math.floor(diffSeconds / 60)}m ago`);
    }, 5000); // Check every 5 seconds instead of 1
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="status" className="py-12 border-y border-white/5 bg-black/40 backdrop-blur-xl relative z-20 -mt-6 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
      <div className="max-w-7xl mx-auto px-6 relative">
        
        {/* Presence Notification - CSS Animated */}
        {presence.show && (
          <div
            className="absolute -top-20 right-6 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full flex items-center gap-2 shadow-2xl z-50 animate-fade-in-up"
          >
            <Activity size={14} className="text-[var(--accent-orange)] animate-pulse" />
            <span className="text-sm text-white font-medium">{presence.msg}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-white/10">
          
          {/* WiFi Status */}
          <div className="flex flex-col items-center md:items-start p-6 group relative rounded-2xl transition-all duration-500 hover:bg-white/5 hover:shadow-[0_10px_40px_rgba(0,0,0,0.3)] hover:-translate-y-1 cursor-default">
            <div className="flex items-center gap-2 text-[var(--text-muted)] mb-2">
              <Wifi size={18} className="text-green-400 group-hover:scale-110 transition-transform" />
              <span className="text-sm font-mono uppercase tracking-wider">Live Network</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-extrabold text-white tabular-nums transition-all duration-500">{Math.round(speed)}</span>
              <span className="text-sm text-[var(--accent-orange)] font-mono">Mbps</span>
            </div>
            <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              Symmetrical Fiber. Ping: 2ms
            </p>
            
            {/* AI Insight Tooltip */}
            <div className="absolute -bottom-12 left-6 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 bg-black/80 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded text-xs font-mono text-gray-300 whitespace-nowrap pointer-events-none z-30 shadow-xl">
              <span className="text-[var(--accent-orange)] mr-2">AI Insight:</span>
              {insight}
            </div>
          </div>

          {/* Seat Availability */}
          <div className="flex flex-col items-center md:items-start p-6 group relative rounded-2xl transition-all duration-500 hover:bg-white/5 hover:shadow-[0_10px_40px_rgba(0,0,0,0.3)] hover:-translate-y-1 cursor-default">
            <div className="flex items-center gap-2 text-[var(--text-muted)] mb-2">
              <Users size={18} className="text-blue-400 group-hover:scale-110 transition-transform" />
              <span className="text-sm font-mono uppercase tracking-wider">Workspace Capacity</span>
            </div>
            <div className="flex items-baseline gap-2 w-full">
              <span className="text-4xl font-extrabold text-white tabular-nums transition-all duration-500">
                {seats}
              </span>
              <span className="text-sm text-gray-500 font-mono">/ {maxSeats} Available</span>
            </div>
            <div className="w-full h-1.5 bg-white/10 rounded-full mt-3 overflow-hidden relative">
              <div 
                className={`absolute top-0 left-0 h-full rounded-full transition-all duration-1000 ease-out ${seats <= 5 ? 'bg-red-500' : 'bg-blue-400'}`}
                style={{ width: `${(seats / maxSeats) * 100}%` }}
              />
            </div>
            {seats <= 5 && (
              <div className="absolute -bottom-10 left-6 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 bg-red-900/80 backdrop-blur-md border border-red-500/30 px-3 py-1.5 rounded text-xs font-mono text-red-200 whitespace-nowrap pointer-events-none z-30 shadow-[0_0_20px_rgba(239,68,68,0.3)]">
                <span className="animate-pulse mr-2">🔥</span>
                High Demand. Booking fast.
              </div>
            )}
          </div>

          {/* Current Vibe */}
          <div className="flex flex-col items-center md:items-start p-6 group relative rounded-2xl transition-all duration-500 hover:bg-white/5 hover:shadow-[0_10px_40px_rgba(0,0,0,0.3)] hover:-translate-y-1 cursor-default">
            <div className="flex items-center gap-2 text-[var(--text-muted)] mb-2">
              <Zap size={18} className="text-yellow-400 group-hover:scale-110 transition-transform" />
              <span className="text-sm font-mono uppercase tracking-wider">Current Vibe</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-yellow-500"></span>
              </span>
              <span className="text-2xl font-bold text-white">Deep Work Mode</span>
            </div>
            <p className="text-xs text-gray-500 mt-2 font-mono flex items-center gap-1">
              Updated: <span className="text-gray-400">{timeAgo}</span>
              {isSyncing && <RefreshCw size={10} className="animate-spin text-[var(--accent-orange)] ml-1" />}
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
