import { useState, MouseEvent } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, FileText } from 'lucide-react';

interface HeroProps {
  onOpenCV: () => void;
  profilePic: string;
}

function DevStackIcons({ reducedMotion }: { reducedMotion: boolean }) {
  const items = [
    {
      name: 'C#',
      delay: 0,
      node: (
        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#68217A] to-[#3B0F54] border border-purple-400/35 flex items-center justify-center shadow-[0_6px_18px_rgba(104,33,122,0.4)]">
          <span className="text-white font-extrabold text-base tracking-tight">C#</span>
        </div>
      ),
    },
    {
      name: 'ASP.NET Core',
      delay: 0.08,
      node: (
        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#512BD4] to-[#2B147D] border border-indigo-400/35 flex items-center justify-center shadow-[0_6px_18px_rgba(81,43,212,0.4)]">
          <span className="text-white font-bold text-[11px] tracking-tight">.NET</span>
        </div>
      ),
    },
    {
      name: 'React',
      delay: 0.16,
      node: (
        <div className="w-11 h-11 rounded-xl bg-[#0b1528] border border-sky-400/30 flex items-center justify-center shadow-[0_6px_18px_rgba(56,189,248,0.2)]">
          <svg viewBox="0 0 24 24" className="w-7 h-7 text-[#61DAFB]" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
            <ellipse cx="12" cy="12" rx="10" ry="4.2" />
            <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
          </svg>
        </div>
      ),
    },
    {
      name: 'TypeScript',
      delay: 0.24,
      node: (
        <div className="w-11 h-11 rounded-xl bg-[#3178C6] border border-blue-300/30 flex items-end justify-end p-1.5 shadow-[0_6px_18px_rgba(49,120,198,0.35)]">
          <span className="text-white font-extrabold text-sm leading-none tracking-tight">TS</span>
        </div>
      ),
    },
    {
      name: 'SQL Server / MySQL',
      delay: 0.32,
      node: (
        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#1d4ed8] to-[#0f172a] border border-blue-400/35 flex items-center justify-center shadow-[0_6px_18px_rgba(37,99,235,0.35)]">
          <svg viewBox="0 0 24 24" className="w-6 h-6 text-sky-300" fill="none" stroke="currentColor" strokeWidth="1.8">
            <ellipse cx="12" cy="5.5" rx="7" ry="2.5" />
            <path d="M5 5.5v6.5c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V5.5" />
            <path d="M5 12v6.5c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V12" />
          </svg>
        </div>
      ),
    },
  ];

  return (
    <div className="flex flex-wrap items-center gap-3">
      {items.map((item, idx) => (
        <motion.div
          key={item.name}
          title={item.name}
          initial={{ opacity: 0, y: 12 }}
          animate={
            reducedMotion
              ? { opacity: 1, y: 0 }
              : { opacity: 1, y: [0, -4, 0] }
          }
          transition={
            reducedMotion
              ? { duration: 0.4, delay: item.delay }
              : {
                  opacity: { duration: 0.4, delay: item.delay },
                  y: {
                    duration: 3.2 + idx * 0.25,
                    delay: item.delay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  },
                }
          }
          whileHover={{ scale: 1.12, y: -4 }}
          className="cursor-default select-none"
        >
          {item.node}
        </motion.div>
      ))}
    </div>
  );
}

