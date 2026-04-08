'use client';
import { useState, useEffect } from 'react';
import { CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

/* ==========================================================================
   WAITLIST CONFIGURATION
   Customize the form text, success messages, and initial counts here.
   ========================================================================== */
const WAITLIST_CONTENT = {
  headline: {
    prefix: "Push to",
    highlight: "Production"
  },
  description: "developers getting early access to our beta launch. No spam, just pure, unadulterated coffee updates.",
  initialCount: 1402,
  form: {
    placeholder: "const email = 'you@domain.com';",
    buttonText: "git push origin waitlist",
    loadingText: "Compiling...",
    subtext: "Instant confirmation. Unsubscribe anytime."
  },
  success: {
    title: "200 OK: Successfully Committed.",
    message: "We've added your email to our database. We promise not to drop your tables.",
    resetButton: "Reset Form State"
  },
  error: {
    invalidEmail: "Syntax Error: Invalid email address. Missing @ symbol."
  }
};

export default function Waitlist() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle, submitting, success, error
  const [errorMsg, setErrorMsg] = useState('');
  const [waitlistCount, setWaitlistCount] = useState(WAITLIST_CONTENT.initialCount);

  // Simulate organic waitlist growth
  useEffect(() => {
    // Reduced interval frequency for better performance
    const interval = setInterval(() => {
      if (Math.random() > 0.6) {
        setWaitlistCount(prev => prev + 1);
      }
    }, 45000); // Changed from 4.5s to 45s
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!email || !email.includes('@')) {
      setStatus('error');
      setErrorMsg(WAITLIST_CONTENT.error.invalidEmail);
      return;
    }

    setStatus('submitting');
    
    setTimeout(() => {
      setStatus('success');
      setWaitlistCount(prev => prev + 1);
    }, 1500);
  };

  return (
    <section id="waitlist" className="py-24 relative overflow-hidden" style={{ background: 'var(--bg-dark)' }}>
      {/* Subtle background element */}
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--glass-border),_transparent_50%)] pointer-events-none" />

      <div className="max-w-2xl mx-auto px-6 text-center relative z-10">
        <div className="glass-panel p-8 md:p-12 shadow-2xl border border-white/5 animate-fade-in-up">
          {status === 'success' ? (
            <div
              className="flex flex-col items-center gap-4 animate-fade-in-up"
            >
              <CheckCircle size={64} color="var(--accent-orange)" />
              <h2 className="text-3xl font-bold">{WAITLIST_CONTENT.success.title}</h2>
              <p className="text-[var(--text-muted)]">{WAITLIST_CONTENT.success.message}</p>
              <button 
                className="btn btn-outline mt-4 transition-all duration-300 hover:scale-105 hover:-translate-y-1 hover:bg-white/10 active:scale-95 active:translate-y-0" 
                onClick={() => { setStatus('idle'); setEmail(''); }}
              >
                {WAITLIST_CONTENT.success.resetButton}
              </button>
            </div>
          ) : (
            <div
              className="animate-fade-in-up"
            >
              <h2 className="text-4xl font-extrabold mb-4">{WAITLIST_CONTENT.headline.prefix} <span style={{ color: 'var(--accent-orange)' }}>{WAITLIST_CONTENT.headline.highlight}</span></h2>
              <p className="text-[var(--text-muted)] mb-8">Join <span className="text-white font-mono">{waitlistCount.toLocaleString()}</span> {WAITLIST_CONTENT.description}</p>
              
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <input 
                  type="text" 
                  placeholder={WAITLIST_CONTENT.form.placeholder} 
                  className="input-field mono bg-black/40 focus:bg-black/60 transition-all duration-300 focus:shadow-[0_0_20px_rgba(255,123,0,0.2)] focus:border-[var(--accent-orange)]"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setStatus('idle'); }}
                />
                
                {status === 'error' && (
                  <div className="text-red-400 flex items-center gap-2 text-sm justify-center animate-fade-in-up">
                    <AlertCircle size={16} /> {errorMsg}
                  </div>
                )}

                <button 
                  className={`btn w-full justify-center text-lg py-4 transition-all duration-300 hover:scale-105 hover:-translate-y-1 active:scale-95 active:translate-y-0 ${status === 'idle' ? 'animate-[pulse-shadow_2s_infinite]' : ''}`}
                  disabled={status === 'submitting'}
                >
                  {status === 'submitting' ? (
                    <span className="flex items-center gap-2">
                      <Loader2 size={18} className="animate-spin" /> {WAITLIST_CONTENT.form.loadingText}
                    </span>
                  ) : WAITLIST_CONTENT.form.buttonText}
                </button>
                <p className="text-xs text-gray-500 mt-2 flex items-center justify-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
                  {WAITLIST_CONTENT.form.subtext}
                </p>
              </form>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
