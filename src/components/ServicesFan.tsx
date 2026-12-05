import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Server, Database, Smartphone, Box } from 'lucide-react';

interface CapabilityCard {
  id: string;
  number: string;
  titleLines: [string, string];
  tagline: string;
  stack: string;
  variant: 'cobalt' | 'amber';
  icon: typeof Server;
  desktopTransform: string;
  targetSection: string;
}

const CAPABILITIES: CapabilityCard[] = [
  {
    id: 'backend',
    number: '01',
    titleLines: ['Backend', 'APIs'],
    tagline: 'Clean RESTful services & architecture',
    stack: 'C# · ASP.NET Core · REST APIs',
    variant: 'cobalt',
    icon: Server,
    desktopTransform: 'rotate(-10deg) translateY(26px)',
    targetSection: 'projects',
  },
  {
    id: 'database',
    number: '02',
    titleLines: ['Data &', 'Databases'],
    tagline: 'Relational schemas, cleaning & analysis',
    stack: 'SQL Server · MySQL · Excel',
    variant: 'amber',
    icon: Database,
    desktopTransform: 'rotate(-3.5deg) translateY(4px)',
    targetSection: 'projects',
  },
  {
    id: 'android',
    number: '03',
    titleLines: ['Android', 'Mobile'],
    tagline: 'Native apps with real-time cloud sync',
    stack: 'Java · Android SDK · Firebase',
    variant: 'cobalt',
    icon: Smartphone,
    desktopTransform: 'rotate(3.5deg) translateY(4px)',
    targetSection: 'projects',
  },
  {
    id: 'frontend-media',
    number: '04',
    titleLines: ['Web &', 'Media'],
    tagline: 'Modern interfaces, design & video editing',
    stack: 'React · TypeScript · Premiere Pro',
    variant: 'amber',
    icon: Box,
    desktopTransform: 'rotate(10deg) translateY(26px)',
    targetSection: 'stack',
  },
];

export default function ServicesFan() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const scrollToProjects = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="capabilities"
      className="py-24 bg-[#040711] relative border-t border-white/[0.08] overflow-hidden"
    >
      {/* Subtle cobalt ambient radial behind the card fan */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[760px] h-[420px] rounded-full bg-blue-600/15 blur-[130px]"
        aria-hidden="true"
      />

      <div className="max-w-[1320px] mx-auto px-6 relative z-10 text-center">
        {/* Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="block text-xs font-bold tracking-[0.22em] uppercase text-amber-400 mb-3">
            Capabilities
          </span>
          <h2 className="leading-none">
            <span className="block font-editorial-italic text-white text-4xl sm:text-5xl lg:text-[64px]">
              from resilient APIs
            </span>
            <span className="block font-condensed-display text-amber-400 text-6xl sm:text-8xl lg:text-[116px] leading-[0.9] mt-1">
              To Mobile Apps
            </span>
          </h2>
        </motion.div>

        {/* Desktop Interactive Fanned Card Deck */}
        <div className="hidden lg:flex items-center justify-center mt-14 mb-16 h-[340px] relative">
          <div className="flex items-center justify-center -space-x-6">
            {CAPABILITIES.map((card, index) => {
              const Icon = card.icon;
              const isHovered = hoveredId === card.id;
              const isCobalt = card.variant === 'cobalt';

              return (
                <button
                  key={card.id}
                  type="button"
                  onMouseEnter={() => setHoveredId(card.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId(card.id)}
                  onBlur={() => setHoveredId(null)}
                  onClick={() => scrollToProjects(card.targetSection)}
                  style={{
                    transform: isHovered
                      ? 'rotate(0deg) translateY(-22px) scale(1.05)'
                      : card.desktopTransform,
                    zIndex: isHovered ? 40 : 10 + index,
                  }}
                  className={`w-[255px] h-[310px] rounded-3xl p-6 text-left flex flex-col justify-between transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer shadow-[0_24px_50px_rgba(0,0,0,0.65)] focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4 ${
                    isCobalt
                      ? 'bg-gradient-to-br from-[#162b63] via-[#0f1d45] to-[#0a132e] text-white border border-blue-400/25'
                      : 'bg-gradient-to-br from-amber-300 via-amber-400 to-amber-500 text-[#040711] border border-amber-200/60'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-xs font-bold tracking-[0.16em] tabular-nums ${
                          isCobalt ? 'text-amber-300' : 'text-[#040711]/75'
                        }`}
                      >
                        {card.number}
                      </span>
                      <Icon
                        size={20}
                        className={isCobalt ? 'text-amber-300' : 'text-[#040711]'}
                      />
                    </div>

                    <h3 className="font-condensed-display text-[42px] leading-[0.94] mt-5">
                      <span className="block">{card.titleLines[0]}</span>
                      <span className="block">{card.titleLines[1]}</span>
                    </h3>

                    <p
                      className={`text-xs leading-relaxed mt-3 font-medium ${
                        isCobalt ? 'text-slate-200/90' : 'text-[#040711]/80'
                      }`}
                    >
                      {card.tagline}
                    </p>
                  </div>

                  <div
                    className={`pt-4 border-t text-[11px] font-semibold tracking-wide ${
                      isCobalt
                        ? 'border-white/15 text-amber-300'
                        : 'border-[#040711]/15 text-[#040711]'
                    }`}
                  >
                    {card.stack}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile / Tablet 2x2 Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10 mb-10 lg:hidden text-left">
          {CAPABILITIES.map((card) => {
            const Icon = card.icon;
            const isCobalt = card.variant === 'cobalt';
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => scrollToProjects(card.targetSection)}
                className={`rounded-2xl p-5 flex flex-col justify-between min-h-[210px] transition-transform duration-200 active:scale-[0.98] cursor-pointer ${
                  isCobalt
                    ? 'bg-gradient-to-br from-[#162b63] to-[#0a132e] text-white border border-blue-400/25'
                    : 'bg-gradient-to-br from-amber-300 to-amber-500 text-[#040711] border border-amber-200/60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-[0.14em] tabular-nums opacity-80">
                      {card.number}
                    </span>
                    <Icon size={18} />
                  </div>
                  <h3 className="font-condensed-display text-3xl leading-[0.95] mt-3">
                    {card.titleLines[0]} {card.titleLines[1]}
                  </h3>
                  <p className="text-xs mt-2 opacity-85">{card.tagline}</p>
                </div>
                <div
                  className={`pt-3 mt-4 border-t text-[11px] font-semibold ${
                    isCobalt ? 'border-white/15 text-amber-300' : 'border-[#040711]/15 text-[#040711]'
                  }`}
                >
                  {card.stack}
                </div>
              </button>
            );
          })}
        </div>

        {/* Summary & Action */}
        <div className="max-w-xl mx-auto">
          <p className="text-slate-300/90 text-sm sm:text-base leading-relaxed">
            From database design and unit-tested C# APIs to responsive native Android apps, I build complete software systems ready for production.
          </p>
          <button
            onClick={() => scrollToProjects('projects')}
            className="mt-6 inline-flex items-center gap-2.5 px-6 py-3 bg-amber-400 hover:bg-amber-300 text-[#040711] text-xs font-bold uppercase tracking-[0.12em] rounded-xl transition-all duration-200 cursor-pointer shadow-[0_12px_34px_rgba(245,158,11,0.22)] hover:-translate-y-0.5 group"
          >
            <span>See Selected Work</span>
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