function MobileDataMediaIcons({ reducedMotion }: { reducedMotion: boolean }) {
  const items = [
    {
      name: 'Android SDK & Java',
      delay: 0.06,
      node: (
        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#16a34a] to-[#14532d] border border-emerald-400/35 flex items-center justify-center shadow-[0_6px_18px_rgba(22,163,74,0.35)]">
          <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#a3e635]" fill="currentColor">
            <path d="M17.52 9.21l1.24-2.14a.44.44 0 00-.16-.6.44.44 0 00-.6.16l-1.26 2.18a7.47 7.47 0 00-9.48 0L6 6.63a.44.44 0 00-.6-.16.44.44 0 00-.16.6l1.24 2.14A7.2 7.2 0 003.5 15h17a7.2 7.2 0 00-2.98-5.79zM8.5 12.75a.85.85 0 110-1.7.85.85 0 010 1.7zm7 0a.85.85 0 110-1.7.85.85 0 010 1.7z" />
          </svg>
        </div>
      ),
    },
    {
      name: 'Firebase',
      delay: 0.14,
      node: (
        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#2a1a06] to-[#140d04] border border-amber-400/35 flex items-center justify-center shadow-[0_6px_18px_rgba(245,158,11,0.28)]">
          <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
            <path d="M5.5 17.5L7.6 4.4c.1-.7 1-.9 1.4-.3l2.6 4.7 3.1-3.4c.4-.5 1.2-.3 1.4.4L18.5 17.5 12 21l-6.5-3.5z" fill="#FFCA28" />
            <path d="M5.5 17.5L12 21l6.5-3.5-3.8-8.1-9.2 8.1z" fill="#F57C00" />
          </svg>
        </div>
      ),
    },
    {
      name: 'Adobe Premiere Pro',
      delay: 0.22,
      node: (
        <div className="w-11 h-11 rounded-xl bg-[#00005B] border border-[#9999FF]/45 flex items-center justify-center shadow-[0_6px_18px_rgba(153,153,255,0.25)]">
          <span className="text-[#9999FF] font-extrabold text-base tracking-tight">Pr</span>
        </div>
      ),
    },
    {
      name: 'Adobe Photoshop',
      delay: 0.3,
      node: (
        <div className="w-11 h-11 rounded-xl bg-[#001E36] border border-[#31A8FF]/45 flex items-center justify-center shadow-[0_6px_18px_rgba(49,168,255,0.25)]">
          <span className="text-[#31A8FF] font-extrabold text-base tracking-tight">Ps</span>
        </div>
      ),
    },
    {
      name: 'CapCut Video Editing',
      delay: 0.38,
      node: (
        <div className="w-11 h-11 rounded-xl bg-[#11131a] border border-white/25 flex items-center justify-center shadow-[0_6px_18px_rgba(255,255,255,0.1)]">
          <svg viewBox="0 0 24 24" className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 7l14 5-14 5" />
            <path d="M19 7L5 12l14 5" />
          </svg>
        </div>
      ),
    },
    {
      name: 'Excel & Data Analysis',
      delay: 0.46,
      node: (
        <div className="w-11 h-11 rounded-xl bg-[#107C41] border border-emerald-300/35 flex items-center justify-center shadow-[0_6px_18px_rgba(16,124,65,0.35)]">
          <span className="text-white font-extrabold text-sm tracking-tight">XLS</span>
        </div>
      ),
    },
  ];

  return (
    <div className="flex flex-wrap items-center justify-center lg:justify-end gap-3 max-w-[300px] lg:ml-auto">
      {items.map((item, idx) => (
        <motion.div
          key={item.name}
          title={item.name}
          initial={{ opacity: 0, y: 12 }}
          animate={
            reducedMotion
              ? { opacity: 1, y: 0 }
              : { opacity: 1, y: [0, -4, 0] }
          }
          transition={
            reducedMotion
              ? { duration: 0.4, delay: item.delay }
              : {
                  opacity: { duration: 0.4, delay: item.delay },
                  y: {
                    duration: 3.4 + idx * 0.22,
                    delay: item.delay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  },
                }
          }
          whileHover={{ scale: 1.12, y: -4 }}
          className="cursor-default select-none"
        >
          {item.node}
        </motion.div>
      ))}
    </div>
  );
}

