'use client';
import { useState, useEffect } from 'react';
import { Check } from 'lucide-react';
import TiltCard from './TiltCard';

/* ==========================================================================
   PRICING DATA CONFIGURATION
   Easily customize the pricing plans, features, and descriptions here.
   ========================================================================== */
const PRICING_PACKAGES = {
  passes: [
    { id: 'hourly', name: 'Hot Desk (Hourly)', price: '$6', period: '/hr', desc: 'Perfect for a quick debugging session.', features: ['Gigabit WiFi', '1 Free Drip Coffee', 'Open Seating'] },
    { id: 'daily', name: 'Day Pass', price: '$25', period: '/day', desc: 'Full day access to crush your sprint.', features: ['Gigabit WiFi', 'Unlimited Drip Coffee', 'Phone Booth Access', 'Ergonomic Chair'] }
  ],
  memberships: [
    { id: 'flex', name: 'Flex Member', price: '$250', period: '/mo', desc: 'Your second home. Come and go as you please.', features: ['24/7 Access', 'Unlimited Specialty Coffee', '4hrs Meeting Room', 'Mail Handling'], popular: true },
    { id: 'dedicated', name: 'Dedicated Desk', price: '$450', period: '/mo', desc: 'Your own permanent setup. Leave your monitor.', features: ['Everything in Flex', 'Permanent Desk', 'Lockable Cabinet', 'Priority Support'] }
  ]
};

export default function WorkspacePackages() {
  const [activeTab, setActiveTab] = useState('passes'); // 'passes' or 'memberships'
  const [spotsLeft, setSpotsLeft] = useState(3);
  const [isFetching, setIsFetching] = useState(false);

  const handleTabChange = (tab) => {
    if (tab === activeTab) return;
    setIsFetching(true);
    setTimeout(() => {
      setActiveTab(tab);
      setIsFetching(false);
    }, 400); // Simulate API fetch delay
  };

  useEffect(() => {
    // Reduced interval frequency for better performance
    const interval = setInterval(() => {
      if (Math.random() > 0.8) {
        setSpotsLeft(prev => (prev > 1 ? prev - 1 : 3)); // Reset to 3 if it hits 1 just for demo loop
      }
    }, 30000); // Changed from 12s to 30s
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="pricing" className="py-24 relative bg-[var(--bg-main)]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
            Access <span className="text-[var(--accent-orange)]">Tokens.</span>
          </h2>
          <p className="text-lg text-[var(--text-muted)] max-w-2xl mx-auto">
            Choose your level of access. From quick commits to full-time deployment.
          </p>

          {/* Custom Toggle */}
          <div className="flex justify-center mt-10">
            <div className="bg-black/30 p-1 rounded-full flex relative border border-white/10">
              {['passes', 'memberships'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => handleTabChange(tab)}
                  className={`relative px-8 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 z-10 hover:scale-105 active:scale-95 ${activeTab === tab ? 'text-black' : 'text-gray-400 hover:text-white'}`}
                >
                  {tab === 'passes' ? 'Day Passes' : 'Memberships'}
                  {activeTab === tab && (
                    <div
                      className="absolute inset-0 bg-[var(--accent-orange)] rounded-full -z-10 transition-all duration-300"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto" style={{ perspective: '1200px' }}>
          {isFetching ? (
            <div
              className="col-span-1 md:col-span-2 flex justify-center py-20 animate-fade-in-up"
            >
              <div className="flex flex-col items-center gap-4 text-[var(--accent-orange)]">
                <div className="w-8 h-8 border-4 border-[var(--accent-orange)] border-t-transparent rounded-full animate-spin" />
                <span className="font-mono text-sm tracking-widest uppercase">Fetching Plans...</span>
              </div>
            </div>
          ) : (
            PRICING_PACKAGES[activeTab].map((pkg, idx) => (
              <div
                key={pkg.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${idx * 0.1}s`, animationFillMode: 'both' }}
              >
              <TiltCard className={`relative p-8 rounded-[2rem] bg-[#1a1a1a] border ${pkg.popular ? 'border-[var(--accent-orange)] shadow-[0_0_40px_rgba(255,123,0,0.2)] md:scale-105 z-10' : 'border-white/5'} flex flex-col h-full transition-transform duration-500`}>
                {pkg.popular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[var(--accent-orange)] text-black text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest z-10 flex items-center gap-2 shadow-[0_0_20px_rgba(255,123,0,0.4)]">
                    Most Popular
                    <span className={`bg-black/20 px-2 py-0.5 rounded-full text-[10px] ${spotsLeft <= 2 ? 'text-red-900 animate-pulse font-extrabold' : ''}`}>
                      {spotsLeft} Spots Left
                    </span>
                  </div>
                )}
                <h3 className="text-2xl font-bold text-white mb-2">{pkg.name}</h3>
                <p className="text-sm text-gray-400 mb-6 h-10">{pkg.desc}</p>
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-5xl font-extrabold text-white">{pkg.price}</span>
                  <span className="text-gray-500 font-mono">{pkg.period}</span>
                </div>
                
                <div className="flex-grow">
                  <ul className="space-y-4 mb-8">
                    {pkg.features.map((feat, i) => (
                      <li key={i} className="flex items-center gap-3 text-gray-300">
                        <Check size={18} className="text-[var(--accent-orange)]" />
                        <span className="text-sm">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto flex flex-col gap-3">
                  <button 
                    className={`w-full py-4 rounded-xl font-bold transition-all duration-300 hover:scale-105 hover:-translate-y-1 active:scale-95 active:translate-y-0 ${pkg.popular ? 'bg-[var(--accent-orange)] text-black hover:bg-[#ff8c20] shadow-[0_0_20px_rgba(255,123,0,0.2)] hover:shadow-[0_10px_40px_rgba(255,123,0,0.4)]' : 'bg-white/5 text-white hover:bg-white/10 border border-white/10 hover:shadow-[0_10px_40px_rgba(255,255,255,0.1)]'}`}
                  >
                    Select Plan
                  </button>
                  <p className="text-xs text-center text-gray-500">
                    {activeTab === 'passes' ? 'Instant access. Valid for 24h.' : 'Cancel anytime. No hidden fees.'}
                  </p>
                </div>
              </TiltCard>
            </div>
          )))}
        </div>
      </div>
    </section>
  );
}
