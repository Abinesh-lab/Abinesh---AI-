import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export default function SectionTitle({
  index,
  eyebrow,
  title,
  highlight,
  subtitle,
  align = 'left',
}) {
  const prefersReduced = usePrefersReducedMotion();
  const alignment = align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start';

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col max-w-3xl mb-12 sm:mb-16 ${alignment}`}
    >
      {eyebrow && (
        <div className="inline-flex items-center gap-2.5 mb-4 text-xs font-mono uppercase tracking-[0.2em] text-violet-300/90">
          {index && <span className="text-violet-400 font-semibold">{index}</span>}
          {index && <span className="w-6 h-px bg-violet-500/40" aria-hidden="true" />}
          <span>{eyebrow}</span>
        </div>
      )}

      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-bold text-[#F8FAFC] leading-[1.1]">
        {title}{' '}
        {highlight && (
          <span className="bg-gradient-to-r from-violet-400 via-indigo-300 to-sky-300 bg-clip-text text-transparent">
            {highlight}
          </span>
        )}
      </h2>

      {subtitle && (
        <p className="mt-4 text-sm sm:text-base text-[#94A3B8] leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
