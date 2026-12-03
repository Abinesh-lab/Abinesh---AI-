import { AnimatePresence, motion } from 'framer-motion';

export default function Loader({ visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#07080D]"
          aria-label="Loading portfolio"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center gap-5"
          >
            <div className="relative flex items-center justify-center w-20 h-20 rounded-2xl bg-[#10131F] border border-white/10 shadow-[0_0_50px_-10px_rgba(139,92,246,0.45)]">
              <span className="font-display text-3xl font-bold tracking-tight text-white">
                AB<span className="text-violet-400">.</span>
              </span>
            </div>

            <div className="w-44 h-[2px] rounded-full bg-white/10 overflow-hidden">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-indigo-500 via-violet-400 to-sky-400"
              />
            </div>

            <p className="text-[11px] font-mono tracking-[0.26em] uppercase text-[#94A3B8]">
              Abinesh R &bull; Portfolio
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
