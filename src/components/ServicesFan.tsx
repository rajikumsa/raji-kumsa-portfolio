import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Server, Database, Code2, Layers, Network, Minimize2, Maximize2 } from 'lucide-react';
import VenomButton from './VenomButton';

interface ArchitectureLayer {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  stack: string;
  accent: 'amber' | 'cobalt';
  icon: typeof Server;
  targetSection: string;
}

const LAYERS: ArchitectureLayer[] = [
  {
    id: 'frontend',
    number: '01',
    title: 'Frontend & Web UI',
    subtitle: 'Responsive, typed interfaces built for clarity and speed.',
    stack: 'React · TypeScript · HTML/CSS/JS',
    accent: 'cobalt',
    icon: Code2,
    targetSection: 'projects',
  },
  {
    id: 'backend',
    number: '02',
    title: 'Backend & REST APIs',
    subtitle: 'Clean architecture, endpoint validation, and xUnit testing.',
    stack: 'C# · ASP.NET Core · REST · xUnit',
    accent: 'amber',
    icon: Server,
    targetSection: 'projects',
  },
  {
    id: 'data',
    number: '03',
    title: 'Databases & Data',
    subtitle: 'Normalized schemas, query tuning, cleaning & Excel analysis.',
    stack: 'SQL Server · MySQL · Excel',
    accent: 'cobalt',
    icon: Database,
    targetSection: 'stack',
  },
  {
    id: 'it-media',
    number: '04',
    title: 'IT, Git & Media',
    subtitle: 'Networking support, version control & visual production.',
    stack: 'Networking · Git · Premiere · Photoshop',
    accent: 'amber',
    icon: Network,
    targetSection: 'stack',
  },
];

