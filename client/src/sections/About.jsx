import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code2, Cpu, Database, Download, FileCode2, GraduationCap, LineChart, MapPin } from 'lucide-react';
import { ABOUT_STATS, PERSONAL_INFO, TECHNICAL_INTERESTS } from '../data/portfolioData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import SectionTitle from '../components/SectionTitle';
import TiltCard from '../components/TiltCard';
import Button from '../components/Button';

gsap.registerPlugin(ScrollTrigger);

const INTEREST_ICONS = [Code2, Cpu, LineChart, Database];

function AnimatedStatNumber({ value, decimals = 0, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReduced = usePrefersReducedMotion();
  const [displayValue, setDisplayValue] = useState(prefersReduced ? value : 0);

  useEffect(() => {
    if (!inView) return undefined;
    if (prefersReduced) {
      setDisplayValue(value);
      return undefined;
    }

    const duration = 1100;
    const startTime = performance.now();
    let frameId;

    const step = (now) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(value * eased);
      if (progress < 1) {
        frameId = window.requestAnimationFrame(step);
      } else {
        setDisplayValue(value);
      }
    };

    frameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frameId);
  }, [inView, value, prefersReduced]);

  const formatted =
    decimals > 0 ? Number(displayValue).toFixed(decimals) : Math.round(displayValue).toString();

  return (
    <span ref={ref} className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  );
}

