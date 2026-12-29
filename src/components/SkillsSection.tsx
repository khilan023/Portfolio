import React from 'react';
import { SKILL_CATEGORIES } from '../data/skills';
import { EditorialReveal, SectionEyebrow } from './MotionPrimitives';

export const SkillsSection: React.FC = () => {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-16 border-b border-rule bg-obsidian"
    >
      <div className="mx-auto max-w-[1480px] border-x border-rule">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 border-b border-rule bg-burgundy-950 p-6 sm:p-10 md:flex-row md:items-end lg:p-14">
          <EditorialReveal>
            <SectionEyebrow index="02" label="Capabilities" />
            <h2
              id="skills-heading"
              className="mt-5 font-display text-[clamp(2.2rem,4vw,3.6rem)] font-medium uppercase leading-[0.98] tracking-[-0.03em] text-cream"
            >
              Technical Skills.
            </h2>
          </EditorialReveal>

          <EditorialReveal delay={0.08}>
            <p className="max-w-sm text-sm leading-[1.65] text-cream-muted">
              A focused toolkit across programming, machine learning pipelines,
              deep learning frameworks, APIs, and development tools.
            </p>
          </EditorialReveal>
        </div>

        {/* Categorized Hairline Grid (Zero progress bars or percentages) */}
        <div className="grid grid-cols-1 gap-px bg-rule sm:grid-cols-2 lg:grid-cols-12">
          {SKILL_CATEGORIES.map((category, idx) => (
            <EditorialReveal
              key={category.index}
              delay={0.04 * idx}
              className={`group flex flex-col justify-between bg-burgundy-900/90 p-6 transition-colors duration-300 hover:bg-burgundy-800/80 sm:p-8 ${
                category.colSpan ?? 'lg:col-span-4'
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-cream">
                  {category.title}
                </h3>
                <span className="font-mono text-[11px] text-ember-bright">
                  {category.index}
                </span>
              </div>

              <ul className="mt-7 flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <li
                    key={skill}
                    className="border border-rule bg-burgundy-950/75 px-3 py-1.5 font-mono text-[11px] tracking-[0.04em] text-cream-muted transition-colors duration-200 group-hover:border-cream/25 group-hover:text-cream"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