export default function ServicesFan() {
  const [isExploded, setIsExploded] = useState(true);
  const [activeId, setActiveId] = useState<string>('backend');
  const shouldReduceMotion = Boolean(useReducedMotion());

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="capabilities"
      className="py-20 bg-[#040711] relative border-t border-white/[0.08] overflow-hidden text-left"
    >
      {/* Subtle cobalt ambient radial */}
      <div
        className="pointer-events-none absolute left-1/4 top-1/2 -translate-y-1/2 w-[560px] h-[420px] rounded-full bg-blue-600/15 blur-[130px]"
        aria-hidden="true"
      />

      <div className="max-w-[1220px] mx-auto px-6 relative z-10">
        {/* Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <span className="block text-xs font-bold tracking-[0.22em] uppercase text-amber-400 mb-3">
              Capabilities &amp; Architecture
            </span>
            <h2 className="leading-none">
              <span className="block font-editorial-italic text-white text-4xl sm:text-5xl">
                from resilient APIs
              </span>
              <span className="block font-condensed-display text-amber-400 text-6xl sm:text-7xl lg:text-[84px] leading-[0.9] mt-1">
                To Full Systems
              </span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setIsExploded((prev) => !prev)}
            className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0b1020] hover:bg-[#11182d] border border-amber-400/40 text-xs font-bold uppercase tracking-[0.14em] text-amber-300 transition-colors cursor-pointer shrink-0"
          >
            {isExploded ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            <span>{isExploded ? 'Assemble Stack' : 'Explode View'}</span>
          </button>
        </motion.div>

        {/* 2-Column Interactive Exploded View + Capability Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Interactive 3D Isometric Exploded View Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative h-[360px] sm:h-[400px] rounded-3xl bg-[#0b1020]/70 border border-white/[0.08] flex items-center justify-center overflow-hidden select-none"
          >
            {/* Subtle CAD Grid Backdrop */}
            <div className="absolute inset-0 hero-grid-bg opacity-60 pointer-events-none" aria-hidden="true" />

            {/* Vertical Dashed Alignment Rails (visible when exploded) */}
            <motion.div
              animate={{ opacity: isExploded ? 0.55 : 0 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
              aria-hidden="true"
            >
              <div className="w-[210px] sm:w-[250px] h-[250px] border-x border-dashed border-amber-400/35 relative">
                {!shouldReduceMotion && isExploded && (
                  <>
                    <motion.span
                      animate={{ y: [0, 240, 0] }}
                      transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute -left-[3px] top-0 w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24]"
                    />
                    <motion.span
                      animate={{ y: [240, 0, 240] }}
                      transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute -right-[3px] top-0 w-1.5 h-1.5 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]"
                    />
                  </>
                )}
              </div>
            </motion.div>

            {/* Perspective 3D Isometric Layer Stack */}
            <div
              className="relative w-[250px] sm:w-[300px] h-[240px] flex items-center justify-center"
              style={{ perspective: '1100px' }}
            >
              {LAYERS.map((layer, index) => {
                const Icon = layer.icon;
                const isActive = activeId === layer.id;
                const isAmber = layer.accent === 'amber';

                // Vertical exploded separation vs compact assembled stack
                const explodedY = (index - 1.5) * 66;
                const stackedY = (index - 1.5) * 14;
                const targetY = isExploded ? explodedY : stackedY;
                const hoverLift = isActive ? -6 : 0;

                return (
                  <motion.button
                    key={layer.id}
                    type="button"
                    onMouseEnter={() => setActiveId(layer.id)}
                    onFocus={() => setActiveId(layer.id)}
                    onClick={() => setActiveId(layer.id)}
                    animate={{
                      y: targetY + hoverLift,
                      scale: isActive ? 1.05 : 1,
                      rotateX: 46,
                      rotateZ: -20,
                    }}
                    transition={{
                      type: 'spring',
                      stiffness: 220,
                      damping: 24,
                      delay: isExploded ? index * 0.04 : (3 - index) * 0.03,
                    }}
                    style={{
                      zIndex: 20 - index + (isActive ? 10 : 0),
                      transformStyle: 'preserve-3d',
                    }}
                    className={`absolute w-[220px] sm:w-[250px] h-[112px] rounded-2xl px-4 py-3 text-left flex flex-col justify-between cursor-pointer transition-colors duration-200 shadow-[0_18px_36px_rgba(0,0,0,0.65)] border ${
                      isActive
                        ? isAmber
                          ? 'bg-gradient-to-br from-amber-300 via-amber-400 to-amber-500 text-[#040711] border-amber-200 shadow-[0_0_32px_rgba(245,158,11,0.4)]'
                          : 'bg-gradient-to-br from-[#1e3a8a] via-[#172554] to-[#0b132b] text-white border-sky-400/70 shadow-[0_0_32px_rgba(56,189,248,0.35)]'
                        : isAmber
                          ? 'bg-[#171c2e]/95 text-white border-amber-400/35 hover:border-amber-400'
                          : 'bg-[#0e1528]/95 text-white border-blue-400/30 hover:border-sky-400'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-[10px] font-extrabold tracking-[0.16em] uppercase tabular-nums ${
                          isActive && isAmber ? 'text-[#040711]/80' : 'text-amber-400'
                        }`}
                      >
                        Layer {layer.number}
                      </span>
                      <Icon
                        size={15}
                        className={isActive && isAmber ? 'text-[#040711]' : 'text-amber-400'}
                      />
                    </div>
                    <div>
                      <p className="text-sm font-bold leading-tight">{layer.title}</p>
                      <p
                        className={`text-[10px] font-medium truncate mt-0.5 ${
                          isActive && isAmber ? 'text-[#040711]/75' : 'text-slate-400'
                        }`}
                      >
                        {layer.stack}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Bottom Corner Mode Indicator */}
            <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-[11px] text-slate-400 pointer-events-none">
              <span className="inline-flex items-center gap-1.5">
                <Layers size={12} className="text-amber-400" />
                <span>{isExploded ? 'Exploded View · 4 Layers' : 'Assembled System'}</span>
              </span>
              <span className="text-amber-300 font-medium">Hover or click a layer</span>
            </div>
          </motion.div>

          {/* Right Column: Synchronized Architectural Capability Rows */}
          <div className="lg:col-span-6 space-y-3">
            {LAYERS.map((layer, index) => {
              const Icon = layer.icon;
              const isSelected = activeId === layer.id;

              return (
                <motion.div
                  key={layer.id}
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.4, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  onMouseEnter={() => {
                    setActiveId(layer.id);
                    if (!isExploded) setIsExploded(true);
                  }}
                  onClick={() => {
                    setActiveId(layer.id);
                    if (!isExploded) setIsExploded(true);
                  }}
                  className={`p-4 sm:p-5 rounded-2xl border transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-[#0b1020] border-amber-400/60 shadow-[0_12px_30px_rgba(37,99,235,0.14)]'
                      : 'bg-[#0b1020]/50 border-white/[0.08] hover:border-white/25'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                          isSelected
                            ? 'bg-amber-400 text-[#040711]'
                            : 'bg-white/[0.04] border border-white/[0.08] text-amber-400'
                        }`}
                      >
                        <Icon size={18} />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-bold text-amber-400 tabular-nums">
                            {layer.number}
                          </span>
                          <h3 className="text-base font-bold text-white">{layer.title}</h3>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-300/90 mt-1">
                          {layer.subtitle}
                        </p>
                        <p className="text-[11px] font-medium text-slate-400 mt-1.5">
                          {layer.stack}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}

            <div className="pt-3">
              <VenomButton onClick={() => scrollToSection('projects')}>
                <span>See Selected Work</span>
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </VenomButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
