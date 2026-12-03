import { useState } from 'react';
import { motion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import SectionTitle from '../components/SectionTitle';
import TiltCard from '../components/TiltCard';
import TechIcon from '../components/TechIcon';

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const prefersReduced = usePrefersReducedMotion();

  const categories = ['All', ...SKILL_CATEGORIES.map((c) => c.category)];
  const visibleGroups =
    selectedCategory === 'All'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.category === selectedCategory);

  return (
    <section
      id="skills"
      className="relative py-24 sm:py-32 bg-[#07080D] border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          index="02"
          eyebrow="Technical Stack"
          title="Languages, Frameworks &"
          highlight="Analytical Tooling"
          subtitle="Structured across programming, full-stack web engineering, databases, AI integration, and data analytics."
        />

        {/* Interactive Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter skills by group"
          className="flex flex-wrap items-center gap-2 mb-10"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all duration-200 cursor-pointer border ${
                  active
                    ? 'bg-violet-500/20 text-white border-violet-400/60 shadow-[0_0_20px_-6px_rgba(139,92,246,0.7)]'
                    : 'bg-white/[0.03] text-[#94A3B8] border-white/[0.08] hover:border-white/20 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Bento Skill Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {visibleGroups.map((group, groupIdx) => {
            const isFiltered = selectedCategory !== 'All';
            const spanClass = isFiltered ? 'lg:col-span-12' : group.spanClass;
            const innerGridCols =
              group.skills.length >= 6
                ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                : group.skills.length === 4 && !isFiltered
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                  : 'grid-cols-1';

            return (
              <motion.div
                key={group.category}
                layout={!prefersReduced}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: groupIdx * 0.04 }}
                className={spanClass}
              >
                <TiltCard
                  maxTilt={4}
                  className="dark-surface dark-surface-hover rounded-2xl p-6 h-full flex flex-col relative"
                >
                  {/* Subtle top-left gradient wash */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${group.accentGlow} opacity-60`}
                  />

                  <div className="relative z-10 flex items-center justify-between gap-3 mb-5 pb-4 border-b border-white/[0.07]">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#64748B]">
                        {group.shortLabel}
                      </span>
                      <h3 className="font-display text-lg font-bold text-white mt-0.5">
                        {group.category}
                      </h3>
                    </div>

                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono border ${group.badgeClass}`}
                    >
                      {group.skills.length}
                    </span>
                  </div>

                  {/* Interactive Skill Tiles */}
                  <div className={`relative z-10 grid ${innerGridCols} gap-2.5 mt-auto`}>
                    {group.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="group/tile flex items-center justify-between gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.07] hover:border-violet-400/35 transition-all duration-200"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <TechIcon
                            name={skill.icon}
                            className="w-8 h-8 transition-transform duration-200 group-hover/tile:scale-105"
                          />
                          <span className="text-sm font-medium text-slate-100 truncate">
                            {skill.name}
                          </span>
                        </div>
                        <span className="text-[10px] font-mono text-[#94A3B8] bg-white/[0.04] px-2 py-0.5 rounded-md border border-white/[0.06] shrink-0">
                          {skill.tag}
                        </span>
                      </div>
                    ))}
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
