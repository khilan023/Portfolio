import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { GitHubIcon, LinkedInIcon } from './Icons';
import { EditorialReveal, SectionEyebrow } from './MotionPrimitives';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      // Clipboard API fallback for restricted contexts
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-16 bg-obsidian"
    >
      <div className="mx-auto max-w-[1480px] border-x border-rule">
        {/* Main Contact Callout Banner */}
        <div className="surface-contact-banner border-b border-rule p-6 sm:p-10 lg:p-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <EditorialReveal className="lg:col-span-8">
              <SectionEyebrow index="06" label="Contact" />
              <h2
                id="contact-heading"
                className="mt-6 font-display text-[clamp(2.3rem,5vw,4.6rem)] font-medium uppercase leading-[0.95] tracking-[-0.03em] text-cream"
              >
                {PROFILE.contact.heading}
              </h2>
              <p className="mt-6 max-w-2xl text-[15px] leading-[1.7] text-cream/85 sm:text-base">
                {PROFILE.contact.description}
              </p>
            </EditorialReveal>

            <EditorialReveal delay={0.1} className="lg:col-span-4 lg:flex lg:flex-col lg:items-end">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-cream/75">
                Direct Email
              </p>
              <a
                href={PROFILE.mailtoUrl}
                className="mt-1.5 break-all font-display text-base font-medium text-cream underline decoration-cream/35 underline-offset-4 transition-colors hover:decoration-cream sm:text-lg"
              >
                {PROFILE.email}
              </a>
            </EditorialReveal>
          </div>

          {/* Primary Interactive Actions (No fake form!) */}
          <EditorialReveal delay={0.14} className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.mailtoUrl}
              className="group inline-flex items-center gap-2.5 border border-cream bg-cream px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-burgundy-950 transition-all duration-300 hover:border-burgundy-950 hover:bg-burgundy-950 hover:text-cream"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Email Me</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-live="polite"
              className="inline-flex items-center gap-2.5 border border-cream/40 bg-burgundy-950/45 px-5 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-cream backdrop-blur-sm transition-all duration-300 hover:border-cream hover:bg-burgundy-950/75"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                  <span>Email Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </EditorialReveal>
        </div>

        {/* Social Profile Panels */}
        <div className="grid grid-cols-1 sm:grid-cols-2">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between border-b border-rule bg-burgundy-950 p-6 transition-colors duration-300 hover:bg-burgundy-800/55 sm:border-b-0 sm:border-r sm:p-10"
          >
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center border border-rule bg-burgundy-900 text-cream transition-colors duration-300 group-hover:border-ember-bright group-hover:bg-ember/20">
                <GitHubIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ember-bright">
                  Code &amp; Repositories
                </p>
                <p className="mt-1 font-display text-xl font-medium uppercase tracking-[0.02em] text-cream">
                  GitHub
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-cream-subtle">
                  {PROFILE.githubHandle}
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-5 w-5 text-cream-subtle transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cream" />
          </a>

          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between bg-burgundy-950 p-6 transition-colors duration-300 hover:bg-burgundy-800/55 sm:p-10"
          >
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center border border-rule bg-burgundy-900 text-cream transition-colors duration-300 group-hover:border-ember-bright group-hover:bg-ember/20">
                <LinkedInIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ember-bright">
                  Professional Network
                </p>
                <p className="mt-1 font-display text-xl font-medium uppercase tracking-[0.02em] text-cream">
                  LinkedIn
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-cream-subtle">
                  {PROFILE.linkedinHandle}
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-5 w-5 text-cream-subtle transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cream" />
          </a>
        </div>
      </div>
    </section>
  );
};
