'use client';

export default function CodeLab() {
  const features = [
    {
      constName: 'network',
      value: `{
  type: 'Gigabit Fiber',
  speed: 'Localhost:8080 (But Faster)',
  desc: 'npm install the universe in seconds.'
}`
    },
    {
      constName: 'hardware',
      value: `{
  displays: 'Rentable 4K Monitors',
  desc: 'Because debugging on a 13" laptop is a crime.'
}`
    },
    {
      constName: 'environment',
      value: `{
  keyboardPolicy: 'Cherry MX Blue Friendly',
  desc: 'Loud mechanical typing is a sign of productivity.'
}`
    },
    {
      constName: 'power',
      value: `{
  outlets: 'Infinite Loop',
  desc: 'USB-C ports built into every surface.'
}`
    }
  ];

  return (
    <section id="lab" className="py-32 relative overflow-hidden">
      {/* Background subtle grid */}
      <div className="absolute inset-0 z-0 opacity-10" style={{
        backgroundImage: 'linear-gradient(var(--glass-border) 1px, transparent 1px), linear-gradient(90deg, var(--glass-border) 1px, transparent 1px)',
        backgroundSize: '40px 40px'
      }} />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center mb-20 animate-fade-in-up">
          <h2 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">
            The <span style={{ color: 'var(--accent-orange)' }}>Code</span> Lab
          </h2>
          <p className="text-[var(--text-muted)] max-w-2xl text-lg md:text-xl leading-relaxed">
            Not just a cafe. A fully equipped workspace designed to keep you in the flow state.
          </p>
        </div>

        {/* IDE Window */}
        <div className="rounded-xl overflow-hidden border border-white/10 shadow-[0_30px_100px_rgba(0,0,0,0.8)] bg-[#1e1e1e] font-mono text-sm md:text-base relative animate-fade-in-up" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
          {/* Subtle glow behind IDE */}
          <div className="absolute -inset-1 bg-gradient-to-r from-[var(--accent-orange)] to-yellow-500 opacity-20 blur-2xl -z-10" />

          {/* IDE Header */}
          <div className="bg-[#2d2d2d] px-4 py-3 flex items-center gap-2 border-b border-white/5 relative z-10">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500 shadow-inner"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500 shadow-inner"></div>
              <div className="w-3 h-3 rounded-full bg-green-500 shadow-inner"></div>
            </div>
            <div className="mx-auto text-gray-400 text-xs tracking-wider">features.ts — CodeBrew</div>
          </div>

          {/* IDE Body */}
          <div className="p-6 md:p-8 overflow-x-auto relative z-10 bg-[#1e1e1e]">
            <div className="flex flex-col gap-6">
              {features.map((feat, idx) => (
                <div
                  key={idx}
                  className="whitespace-pre animate-fade-in-up"
                  style={{ animationDelay: `${0.3 + idx * 0.1}s`, animationFillMode: 'both' }}
                >
                  <span className="text-pink-400">export const</span> <span className="text-blue-400">{feat.constName}</span> <span className="text-white">=</span> <span className="text-yellow-300">{feat.value}</span><span className="text-white">;</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
