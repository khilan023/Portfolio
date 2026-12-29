import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { EDITORIAL_EASE } from './MotionPrimitives';

export const HeroGrid: React.FC = () => {
  return (
    <section
      id="home"
      aria-label="Hero showcase"
      className="relative scroll-mt-16 border-b border-rule bg-obsidian"
    >
      {/* Framed architectural container matching the reference composition */}
      <div className="mx-auto max-w-[1480px] border-x border-rule">
        {/* MAIN ASYMMETRICAL HERO MATRIX */}
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:min-h-[680px] xl:min-h-[730px]">
          {/* ==========================================================
              PANEL 01 — HERO (Large Left Architectural Column)
              ========================================================== */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
            className="surface-hero-left relative flex flex-col justify-between border-b border-rule p-6 sm:p-10 lg:col-span-5 lg:border-b-0 lg:border-r lg:p-12"
          >
            {/* Top monumental typography */}
            <div className="relative z-10">
              <div className="mb-6 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-cream-subtle">
                <span>PORTFOLIO / 2026</span>
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-ember-bright" aria-hidden="true" />
                  OPEN TO OPPORTUNITIES
                </span>
              </div>

              <h1 className="font-display text-[clamp(2.9rem,5.4vw,4.85rem)] font-medium uppercase leading-[0.94] tracking-[-0.03em] text-cream">
                <span className="block">{PROFILE.firstName}</span>
                <span className="block">{PROFILE.lastName}</span>
              </h1>

              <div className="mt-5 flex flex-col gap-1.5 border-l border-ember/70 pl-4">
                <p className="font-display text-sm font-medium uppercase tracking-[0.18em] text-cream sm:text-[15px]">
                  {PROFILE.title}
                </p>
                <p className="font-mono text-[11px] tracking-[0.06em] text-cream-muted">
                  {PROFILE.subtitle}
                </p>
              </div>
            </div>

            {/* Calm negative space middle + Lower narrative & CTAs */}
            <div className="relative z-10 mt-14 lg:mt-auto lg:pt-14">
              <p className="max-w-md text-[15px] leading-[1.65] text-cream-muted sm:text-base">
                {PROFILE.heroIntro}
              </p>

              {/* Editorial CTA row */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#work"
                  className="group inline-flex items-center gap-2.5 border border-cream bg-cream px-5 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-burgundy-950 transition-all duration-300 hover:border-ember-bright hover:bg-ember-bright hover:text-cream"
                >
                  <span>Explore My Work</span>
                  <ArrowDownRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2.5 border border-cream/30 bg-burgundy-950/40 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-cream transition-all duration-300 hover:border-ember-bright hover:bg-ember/20"
                >
                  <span>Let&apos;s Connect</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>

              {/* Bottom editorial metadata band (mirrors reference bottom-left strip) */}
              <div className="mt-9 border-t border-rule pt-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cream-subtle">
                      Academic Track
                    </p>
                    <p className="mt-1 font-display text-sm font-medium uppercase tracking-[0.06em] text-cream">
                      B.Tech CSE — AI
                    </p>
                    <p className="text-xs text-cream-muted">
                      Parul University, Vadodara · Expected 2027
                    </p>
                  </div>
                  <div className="sm:text-right">
                    <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-cream-subtle">
                      <MapPin className="h-3 w-3 text-ember-bright" aria-hidden="true" />
                      Based In
                    </p>
                    <p className="mt-1 text-xs font-medium text-cream">
                      {PROFILE.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ==========================================================
              RIGHT 7-COLUMN ARCHITECTURAL 3×3 GRID (Matches Reference)
              ========================================================== */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-3 lg:grid-rows-[minmax(290px,1.55fr)_minmax(150px,0.8fr)_minmax(195px,1fr)]">
            {/* PANEL 02 — PROFESSIONAL SPECIALIZATION (Row 1, Col 1) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EDITORIAL_EASE }}
              className="surface-crimson-panel relative flex min-h-[240px] flex-col justify-between border-b border-rule p-6 sm:border-r lg:min-h-0"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-cream/85">
                {PROFILE.specialization.index}
              </span>

              <div className="my-6 lg:my-0">
                <h2 className="font-display text-2xl font-medium uppercase leading-[1.08] tracking-[-0.02em] text-cream xl:text-[26px]">
                  AI &amp;
                  <br />
                  MACHINE
                  <br />
                  LEARNING
                </h2>
              </div>

              <p className="font-mono text-[10.5px] leading-[1.6] tracking-[0.04em] text-cream/80">
                {PROFILE.specialization.stackLine}
              </p>
            </motion.div>

            {/* PANEL 03 — REPLACEABLE PORTRAIT PLATE (Row 1, Col 2) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease: EDITORIAL_EASE }}
              className="portrait-plate-bg group relative flex min-h-[280px] flex-col justify-end overflow-hidden border-b border-rule sm:border-r-0 lg:min-h-0 lg:border-r"
            >
              {PROFILE.portraitImage ? (
                <>
                  <img
                    src={PROFILE.portraitImage}
                    alt={PROFILE.portraitAlt}
                    className="absolute inset-0 h-full w-full object-cover object-top grayscale contrast-110 transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  {/* Editorial crimson wash echoing reference portrait treatment */}
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-crimson/85 via-burgundy-700/20 to-transparent mix-blend-multiply"
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-burgundy-950/80 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                </>
              ) : (
                /* Intentional editorial monogram plate — zero unrelated face, zero 404 */
                <div
                  className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center p-6"
                  aria-hidden="true"
                >
                  {/* Subtle studio aperture framing lines */}
                  <div className="relative flex h-44 w-36 items-center justify-center border border-cream/20">
                    <span className="absolute -left-px -top-px h-3 w-3 border-l-2 border-t-2 border-ember-bright/80" />
                    <span className="absolute -right-px -top-px h-3 w-3 border-r-2 border-t-2 border-ember-bright/80" />
                    <span className="absolute -bottom-px -left-px h-3 w-3 border-b-2 border-l-2 border-ember-bright/80" />
                    <span className="absolute -bottom-px -right-px h-3 w-3 border-b-2 border-r-2 border-ember-bright/80" />

                    <div className="text-center">
                      <span className="block font-display text-5xl font-semibold tracking-[-0.04em] text-cream/90">
                        {PROFILE.monogram}
                      </span>
                      <span className="mt-2 block font-mono text-[9px] uppercase tracking-[0.26em] text-cream/60">
                        PORTRAIT SLOT
                      </span>
                    </div>
                  </div>
                  <p className="mt-4 font-mono text-[9px] tracking-[0.14em] text-cream/45">
                    khilan-portrait.jpg
                  </p>
                </div>
              )}

              {/* Bottom identity caption mirroring reference portrait plate */}
              <div className="relative z-10 bg-gradient-to-t from-burgundy-950/90 via-crimson/35 to-transparent p-5 pt-10">
                <p className="font-display text-sm font-semibold tracking-[0.02em] text-cream">
                  {PROFILE.fullName}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-cream/80">
                  AI &amp; ML Developer
                </p>
              </div>
            </motion.div>

            {/* PANEL 05 — FEATURED WORK (Row 1, Col 3 — Radiant Ember Accent) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2, ease: EDITORIAL_EASE }}
              className="surface-ember-panel relative flex min-h-[240px] flex-col justify-between border-b border-rule p-6 sm:col-span-2 lg:col-span-1 lg:min-h-0"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cream/85">
                  Selected Archive
                </span>
                <a
                  href="#work"
                  aria-label="Scroll to Featured Projects"
                  className="text-cream/85 transition-transform duration-300 hover:-translate-y-0.5 hover:translate-x-0.5 hover:text-cream"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <div className="mt-6 lg:mt-auto">
                <p className="font-display text-[3.5rem] font-medium leading-none tracking-[-0.04em] text-cream xl:text-[4rem]">
                  03
                </p>
                <p className="mt-2 font-display text-xs font-semibold uppercase tracking-[0.2em] text-cream">
                  FEATURED PROJECTS
                </p>

                <ul className="mt-4 divide-y divide-cream/20 border-t border-cream/20">
                  {PROJECTS.map((project) => (
                    <li key={project.id}>
                      <a
                        href={`#${project.id}`}
                        className="group flex items-center justify-between py-2 text-[11px] text-cream/90 transition-colors hover:text-cream"
                      >
                        <span className="flex items-center gap-2">
                          <span className="font-mono text-[10px] opacity-75">
                            {project.number}
                          </span>
                          <span className="font-medium">{project.shortTitle}</span>
                        </span>
                        <ArrowUpRight className="h-3 w-3 opacity-60 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* VISUAL STRIP — TILE 1: Heart Disease Monochrome Plate (Row 2, Col 1) */}
            <motion.a
              href="#project-01"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.24, ease: EDITORIAL_EASE }}
              aria-label="Jump to Project 01: Heart Disease Prediction"
              className="group relative block min-h-[155px] overflow-hidden border-b border-rule bg-neutral-200 sm:border-r lg:min-h-0"
            >
              <img
                src={PROJECTS[0].image}
                alt={PROJECTS[0].imageAlt}
                className="h-full w-full object-cover grayscale contrast-[1.06] transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-burgundy-950/15 transition-colors duration-300 group-hover:bg-crimson/45" />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-burgundy-950/85 to-transparent px-4 py-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-cream">
                  01 · Heart Disease
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-cream transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
            </motion.a>

            {/* PANEL 06 TEASER — WHAT I WORK WITH (Row 2, Col 2) */}
            <motion.a
              href="#skills"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.28, ease: EDITORIAL_EASE }}
              className="group flex min-h-[155px] flex-col items-center justify-center border-b border-rule bg-burgundy-800/75 p-5 text-center transition-colors duration-300 hover:bg-burgundy-700/85 lg:min-h-0 lg:border-r"
            >
              <span className="font-mono text-[9px] uppercase tracking-[0.26em] text-ember-bright">
                Core Stack
              </span>
              <p className="mt-2 font-display text-xs font-semibold uppercase tracking-[0.22em] text-cream transition-transform duration-300 group-hover:scale-[1.03]">
                WHAT I WORK WITH
              </p>
              <p className="mt-2.5 max-w-[180px] font-mono text-[10px] leading-relaxed text-cream-muted">
                Python · ML · Deep Learning · Flask · TensorFlow
              </p>
            </motion.a>

            {/* VISUAL STRIP — TILE 2: Speech Emotion Monochrome Plate (Row 2, Col 3) */}
            <motion.a
              href="#project-03"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.32, ease: EDITORIAL_EASE }}
              aria-label="Jump to Project 03: Speech Emotion Recognizer"
              className="group relative block min-h-[155px] overflow-hidden border-b border-rule bg-neutral-200 sm:col-span-2 lg:col-span-1 lg:min-h-0"
            >
              <img
                src={PROJECTS[2].image}
                alt={PROJECTS[2].imageAlt}
                className="h-full w-full object-cover grayscale contrast-[1.06] transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-burgundy-950/15 transition-colors duration-300 group-hover:bg-ember/45" />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-burgundy-950/85 to-transparent px-4 py-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-cream">
                  03 · Speech Emotion
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-cream transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
            </motion.a>

            {/* ROW 3, COL 1 — EDITORIAL INDEX ANCHOR (Matches Reference "02 PRODUCT RESEARCH") */}
            <motion.a
              href="#about"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.34, ease: EDITORIAL_EASE }}
              className="group flex min-h-[175px] flex-col justify-between border-b border-rule bg-burgundy-950 p-6 transition-colors duration-300 hover:bg-burgundy-800/55 sm:border-b-0 sm:border-r lg:min-h-0"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-cream-muted">
                  02
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-cream-subtle transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ember-bright" />
              </div>
              <div>
                <p className="font-display text-lg font-medium uppercase leading-[1.08] tracking-[-0.01em] text-cream">
                  A LITTLE
                  <br />
                  ABOUT ME
                </p>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-cream-subtle group-hover:text-cream-muted">
                  Read Profile ↓
                </p>
              </div>
            </motion.a>

            {/* PANEL 07 — CONTACT CALLOUT + FANNED PROJECT PREVIEWS (Row 3, Cols 2–3) */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.38, ease: EDITORIAL_EASE }}
              className="relative flex min-h-[195px] flex-col justify-between overflow-hidden bg-burgundy-950 p-6 lg:col-span-2 lg:min-h-0"
            >
              <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h2 className="font-display text-base font-semibold uppercase tracking-[0.06em] text-cream sm:text-lg">
                    HAVE A PROJECT IN MIND?
                    <br />
                    <span className="text-ember-bright">LET&apos;S CONNECT.</span>
                  </h2>
                  <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-cream-muted">
                    Open to internships, entry-level roles, and practical AI collaborations.
                  </p>
                </div>

                <a
                  href={PROFILE.mailtoUrl}
                  className="group inline-flex shrink-0 items-center gap-2 border border-cream/35 bg-burgundy-900/70 px-4 py-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-cream transition-all duration-300 hover:border-ember-bright hover:bg-ember hover:text-cream"
                >
                  <span>Email Me</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>

              {/* Fanned mini project preview strip — direct nod to the reference's bottom-right gallery cards */}
              <div className="relative z-10 mt-5 flex items-end justify-end -space-x-2 pt-2 pr-1">
                {PROJECTS.map((project, index) => {
                  const rotations = ['-rotate-6', 'rotate-1', 'rotate-6'];
                  return (
                    <a
                      key={project.id}
                      href={`#${project.id}`}
                      aria-label={`Preview ${project.title}`}
                      className={`group/card relative block h-14 w-20 overflow-hidden border-2 border-cream/85 bg-neutral-200 shadow-[0_8px_20px_rgba(0,0,0,0.45)] transition-all duration-300 hover:z-20 hover:-translate-y-1.5 hover:rotate-0 hover:border-ember-bright sm:h-16 sm:w-24 ${rotations[index]}`}
                    >
                      <img
                        src={project.image}
                        alt={project.shortTitle}
                        className="h-full w-full object-cover grayscale transition-all duration-300 group-hover/card:grayscale-0"
                      />
                    </a>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>

        {/* ==========================================================
            ATTACHED EDITORIAL BAND: PANEL 04 (Full Summary) + PANEL 06 (Full Tech List)
            ========================================================== */}
        <div className="grid grid-cols-1 border-t border-rule lg:grid-cols-12">
          {/* PANEL 04 — FULL "A LITTLE ABOUT ME" SUMMARY */}
          <div className="surface-wine-deep border-b border-rule p-6 sm:p-10 lg:col-span-7 lg:border-b-0 lg:border-r lg:p-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ember-bright">
              A LITTLE ABOUT ME
            </p>
            <div className="mt-6 space-y-4 text-[15px] leading-[1.72] text-cream-muted">
              {PROFILE.aboutSummary.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* PANEL 06 — COMPLETE "WHAT I WORK WITH" */}
          <div className="flex flex-col justify-between bg-burgundy-950/90 p-6 sm:p-10 lg:col-span-5 lg:p-12">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ember-bright">
                WHAT I WORK WITH
              </p>
              <h3 className="mt-3 font-display text-2xl font-medium uppercase tracking-[-0.02em] text-cream">
                Core Technical Interests
              </h3>
            </div>

            <ul className="mt-8 grid grid-cols-1 gap-px border border-rule bg-rule sm:grid-cols-3">
              {PROFILE.coreInterests.map((item) => (
                <li
                  key={item}
                  className="flex min-h-[58px] items-center justify-center bg-burgundy-900/95 px-3 py-3 text-center font-mono text-[11px] tracking-[0.04em] text-cream transition-colors duration-200 hover:bg-crimson/40"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
