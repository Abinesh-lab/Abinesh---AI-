import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Download, Github, Linkedin, Mail, MapPin, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useTypewriter } from '../hooks/useTypewriter';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import Button from '../components/Button';
import Laptop3D from '../three/Laptop3D';
import ParticleField from '../three/ParticleField';

export default function Hero() {
  const prefersReduced = usePrefersReducedMotion();
  const typedRole = useTypewriter(PERSONAL_INFO.typingRoles, {
    disabled: prefersReduced,
  });
  const [spotlight, setSpotlight] = useState({ x: 55, y: 40, px: 0, py: 0 });

  const handleMouseMove = (e) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    const px = (e.clientX / window.innerWidth - 0.5) * 20;
    const py = (e.clientY / window.innerHeight - 0.5) * 20;
    setSpotlight({ x: xPct, y: yPct, px, py });
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center pt-24 pb-14 sm:pt-28 sm:pb-18 overflow-hidden bg-[#07080D]"
    >
      {/* Subtle architectural grid & interactive spotlight */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-architect-grid opacity-80" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(650px circle at ${spotlight.x}% ${spotlight.y}%, rgba(139, 92, 246, 0.13), transparent 60%)`,
        }}
      />

      {/* Ambient drifting studio orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-24 w-[460px] h-[460px] rounded-full bg-violet-700/20 blur-[120px] animate-gradient-drift"
        style={{
          transform: prefersReduced ? undefined : `translate3d(${spotlight.px * -0.5}px, ${spotlight.py * -0.5}px, 0)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -right-24 w-[480px] h-[480px] rounded-full bg-sky-600/15 blur-[130px] animate-gradient-drift"
        style={{
          transform: prefersReduced ? undefined : `translate3d(${spotlight.px * 0.7}px, ${spotlight.py * 0.7}px, 0)`,
        }}
      />

      <ParticleField />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Editorial Left Column */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            {/* Animated Availability Indicator */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="text-xs font-mono tracking-wide text-slate-300">
                {PERSONAL_INFO.availability}
              </span>
            </div>

            {/* Expressive Display Headline */}
            <div className="space-y-3">
              <p className="text-xs font-mono uppercase tracking-[0.26em] text-violet-300">
                HELLO, I&apos;M
              </p>

              <h1 className="font-display text-5xl sm:text-6xl xl:text-[4.4rem] font-bold text-white leading-[0.98] tracking-[-0.04em]">
                {PERSONAL_INFO.displayName}
              </h1>

              {/* Primary Title + Dynamic Role Switcher */}
              <div className="pt-2 space-y-1.5">
                <p className="text-base sm:text-lg font-semibold text-slate-300">
                  {PERSONAL_INFO.primaryRole}
                </p>
                <div className="flex items-center gap-2 text-lg sm:text-xl font-mono font-medium">
                  <span className="text-violet-400">&gt;</span>
                  <span
                    className="min-h-[1.75rem] bg-gradient-to-r from-violet-300 via-indigo-200 to-sky-300 bg-clip-text text-transparent"
                    aria-live="polite"
                  >
                    {typedRole}
                    <span
                      aria-hidden="true"
                      className="ml-1 inline-block w-[2px] h-5 bg-violet-400 align-middle animate-pulse"
                    />
                  </span>
                </div>
              </div>
            </div>

            {/* Powerful Professional Introduction */}
            <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed max-w-xl">
              {PERSONAL_INFO.professionalIntro}
            </p>

            {/* Location line */}
            <div className="flex items-center gap-2 text-xs sm:text-sm font-mono text-slate-400">
              <MapPin className="w-3.5 h-3.5 text-violet-400" />
              <span>{PERSONAL_INFO.location}</span>
            </div>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button
                href="#projects"
                size="lg"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('projects');
                }}
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" />
              </Button>

              <Button
                href="#contact"
                variant="secondary"
                size="lg"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('contact');
                }}
              >
                <Mail className="w-4 h-4 text-violet-300" />
                <span>Contact Me</span>
              </Button>

              <Button
                href={PERSONAL_INFO.resumePath}
                download={PERSONAL_INFO.resumeFilename}
                variant="outline"
                size="lg"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abinesh R GitHub Profile"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/[0.04] border border-white/10 text-xs sm:text-sm font-medium text-slate-200 hover:border-violet-400/50 hover:text-white hover:-translate-y-0.5 transition-all"
              >
                <Github className="w-4 h-4 text-violet-300" />
                <span>GitHub</span>
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abinesh R LinkedIn Profile"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/[0.04] border border-white/10 text-xs sm:text-sm font-medium text-slate-200 hover:border-sky-400/50 hover:text-white hover:-translate-y-0.5 transition-all"
              >
                <Linkedin className="w-4 h-4 text-sky-300" />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>

          {/* Interactive 3D Laptop Column */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[11px] font-mono text-slate-400 absolute top-2 right-4 z-20">
              <Sparkles className="w-3 h-3 text-violet-400" />
              <span>Interactive 3D • Move cursor</span>
            </div>
            <Laptop3D />
          </motion.div>
        </div>

        {/* Scroll Cue */}
        <div className="mt-10 sm:mt-12 flex justify-center">
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('about');
            }}
            aria-label="Scroll to About section"
            className="group inline-flex flex-col items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-[#64748B] hover:text-violet-300 transition-colors"
          >
            <span>Scroll to explore</span>
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/[0.04] border border-white/10 group-hover:border-violet-400/50 animate-float-slow">
              <ArrowDown className="w-4 h-4" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
