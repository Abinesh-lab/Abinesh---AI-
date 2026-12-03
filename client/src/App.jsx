import { lazy, Suspense, useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';

const Projects = lazy(() => import('./sections/Projects'));
const Education = lazy(() => import('./sections/Education'));
const Certifications = lazy(() => import('./sections/Certifications'));
const Publication = lazy(() => import('./sections/Publication'));
const Contact = lazy(() => import('./sections/Contact'));

function SectionFallback() {
  return (
    <div className="py-24 flex items-center justify-center bg-[#07080D]">
      <div className="w-8 h-8 rounded-full border-2 border-white/10 border-t-violet-400 animate-spin" />
    </div>
  );
}

export default function App() {
  const prefersReduced = usePrefersReducedMotion();
  const [loading, setLoading] = useState(!prefersReduced);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    if (prefersReduced) {
      setLoading(false);
      return undefined;
    }
    const timer = window.setTimeout(() => setLoading(false), 700);
    return () => window.clearTimeout(timer);
  }, [prefersReduced]);

  return (
    <div className="relative min-h-screen flex flex-col bg-[#07080D] text-[#F8FAFC]">
      {/* Top scroll progress hairline */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 h-[2px] origin-left z-[60] bg-gradient-to-r from-indigo-500 via-violet-400 to-sky-400"
        />
      )}

      {/* Subtle global film grain texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[5] bg-noise-overlay opacity-[0.03]"
      />

      <Loader visible={loading} />
      <CustomCursor />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[110] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-violet-600 focus:text-white focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1 relative z-10">
        <Hero />
        <About />
        <Skills />
        <Suspense fallback={<SectionFallback />}>
          <Projects />
          <Education />
          <Certifications />
          <Publication />
          <Contact />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
