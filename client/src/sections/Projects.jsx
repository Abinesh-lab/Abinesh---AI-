import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  BarChart3,
  Bot,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Database,
  ExternalLink,
  FileSpreadsheet,
  Github,
  PieChart,
  ShieldCheck,
} from 'lucide-react';
import { PERSONAL_INFO, PROJECTS } from '../data/portfolioData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import SectionTitle from '../components/SectionTitle';
import TiltCard from '../components/TiltCard';
import Button from '../components/Button';

/**
 * Bespoke dark-mode architectural / telemetry visual previews.
 * Automatically displays an actual screenshot when project.screenshotUrl is configured.
 */
function ProjectPreview({ project, tall = false }) {
  if (project.screenshotUrl) {
    return (
      <div
        className={`relative w-full overflow-hidden rounded-xl border border-white/10 bg-[#07080D] ${
          tall ? 'h-64 lg:h-full min-h-[280px]' : 'h-56'
        }`}
      >
        <img
          src={project.screenshotUrl}
          alt={`${project.title} preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    );
  }

  if (project.previewType === 'banking-bi') {
    return (
      <div className="relative h-full min-h-[290px] w-full overflow-hidden rounded-xl bg-[#070910] border border-white/[0.08] p-5 sm:p-6 flex flex-col justify-between">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-16 w-56 h-56 rounded-full bg-sky-500/15 blur-3xl"
        />

        {/* Top Telemetry Bar */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/[0.07]">
          <span className="inline-flex items-center gap-2 text-xs font-mono text-sky-300">
            <BarChart3 className="w-4 h-4" />
            <span>SLA &amp; Transaction Pipeline</span>
          </span>
          <div className="flex items-center gap-2 text-[11px] font-mono">
            <span className="px-2 py-0.5 rounded bg-sky-500/15 text-sky-200 border border-sky-500/25">
              SQL CTEs
            </span>
            <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-200 border border-amber-500/25">
              Power BI DAX
            </span>
          </div>
        </div>

        {/* Middle Visual: SQL Query + Bar Chart Architecture */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-12 gap-4 my-5 items-stretch">
          <div className="sm:col-span-5 rounded-lg bg-white/[0.03] border border-white/[0.07] p-3.5 font-mono text-[11px] leading-5 text-slate-300">
            <div className="flex items-center gap-1.5 text-sky-300 mb-2">
              <Database className="w-3.5 h-3.5" />
              <span>window_sla_cte.sql</span>
            </div>
            <p className="text-violet-300">WITH tx_metrics AS (</p>
            <p className="pl-2 text-slate-400">SELECT region, product,</p>
            <p className="pl-2 text-emerald-300">AVG(proc_ms) OVER (...)</p>
            <p className="text-violet-300">)</p>
            <p className="text-slate-400 mt-1">Pandas &rarr; Validation &rarr; BI</p>
          </div>

          <div className="sm:col-span-7 rounded-lg bg-white/[0.03] border border-white/[0.07] p-3.5 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-2">
              <span>Regional SLA &amp; Error Monitoring</span>
              <Activity className="w-3.5 h-3.5 text-emerald-400" />
            </div>
            <div className="flex items-end gap-2 h-24 pt-2 border-b border-white/[0.08] pb-1.5">
              {[48, 72, 60, 86, 68, 94, 80, 90].map((val, i) => (
                <div key={i} className="flex-1 h-full flex items-end">
                  <div
                    style={{ height: `${val}%` }}
                    className="w-full rounded-t bg-gradient-to-t from-indigo-600/80 via-sky-400/80 to-cyan-300"
                  />
                </div>
              ))}
            </div>
            <div className="mt-2 flex items-center justify-between text-[10px] font-mono text-slate-400">
              <span>Processing Time</span>
              <span>Error Rate</span>
              <span>Product Drill-Down</span>
            </div>
          </div>
        </div>

        {/* Bottom Caption */}
        <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span>Python + Pandas Data Validation</span>
          <span className="text-sky-300">Interactive Drill-Down Model</span>
        </div>
      </div>
    );
  }

  if (project.previewType === 'ai-interview') {
    return (
      <div className="relative h-56 w-full overflow-hidden rounded-xl bg-[#070910] border border-white/[0.08] p-5 flex flex-col justify-between">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -left-12 w-48 h-48 rounded-full bg-violet-600/20 blur-3xl"
        />

        <div className="relative z-10 flex items-center justify-between text-[11px] font-mono">
          <span className="inline-flex items-center gap-1.5 text-violet-300">
            <Bot className="w-3.5 h-3.5" />
            <span>OpenAI Evaluation Engine</span>
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
            <ShieldCheck className="w-3 h-3" /> JWT Auth
          </span>
        </div>

        <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-2.5 my-3">
          {['Technical', 'HR Fit', 'Aptitude', 'Communication'].map((axis, idx) => (
            <div
              key={axis}
              className="rounded-lg bg-white/[0.04] border border-white/[0.08] p-2.5"
            >
              <p className="text-[11px] font-medium text-slate-200">{axis}</p>
              <div className="mt-2 h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                <div
                  style={{ width: `${72 + idx * 5}%` }}
                  className="h-full rounded-full bg-gradient-to-r from-violet-500 to-sky-400"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span>Strengths &amp; Recommendations</span>
          <span className="text-violet-300">History Dashboard</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-56 w-full overflow-hidden rounded-xl bg-[#070910] border border-white/[0.08] p-5 flex flex-col justify-between">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-12 -right-12 w-48 h-48 rounded-full bg-fuchsia-600/15 blur-3xl"
      />

      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono">
        <span className="inline-flex items-center gap-1.5 text-fuchsia-300">
          <PieChart className="w-3.5 h-3.5" />
          <span>Forensic Tech Analysis</span>
        </span>
        <span className="px-2 py-0.5 rounded bg-white/[0.05] text-slate-300 border border-white/10">
          Forage
        </span>
      </div>

      <div className="relative z-10 flex items-center gap-4 my-2">
        <div className="w-20 h-20 rounded-full border-[8px] border-violet-500/70 border-t-sky-400 border-r-fuchsia-400 shrink-0 flex items-center justify-center bg-white/[0.02]">
          <FileSpreadsheet className="w-6 h-6 text-violet-200" />
        </div>
        <div className="space-y-2 flex-1 font-mono text-[11px]">
          <div className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.07] text-slate-200">
            01. Excel Data Classification
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.07] text-slate-200">
            02. Tableau Business Insights
          </div>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-slate-400">
        <span>Deloitte Australia Simulation</span>
        <span className="text-fuchsia-300">Tableau + Excel</span>
      </div>
    </div>
  );
}

function ProjectMetaBlock({ project, isExpanded, onToggle }) {
  const visibleFeatures = isExpanded ? project.features : project.features.slice(0, 4);

  return (
    <div className="flex flex-col h-full justify-between">
      <div>
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-violet-300">
            {project.index} / {project.category}
          </span>
        </div>

        <h3 className="font-display text-2xl sm:text-[1.65rem] font-bold text-white leading-tight">
          {project.title}
        </h3>

        <p className="mt-3 text-sm text-[#94A3B8] leading-relaxed">{project.summary}</p>

        {/* Tech Stack Chips */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.09] text-xs font-mono text-slate-200"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Capabilities List */}
        <div className="mt-5 pt-4 border-t border-white/[0.07]">
          <ul className="space-y-1.5">
            <AnimatePresence initial={false}>
              {visibleFeatures.map((feature) => (
                <motion.li
                  key={feature}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-start gap-2 text-xs sm:text-[13px] text-slate-300"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-violet-400 shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>

          {project.features.length > 4 && (
            <button
              type="button"
              onClick={() => onToggle(project.id)}
              aria-expanded={isExpanded}
              className="mt-3 inline-flex items-center gap-1 text-xs font-mono text-violet-300 hover:text-white transition-colors cursor-pointer"
            >
              <span>
                {isExpanded
                  ? 'Collapse details'
                  : `View all ${project.features.length} capabilities`}
              </span>
              {isExpanded ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          )}
        </div>
      </div>

      {/* Links */}
      <div className="mt-6 pt-4 border-t border-white/[0.07] flex flex-wrap items-center gap-3">
        <Button
          href={project.repoUrl || PERSONAL_INFO.github}
          target="_blank"
          rel="noopener noreferrer"
          variant="secondary"
          size="sm"
        >
          <Github className="w-4 h-4 text-violet-300" />
          <span>{project.repoUrl ? 'View Repository' : 'GitHub Profile'}</span>
        </Button>

        {project.liveUrl && (
          <Button
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            size="sm"
          >
            <span>Live Demo</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Button>
        )}
      </div>
    </div>
  );
}

export default function Projects() {
  const [expandedId, setExpandedId] = useState(null);
  const prefersReduced = usePrefersReducedMotion();

  const toggleDetails = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const [featured, second, third] = PROJECTS;

  return (
    <section
      id="projects"
      className="relative py-24 sm:py-32 bg-[#090B12] border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          index="03"
          eyebrow="Selected Work"
          title="Featured"
          highlight="Projects & Case Studies"
          subtitle="Distinct engineering and analytics builds combining SQL pipelines, Python data processing, MERN architecture, and OpenAI integration."
        />

        <div className="space-y-7">
          {/* Project 01: Full-Width Asymmetric Split Showcase */}
          {featured && (
            <motion.article
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
            >
              <TiltCard
                maxTilt={3}
                className="group dark-surface dark-surface-hover rounded-2xl p-6 sm:p-8"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-stretch">
                  <div className="lg:col-span-7">
                    <ProjectPreview project={featured} tall />
                  </div>
                  <div className="lg:col-span-5">
                    <ProjectMetaBlock
                      project={featured}
                      isExpanded={expandedId === featured.id}
                      onToggle={toggleDetails}
                    />
                  </div>
                </div>
              </TiltCard>
            </motion.article>
          )}

          {/* Projects 02 & 03: Asymmetric 7 / 5 Bento Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
            {second && (
              <motion.article
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.06 }}
                className="lg:col-span-7 flex"
              >
                <TiltCard
                  maxTilt={4}
                  className="group dark-surface dark-surface-hover rounded-2xl p-6 sm:p-7 flex flex-col w-full gap-6"
                >
                  <ProjectPreview project={second} />
                  <ProjectMetaBlock
                    project={second}
                    isExpanded={expandedId === second.id}
                    onToggle={toggleDetails}
                  />
                </TiltCard>
              </motion.article>
            )}

            {third && (
              <motion.article
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.12 }}
                className="lg:col-span-5 flex"
              >
                <TiltCard
                  maxTilt={4}
                  className="group dark-surface dark-surface-hover rounded-2xl p-6 sm:p-7 flex flex-col w-full gap-6"
                >
                  <ProjectPreview project={third} />
                  <ProjectMetaBlock
                    project={third}
                    isExpanded={expandedId === third.id}
                    onToggle={toggleDetails}
                  />
                </TiltCard>
              </motion.article>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
