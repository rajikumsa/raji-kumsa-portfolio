import { useState, CSSProperties } from 'react';
import { motion } from 'motion/react';
import { SKILL_GROUPS } from '../data';

export default function TechOrbit() {
  const [activeId, setActiveId] = useState<string>(SKILL_GROUPS[0].id);

  const innerTools = SKILL_GROUPS.filter((g) => g.ring === 'inner');
  const outerTools = SKILL_GROUPS.filter((g) => g.ring === 'outer');
  const activeGroup = SKILL_GROUPS.find((g) => g.id === activeId) || SKILL_GROUPS[0];

  return (
    <section
      id="stack"
      className="py-24 bg-[#040711] relative border-t border-white/[0.08] overflow-hidden"
    >
      {/* Subtle right-side cobalt glow */}
      <div
        className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-blue-600/15 blur-[130px]"
        aria-hidden="true"
      />

      <div className="max-w-[1220px] mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Clear & Short 8-Category Skills List with Staggered Animation */}
        <div className="lg:col-span-6 text-left">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="block text-xs font-bold tracking-[0.22em] uppercase text-amber-400 mb-3">
              Skills
            </span>
            <h2 className="leading-none">
              <span className="block font-editorial-italic text-white text-4xl sm:text-5xl">
                clear &amp; focused
              </span>
              <span className="block font-condensed-display text-amber-400 text-6xl sm:text-7xl lg:text-[84px] leading-[0.9] mt-1">
                My Skills
              </span>
            </h2>
          </motion.div>

          {/* Clean Short Animated Grid of All 8 Skill Groups */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {SKILL_GROUPS.map((group, index) => {
              const isSelected = activeId === group.id;
              return (
                <motion.button
                  key={group.id}
                  type="button"
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{ y: -2 }}
                  onMouseEnter={() => setActiveId(group.id)}
                  onFocus={() => setActiveId(group.id)}
                  onClick={() => setActiveId(group.id)}
                  className={`p-3.5 rounded-xl text-left border transition-colors duration-200 cursor-pointer ${
                    index === SKILL_GROUPS.length - 1 && SKILL_GROUPS.length % 2 === 1
                      ? 'sm:col-span-2'
                      : ''
                  } ${
                    isSelected
                      ? 'bg-[#101830] border-amber-400/70'
                      : 'bg-[#0b1020] border-white/[0.08] hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-xs font-bold uppercase tracking-wider"
                      style={{ color: isSelected ? '#fbbf24' : group.accent }}
                    >
                      {group.category}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs sm:text-[13px] text-slate-200 leading-snug font-medium">
                    {group.items.join(', ')}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Dual Concentric Animated Orbit */}
        <div className="lg:col-span-6 flex justify-center">
          <div
            className="orbit-stage relative w-[320px] h-[320px] sm:w-[440px] sm:h-[440px] lg:w-[490px] lg:h-[490px] select-none"
            style={
              {
                '--r-inner': 'clamp(84px, 22vw, 120px)',
                '--r-outer': 'clamp(136px, 36vw, 198px)',
              } as CSSProperties
            }
          >
            {/* Dashed concentric tracks */}
            <div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/20"
              style={{
                width: 'calc(var(--r-inner) * 2)',
                height: 'calc(var(--r-inner) * 2)',
              }}
            />
            <div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/15"
              style={{
                width: 'calc(var(--r-outer) * 2)',
                height: 'calc(var(--r-outer) * 2)',
              }}
            />

            {/* Glowing Core Sphere showing active category */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[104px] h-[104px] sm:w-[132px] sm:h-[132px] rounded-full grid place-items-center text-center px-2 bg-[radial-gradient(circle_at_35%_30%,#60a5fa,#2563eb_58%,#0f1d45)] shadow-[0_0_65px_rgba(37,99,235,0.75)] border border-white/20 transition-all duration-300">
              <div>
                <span className="block font-editorial-italic text-white text-sm sm:text-base leading-tight">
                  {activeGroup.category}
                </span>
                <span className="block text-[10px] font-bold text-amber-300 mt-0.5 tracking-wide">
                  {activeGroup.short}
                </span>
              </div>
            </div>

            {/* Inner Ring (Clockwise) */}
            <div className="orbit-ring-cw absolute inset-0 pointer-events-none">
              {innerTools.map((tool, i) => {
                const angle = (360 / innerTools.length) * i;
                const isSelected = activeId === tool.id;
                return (
                  <div
                    key={tool.id}
                    className="absolute left-1/2 top-1/2 w-0 h-0"
                    style={{
                      transform: `rotate(${angle}deg) translate(var(--r-inner)) rotate(-${angle}deg)`,
                    }}
                  >
                    <div className="orbit-upright-ccw">
                      <button
                        type="button"
                        onMouseEnter={() => setActiveId(tool.id)}
                        onFocus={() => setActiveId(tool.id)}
                        onClick={() => setActiveId(tool.id)}
                        aria-label={tool.category}
                        className={`pointer-events-auto -translate-x-1/2 -translate-y-1/2 px-3 py-2 rounded-xl flex items-center justify-center text-[11px] sm:text-xs font-extrabold tracking-tight transition-transform duration-200 cursor-pointer shadow-lg whitespace-nowrap ${
                          isSelected
                            ? 'scale-115 bg-amber-400 text-[#040711] ring-2 ring-amber-300/60'
                            : 'bg-[#0e162e] text-white border border-white/15 hover:scale-110 hover:border-amber-400'
                        }`}
                      >
                        <span style={{ color: isSelected ? '#040711' : tool.accent }}>
                          {tool.short}
                        </span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Outer Ring (Counter-Clockwise) */}
            <div className="orbit-ring-ccw absolute inset-0 pointer-events-none">
              {outerTools.map((tool, i) => {
                const angle = (360 / outerTools.length) * i;
                const isSelected = activeId === tool.id;
                return (
                  <div
                    key={tool.id}
                    className="absolute left-1/2 top-1/2 w-0 h-0"
                    style={{
                      transform: `rotate(${angle}deg) translate(var(--r-outer)) rotate(-${angle}deg)`,
                    }}
                  >
                    <div className="orbit-upright-cw">
                      <button
                        type="button"
                        onMouseEnter={() => setActiveId(tool.id)}
                        onFocus={() => setActiveId(tool.id)}
                        onClick={() => setActiveId(tool.id)}
                        aria-label={tool.category}
                        className={`pointer-events-auto -translate-x-1/2 -translate-y-1/2 px-3 py-2 rounded-xl flex items-center justify-center text-[11px] sm:text-xs font-extrabold tracking-tight transition-transform duration-200 cursor-pointer shadow-lg whitespace-nowrap ${
                          isSelected
                            ? 'scale-115 bg-amber-400 text-[#040711] ring-2 ring-amber-300/60'
                            : 'bg-[#0b1020] text-white border border-white/15 hover:scale-110 hover:border-amber-400'
                        }`}
                      >
                        <span style={{ color: isSelected ? '#040711' : tool.accent }}>
                          {tool.short}
                        </span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
