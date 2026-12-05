import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FileText, ArrowUpRight, ChevronDown } from 'lucide-react';
import { PERSONAL_INFO, EXPERIENCE_DATA } from '../data';

interface AboutExperienceProps {
  onOpenCV: () => void;
}

const KEY_FACTS = [
  { label: 'Based in', value: 'Addis Ababa, Ethiopia' },
  { label: 'Education', value: "BSc. Computer Science '25" },
  { label: 'University', value: 'Arsi University' },
  { label: 'Languages', value: 'English · Amharic · Afan Oromo' },
];

export default function AboutExperience({ onOpenCV }: AboutExperienceProps) {
  const [expandedId, setExpandedId] = useState<string | null>(EXPERIENCE_DATA[0]?.id ?? null);

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="experience"
      className="py-24 bg-[#040711] relative border-t border-white/[0.08] text-left overflow-hidden"
    >
      <div className="max-w-[1220px] mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Editorial About + Quick Facts */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <span className="block text-xs font-bold tracking-[0.22em] uppercase text-amber-400 mb-3">
            About &amp; Experience
          </span>
          <h2 className="leading-none">
            <span className="block font-editorial-italic text-white text-4xl sm:text-5xl">
              meet
            </span>
            <span className="block font-condensed-display text-amber-400 text-6xl sm:text-7xl leading-[0.9] mt-1">
              Raji Kumsa
            </span>
          </h2>

          <p className="mt-5 text-slate-300/90 text-sm sm:text-base leading-relaxed">
            {PERSONAL_INFO.bio}
          </p>

          {/* Clean Unboxed 2x2 Key Facts */}
          <dl className="mt-8 pt-6 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
            {KEY_FACTS.map((fact) => (
              <div key={fact.label}>
                <dt className="text-[11px] font-bold tracking-[0.14em] uppercase text-amber-400">
                  {fact.label}
                </dt>
                <dd className="text-sm font-medium text-white mt-1 tabular-nums">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              onClick={onOpenCV}
              className="px-5 py-2.5 bg-amber-400 hover:bg-amber-300 text-[#040711] text-xs font-bold rounded-xl transition-colors cursor-pointer inline-flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <FileText size={14} />
              <span>Open Complete CV</span>
            </button>
            <button
              onClick={scrollToContact}
              className="px-5 py-2.5 border border-amber-400/60 text-amber-300 hover:bg-amber-400 hover:text-[#040711] text-xs font-bold rounded-xl transition-colors cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight size={14} />
            </button>
          </div>
        </motion.div>

        {/* Right Column: Spacious Interactive Experience Accordion */}
        <div className="lg:col-span-7 space-y-3">
          {EXPERIENCE_DATA.map((exp, index) => {
            const isExpanded = expandedId === exp.id;
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className={`rounded-2xl border transition-colors duration-200 ${
                  isExpanded
                    ? 'bg-[#0b1020] border-amber-400/50'
                    : 'bg-[#0b1020]/60 border-white/[0.08] hover:border-white/20'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : exp.id)}
                  className="w-full p-5 sm:p-6 flex items-center justify-between gap-4 text-left cursor-pointer"
                  aria-expanded={isExpanded}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                      <h3 className="text-base sm:text-lg font-bold text-white">
                        {exp.role}
                      </h3>
                      <span className="text-xs font-semibold text-amber-400">
                        {exp.company}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1 tabular-nums">
                      {exp.period} · {exp.location}
                    </p>
                  </div>

                  <ChevronDown
                    size={18}
                    className={`text-slate-400 shrink-0 transition-transform duration-200 ${
                      isExpanded ? 'rotate-180 text-amber-400' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-5 pt-1 border-t border-white/[0.06]">
                        <ul className="mt-3 space-y-2 text-sm text-slate-300 leading-relaxed">
                          {exp.description.map((bullet, idx) => (
                            <li key={idx} className="flex items-start gap-2.5">
                              <span className="text-amber-400 mt-1 text-xs" aria-hidden="true">•</span>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                        <p className="mt-3 text-xs font-medium text-amber-300/90">
                          {exp.skillsApplied.join(' · ')}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
