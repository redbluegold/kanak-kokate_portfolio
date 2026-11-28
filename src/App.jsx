import { useCallback, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import BentoHero from './components/BentoHero';
import BeyondTheGrid from './components/BeyondTheGrid';

export default function App() {
  const lenisRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleScrollToBeyond = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo('#beyond-the-grid');
      return;
    }
    document.querySelector('#beyond-the-grid')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleBackToTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0);
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#060609] text-white">
      <BentoHero onScrollToBeyond={handleScrollToBeyond} />
      <BeyondTheGrid onBackToTop={handleBackToTop} />
    </div>
  );
}
