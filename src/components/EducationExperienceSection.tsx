import React from 'react';
import { ArrowUpRight, GraduationCap, Briefcase } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { EditorialReveal, SectionEyebrow } from './MotionPrimitives';

export const EducationExperienceSection: React.FC = () => {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="scroll-mt-16 border-b border-rule bg-obsidian"
    >
      <div className="mx-auto max-w-[1480px] border-x border-rule">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* LEFT: Minimal Educational Timeline */}
          <div className="surface-wine-deep border-b border-rule p-6 sm:p-10 lg:col-span-5 lg:border-b-0 lg:border-r lg:p-14">
            <EditorialReveal>
              <SectionEyebrow index="04" label="Academic Background" />
              <h2
                id="education-heading"
                className="mt-5 font-display text-[clamp(2rem,3.4vw,3rem)] font-medium uppercase leading-[1] tracking-[-0.03em] text-cream"
              >
                Education.
              </h2>
            </EditorialReveal>

            <EditorialReveal delay={0.08} className="mt-10 border-l border-ember/60 pl-6">
              <div className="relative">
                {/* Timeline node */}
                <span
                  className="absolute -left-[29px] top-1.5 flex h-2.5 w-2.5 border border-ember-bright bg-burgundy-950"
                  aria-hidden="true"
                />

                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ember-bright">
                  <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{PROFILE.education.graduation}</span>
                </div>

                <h3 className="mt-4 font-display text-xl font-medium uppercase tracking-[0.01em] text-cream sm:text-2xl">
                  {PROFILE.education.degree}
                </h3>
                <p className="mt-1.5 text-[15px] font-medium text-cream/90">
                  {PROFILE.education.program}
                </p>
                <p className="mt-1 font-mono text-xs text-cream-muted">
                  {PROFILE.education.institution}, {PROFILE.education.location}
                </p>

                <p className="mt-5 border-t border-rule pt-5 text-sm leading-[1.68] text-cream-muted">
                  {PROFILE.education.focus}
                </p>
              </div>
            </EditorialReveal>
          </div>

          {/* RIGHT: CodeAlpha Machine Learning Internship Project Experience */}
          <div className="bg-burgundy-950 p-6 sm:p-10 lg:col-span-7 lg:p-14">
            <EditorialReveal>
              <SectionEyebrow index="05" label="Practical Experience" />
              <div className="mt-5 flex flex-wrap items-baseline justify-between gap-3">
                <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-medium uppercase leading-[1] tracking-[-0.03em] text-cream">
                  {PROFILE.internship.organization}
                </h2>
                <span className="inline-flex items-center gap-2 border border-rule bg-burgundy-900/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-cream-muted">
                  <Briefcase className="h-3 w-3 text-ember-bright" aria-hidden="true" />
                  ML Internship Projects
                </span>
              </div>

              <p className="mt-4 text-sm font-medium uppercase tracking-[0.12em] text-ember-bright font-mono">
                {PROFILE.internship.title}
              </p>
              <p className="mt-3 max-w-2xl text-[15px] leading-[1.68] text-cream-muted">
                {PROFILE.internship.summary}
              </p>
            </EditorialReveal>

            <div className="mt-8 grid grid-cols-1 gap-px border border-rule bg-rule sm:grid-cols-2">
              {PROFILE.internship.highlights.map((item, i) => (
                <EditorialReveal
                  key={item.project}
                  delay={0.08 * (i + 1)}
                  className="group flex flex-col justify-between bg-burgundy-900/80 p-6 transition-colors duration-300 hover:bg-burgundy-800/70"
                >
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ember-bright">
                      Project 0{i + 1}
                    </span>
                    <h3 className="mt-2 font-display text-lg font-medium uppercase tracking-[0.01em] text-cream">
                      {item.project}
                    </h3>
                    <p className="mt-3 text-[13px] leading-[1.65] text-cream-muted">
                      {item.detail}
                    </p>
                  </div>

                  <a
                    href={item.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline mt-6 inline-flex w-fit items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-cream transition-colors hover:text-ember-bright"
                  >
                    <span>Repository</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </EditorialReveal>
              ))}
            </div>

            <EditorialReveal delay={0.18} className="mt-6 flex flex-wrap gap-1.5">
              {PROFILE.internship.technologies.map((tech) => (
                <span
                  key={tech}
                  className="border border-rule bg-burgundy-900/50 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-cream-subtle"
                >
                  {tech}
                </span>
              ))}
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
