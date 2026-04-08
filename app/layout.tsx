import type {Metadata} from 'next';
import './globals.css'; // Global styles
import Loader from '../components/Loader';
import FloatingCTA from '../components/FloatingCTA';
import ScrollProgress from '../components/ScrollProgress';
import CinematicLighting from '../components/CinematicLighting';

export const metadata: Metadata = {
  title: 'Code & Brew',
  description: 'Where Code Meets Caffeine.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <CinematicLighting />
        <ScrollProgress />
        <Loader />
        <div className="noise-overlay" />
        {children}
        <FloatingCTA />
      </body>
    </html>
  );
}
