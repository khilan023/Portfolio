import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/profile';
import { GitHubIcon, LinkedInIcon } from './Icons';
import { EDITORIAL_EASE } from './MotionPrimitives';

interface HeaderProps {
  activeSection: string;
}

export const Header: React.FC<HeaderProps> = ({ activeSection }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b border-rule backdrop-blur-md transition-colors duration-300 ${
        scrolled ? 'surface-header-glow shadow-[0_8px_30px_rgba(0,0,0,0.35)]' : 'surface-header-glow'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1480px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: KK Logo Monogram */}
        <a
          href="#home"
          className="group flex items-center gap-3 focus-visible:outline-none"
          aria-label="Khilan Kaneriya — Home"
        >
          <span className="flex h-8 w-8 items-center justify-center border border-cream/30 bg-burgundy-900/70 font-display text-xs font-bold tracking-[0.08em] text-cream transition-colors duration-300 group-hover:border-ember-bright group-hover:bg-ember/20">
            {PROFILE.monogram}
          </span>
          <span className="hidden font-display text-sm font-semibold uppercase tracking-[0.18em] text-cream sm:inline-block">
            {PROFILE.firstName}
          </span>
        </a>

        {/* Center: Minimal Editorial Navigation (Desktop) */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6 lg:gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`relative py-1 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors duration-200 ${
                  isActive ? 'text-cream' : 'text-cream-muted hover:text-cream'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-rule"
                    transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                    className="absolute inset-x-0 -bottom-1 h-[1.5px] bg-gradient-to-r from-cream via-ember-bright to-ember"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Social Icons + Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Khilan Kaneriya on GitHub"
            className="flex h-8 w-8 items-center justify-center border border-cream/20 bg-burgundy-950/40 text-cream-muted transition-all duration-200 hover:border-cream/60 hover:bg-cream/10 hover:text-cream"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Khilan Kaneriya on LinkedIn"
            className="flex h-8 w-8 items-center justify-center border border-cream/20 bg-burgundy-950/40 text-cream-muted transition-all duration-200 hover:border-cream/60 hover:bg-cream/10 hover:text-cream"
          >
            <LinkedInIcon className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="ml-1 flex h-8 w-8 items-center justify-center border border-cream/25 bg-burgundy-950/50 text-cream transition-colors hover:border-ember-bright md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            aria-label="Mobile navigation"
            className="overflow-hidden border-t border-rule bg-burgundy-950/98 md:hidden"
          >
            <div className="flex flex-col divide-y divide-rule">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={handleLinkClick}
                    className={`flex items-center justify-between px-6 py-4 font-mono text-xs uppercase tracking-[0.2em] transition-colors ${
                      isActive ? 'bg-burgundy-800/60 text-cream' : 'text-cream-muted hover:bg-burgundy-800/30 hover:text-cream'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-[10px] text-ember-bright">0{idx + 1}</span>
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
