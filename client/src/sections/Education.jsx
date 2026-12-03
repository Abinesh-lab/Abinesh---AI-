import { motion } from 'framer-motion';
import { Award, Calendar, GraduationCap, School } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import SectionTitle from '../components/SectionTitle';

const EDU_ICONS = [GraduationCap, School, Award];

export default function Education() {
  const prefersReduced = usePrefersReducedMotion();

  return (
    <section
      id="education"
      className="relative py-24 sm:py-32 bg-[#07080D] border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          index="04"
          eyebrow="Academic Timeline"
          title="Education &"
          highlight="Core Foundations"
          subtitle="Academic milestones building a solid foundation in information technology, algorithms, and computer applications."
        />

        <div className="relative">
          {/* Glowing Vertical Timeline Spine */}
          <motion.div
            initial={prefersReduced ? { scaleY: 1 } : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'top' }}
            aria-hidden="true"
            className="absolute left-5 sm:left-7 top-3 bottom-3 w-px bg-gradient-to-b from-violet-500 via-indigo-400/60 to-transparent"
          />

          <div className="space-y-7">
            {EDUCATION.map((item, idx) => {
              const Icon = EDU_ICONS[idx % EDU_ICONS.length];
              return (
                <motion.div
                  key={item.id}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.09 }}
                  className="relative pl-14 sm:pl-20"
                >
                  {/* Node Icon */}
                  <div className="absolute left-0 sm:left-1.5 top-6 w-11 h-11 rounded-xl bg-[#0F121D] border border-violet-500/40 shadow-[0_0_24px_-6px_rgba(139,92,246,0.7)] flex items-center justify-center text-violet-300">
                    <Icon className="w-5 h-5" />
                  </div>

                  {/* Card */}
                  <div className="dark-surface dark-surface-hover rounded-2xl p-6 sm:p-8">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/12 border border-violet-500/25 text-violet-300 text-xs font-mono mb-3">
                          <Calendar className="w-3.5 h-3.5" />
                          {item.period}
                        </span>

                        <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                          {item.degree}
                        </h3>
                        <p className="mt-1 text-sm sm:text-base text-[#94A3B8]">
                          {item.institution}
                        </p>
                      </div>

                      <div className="px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-right shrink-0">
                        <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#64748B]">
                          {item.scoreLabel}
                        </p>
                        <p className="font-display text-lg sm:text-xl font-bold bg-gradient-to-r from-violet-300 to-sky-300 bg-clip-text text-transparent">
                          {item.scoreValue}
                        </p>
                      </div>
                    </div>

                    {item.highlights && item.highlights.length > 0 && (
                      <ul className="mt-5 pt-4 border-t border-white/[0.07] space-y-2 text-sm text-[#94A3B8]">
                        {item.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-violet-400 mt-2 shrink-0" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
