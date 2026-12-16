import { useId, ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface VenomButtonProps {
  onClick?: () => void;
  children: ReactNode;
  className?: string;
  variant?: 'amber' | 'obsidian';
}

export default function VenomButton({
  onClick,
  children,
  className = '',
  variant = 'amber',
}: VenomButtonProps) {
  const rawId = useId();
  const filterId = `venom-goo-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const shouldReduceMotion = Boolean(useReducedMotion());

  const isAmber = variant === 'amber';
  const blobColor = isAmber ? 'bg-amber-400' : 'bg-[#0b1020]';

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={shouldReduceMotion ? undefined : 'hover'}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
      initial="rest"
      className={`group relative inline-flex items-center justify-center px-7 py-3.5 rounded-full cursor-pointer select-none whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-amber-400 focus-visible:outline-offset-4 ${className}`}
    >
      {/* Hidden SVG Gooey Filter for liquid symbiotic tendrils */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <filter id={filterId} x="-40%" y="-80%" width="180%" height="260%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6.5" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      {/* Gooey Venom Layer (kept separate from crisp typography) */}
      <span
        className="absolute inset-0 pointer-events-none"
        style={shouldReduceMotion ? undefined : { filter: `url(#${filterId})` }}
        aria-hidden="true"
      >
        {/* Core Pill Body */}
        <span
          className={`absolute inset-0 rounded-full transition-colors duration-300 ${
            isAmber
              ? 'bg-amber-400 group-hover:bg-amber-300'
              : 'bg-[#0b1020] border border-amber-400/60 group-hover:bg-amber-400'
          }`}
        />

        {/* Symbiotic Liquid Droplets / Tendrils that ooze on hover */}
        {!shouldReduceMotion && (
          <>
            <motion.span
              variants={{
                rest: { y: 0, x: 0, scale: 0.7 },
                hover: {
                  y: -15,
                  x: -8,
                  scale: 1.15,
                  transition: { type: 'spring', stiffness: 260, damping: 14 },
                },
              }}
              className={`absolute left-5 top-1 w-6 h-6 rounded-full ${blobColor}`}
            />
            <motion.span
              variants={{
                rest: { y: 0, x: 0, scale: 0.65 },
                hover: {
                  y: 16,
                  x: 4,
                  scale: 1.25,
                  transition: { type: 'spring', stiffness: 240, damping: 13, delay: 0.03 },
                },
              }}
              className={`absolute left-1/3 bottom-1 w-7 h-7 rounded-full ${blobColor}`}
            />
            <motion.span
              variants={{
                rest: { y: 0, x: 0, scale: 0.65 },
                hover: {
                  y: -14,
                  x: 10,
                  scale: 1.1,
                  transition: { type: 'spring', stiffness: 270, damping: 15, delay: 0.05 },
                },
              }}
              className={`absolute right-10 top-1 w-5 h-5 rounded-full ${blobColor}`}
            />
            <motion.span
              variants={{
                rest: { y: 0, x: 0, scale: 0.6 },
                hover: {
                  y: 14,
                  x: -10,
                  scale: 1.05,
                  transition: { type: 'spring', stiffness: 230, damping: 13, delay: 0.06 },
                },
              }}
              className={`absolute right-5 bottom-1 w-6 h-6 rounded-full ${blobColor}`}
            />
          </>
        )}
      </span>

      {/* Ambient Glow Ring */}
      <span
        className="absolute inset-0 rounded-full shadow-[0_10px_32px_rgba(245,158,11,0.32)] group-hover:shadow-[0_14px_42px_rgba(245,158,11,0.5)] transition-shadow duration-300 pointer-events-none"
        aria-hidden="true"
      />

      {/* Crisp Unfiltered Label & Icon */}
      <span
        className={`relative z-10 inline-flex items-center gap-2 text-[11px] font-extrabold tracking-[0.16em] uppercase ${
          isAmber ? 'text-[#040711]' : 'text-amber-300 group-hover:text-[#040711]'
        }`}
      >
        {children}
      </span>
    </motion.button>
  );
}
