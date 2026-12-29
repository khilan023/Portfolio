import React from 'react';
import { ArrowUp } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/profile';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-rule bg-obsidian">
      <div className="mx-auto flex max-w-[1480px] flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="flex items-center gap-4">
          <span className="flex h-7 w-7 items-center justify-center border border-cream/25 font-display text-[10px] font-bold tracking-[0.08em] text-cream">
            {PROFILE.monogram}
          </span>
          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-cream">
              {PROFILE.fullName}
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-cream-subtle">
              {PROFILE.location}
            </p>
          </div>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="link-underline font-mono text-[10px] uppercase tracking-[0.18em] text-cream-subtle transition-colors hover:text-cream"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center justify-between gap-6 md:justify-end">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-cream-subtle">
            © {new Date().getFullYear()} Khilan Kaneriya
          </p>
          <a
            href="#home"
            aria-label="Back to top"
            className="flex h-8 w-8 items-center justify-center border border-rule text-cream-muted transition-colors hover:border-ember-bright hover:bg-ember/15 hover:text-cream"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
};
