import React from 'react';
import { PROFILE } from '../data/profile';
import { EditorialReveal, SectionEyebrow } from './MotionPrimitives';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-16 border-b border-rule bg-obsidian"
    >
      <div className="mx-auto max-w-[1480px] border-x border-rule">
        {/* Top Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="border-b border-rule bg-burgundy-900/45 p-6 sm:p-10 lg:col-span-5 lg:border-b-0 lg:border-r lg:p-14">
            <EditorialReveal>
              <SectionEyebrow index="01" label="About" />
              <h2
                id="about-heading"
                className="mt-6 font-display text-[clamp(2.2rem,4vw,3.6rem)] font-medium uppercase leading-[0.98] tracking-[-0.03em] text-cream"
              >
                {PROFILE.beyondTheCode.heading}
              </h2>
            </EditorialReveal>
          </div>

          <div className="surface-wine-deep flex flex-col justify-center p-6 sm:p-10 lg:col-span-7 lg:p-14">
            <EditorialReveal delay={0.08} className="max-w-2xl space-y-5">
              <p className="text-lg font-normal leading-[1.65] text-cream sm:text-[19px]">
                {PROFILE.beyondTheCode.description}
              </p>
              <p className="text-[15px] leading-[1.7] text-cream-muted">
                {PROFILE.beyondTheCode.subDescription}
              </p>
            </EditorialReveal>
          </div>
        </div>

        {/* Three Architectural Focus Areas */}
        <div className="grid grid-cols-1 border-t border-rule md:grid-cols-3">
          {PROFILE.beyondTheCode.focusAreas.map((area, index) => (
            <EditorialReveal
              key={area.index}
              delay={0.06 * index}
              className={`group flex flex-col justify-between p-6 transition-colors duration-300 hover:bg-burgundy-800/35 sm:p-8 lg:p-10 ${
                index < 2 ? 'border-b border-rule md:border-b-0 md:border-r' : ''
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-ember-bright">
                  {area.index}
                </span>
                <span
                  className="h-px w-10 bg-cream/20 transition-all duration-300 group-hover:w-16 group-hover:bg-ember-bright"
                  aria-hidden="true"
                />
              </div>

              <div className="mt-10">
                <h3 className="font-display text-xl font-medium uppercase tracking-[-0.01em] text-cream sm:text-2xl">
                  {area.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.65] text-cream-muted">
                  {area.description}
                </p>
              </div>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
