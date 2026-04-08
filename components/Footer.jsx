import { Terminal, Github, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-16 border-t border-white/5 relative overflow-hidden" style={{ background: 'var(--bg-main)' }}>
      {/* Subtle glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-[var(--accent-orange)] opacity-10 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <div className="flex items-center gap-2 font-extrabold text-2xl text-white">
            <Terminal size={24} color="var(--accent-orange)" />
            <span>Code<span style={{ color: 'var(--accent-orange)' }}>&</span>Brew</span>
          </div>
          
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-[var(--accent-orange)] transition-colors">
              <Github size={20} />
            </a>
            <a href="#" className="text-gray-400 hover:text-[var(--accent-orange)] transition-colors">
              <Twitter size={20} />
            </a>
            <a href="#" className="text-gray-400 hover:text-[var(--accent-orange)] transition-colors">
              <Linkedin size={20} />
            </a>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-white/10 text-sm text-gray-500">
          <p className="mono">
            © {new Date().getFullYear()} Code & Brew. All rights reserved.
          </p>
          <div className="flex gap-6 mono">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
