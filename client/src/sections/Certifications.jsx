import { motion } from 'framer-motion';
import { Award, BadgeCheck, Calendar, ExternalLink } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import SectionTitle from '../components/SectionTitle';
import TiltCard from '../components/TiltCard';

export default function Certifications() {
  const prefersReduced = usePrefersReducedMotion();

  return (
    <section
      id="certifications"
      className="relative py-24 sm:py-32 bg-[#090B12] border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          index="05"
          eyebrow="Credentials"
          title="Certifications &"
          highlight="Verified Training"
          subtitle="Industry simulations, cloud fundamentals, programming certifications, and technical qualifiers."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="flex"
            >
              <TiltCard
                maxTilt={4}
                className="dark-surface dark-surface-hover rounded-2xl p-6 flex flex-col w-full"
              >
                {cert.imageUrl ? (
                  <div className="mb-4 h-40 w-full overflow-hidden rounded-xl border border-white/10">
                    <img
                      src={cert.imageUrl}
                      alt={`${cert.title} certificate`}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="mb-5 flex items-center justify-between gap-2">
                    <div className="w-11 h-11 rounded-xl bg-violet-500/12 border border-violet-500/25 text-violet-300 flex items-center justify-center">
                      <Award className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-slate-300">
                      {cert.badge}
                    </span>
                  </div>
                )}

                <h3 className="font-display text-lg font-bold text-white leading-snug">
                  {cert.title}
                </h3>

                <p className="mt-1.5 text-sm font-medium text-violet-300">{cert.issuer}</p>

                {cert.score && (
                  <div className="mt-3 inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-lg bg-emerald-500/12 border border-emerald-500/30 text-emerald-300 text-xs font-mono">
                    <BadgeCheck className="w-3.5 h-3.5" />
                    <span>{cert.score}</span>
                  </div>
                )}

                <div className="mt-auto pt-5 mt-5 border-t border-white/[0.07] flex items-center justify-between gap-2 text-xs text-[#94A3B8]">
                  <span className="inline-flex items-center gap-1.5 font-mono">
                    <Calendar className="w-3.5 h-3.5 text-violet-400" />
                    {cert.date}
                  </span>

                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-violet-300 hover:text-white transition-colors"
                    >
                      <span>Verify</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="text-[11px] font-mono text-[#64748B]">Verified</span>
                  )}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
