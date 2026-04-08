import dynamic from 'next/dynamic';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import LiveStatus from '../components/LiveStatus';

// Lazy load below-the-fold components
const Philosophy = dynamic(() => import('../components/Philosophy'), { ssr: true });
const WorkspacePackages = dynamic(() => import('../components/WorkspacePackages'), { ssr: true });
const Menu = dynamic(() => import('../components/Menu'), { ssr: true });
const CodeLab = dynamic(() => import('../components/CodeLab'), { ssr: true });
const Location = dynamic(() => import('../components/Location'), { ssr: true });
const Waitlist = dynamic(() => import('../components/Waitlist'), { ssr: true });
const Footer = dynamic(() => import('../components/Footer'), { ssr: true });

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* ==========================================
          GLOBAL NAVIGATION
          ========================================== */}
      <Navbar />

      {/* ==========================================
          HERO SECTION
          Main landing area with video background
          ========================================== */}
      <Hero />

      {/* ==========================================
          LIVE STATUS
          Real-time metrics and organic fluctuations
          ========================================== */}
      <LiveStatus />

      {/* ==========================================
          PHILOSOPHY
          Core values with 3D carousel and video
          ========================================== */}
      <Philosophy />

      {/* ==========================================
          PRICING / PACKAGES
          Tabbed pricing plans with simulated fetch
          ========================================== */}
      <WorkspacePackages />

      {/* ==========================================
          MENU / API ENDPOINTS
          Expandable cards with video/image media
          ========================================== */}
      <Menu />

      {/* ==========================================
          CODE LAB
          Parallax IDE-like display
          ========================================== */}
      <CodeLab />

      {/* ==========================================
          LOCATION
          Map background and address details
          ========================================== */}
      <Location />

      {/* ==========================================
          WAITLIST / CTA
          Form submission with loading states
          ========================================== */}
      <Waitlist />

      {/* ==========================================
          FOOTER
          ========================================== */}
      <Footer />
    </main>
  );
}
