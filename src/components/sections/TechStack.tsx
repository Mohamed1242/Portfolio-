'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { useReducedMotion } from '@/lib/useReducedMotion';
import AnimatedHeading from '@/components/ui/AnimateHeading';
import ScrollWordReveal from '@/components/ui/ScrollWordReveal';
import { SKILL_CATEGORIES } from '@/lib/skills';

const BENTO_SPAN: Record<string, string> = {
  languages: 'md:col-span-5',
  frontend: 'md:col-span-7',
  'state-data': 'md:col-span-6',
  architecture: 'md:col-span-6',
  engineering: 'md:col-span-7',
  cms: 'md:col-span-5',
};

const TechStack = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const titleRefs = useRef<(HTMLHeadingElement | null)[]>([]);
  const reduced = useReducedMotion();

  const headingWords = [
    { t: 'Technical' },
    { t: 'skills', serif: true },
  ];

  const filterOptions = [
    { id: 'all', label: 'All Skills' },
    ...SKILL_CATEGORIES.map((c) => ({ id: c.id, label: c.title })),
  ];

  const visibleSections =
    activeFilter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((sec) => sec.id === activeFilter);

  useGSAP(
    () => {
      if (reduced) return;
      sectionRefs.current.forEach((section, index) => {
        if (!section) return;
        const items = section.querySelectorAll('.tech-item');
        const title = titleRefs.current[index];

        if (title) {
          gsap.fromTo(
            title,
            { opacity: 0, y: 24 },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: section,
                start: 'top 90%',
                once: true,
              },
            }
          );
        }

        if (items.length > 0) {
          gsap.fromTo(
            items,
            { opacity: 0, y: 18 },
            {
              opacity: 1,
              y: 0,
              stagger: 0.04,
              duration: 0.5,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: section,
                start: 'top 88%',
                once: true,
              },
            }
          );
        }
      });
    },
    { scope: containerRef, dependencies: [activeFilter, reduced] }
  );

  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [activeFilter]);

  return (
    <section
      ref={containerRef}
      id="tech-stack"
      className="bg-surface text-cream pt-20 pb-20 md:pt-28 md:pb-28 border-t border-white/[0.08] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16">
        <div className="mb-10 md:mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent mb-4">
            04 / Capabilities &amp; Stack
          </p>
          <AnimatedHeading
            words={headingWords}
            className="text-[clamp(2.5rem,6.5vw,6rem)] mb-4 text-cream"
          />
          <ScrollWordReveal
            text="Core frontend languages, React/Next.js ecosystem libraries, multi-tenant architecture practices, testing, and CMS tooling."
            offset={['start 0.95', 'end 0.7']}
            className="max-w-3xl text-base sm:text-lg md:text-xl font-sans leading-relaxed"
          />
        </div>

        <div
          role="group"
          aria-label="Filter technical skills by category"
          className="mb-10 flex flex-wrap gap-2 sm:gap-2.5 items-center"
        >
          {filterOptions.map((option) => {
            const isActive = activeFilter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(option.id)}
                className={`text-xs sm:text-sm font-mono tracking-wider px-4 py-2 rounded-full border transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-accent text-on-accent border-accent font-semibold shadow-md'
                    : 'bg-surface-card text-gray-soft border-white/10 hover:border-accent/50 hover:text-cream'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5">
          {visibleSections.map((category, index) => (
            <div
              key={category.id}
              ref={(el) => {
                sectionRefs.current[index] = el;
              }}
              className={`relative overflow-hidden rounded-[1.75rem] border border-white/[0.08] bg-surface-card p-6 sm:p-7 md:p-8 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.8)] ${
                activeFilter === 'all' ? BENTO_SPAN[category.id] ?? 'md:col-span-6' : 'md:col-span-12'
              }`}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full bg-accent/[0.07] blur-3xl"
              />
              <div className="relative mb-5 flex items-start justify-between gap-4">
                <div>
                  <h3
                    ref={(el) => {
                      titleRefs.current[index] = el;
                    }}
                    className="text-2xl sm:text-3xl font-semibold text-cream tracking-[-0.03em] font-display leading-none"
                  >
                    {category.title}
                  </h3>
                  <p className="mt-2 font-sans text-xs sm:text-sm text-gray-soft">
                    {category.subtitle}
                  </p>
                </div>
                <span className="font-mono text-[11px] text-accent tracking-widest whitespace-nowrap">
                  {String(category.skills.length).padStart(2, '0')}
                </span>
              </div>

              <div className="relative flex flex-wrap gap-2.5">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="tech-item inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-surface border border-white/[0.08] hover:border-accent/50 text-sm font-medium text-cream transition-colors duration-250"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-accent/80" aria-hidden="true" />
                    <span>{skill}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
