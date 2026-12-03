import { motion } from 'framer-motion';
import { BookOpen, Calendar, ExternalLink, FileText, Hash, User } from 'lucide-react';
import { PUBLICATION } from '../data/portfolioData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import SectionTitle from '../components/SectionTitle';
import Button from '../components/Button';

export default function Publication() {
  const prefersReduced = usePrefersReducedMotion();

  return (
    <section
      id="publication"
      className="relative py-24 sm:py-32 bg-[#07080D] border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          index="06"
          eyebrow="Research & Publication"
          title="Published"
          highlight="Academic Paper"
          subtitle="Peer-reviewed journal publication detailing an AI-driven mock interview and automated evaluation framework."
        />

        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="dark-surface dark-surface-hover rounded-2xl p-6 sm:p-10 relative overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-violet-600/15 blur-3xl"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Dark Manuscript Preview Visual */}
            <div className="lg:col-span-5">
              <div className="rounded-xl bg-[#05060B] border border-white/10 p-6 shadow-2xl">
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/[0.08]">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-violet-300">
                    <BookOpen className="w-4 h-4" />
                    IJRPR Journal
                  </span>
                  <span className="px-2.5 py-0.5 rounded bg-violet-500/15 border border-violet-500/30 text-violet-200 text-[11px] font-mono">
                    {PUBLICATION.volume}
                  </span>
                </div>

                <div className="space-y-3">
                  <p className="font-display text-lg font-bold text-white leading-snug">
                    {PUBLICATION.title}
                  </p>
                  <p className="text-xs font-mono text-[#94A3B8]">
                    Author: {PUBLICATION.author} &bull; {PUBLICATION.date}
                  </p>
                  <div className="pt-2 space-y-2">
                    <div className="h-1.5 w-full rounded-full bg-violet-500/30" />
                    <div className="h-1.5 w-11/12 rounded-full bg-white/10" />
                    <div className="h-1.5 w-10/12 rounded-full bg-white/10" />
                    <div className="h-1.5 w-8/12 rounded-full bg-sky-400/25" />
                  </div>
                  <div className="pt-3 grid grid-cols-2 gap-2 text-[11px] font-mono">
                    <div className="p-2.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-slate-200">
                      Technical &amp; HR Eval
                    </div>
                    <div className="p-2.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-slate-200">
                      Automated Scoring
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Metadata & Summary */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/12 border border-violet-500/25 text-xs font-mono text-violet-300">
                <FileText className="w-3.5 h-3.5" />
                <span>Peer-Reviewed Journal Article</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                {PUBLICATION.title}
              </h3>

              <p className="text-sm sm:text-base font-medium text-violet-300">
                {PUBLICATION.journal}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                  <Hash className="w-4 h-4 text-violet-400 shrink-0" />
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-[#64748B]">
                      Edition
                    </p>
                    <p className="text-xs font-semibold text-white">{PUBLICATION.volume}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                  <Calendar className="w-4 h-4 text-violet-400 shrink-0" />
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-[#64748B]">
                      Published
                    </p>
                    <p className="text-xs font-semibold text-white">{PUBLICATION.date}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                  <User className="w-4 h-4 text-violet-400 shrink-0" />
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-[#64748B]">
                      Author
                    </p>
                    <p className="text-xs font-semibold text-white">{PUBLICATION.author}</p>
                  </div>
                </div>
              </div>

              <p className="text-sm sm:text-[15px] text-[#94A3B8] leading-relaxed">
                {PUBLICATION.summary}
              </p>

              <div className="flex flex-wrap gap-2">
                {PUBLICATION.keywords.map((kw) => (
                  <span
                    key={kw}
                    className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-slate-300"
                  >
                    #{kw}
                  </span>
                ))}
              </div>

              {PUBLICATION.paperUrl ? (
                <div className="pt-2">
                  <Button
                    href={PUBLICATION.paperUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    size="md"
                  >
                    <span>Read Full Paper</span>
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </div>
              ) : (
                <p className="text-xs font-mono text-[#64748B] pt-1">
                  IJRPR {PUBLICATION.volume} &bull; {PUBLICATION.date}
                </p>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
