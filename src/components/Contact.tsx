import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Github, Linkedin, ArrowUpRight, Copy, Check } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = (value: string, field: 'email' | 'phone') => {
    navigator.clipboard.writeText(value);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setStatus('error');
      return;
    }

    setStatus('sending');
    setTimeout(() => {
      setStatus('success');
      setFormState({ name: '', email: '', message: '' });
    }, 600);
  };

  return (
    <section
      id="contact"
      className="py-24 bg-[#040711] relative border-t border-white/[0.08] text-left overflow-hidden"
    >
      <div
        className="pointer-events-none absolute -bottom-24 left-1/3 w-[480px] h-[480px] rounded-full bg-blue-600/10 blur-[140px]"
        aria-hidden="true"
      />

      <div className="max-w-[1220px] mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Editorial Headline + Direct Contact Channels */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <span className="block text-xs font-bold tracking-[0.22em] uppercase text-amber-400 mb-3">
            Contact
          </span>
          <h2 className="leading-none">
            <span className="block font-editorial-italic text-white text-4xl sm:text-5xl">
              let&apos;s build
            </span>
            <span className="block font-condensed-display text-amber-400 text-6xl sm:text-7xl lg:text-[84px] leading-[0.9] mt-1">
              Together
            </span>
          </h2>

          <p className="mt-4 text-slate-300/90 text-sm sm:text-base leading-relaxed">
            Open to backend and software developer roles in Addis Ababa or remote. Reach out directly or send a note.
          </p>

          <div className="mt-8 space-y-3">
            {/* Email Channel */}
            <div className="bg-[#0b1020] border border-white/[0.08] hover:border-amber-400/50 p-4 rounded-xl flex items-center justify-between gap-3 transition-colors">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-full bg-amber-400 text-[#040711] flex items-center justify-center shrink-0">
                  <Mail size={16} />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-bold tracking-[0.16em] uppercase text-amber-400 block">
                    Email
                  </span>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="text-sm font-medium text-white hover:text-amber-300 transition-colors truncate block"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => handleCopy(PERSONAL_INFO.email, 'email')}
                  className="p-2 text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer"
                  aria-label="Copy email"
                  title="Copy email"
                >
                  {copiedField === 'email' ? <Check size={14} className="text-amber-400" /> : <Copy size={14} />}
                </button>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="p-2 text-amber-400 hover:text-white rounded-lg transition-colors"
                  aria-label="Send email"
                >
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>

            {/* Phone Channel */}
            <div className="bg-[#0b1020] border border-white/[0.08] hover:border-amber-400/50 p-4 rounded-xl flex items-center justify-between gap-3 transition-colors">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-full bg-amber-400 text-[#040711] flex items-center justify-center shrink-0">
                  <Phone size={16} />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-bold tracking-[0.16em] uppercase text-amber-400 block">
                    Phone
                  </span>
                  <a
                    href={`tel:${PERSONAL_INFO.phone}`}
                    className="text-sm font-medium text-white hover:text-amber-300 transition-colors tabular-nums block"
                  >
                    {PERSONAL_INFO.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => handleCopy(PERSONAL_INFO.phone, 'phone')}
                  className="p-2 text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer"
                  aria-label="Copy phone number"
                  title="Copy phone number"
                >
                  {copiedField === 'phone' ? <Check size={14} className="text-amber-400" /> : <Copy size={14} />}
                </button>
                <a
                  href={`tel:${PERSONAL_INFO.phone}`}
                  className="p-2 text-amber-400 hover:text-white rounded-lg transition-colors"
                  aria-label="Call phone"
                >
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>

            {/* Location & Socials Row */}
            <div className="bg-[#0b1020] border border-white/[0.08] p-4 rounded-xl flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/[0.06] text-amber-400 flex items-center justify-center shrink-0">
                  <MapPin size={16} />
                </div>
                <div>
                  <span className="text-[10px] font-bold tracking-[0.16em] uppercase text-slate-400 block">
                    Location
                  </span>
                  <span className="text-sm font-medium text-white">{PERSONAL_INFO.location}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={PERSONAL_INFO.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-slate-300 hover:text-amber-400 hover:border-amber-400/50 transition-colors"
                  aria-label="GitHub"
                >
                  <Github size={16} />
                </a>
                <a
                  href={PERSONAL_INFO.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-slate-300 hover:text-amber-400 hover:border-amber-400/50 transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={16} />
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Clean Interactive Message Form */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 bg-[#0b1020] border border-white/[0.08] p-6 sm:p-8 rounded-2xl"
        >
          <h3 className="text-lg font-bold text-white">Send a Message</h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 mb-6">
            Share details about an engineering role or project and I will reply promptly.
          </p>

          {status === 'success' ? (
            <div className="py-10 px-6 text-center bg-[#040711] rounded-xl border border-white/[0.08] space-y-3">
              <div className="w-14 h-14 rounded-full bg-amber-400 text-[#040711] flex items-center justify-center mx-auto shadow-[0_0_32px_rgba(245,158,11,0.35)]">
                <CheckCircle2 size={28} />
              </div>
              <h4 className="text-lg font-bold text-white">Message Sent</h4>
              <p className="text-xs sm:text-sm text-slate-300 max-w-sm mx-auto">
                Thanks for reaching out. I have received your message and will follow up soon.
              </p>
              <button
                onClick={() => setStatus('idle')}
                className="mt-2 px-5 py-2 border border-amber-400 text-amber-300 hover:bg-amber-400 hover:text-[#040711] text-xs font-bold rounded-lg transition-colors cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {status === 'error' && (
                <p className="text-amber-300 text-xs p-3 rounded-lg bg-amber-500/10 border border-amber-500/30 font-medium">
                  Please enter your name, email address, and message before submitting.
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="text-xs font-semibold text-slate-300 block mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Samuel Bekele"
                    className="w-full px-4 py-3 bg-[#040711] border border-white/[0.1] rounded-xl text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="text-xs font-semibold text-slate-300 block mb-1.5">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="samuel@company.com"
                    className="w-full px-4 py-3 bg-[#040711] border border-white/[0.1] rounded-xl text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="text-xs font-semibold text-slate-300 block mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Tell me about your team, role, or project..."
                  className="w-full px-4 py-3 bg-[#040711] border border-white/[0.1] rounded-xl text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full py-3.5 bg-amber-400 hover:bg-amber-300 text-[#040711] font-bold text-xs uppercase tracking-[0.12em] rounded-xl transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Send size={15} />
                <span>{status === 'sending' ? 'Sending...' : 'Send Message'}</span>
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
