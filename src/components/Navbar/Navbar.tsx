import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Download, Crown } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { SectionId, useMagic } from '../../context/MagicContext';

const NAV_LINKS: Array<{ id: SectionId; label: string }> = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'events', label: 'Events' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const { activeSection, introOpen } = useMagic();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (introOpen) return null;

  const isLightSection =
    activeSection === 'about' ||
    activeSection === 'projects' ||
    activeSection === 'events' ||
    activeSection === 'contact';

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? isLightSection
              ? 'bg-ivory/90 text-navy border-b border-gold/40 shadow-sm backdrop-blur-md py-3'
              : 'bg-navy/88 text-ivory border-b border-gold/30 shadow-royal backdrop-blur-md py-3'
            : 'bg-transparent text-ivory py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          {/* Royal Monogram Crest */}
          <button
            type="button"
            onClick={() => scrollToSection('hero')}
            className="flex items-center gap-3 group"
          >
            <div className="w-10 h-10 rounded-full border border-gold/75 bg-navy flex items-center justify-center shadow-gold-sm group-hover:scale-105 transition-transform">
              <Crown className="w-4 h-4 text-gold" />
            </div>
            <div className="text-left leading-tight">
              <span className="block font-display text-sm tracking-[0.2em] font-bold">
                SHARVESH <span className="text-gold">RAM</span>
              </span>
              <span
                className={`block text-[10px] tracking-[0.22em] uppercase ${
                  scrolled && isLightSection ? 'text-navy/65' : 'text-ivory/60'
                }`}
              >
                The Royal Magic
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((item) => {
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`relative px-3.5 py-2 text-xs font-medium tracking-[0.12em] uppercase transition-colors ${
                    active
                      ? scrolled && isLightSection
                        ? 'text-burgundy font-semibold'
                        : 'text-gold-light font-semibold'
                      : scrolled && isLightSection
                      ? 'text-navy/75 hover:text-burgundy'
                      : 'text-ivory/75 hover:text-gold-light'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-gold-underline"
                      className="absolute left-3 right-3 bottom-0.5 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Resume Download CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href={PERSONAL_INFO.resumeUrl}
              download="Sharvesh_Ram_SV_Resume.docx"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold/70 bg-navy text-gold-light hover:bg-gold hover:text-navy text-[11px] font-display font-semibold tracking-[0.16em] uppercase transition-all shadow-gold-sm"
            >
              <Download className="w-3.5 h-3.5" />
              Resume
            </a>
            <button
              type="button"
              aria-label="Toggle Menu"
              onClick={() => setMobileOpen((v) => !v)}
              className={`lg:hidden p-2 rounded-lg border border-gold/50 ${
                scrolled && isLightSection ? 'text-navy bg-ivory' : 'text-gold bg-navy/80'
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-4 top-20 z-50 rounded-2xl bg-navy/97 backdrop-blur-xl border border-gold/45 shadow-royal p-5 lg:hidden"
          >
            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`text-left px-4 py-3 rounded-xl font-display text-xs tracking-[0.2em] uppercase transition ${
                    activeSection === item.id
                      ? 'bg-burgundy/60 text-gold-light border border-gold/40'
                      : 'text-ivory/85 hover:bg-navy-light'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <a
                href={PERSONAL_INFO.resumeUrl}
                download="Sharvesh_Ram_SV_Resume.docx"
                className="mt-3 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-gold-dark via-gold to-gold-light text-navy font-display font-bold text-xs tracking-[0.18em] uppercase"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
