'use client';

import { useRef } from 'react';
import { Link } from 'next-transition-router';
import { gsap, useGSAP } from '@/lib/gsap';
import AnimatedHeading from '@/components/ui/AnimateHeading';
import ScrollWordReveal from '@/components/ui/ScrollWordReveal';
import { EXPERIENCES } from '@/lib/experience';
import { useReducedMotion } from '@/lib/useReducedMotion';

const Experience = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const reduced = useReducedMotion();

  const headingWords = [
    { t: 'Professional' },
    { t: 'experience', serif: true },
  ];

  useGSAP(
    () => {
      if (reduced || !sectionRef.current) return;

      const rows = gsap.utils.toArray<HTMLElement>('.exp-row');
      rows.forEach((row, i) => {
        const side = row.dataset.side === 'left' ? -1 : 1;
        const dot = row.querySelector('.exp-dot');
        const connector = row.querySelector('.exp-connector');
        const content = row.querySelector('.exp-content');

        gsap.fromTo(
          row,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.65,
            ease: 'power3.out',
            delay: Math.min(i * 0.06, 0.25),
            scrollTrigger: {
              trigger: row,
              start: 'top 90%',
              once: true,
            },
          }
        );

        if (content) {
          gsap.fromTo(
            content,
            { x: side * 36, y: 18 },
            {
              x: 0,
              y: 0,
              duration: 0.75,
              ease: 'power4.out',
              scrollTrigger: {
                trigger: row,
                start: 'top 88%',
                once: true,
              },
            }
          );
        }

        if (dot) {
          gsap.fromTo(
            dot,
            { scale: 0 },
            {
              scale: 1,
              duration: 0.45,
              ease: 'back.out(2.4)',
              delay: 0.14,
              scrollTrigger: {
                trigger: row,
                start: 'top 88%',
                once: true,
              },
            }
          );
        }

        if (connector) {
          gsap.fromTo(
            connector,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.5,
              delay: 0.1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: row,
                start: 'top 88%',
                once: true,
              },
            }
          );
        }
      });

      if (pathRef.current) {
        const length = pathRef.current.getTotalLength();
        gsap.set(pathRef.current, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(pathRef.current, {
          strokeDashoffset: 0,
          duration: 2,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            once: true,
          },
        });
      }
    },
    { scope: sectionRef, dependencies: [reduced] }
  );

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="bg-surface text-cream pt-16 pb-24 md:pt-24 md:pb-32 border-t border-white/[0.08] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16">
        <div className="mb-14 md:mb-20">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent mb-4">
            02 / Career Timeline
          </p>
          <AnimatedHeading
            words={headingWords}
            className="text-[clamp(2.5rem,6.5vw,6rem)] mb-5 text-cream"
          />
          <ScrollWordReveal
            text="Roles spanning multi-tenant React/TypeScript SaaS engineering, custom WordPress client delivery, technical leadership, and developer instruction."
            offset={['start 0.95', 'end 0.7']}
            className="max-w-3xl text-base sm:text-lg md:text-xl font-sans leading-relaxed"
          />
        </div>

        <div className="relative mx-auto max-w-6xl">
          <div aria-hidden="true" className="absolute bottom-0 left-[7px] top-0 w-px bg-white/15 md:hidden" />
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-1/2 hidden h-full w-16 -translate-x-1/2 md:block"
            viewBox="0 0 64 1200"
            preserveAspectRatio="none"
          >
            <path
              ref={pathRef}
              d="M32 0 C25 100 39 200 32 300 C25 400 39 500 32 600 C25 700 39 800 32 900 C25 1000 39 1100 32 1200"
              fill="none"
              stroke="rgba(215, 255, 100, 0.25)"
              strokeWidth="1.5"
            />
          </svg>

          <div className="flex flex-col gap-10 md:gap-16">
            {EXPERIENCES.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <article
                  key={item.id}
                  data-side={isLeft ? 'left' : 'right'}
                  className="exp-row reveal-hide relative grid grid-cols-[28px_1fr] gap-x-4 md:grid-cols-[1fr_80px_1fr] md:gap-x-0"
                >
                  <div className="relative order-1 md:col-start-2 md:row-start-1 md:justify-self-center pt-1 md:pt-8">
                    <span className="exp-dot relative z-10 block h-[15px] w-[15px] rounded-full border-[3px] border-surface bg-accent" />
                    <span
                      aria-hidden="true"
                      className={`exp-connector absolute top-[39px] hidden h-px w-10 bg-white/20 md:block ${
                        isLeft ? 'right-full origin-right' : 'left-full origin-left'
                      }`}
                    />
                  </div>

                  {/* Time period placed in the opposite grid column so it never sits under the card */}
                  <div
                    className={`hidden md:flex md:row-start-1 items-start pt-[26px] ${
                      isLeft ? 'md:col-start-3 md:pl-8 justify-start' : 'md:col-start-1 md:pr-8 justify-end'
                    }`}
                  >
                    <span className="inline-flex items-center rounded-full border border-white/10 bg-surface-card/90 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-accent whitespace-nowrap">
                      {item.period}
                    </span>
                  </div>

                  <div
                    className={`exp-content order-2 rounded-2xl md:rounded-[2rem] border border-white/[0.08] bg-surface-card/90 p-5 sm:p-7 md:p-8 shadow-[0_24px_60px_-34px_rgba(0,0,0,0.8)] md:row-start-1 ${
                      isLeft ? 'md:col-start-1 md:mr-6' : 'md:col-start-3 md:ml-6'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                        {item.category}
                      </span>
                      <span className="font-mono text-[11px] text-gray-soft md:hidden">
                        {item.period}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-cream leading-tight">
                      {item.role}
                    </h3>
                    <p className="mt-1.5 font-mono text-xs uppercase tracking-wider text-gray-soft">
                      {item.company}
                      {item.location ? ` · ${item.location}` : ''}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-4">
                      {item.highlights.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-cream/85 font-sans"
                        >
                          <span aria-hidden="true" className="text-accent text-[9px] mt-1.5 shrink-0">
                            ◆
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {item.products && item.products.length > 0 && (
                      <div className="mt-5 pt-4 border-t border-white/10">
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gray-soft mb-2.5">
                          Selected Case Studies
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {item.products.map((prod) => (
                            <Link
                              key={prod.slug}
                              href={`/projects/${prod.slug}`}
                              className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-surface px-3 py-1 font-mono text-[11px] text-cream hover:border-accent hover:text-accent transition-colors no-underline"
                            >
                              <span>{prod.label}</span>
                              <span aria-hidden="true">↗</span>
                            </Link>
                          ))}
                        </div>
                        {item.extraNote && (
                          <p className="mt-2.5 font-sans text-xs text-gray-soft">
                            {item.extraNote}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