export default function Hero({ onOpenCV, profilePic }: HeroProps) {
  const [mousePos, setMousePos] = useState({ x: 50, y: 45 });
  const shouldReduceMotion = Boolean(useReducedMotion());

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  const offsetX = shouldReduceMotion ? 0 : (mousePos.x - 50) * 0.14;
  const offsetY = shouldReduceMotion ? 0 : (mousePos.y - 45) * 0.14;

  const handleScrollTo = (id: string) => {
    const targetEl = document.getElementById(id);
    if (targetEl) {
      window.scrollTo({
        top: targetEl.offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative min-h-[92vh] flex items-center pt-24 pb-10 bg-[#040711] overflow-hidden"
    >
      {/* Engineering Grid Background + Ambient Violet/Cobalt Center Glow */}
      <div className="absolute inset-0 hero-grid-bg pointer-events-none" aria-hidden="true" />
      <div
        className="absolute inset-0 pointer-events-none select-none"
        style={{
          background:
            'radial-gradient(ellipse 520px 560px at 50% 54%, rgba(99, 102, 241, 0.42), rgba(37, 99, 235, 0.18) 46%, transparent 74%)',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 pointer-events-none select-none transition-opacity duration-500"
        style={{
          background: `radial-gradient(520px circle at ${mousePos.x}% ${mousePos.y}%, rgba(245, 158, 11, 0.08), transparent 70%)`,
        }}
        aria-hidden="true"
      />

      <div className="max-w-[1320px] mx-auto px-6 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-4">
          {/* LEFT WING: Monumental Headline + Dev Stack Icons + Intro + CTA */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1"
          >
            <h1 className="leading-none">
              <span className="block font-condensed-display text-white text-[72px] sm:text-[92px] lg:text-[104px] leading-[0.84]">
                Build
              </span>
              <span className="block font-editorial-italic text-white text-4xl sm:text-5xl lg:text-[54px] leading-none mt-1">
                systems
              </span>
            </h1>

            <span className="mt-8 mb-3 block text-[11px] font-bold tracking-[0.22em] uppercase text-amber-400">
              Dev Stack
            </span>

            <DevStackIcons reducedMotion={shouldReduceMotion} />

            <div className="mt-7 max-w-xs sm:max-w-sm">
              <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-amber-400">
                Backend &amp; Android Developer
              </p>
              <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                I architect tested C# &amp; ASP.NET Core APIs, then ship localized Android apps and clean web interfaces.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <motion.button
                type="button"
                whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                onClick={() => handleScrollTo('projects')}
                className="group px-6 py-3 bg-amber-400 hover:bg-amber-300 text-[#040711] text-[11px] font-extrabold tracking-[0.16em] uppercase rounded-full transition-colors duration-200 cursor-pointer inline-flex items-center gap-2 whitespace-nowrap shrink-0 shadow-[0_10px_30px_rgba(245,158,11,0.28)]"
              >
                <span>View My Work</span>
                <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
              </motion.button>

              <button
                type="button"
                onClick={onOpenCV}
                className="px-5 py-3 border border-white/20 hover:border-amber-400/60 text-slate-200 hover:text-amber-300 text-[11px] font-bold tracking-[0.14em] uppercase rounded-full transition-colors duration-200 cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <FileText size={13} className="text-amber-400" />
                <span>CV</span>
              </button>
            </div>
          </motion.div>

          {/* CENTER STAGE: Backlit Transparent Cutout Portrait with Smooth Bottom Feather */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 flex justify-center items-end order-1 lg:order-2"
          >
            <motion.div
              animate={shouldReduceMotion ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-[290px] sm:w-[360px] lg:w-[410px] aspect-[3/4] flex items-end justify-center group"
            >
              {/* Vibrant Backlit Cobalt / Indigo Halo behind Portrait */}
              <motion.div
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { scale: [1, 1.07, 1], opacity: [0.65, 0.9, 0.65] }
                }
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                  transform: `translate3d(${-offsetX * 1.3}px, ${-offsetY * 1.3}px, 0)`,
                }}
                className="absolute inset-8 rounded-full bg-indigo-500/45 blur-[64px] pointer-events-none transition-transform duration-300 ease-out"
                aria-hidden="true"
              />
              <motion.div
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { scale: [1.05, 0.95, 1.05], opacity: [0.25, 0.5, 0.25] }
                }
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-16 rounded-full bg-blue-400/25 blur-3xl pointer-events-none"
                aria-hidden="true"
              />

              {/* Feathered Transparent Portrait */}
              <div
                style={{
                  transform: `translate3d(${offsetX}px, ${offsetY}px, 0)`,
                }}
                className="relative z-10 w-full h-full hero-photo-feather overflow-hidden transition-transform duration-300 ease-out"
              >
                <img
                  src={profilePic}
                  alt="Raji Kumsa — Backend and Android Developer"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT WING: Monumental Amber Headline + Mobile, Data & Media Icons */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 flex flex-col items-center lg:items-end text-center lg:text-right order-3"
          >
            <div className="leading-none">
              <span className="block font-condensed-display text-amber-400 text-[72px] sm:text-[92px] lg:text-[104px] leading-[0.84]">
                Ship
              </span>
              <span className="block font-editorial-italic text-white text-4xl sm:text-5xl lg:text-[54px] leading-none mt-1">
                products
              </span>
            </div>

            <span className="mt-8 mb-3 block text-[11px] font-bold tracking-[0.22em] uppercase text-amber-400">
              Mobile, Data &amp; Media
            </span>

            <MobileDataMediaIcons reducedMotion={shouldReduceMotion} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
