import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { submitContactForm } from '../services/api';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import SectionTitle from '../components/SectionTitle';
import Button from '../components/Button';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
  website: '',
};

export default function Contact() {
  const prefersReduced = usePrefersReducedMotion();
  const [form, setForm] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: ignore if clipboard API unavailable
    }
  };

  const validate = () => {
    const errors = {};
    const name = form.fullName.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

    if (name.length < 2 || name.length > 100) {
      errors.fullName = 'Please enter your full name (2–100 characters).';
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (subject.length < 3 || subject.length > 160) {
      errors.subject = 'Please enter a clear subject (3–160 characters).';
    }
    if (message.length < 10 || message.length > 3000) {
      errors.message = 'Please write a message of at least 10 characters.';
    }

    return errors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatus({ type: 'error', message: 'Please fix the highlighted fields below.' });
      return;
    }

    setSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    try {
      const result = await submitContactForm({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
        website: form.website,
      });

      setStatus({
        type: 'success',
        message:
          result?.message ||
          'Thank you! Your message has been sent successfully. I will get back to you soon.',
      });
      setForm(INITIAL_FORM);
      setFieldErrors({});
    } catch (err) {
      setStatus({
        type: 'error',
        message:
          err.message ||
          'Something went wrong while sending your message. Please try again or email directly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 bg-[#090B12] border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          index="07"
          eyebrow="Get In Touch"
          title="Let&apos;s Build Something"
          highlight="Exceptional Together"
          subtitle="Open to internships, full-stack projects, and AI / data engineering collaborations. Send a message directly."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Studio Info Column */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-5"
          >
            <div className="dark-surface rounded-2xl p-7 space-y-6">
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  Direct Channels
                </h3>
                <p className="mt-1.5 text-sm text-[#94A3B8] leading-relaxed">
                  Messages submitted here are persisted securely and forwarded directly to my inbox.
                </p>
              </div>

              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-3 p-4 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="flex items-center gap-3.5 min-w-0 group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-violet-500/12 border border-violet-500/25 text-violet-300 flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-mono uppercase tracking-wider text-[#64748B]">
                        Email
                      </p>
                      <p className="text-sm font-medium text-white group-hover:text-violet-300 transition-colors truncate">
                        {PERSONAL_INFO.email}
                      </p>
                    </div>
                  </a>

                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label="Copy email address"
                    className="p-2 rounded-lg bg-white/[0.04] border border-white/10 text-slate-300 hover:text-white hover:border-violet-400/40 transition-colors cursor-pointer shrink-0"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                <div className="flex items-center gap-3.5 p-4 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                  <div className="w-10 h-10 rounded-lg bg-violet-500/12 border border-violet-500/25 text-violet-300 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-[#64748B]">
                      Location
                    </p>
                    <p className="text-sm font-medium text-white">{PERSONAL_INFO.location}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.07]">
                <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#64748B] mb-3">
                  Profiles
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/[0.04] border border-white/10 text-xs sm:text-sm font-medium text-slate-200 hover:border-violet-400/50 hover:text-white transition-colors"
                  >
                    <Github className="w-4 h-4 text-violet-300" />
                    <span>GitHub</span>
                  </a>

                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/[0.04] border border-white/10 text-xs sm:text-sm font-medium text-slate-200 hover:border-sky-400/50 hover:text-white transition-colors"
                  >
                    <Linkedin className="w-4 h-4 text-sky-300" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Form Column */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="dark-surface rounded-2xl p-7 sm:p-9 space-y-5"
            >
              {/* Honeypot */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={handleChange}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-[11px] font-mono uppercase tracking-wider text-slate-300 mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Abinesh R"
                    aria-invalid={Boolean(fieldErrors.fullName)}
                    className={`w-full px-4 py-3 rounded-xl bg-[#07080D] border text-sm text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-violet-500/35 focus:border-violet-400 transition-all ${
                      fieldErrors.fullName ? 'border-rose-500/70' : 'border-white/10'
                    }`}
                  />
                  {fieldErrors.fullName && (
                    <p className="mt-1.5 text-xs text-rose-400">{fieldErrors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-[11px] font-mono uppercase tracking-wider text-slate-300 mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(fieldErrors.email)}
                    className={`w-full px-4 py-3 rounded-xl bg-[#07080D] border text-sm text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-violet-500/35 focus:border-violet-400 transition-all ${
                      fieldErrors.email ? 'border-rose-500/70' : 'border-white/10'
                    }`}
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-xs text-rose-400">{fieldErrors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-[11px] font-mono uppercase tracking-wider text-slate-300 mb-2"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Internship / Full-Stack Project Inquiry"
                  aria-invalid={Boolean(fieldErrors.subject)}
                  className={`w-full px-4 py-3 rounded-xl bg-[#07080D] border text-sm text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-violet-500/35 focus:border-violet-400 transition-all ${
                    fieldErrors.subject ? 'border-rose-500/70' : 'border-white/10'
                  }`}
                />
                {fieldErrors.subject && (
                  <p className="mt-1.5 text-xs text-rose-400">{fieldErrors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-[11px] font-mono uppercase tracking-wider text-slate-300 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about the opportunity, timeline, or project details..."
                  aria-invalid={Boolean(fieldErrors.message)}
                  className={`w-full px-4 py-3 rounded-xl bg-[#07080D] border text-sm text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-violet-500/35 focus:border-violet-400 transition-all resize-y ${
                    fieldErrors.message ? 'border-rose-500/70' : 'border-white/10'
                  }`}
                />
                {fieldErrors.message && (
                  <p className="mt-1.5 text-xs text-rose-400">{fieldErrors.message}</p>
                )}
              </div>

              {status.type !== 'idle' && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`flex items-start gap-3 p-4 rounded-xl border text-sm ${
                    status.type === 'success'
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                      : 'bg-rose-500/10 border-rose-500/30 text-rose-200'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  )}
                  <span>{status.message}</span>
                </div>
              )}

              <div className="pt-1 flex justify-end">
                <Button
                  type="submit"
                  size="lg"
                  disabled={submitting}
                  className="w-full sm:w-auto"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
