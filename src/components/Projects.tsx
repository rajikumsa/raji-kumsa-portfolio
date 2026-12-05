import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  Github,
  ExternalLink,
  Eye,
  X,
  Server,
  Smartphone,
  Globe,
  Database,
  ShieldCheck,
  Activity,
  Code2,
  Sparkles,
  Cpu,
  Layers,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import { PROJECTS_DATA } from '../data';
import { Project } from '../types';

function CompactProjectIcon({
  projectId,
  reducedMotion,
}: {
  projectId: string;
  reducedMotion: boolean;
}) {
  if (projectId === 'dormitory-api') {
    return (
      <div
        className="relative w-14 h-14 rounded-2xl bg-[#040711] border border-amber-400/35 flex items-center justify-center shrink-0 overflow-hidden shadow-[0_0_20px_rgba(245,158,11,0.12)]"
        title="REST API → Database & Tests"
      >
        {!reducedMotion && (
          <motion.span
            animate={{ opacity: [0.2, 0.7, 0.2], scale: [0.95, 1.05, 0.95] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.22),transparent_70%)] pointer-events-none"
          />
        )}
        <div className="relative z-10 flex flex-col items-center gap-1">
          <Server size={18} className="text-amber-400" />
          <div className="flex items-center gap-1">
            <motion.span
              animate={reducedMotion ? undefined : { opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.4, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-amber-400"
            />
            <Database size={11} className="text-sky-400" />
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 'fitness-app') {
    return (
      <div
        className="relative w-14 h-14 rounded-2xl bg-[#040711] border border-emerald-400/35 flex items-center justify-center shrink-0 overflow-hidden shadow-[0_0_20px_rgba(52,211,153,0.12)]"
        title="Android Mobile App + Live Sync"
      >
        {!reducedMotion && (
          <motion.span
            animate={{ scale: [0.75, 1.35], opacity: [0.55, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
            className="absolute w-9 h-9 rounded-full border border-emerald-400/50 pointer-events-none"
          />
        )}
        <div className="relative z-10 flex flex-col items-center">
          <Smartphone size={20} className="text-amber-400" />
          <motion.div
            animate={reducedMotion ? undefined : { scale: [1, 1.25, 1] }}
            transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
            className="-mt-3.5"
          >
            <Activity size={10} className="text-emerald-400" />
          </motion.div>
        </div>
      </div>
    );
  }

  if (projectId === 'raji-portfolio') {
    return (
      <div
        className="relative w-14 h-14 rounded-2xl bg-[#040711] border border-sky-400/35 flex items-center justify-center shrink-0 overflow-hidden shadow-[0_0_20px_rgba(56,189,248,0.12)]"
        title="React & Motion Web App"
      >
        <motion.div
          animate={reducedMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-1.5 rounded-xl border border-dashed border-sky-400/25 pointer-events-none"
        />
        <div className="relative z-10 flex items-center justify-center">
          <Globe size={20} className="text-sky-400" />
          <motion.div
            animate={reducedMotion ? undefined : { scale: [0.9, 1.2, 0.9], opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-1.5 -right-2 text-amber-400"
          >
            <Sparkles size={11} />
          </motion.div>
        </div>
      </div>
    );
  }

  // Ping Pong 2D Game: live animated mini Pong court inside the 56x56 icon
  return (
    <div
      className="relative w-14 h-14 rounded-2xl bg-[#040711] border border-white/20 flex items-center justify-center shrink-0 overflow-hidden shadow-[0_0_20px_rgba(37,99,235,0.14)]"
      title="60 FPS Physics Ping Pong"
    >
      <div className="relative w-10 h-8 flex items-center justify-between px-1">
        <div className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 border-l border-dashed border-white/15" />
        <motion.div
          animate={reducedMotion ? undefined : { y: [-6, 6, -6] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          className="w-1 h-3.5 rounded-full bg-amber-400"
        />
        <motion.div
          animate={
            reducedMotion
              ? undefined
              : { x: [-11, 11, -11], y: [-6, 6, -3, -6] }
          }
          transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
          className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_6px_#fff]"
        />
        <motion.div
          animate={reducedMotion ? undefined : { y: [6, -6, 6] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          className="w-1 h-3.5 rounded-full bg-sky-400"
        />
      </div>
    </div>
  );
}

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const shouldReduceMotion = Boolean(useReducedMotion());

  const categories = ['All', 'Backend', 'Mobile', 'Web', 'Experiments'];

  const filteredProjects = PROJECTS_DATA.filter((proj) => {
    if (selectedCategory === 'All') return true;
    return proj.category === selectedCategory;
  });

  return (
    <section
      id="projects"
      className="py-16 bg-[#040711] relative border-t border-white/[0.08] text-left overflow-hidden"
    >
      <div className="max-w-[1220px] mx-auto px-6 relative z-10">
        {/* Compact Header + Animated Sliding Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-8"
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

          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#0b1020] border border-white/[0.08] rounded-xl self-start md:self-auto">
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
        </motion.div>

        {/* Compact 2x2 Project Cards */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((proj, index) => {
              const numberLabel = String(index + 1).padStart(2, '0');

              return (
                <motion.article
                  key={proj.id}
                  layout
                  initial={{ opacity: 0, y: 14, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.32, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -3 }}
                  className="group bg-[#0b1020] border border-white/[0.08] hover:border-amber-400/50 rounded-2xl p-5 flex flex-col justify-between transition-colors duration-200 hover:shadow-[0_14px_36px_rgba(37,99,235,0.16)]"
                >
                  <div>
                    {/* Compact Top Row: Explaining Animated Icon + Title + Stack */}
                    <div className="flex items-start gap-4">
                      <div
                        onClick={() => setActiveProject(proj)}
                        className="cursor-pointer transition-transform duration-300 group-hover:scale-105"
                      >
                        <CompactProjectIcon
                          projectId={proj.id}
                          reducedMotion={shouldReduceMotion}
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 text-[11px] font-semibold tracking-wider uppercase text-amber-400">
                          <span className="tabular-nums">{numberLabel}</span>
                          <span aria-hidden="true" className="text-white/25">·</span>
                          <span>{proj.category}</span>
                        </div>

                        <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors mt-0.5 truncate">
                          {proj.title}
                        </h3>

                        <p className="text-[11px] font-medium text-slate-400 mt-0.5 truncate">
                          {proj.technologies.slice(0, 4).join(' · ')}
                        </p>
                      </div>
                    </div>

                    {/* Concise 2-Line Summary */}
                    <p className="text-slate-300/90 text-sm leading-relaxed mt-3.5 line-clamp-2">
                      {proj.description}
                    </p>
                  </div>

                  {/* Compact Footer Actions + Animated Detail Icon */}
                  <div className="mt-4 pt-3.5 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex items-center gap-2">
                      {proj.githubUrl && (
                        <a
                          href={proj.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-white/[0.06] hover:bg-white text-white hover:text-[#040711] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0"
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
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-amber-400 hover:bg-amber-300 text-[#040711] text-xs font-bold rounded-lg transition-colors whitespace-nowrap shrink-0"
                        >
                          <ExternalLink size={13} />
                          <span>{proj.demoLabel || 'Demo'}</span>
                        </a>
                      )}
                    </div>

                    <motion.button
                      type="button"
                      whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
                      whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                      onClick={() => setActiveProject(proj)}
                      className="group/detail inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-amber-400/15 border border-white/[0.08] hover:border-amber-400/50 text-xs font-semibold text-slate-300 hover:text-amber-300 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Eye
                        size={14}
                        className="text-amber-400 transition-transform duration-300 group-hover/detail:scale-110"
                      />
                      <span>Details</span>
                      <ArrowUpRight
                        size={13}
                        className="text-slate-400 group-hover/detail:text-amber-300 transition-transform duration-200 group-hover/detail:translate-x-0.5 group-hover/detail:-translate-y-0.5"
                      />
                    </motion.button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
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

              <div className="flex items-center gap-4 mb-5 pr-10">
                <CompactProjectIcon
                  projectId={activeProject.id}
                  reducedMotion={shouldReduceMotion}
                />
                <div>
                  <span className="text-xs font-bold tracking-wider uppercase text-amber-400">
                    {activeProject.category} Project
                  </span>
                  <h3 className="text-2xl font-bold text-white mt-0.5">
                    {activeProject.title}
                  </h3>
                </div>
              </div>

              <div className="space-y-5 text-sm text-slate-300">
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 }}
                >
                  <h4 className="inline-flex items-center gap-1.5 text-xs uppercase font-bold tracking-wider text-slate-400 mb-1.5">
                    <Code2 size={13} className="text-amber-400" />
                    <span>Overview</span>
                  </h4>
                  <p className="leading-relaxed">{activeProject.fullDescription}</p>
                </motion.div>

                {activeProject.architecture && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <h4 className="inline-flex items-center gap-1.5 text-xs uppercase font-bold tracking-wider text-slate-400 mb-1.5">
                      <Layers size={13} className="text-amber-400" />
                      <span>System Architecture</span>
                    </h4>
                    <p className="leading-relaxed bg-[#040711] p-4 rounded-xl border border-white/[0.08] text-xs text-slate-200">
                      {activeProject.architecture}
                    </p>
                  </motion.div>
                )}

                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                >
                  <h4 className="inline-flex items-center gap-1.5 text-xs uppercase font-bold tracking-wider text-slate-400 mb-2">
                    <ShieldCheck size={13} className="text-amber-400" />
                    <span>Key Capabilities</span>
                  </h4>
                  <ul className="space-y-2">
                    {activeProject.features.map((feat, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.18 + idx * 0.04 }}
                        className="flex items-start gap-2.5 text-xs text-slate-300"
                      >
                        <CheckCircle2 size={14} className="text-amber-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.22 }}
                >
                  <h4 className="inline-flex items-center gap-1.5 text-xs uppercase font-bold tracking-wider text-slate-400 mb-1.5">
                    <Cpu size={13} className="text-amber-400" />
                    <span>Technologies</span>
                  </h4>
                  <p className="text-xs text-amber-300 font-medium">
                    {activeProject.technologies.join(' · ')}
                  </p>
                </motion.div>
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