export default function About() {
  const sectionRef = useRef(null);
  const prefersReduced = usePrefersReducedMotion();
  const [activeTab, setActiveTab] = useState('profile');

  useEffect(() => {
    if (prefersReduced || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-reveal',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-24 sm:py-32 bg-[#090B12] border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          index="01"
          eyebrow="About Me"
          title="Crafting Software at the"
          highlight="Intersection of Web, AI & Data"
          subtitle="A grounded academic foundation paired with practical engineering across full-stack systems and analytics."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Editorial Narrative & Identity Composition */}
          <div className="lg:col-span-6 space-y-6">
            <TiltCard
              maxTilt={4}
              className="about-reveal dark-surface dark-surface-hover rounded-2xl p-7 sm:p-8"
            >
              {/* Developer Profile Strip */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-white/[0.08]">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 text-white flex items-center justify-center font-display font-bold text-lg shadow-[0_0_25px_-5px_rgba(139,92,246,0.7)]">
                    AB.
                  </div>
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                      {PERSONAL_INFO.name}
                    </h3>
                    <p className="text-xs sm:text-sm font-mono text-violet-300">
                      {PERSONAL_INFO.title}
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-slate-300">
                  <MapPin className="w-3.5 h-3.5 text-violet-400" />
                  Coimbatore, IN
                </span>
              </div>

              {/* Editorial Copy */}
              <div className="space-y-4 text-sm sm:text-[15px] text-[#94A3B8] leading-relaxed">
                {PERSONAL_INFO.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {/* Education Detail Bar */}
              <div className="mt-7 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-violet-500/12 border border-violet-500/25 text-violet-300 flex items-center justify-center shrink-0">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      B.Tech Information Technology (2027)
                    </p>
                    <p className="text-xs text-[#94A3B8] mt-0.5">
                      Sri Shakthi Institute of Engineering and Technology &bull; CGPA 8.0/10
                    </p>
                  </div>
                </div>

                <Button
                  href={PERSONAL_INFO.resumePath}
                  download={PERSONAL_INFO.resumeFilename}
                  size="sm"
                  className="shrink-0"
                >
                  <Download className="w-4 h-4" />
                  <span>Resume</span>
                </Button>
              </div>
            </TiltCard>

            {/* Architectural Hairline Stats Rail */}
            <div className="about-reveal dark-surface rounded-2xl grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.07]">
              {ABOUT_STATS.map((stat) => (
                <div key={stat.label} className="p-5">
                  <p className="font-display text-2xl sm:text-3xl font-bold bg-gradient-to-r from-white via-violet-200 to-sky-200 bg-clip-text text-transparent">
                    <AnimatedStatNumber
                      value={stat.value}
                      decimals={stat.decimals || 0}
                      suffix={stat.suffix}
                    />
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-200">{stat.label}</p>
                  <p className="mt-0.5 text-[11px] text-[#64748B] leading-snug">{stat.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive Code Editor Panel + Focus Grid */}
          <div className="lg:col-span-6 space-y-6">
            {/* Code-Editor Style Profile Panel */}
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55 }}
              className="rounded-2xl bg-[#05060B] border border-white/10 shadow-[0_28px_70px_-20px_rgba(0,0,0,0.9)] overflow-hidden"
            >
              {/* Editor Tab Bar */}
              <div className="flex items-center justify-between px-4 py-2.5 bg-[#0D101B] border-b border-white/[0.07]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400/90" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
                </div>

                <div className="flex items-center gap-1.5 text-[11px] font-mono">
                  <button
                    type="button"
                    onClick={() => setActiveTab('profile')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md transition-colors cursor-pointer ${
                      activeTab === 'profile'
                        ? 'bg-violet-500/15 text-violet-200 border border-violet-500/30'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <FileCode2 className="w-3 h-3" />
                    abinesh.profile.ts
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('interests')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md transition-colors cursor-pointer ${
                      activeTab === 'interests'
                        ? 'bg-sky-500/15 text-sky-200 border border-sky-500/30'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <FileCode2 className="w-3 h-3" />
                    focus.json
                  </button>
                </div>
              </div>

              {/* Editor Content */}
              <div className="p-5 sm:p-6 font-mono text-xs sm:text-[13px] leading-6 overflow-x-auto text-slate-300">
                {activeTab === 'profile' ? (
                  <pre>
                    <code>
                      <span className="text-violet-400">export const</span>{' '}
                      <span className="text-sky-300">developer</span> = {'{\n'}
                      {'  '}name: <span className="text-emerald-300">&apos;Abinesh R&apos;</span>,{'\n'}
                      {'  '}role: <span className="text-emerald-300">&apos;Full Stack Developer | Java Developer&apos;</span>,{'\n'}
                      {'  '}university: <span className="text-emerald-300">&apos;Sri Shakthi Institute of Engineering &amp; Technology&apos;</span>,{'\n'}
                      {'  '}graduationYear: <span className="text-amber-300">2027</span>,{'\n'}
                      {'  '}cgpa: <span className="text-amber-300">8.0</span>,{'\n'}
                      {'  '}location: <span className="text-emerald-300">&apos;Coimbatore, Tamil Nadu, India&apos;</span>,{'\n'}
                      {'}'};
                    </code>
                  </pre>
                ) : (
                  <pre>
                    <code>
                      {'{\n'}
                      {'  '}<span className="text-sky-300">&quot;engineering&quot;</span>: [<span className="text-emerald-300">&quot;MERN Stack&quot;</span>, <span className="text-emerald-300">&quot;Java&quot;</span>, <span className="text-emerald-300">&quot;REST APIs&quot;</span>],{'\n'}
                      {'  '}<span className="text-sky-300">&quot;databases&quot;</span>: [<span className="text-emerald-300">&quot;MongoDB&quot;</span>, <span className="text-emerald-300">&quot;MySQL&quot;</span>, <span className="text-emerald-300">&quot;SQL&quot;</span>],{'\n'}
                      {'  '}<span className="text-sky-300">&quot;aiAndData&quot;</span>: [<span className="text-violet-300">&quot;OpenAI API&quot;</span>, <span className="text-violet-300">&quot;Power BI&quot;</span>, <span className="text-violet-300">&quot;Tableau&quot;</span>, <span className="text-violet-300">&quot;Pandas&quot;</span>],{'\n'}
                      {'  '}<span className="text-sky-300">&quot;publication&quot;</span>: <span className="text-amber-300">&quot;IJRPR Vol 6, Issue 10 (Oct 2025)&quot;</span>{'\n'}
                      {'}'}
                    </code>
                  </pre>
                )}
              </div>
            </motion.div>

            {/* 2x2 Technical Interests Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {TECHNICAL_INTERESTS.map((interest, index) => {
                const Icon = INTEREST_ICONS[index % INTEREST_ICONS.length];
                return (
                  <div
                    key={interest.title}
                    className="about-reveal dark-surface dark-surface-hover rounded-xl p-5 space-y-2.5"
                  >
                    <div className="w-9 h-9 rounded-lg bg-violet-500/12 border border-violet-500/25 text-violet-300 flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h4 className="text-sm font-semibold text-white">{interest.title}</h4>
                    <p className="text-xs text-[#94A3B8] leading-relaxed">
                      {interest.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
