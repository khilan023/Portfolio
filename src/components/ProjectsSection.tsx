import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { GitHubIcon } from './Icons';
import { EditorialReveal, SectionEyebrow } from './MotionPrimitives';

export const ProjectsSection: React.FC = () => {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="scroll-mt-16 border-b border-rule bg-obsidian"
    >
      <div className="mx-auto max-w-[1480px] border-x border-rule">
        {/* Section Header Band */}
        <div className="grid grid-cols-1 border-b border-rule lg:grid-cols-12">
          <div className="surface-crimson-panel p-6 sm:p-10 lg:col-span-8 lg:border-r lg:border-rule lg:p-14">
            <EditorialReveal>
              <SectionEyebrow index="03" label="Project Showcase" />
              <h2
                id="work-heading"
                className="mt-5 font-display text-[clamp(2.3rem,4.4vw,4rem)] font-medium uppercase leading-[0.96] tracking-[-0.03em] text-cream"
              >
                Selected Work.
              </h2>
            </EditorialReveal>
          </div>

          <div className="flex flex-col justify-end bg-burgundy-950 p-6 sm:p-10 lg:col-span-4 lg:p-14">
            <EditorialReveal delay={0.08}>
              <p className="text-sm leading-[1.7] text-cream-muted">
                Practical machine learning and deep learning applications — from
                data preprocessing and model evaluation to Flask-based web
                deployment.
              </p>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-cream-subtle">
                03 Verified GitHub Repositories
              </p>
            </EditorialReveal>
          </div>
        </div>

        {/* Alternating Editorial Project Plates */}
        <div className="divide-y divide-rule">
          {PROJECTS.map((project, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <article
                key={project.id}
                id={project.id}
                className="scroll-mt-20 grid grid-cols-1 lg:grid-cols-12"
              >
                {/* Visual Artwork Panel */}
                <div
                  className={`group relative overflow-hidden border-b border-rule bg-neutral-200 lg:col-span-6 lg:border-b-0 ${
                    reverse ? 'lg:order-2 lg:border-l' : 'lg:order-1 lg:border-r'
                  }`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden lg:h-full lg:aspect-auto lg:min-h-[470px]">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover grayscale contrast-[1.06] transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    {/* Editorial wine tint on hover */}
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-burgundy-950/35 via-transparent to-transparent transition-opacity duration-500 group-hover:from-crimson/55 group-hover:via-ember/15"
                      aria-hidden="true"
                    />

                    {/* Subtle index tag anchored top-left */}
                    <div className="absolute left-5 top-5 flex items-center gap-2.5 border border-cream/25 bg-burgundy-950/80 px-3 py-1.5 backdrop-blur-sm">
                      <span className="font-mono text-[11px] font-medium text-ember-bright">
                        {project.number}
                      </span>
                      <span className="h-3 w-px bg-cream/25" aria-hidden="true" />
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-cream">
                        {project.accentLabel}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Editorial Details Panel */}
                <div
                  className={`surface-wine-deep flex flex-col justify-between p-6 sm:p-10 lg:col-span-6 lg:p-12 xl:p-14 ${
                    reverse ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <EditorialReveal delay={0.05}>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-cream-subtle">
                          {project.category}
                        </p>
                        <h3 className="mt-3 font-display text-2xl font-medium uppercase leading-[1.08] tracking-[-0.02em] text-cream sm:text-3xl">
                          {project.title}
                        </h3>
                      </div>
                      <span className="shrink-0 font-display text-4xl font-light leading-none tracking-[-0.04em] text-ember-bright/80 sm:text-5xl">
                        {project.number}
                      </span>
                    </div>

                    <p className="mt-5 text-[15px] leading-[1.68] text-cream">
                      {project.summary}
                    </p>

                    <div className="mt-6 border-t border-rule pt-5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cream-subtle">
                        Key Implementation
                      </p>
                      <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {project.highlights.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-[13px] leading-[1.5] text-cream-muted"
                          >
                            <span
                              className="mt-[7px] h-1 w-1 shrink-0 bg-ember-bright"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </EditorialReveal>

                  <EditorialReveal delay={0.12} className="mt-8 border-t border-rule pt-6">
                    {/* Tech Stack Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="border border-rule bg-burgundy-900/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-cream-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* GitHub CTA */}
                    <div className="mt-6">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/btn inline-flex items-center gap-3 border border-cream/35 bg-burgundy-950/60 px-5 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-cream transition-all duration-300 hover:border-ember-bright hover:bg-ember hover:text-cream"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>View on GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
                      </a>
                    </div>
                  </EditorialReveal>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
