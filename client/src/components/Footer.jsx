import { ArrowUp, Download, Github, Linkedin, Mail } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';
import Button from './Button';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#05060A] border-t border-white/[0.08] overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[540px] h-px bg-gradient-to-r from-transparent via-violet-500/60 to-transparent"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/[0.07]">
          {/* Editorial Brand Block */}
          <div className="md:col-span-5 space-y-4">
            <div className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              {PERSONAL_INFO.displayName}
            </div>
            <p className="text-sm font-medium text-violet-300">{PERSONAL_INFO.title}</p>
            <p className="text-sm text-[#94A3B8] max-w-sm leading-relaxed">
              {PERSONAL_INFO.heroTagline}
            </p>
            <div className="pt-2">
              <Button
                href={PERSONAL_INFO.resumePath}
                download={PERSONAL_INFO.resumeFilename}
                size="sm"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </Button>
            </div>
          </div>

          {/* Navigation Index */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-mono uppercase tracking-[0.18em] text-[#64748B] mb-4">
              Index
            </h3>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-[#94A3B8] hover:text-white transition-colors inline-flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-violet-400/70" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-[0.18em] text-[#64748B]">
              Connect
            </h3>
            <div className="flex flex-col gap-3 text-sm">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-2.5 text-[#94A3B8] hover:text-white transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-violet-400 shrink-0" />
                <span>{PERSONAL_INFO.email}</span>
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-[#94A3B8] hover:text-white transition-colors"
              >
                <Github className="w-4 h-4 text-violet-400 shrink-0" />
                <span>github.com/Abinesh-lab</span>
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-[#94A3B8] hover:text-white transition-colors"
              >
                <Linkedin className="w-4 h-4 text-violet-400 shrink-0" />
                <span>LinkedIn Profile</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#64748B]">
          <p>
            &copy; {currentYear} {PERSONAL_INFO.name}. Engineered with React, Three.js &amp; MERN Stack.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-slate-200 font-medium hover:border-violet-400/50 hover:text-white transition-all cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
