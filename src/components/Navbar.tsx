import { useState, useEffect } from 'react';
import { Menu, X, Mail, Phone, Github } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

interface NavbarProps {
  onOpenCV: () => void;
}

const NAV_ITEMS = [
  { label: 'Work', href: '#projects' },
  { label: 'Services', href: '#capabilities' },
  { label: 'Tools', href: '#stack' },
  { label: 'About', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onOpenCV }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const sections = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.href.replace('#', ''));
        return {
          hash: item.href,
          top: el ? el.offsetTop - 130 : 0,
          bottom: el ? el.offsetTop + el.offsetHeight - 130 : 0,
        };
      });

      const currentScroll = window.scrollY;
      const currentSection = sections.find(
        (sec) => currentScroll >= sec.top && currentScroll < sec.bottom
      );

      if (currentSection) {
        setActiveHash(currentSection.hash);
      } else if (currentScroll < 200) {
        setActiveHash('#home');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false);
    setActiveHash(href);
    const targetEl = document.getElementById(href.replace('#', ''));
    if (targetEl) {
      window.scrollTo({
        top: targetEl.offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#040711]/90 backdrop-blur-xl border-b border-white/[0.08]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-6 h-[76px] flex items-center justify-between gap-8">
        {/* Zone 1: Editorial Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            setActiveHash('#home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="text-xl font-extrabold tracking-tight text-white hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
        >
          Raji<span className="text-amber-400">.</span>
        </a>

        {/* Zone 2: 5 Uppercase Single-line Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-[11px] font-semibold tracking-[0.2em] uppercase text-slate-300">
          {NAV_ITEMS.map((item) => {
            const isActive = activeHash === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.href);
                }}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-white group ${
                  isActive ? 'text-amber-400' : ''
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-amber-400 origin-left transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Pill Outline Hire / CV CTA */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <button
            onClick={onOpenCV}
            className="px-5 py-2 rounded-full border border-white/25 hover:border-amber-400 text-white hover:text-amber-400 text-[11px] font-bold tracking-[0.18em] uppercase transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
          >
            View CV
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex md:hidden items-center gap-2 shrink-0">
          <button
            onClick={onOpenCV}
            className="px-4 py-1.5 rounded-full border border-white/25 text-white text-[11px] font-bold tracking-[0.14em] uppercase whitespace-nowrap shrink-0"
          >
            View CV
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-300 hover:text-white rounded-lg transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0b1020] border-b border-white/[0.08] px-6 py-4 flex flex-col gap-1 text-left">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.href);
              }}
              className="py-2.5 text-xs tracking-[0.18em] uppercase text-slate-200 hover:text-amber-400 font-semibold transition-colors"
            >
              {item.label}
            </a>
          ))}

          <div className="pt-3 mt-2 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3 text-xs text-slate-300">
            <a href={`mailto:${PERSONAL_INFO.email}`} className="inline-flex items-center gap-1.5 text-amber-400">
              <Mail size={14} />
              <span>Email</span>
            </a>
            <a href={`tel:${PERSONAL_INFO.phone}`} className="inline-flex items-center gap-1.5 text-amber-400">
              <Phone size={14} />
              <span>{PERSONAL_INFO.phone}</span>
            </a>
            <a href={PERSONAL_INFO.socials.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-slate-300">
              <Github size={14} />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
