import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  Github,
  ExternalLink,
  Eye,
  X,
  Server,
  Globe,
  Database,
  ShieldCheck,
  Code2,
  Sparkles,
  Cpu,
  Layers,
  CheckCircle2,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  LayoutGrid,
  Orbit,
} from 'lucide-react';
import { PROJECTS_DATA } from '../data';
import { Project } from '../types';

interface SpiralSlide {
  id: string;
  project: Project;
  number: string;
  tag: string;
  title: string;
  subtitle: string;
  stack: string;
  kind: 'api' | 'web' | 'game' | 'architecture' | 'database' | 'testing';
}

function SlideAnimatedIcon({
  kind,
  reducedMotion,
}: {
  kind: SpiralSlide['kind'];
  reducedMotion: boolean;
}) {
  if (kind === 'api' || kind === 'architecture') {
    return (
      <div className="relative w-12 h-12 rounded-xl bg-[#040711] border border-amber-400/40 flex items-center justify-center shrink-0 overflow-hidden">
        {!reducedMotion && (
          <motion.span
            animate={{ opacity: [0.2, 0.7, 0.2] }}
            transition={{ duration: 2.2, repeat: Infinity }}
            className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.22),transparent_70%)]"
          />
        )}
        {kind === 'api' ? (
          <Server size={19} className="text-amber-400 relative z-10" />
        ) : (
          <Layers size={19} className="text-amber-400 relative z-10" />
        )}
      </div>
    );
  }

  if (kind === 'database' || kind === 'testing') {
    return (
      <div className="relative w-12 h-12 rounded-xl bg-[#040711] border border-sky-400/40 flex items-center justify-center shrink-0 overflow-hidden">
        {kind === 'database' ? (
          <Database size={19} className="text-sky-400" />
        ) : (
          <ShieldCheck size={19} className="text-emerald-400" />
        )}
      </div>
    );
  }

  if (kind === 'web') {
    return (
      <div className="relative w-12 h-12 rounded-xl bg-[#040711] border border-sky-400/40 flex items-center justify-center shrink-0 overflow-hidden">
        <motion.div
          animate={reducedMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-1 rounded-lg border border-dashed border-sky-400/25 pointer-events-none"
        />
        <Globe size={19} className="text-sky-400 relative z-10" />
      </div>
    );
  }

  return (
    <div className="relative w-12 h-12 rounded-xl bg-[#040711] border border-white/25 flex items-center justify-center shrink-0 overflow-hidden">
      <div className="relative w-9 h-7 flex items-center justify-between px-1">
        <div className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 border-l border-dashed border-white/15" />
        <motion.div
          animate={reducedMotion ? undefined : { y: [-5, 5, -5] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-1 h-3 rounded-full bg-amber-400"
        />
        <motion.div
          animate={reducedMotion ? undefined : { x: [-9, 9, -9], y: [-5, 5, -2, -5] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
          className="w-1.5 h-1.5 rounded-full bg-white"
        />
        <motion.div
          animate={reducedMotion ? undefined : { y: [5, -5, 5] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-1 h-3 rounded-full bg-sky-400"
        />
      </div>
    </div>
  );
}

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [viewMode, setViewMode] = useState<'spiral' | 'grid'>('spiral');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isAutoPlay, setIsAutoPlay] = useState<boolean>(true);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const shouldReduceMotion = Boolean(useReducedMotion());

  const categories = ['All', 'Backend', 'Web', 'Experiments'];

  const apiProject = PROJECTS_DATA.find((p) => p.id === 'dormitory-api') ?? PROJECTS_DATA[0];
  const webProject = PROJECTS_DATA.find((p) => p.id === 'raji-portfolio') ?? PROJECTS_DATA[1] ?? PROJECTS_DATA[0];
  const gameProject = PROJECTS_DATA.find((p) => p.id === 'ping-pong') ?? PROJECTS_DATA[2] ?? PROJECTS_DATA[0];

  const allSlides: SpiralSlide[] = [
    {
      id: 'slide-api',
      project: apiProject,
      number: '01',
      tag: 'Backend API',
      title: apiProject.title,
      subtitle: apiProject.description,
      stack: 'C# · ASP.NET Core · REST',
      kind: 'api',
    },
    {
      id: 'slide-web',
      project: webProject,
      number: '02',
      tag: 'Web App',
      title: webProject.title,
      subtitle: webProject.description,
      stack: 'React · TypeScript · Motion',
      kind: 'web',
    },
    {
      id: 'slide-game',
      project: gameProject,
      number: '03',
      tag: 'Experiments',
      title: gameProject.title,
      subtitle: gameProject.description,
      stack: 'Python · Pygame · Physics',
      kind: 'game',
    },
    {
      id: 'slide-arch',
      project: apiProject,
      number: '04',
      tag: 'Backend Architecture',
      title: 'Clean Architecture & Unit of Work',
      subtitle: 'Repository isolation separating domain entities, EF Core DbContext, and REST controllers.',
      stack: 'Clean Architecture · EF Core',
      kind: 'architecture',
    },
    {
      id: 'slide-sql',
      project: apiProject,
      number: '05',
      tag: 'Backend Testing',
      title: 'Automated xUnit & Moq Test Suite',
      subtitle: 'Unit & integration verification with sanitized queries and full Swagger OpenAPI docs.',
      stack: 'xUnit · Moq · SQL Server',
      kind: 'testing',
    },
    {
      id: 'slide-cv',
      project: webProject,
      number: '06',
      tag: 'Web UI System',
      title: 'Interactive CV & Visual Modules',
      subtitle: '60fps interactive 3D architecture views, particle effects, and print-ready resume export.',
      stack: 'Tailwind · Vite · Motion',
      kind: 'database',
    },
  ];

  const visibleSlides = allSlides.filter((slide) => {
    if (selectedCategory === 'All') return true;
    return slide.project.category === selectedCategory;
  });

  const safeIndex = visibleSlides.length > 0 ? activeIndex % visibleSlides.length : 0;
  const focusedSlide = visibleSlides[safeIndex] ?? visibleSlides[0];

  useEffect(() => {
    setActiveIndex(0);
  }, [selectedCategory]);

  useEffect(() => {
    if (viewMode !== 'spiral' || !isAutoPlay || isHovered || shouldReduceMotion || visibleSlides.length <= 1) {
      return;
    }
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % visibleSlides.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [viewMode, isAutoPlay, isHovered, shouldReduceMotion, visibleSlides.length]);

  const handleStep = (dir: -1 | 1) => {
    if (visibleSlides.length === 0) return;
    setActiveIndex((prev) => (prev + dir + visibleSlides.length) % visibleSlides.length);
  };

  return (
    <section
      id="projects"
      className="py-16 bg-[#040711] relative border-t border-white/[0.08] text-left overflow-hidden"
    >
      {/* Ambient Radial Aura */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] h-[360px] rounded-full bg-blue-600/12 blur-[130px]"
        aria-hidden="true"
      />

      <div className="max-w-[1220px] mx-auto px-6 relative z-10">
        {/* Header + Filter Tabs + Spiral/Grid Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 mb-8"
        >
          <div>
            <span className="block text-xs font-bold tracking-[0.22em] uppercase text-amber-400 mb-2">
              Selected Work
            </span>
            <h2 className="leading-none">
              <span className="block font-editorial-italic text-white text-3xl sm:text-4xl">
                things I&apos;ve
              </span>
              <span className="block font-condensed-display text-amber-400 text-5xl sm:text-6xl lg:text-[72px] leading-[0.9] mt-1">
                Built &amp; Shipped
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
            {/* Category Filter Tabs */}
            <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#0b1020] border border-white/[0.08] rounded-xl">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`relative px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive ? 'text-[#040711]' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="projectsFilterActive"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 bg-amber-400 rounded-lg"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>

            {/* Spiral / Grid View Toggle */}
            <div className="inline-flex items-center gap-1 p-1 bg-[#0b1020] border border-white/[0.08] rounded-xl">
              <button
                type="button"
                onClick={() => setViewMode('spiral')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  viewMode === 'spiral' ? 'bg-amber-400 text-[#040711]' : 'text-slate-300 hover:text-white'
                }`}
              >
                <Orbit size={13} />
                <span>Spiral</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  viewMode === 'grid' ? 'bg-amber-400 text-[#040711]' : 'text-slate-300 hover:text-white'
                }`}
              >
                <LayoutGrid size={13} />
                <span>Grid</span>
              </button>
            </div>
          </div>
        </motion.div>

        {viewMode === 'spiral' ? (
          <div>
            {/* Interactive 3D Spiral Gallery Stage */}
            <div
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="relative h-[340px] sm:h-[370px] w-full flex items-center justify-center overflow-hidden rounded-3xl bg-[#070b18]/65 border border-white/[0.07]"
              style={{ perspective: '1300px' }}
            >
              {/* Faint Helical Orbit Track Arc */}
              <div
                className="pointer-events-none absolute w-[680px] h-[220px] rounded-full border border-dashed border-amber-400/20 -rotate-6"
                aria-hidden="true"
              />

              {/* 3D Spiral Cards */}
              <div className="relative w-full h-full flex items-center justify-center [transform-style:preserve-3d]">
                {visibleSlides.map((slide, index) => {
                  const total = visibleSlides.length;
                  let delta = index - safeIndex;
                  if (delta > total / 2) delta -= total;
                  if (delta < -total / 2) delta += total;

                  const absDelta = Math.abs(delta);
                  const isFront = delta === 0;
                  const isHidden = absDelta > 2;

                  return (
                    <motion.div
                      key={slide.id}
                      onClick={() => {
                        if (isFront) {
                          setActiveProject(slide.project);
                        } else {
                          setActiveIndex(index);
                        }
                      }}
                      animate={{
                        x: delta * 215,
                        y: delta * 34,
                        z: -absDelta * 130,
                        rotateY: delta * -22,
                        rotateZ: delta * 3,
                        scale: Math.max(0.68, 1 - absDelta * 0.14),
                        opacity: isHidden ? 0 : Math.max(0.32, 1 - absDelta * 0.28),
                      }}
                      transition={{
                        type: 'spring',
                        stiffness: 240,
                        damping: 26,
                      }}
                      style={{
                        zIndex: 30 - absDelta * 6,
                        pointerEvents: isHidden ? 'none' : 'auto',
                      }}
                      className={`absolute w-[275px] sm:w-[325px] rounded-2xl p-5 cursor-pointer select-none border transition-colors duration-200 ${
                        isFront
                          ? 'bg-[#0b1020] border-amber-400/70 shadow-[0_24px_60px_rgba(37,99,235,0.28)]'
                          : 'bg-[#090e1c]/95 border-white/[0.09] hover:border-amber-400/40'
                      }`}
                    >
                      <div className="flex items-start gap-3.5">
                        <SlideAnimatedIcon kind={slide.kind} reducedMotion={shouldReduceMotion} />
                        <div className="min-w-0 flex-1">
                          <span className="text-[11px] font-bold tracking-[0.14em] uppercase text-amber-400 block">
                            {slide.number} · {slide.tag}
                          </span>
                          <h3 className="text-base sm:text-lg font-bold text-white leading-snug mt-0.5 line-clamp-1">
                            {slide.title}
                          </h3>
                          <p className="text-[11px] font-medium text-slate-400 mt-0.5 truncate">
                            {slide.stack}
                          </p>
                        </div>
                      </div>

                      <p className="mt-3.5 text-xs sm:text-sm text-slate-300/90 leading-relaxed line-clamp-2">
                        {slide.subtitle}
                      </p>

                      <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          {slide.project.githubUrl && (
                            <a
                              href={slide.project.githubUrl}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1 px-2.5 py-1 bg-white/[0.06] hover:bg-white text-white hover:text-[#040711] text-[11px] font-semibold rounded-md transition-colors"
                            >
                              <Github size={12} />
                              <span>Code</span>
                            </a>
                          )}
                          {slide.project.liveDemoUrl && (
                            <a
                              href={slide.project.liveDemoUrl}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1 px-2.5 py-1 bg-amber-400 hover:bg-amber-300 text-[#040711] text-[11px] font-bold rounded-md transition-colors"
                            >
                              <ExternalLink size={12} />
                              <span>{slide.project.demoLabel || 'Demo'}</span>
                            </a>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveProject(slide.project);
                          }}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-300 hover:text-amber-200 cursor-pointer"
                        >
                          <Eye size={13} />
                          <span>Details</span>
                          <ArrowUpRight size={12} />
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Left / Right Spiral Navigation Controls */}
              {visibleSlides.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => handleStep(-1)}
                    aria-label="Previous spiral card"
                    className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-40 w-10 h-10 rounded-full bg-[#0b1020]/90 hover:bg-amber-400 text-white hover:text-[#040711] border border-white/15 flex items-center justify-center transition-colors cursor-pointer shadow-lg"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStep(1)}
                    aria-label="Next spiral card"
                    className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-40 w-10 h-10 rounded-full bg-[#0b1020]/90 hover:bg-amber-400 text-white hover:text-[#040711] border border-white/15 flex items-center justify-center transition-colors cursor-pointer shadow-lg"
                  >
                    <ChevronRight size={18} />
                  </button>
                </>
              )}

              {/* Bottom Spiral Control Strip */}
              <div className="absolute bottom-3.5 left-5 right-5 z-40 flex items-center justify-between gap-4">
                <div className="flex items-center gap-1.5">
                  {visibleSlides.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Select ${slide.title}`}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        idx === safeIndex ? 'w-6 bg-amber-400' : 'w-2 bg-white/25 hover:bg-white/50'
                      }`}
                    />
                  ))}
                </div>

                {visibleSlides.length > 1 && !shouldReduceMotion && (
                  <button
                    type="button"
                    onClick={() => setIsAutoPlay((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0b1020]/90 border border-white/15 text-[11px] font-medium text-slate-300 hover:text-amber-300 transition-colors cursor-pointer"
                  >
                    {isAutoPlay ? <Pause size={11} /> : <Play size={11} />}
                    <span>{isAutoPlay ? 'Spinning' : 'Paused'}</span>
                  </button>
                )}
              </div>
            </div>

            {focusedSlide && (
              <p className="mt-3 text-center text-xs text-slate-400">
                Click any card to rotate the spiral · Click the front card or <span className="text-amber-400 font-semibold">Details</span> to inspect architecture
              </p>
            )}
          </div>
        ) : (
          /* Grid View Fallback */
          <motion.div
            layout
            className={`grid grid-cols-1 gap-4 ${
              PROJECTS_DATA.filter((p) => selectedCategory === 'All' || p.category === selectedCategory).length >= 3
                ? 'md:grid-cols-3'
                : 'md:grid-cols-2'
            }`}
          >
            {PROJECTS_DATA.filter((p) => selectedCategory === 'All' || p.category === selectedCategory).map(
              (proj, index) => (
                <motion.article
                  key={proj.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="bg-[#0b1020] border border-white/[0.08] hover:border-amber-400/50 rounded-2xl p-5 flex flex-col justify-between transition-colors"
                >
                  <div>
                    <span className="text-[11px] font-bold tracking-wider uppercase text-amber-400">
                      {String(index + 1).padStart(2, '0')} · {proj.category}
                    </span>
                    <h3 className="text-lg font-bold text-white mt-1">{proj.title}</h3>
                    <p className="text-xs text-slate-400 mt-0.5">{proj.technologies.slice(0, 4).join(' · ')}</p>
                    <p className="text-sm text-slate-300/90 mt-3 line-clamp-2">{proj.description}</p>
                  </div>
                  <div className="mt-4 pt-3.5 border-t border-white/[0.06] flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {proj.githubUrl && (
                        <a
                          href={proj.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-white/[0.06] hover:bg-white text-white hover:text-[#040711] text-xs font-semibold rounded-lg transition-colors"
                        >
                          <Github size={13} />
                          <span>Code</span>
                        </a>
                      )}
                      {proj.liveDemoUrl && (
                        <a
                          href={proj.liveDemoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-amber-400 hover:bg-amber-300 text-[#040711] text-xs font-bold rounded-lg transition-colors"
                        >
                          <ExternalLink size={13} />
                          <span>{proj.demoLabel || 'Demo'}</span>
                        </a>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveProject(proj)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-amber-300 hover:text-amber-200 cursor-pointer"
                    >
                      <Eye size={14} />
                      <span>Details</span>
                    </button>
                  </div>
                </motion.article>
              )
            )}
          </motion.div>
        )}
      </div>

      {/* Animated Project Details Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#0b1020] border border-white/15 rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 text-left relative shadow-2xl"
            >
              <button
                onClick={() => setActiveProject(null)}
                className="absolute top-5 right-5 p-2 rounded-lg bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition cursor-pointer"
                aria-label="Close Modal"
              >
                <X size={18} />
              </button>

              <div className="mb-5 pr-10">
                <span className="text-xs font-bold tracking-wider uppercase text-amber-400">
                  {activeProject.category} Project
                </span>
                <h3 className="text-2xl font-bold text-white mt-0.5">
                  {activeProject.title}
                </h3>
              </div>

              <div className="space-y-5 text-sm text-slate-300">
                <div>
                  <h4 className="inline-flex items-center gap-1.5 text-xs uppercase font-bold tracking-wider text-slate-400 mb-1.5">
                    <Code2 size={13} className="text-amber-400" />
                    <span>Overview</span>
                  </h4>
                  <p className="leading-relaxed">{activeProject.fullDescription}</p>
                </div>

                {activeProject.architecture && (
                  <div>
                    <h4 className="inline-flex items-center gap-1.5 text-xs uppercase font-bold tracking-wider text-slate-400 mb-1.5">
                      <Layers size={13} className="text-amber-400" />
                      <span>System Architecture</span>
                    </h4>
                    <p className="leading-relaxed bg-[#040711] p-4 rounded-xl border border-white/[0.08] text-xs text-slate-200">
                      {activeProject.architecture}
                    </p>
                  </div>
                )}

                <div>
                  <h4 className="inline-flex items-center gap-1.5 text-xs uppercase font-bold tracking-wider text-slate-400 mb-2">
                    <Sparkles size={13} className="text-amber-400" />
                    <span>Key Capabilities</span>
                  </h4>
                  <ul className="space-y-2">
                    {activeProject.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                        <CheckCircle2 size={14} className="text-amber-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="inline-flex items-center gap-1.5 text-xs uppercase font-bold tracking-wider text-slate-400 mb-1.5">
                    <Cpu size={13} className="text-amber-400" />
                    <span>Technologies</span>
                  </h4>
                  <p className="text-xs text-amber-300 font-medium">
                    {activeProject.technologies.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  {activeProject.githubUrl && (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white text-white hover:text-[#040711] font-semibold text-xs rounded-lg transition"
                    >
                      <Github size={15} />
                      <span>GitHub Repo</span>
                    </a>
                  )}
                  {activeProject.liveDemoUrl && (
                    <a
                      href={activeProject.liveDemoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-amber-400 hover:bg-amber-300 text-[#040711] font-bold text-xs rounded-lg transition"
                    >
                      <ExternalLink size={15} />
                      <span>{activeProject.demoLabel || 'Live Demo'}</span>
                    </a>
                  )}
                </div>

                <button
                  onClick={() => setActiveProject(null)}
                  className="px-4 py-2 text-xs text-slate-400 hover:text-white transition cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
