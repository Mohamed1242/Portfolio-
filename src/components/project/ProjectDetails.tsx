'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { Link } from 'next-transition-router';
import ScrollWordReveal from '@/components/ui/ScrollWordReveal';
import AnimatedButton from '@/components/ui/AnimatedButton';
import { gsap, SplitText, useGSAP } from '@/lib/gsap';
import { EASE } from '@/lib/motion';
import { FaArrowUp, FaExternalLinkAlt } from 'react-icons/fa';
import { Project, getAdjacentProjects } from '@/lib/projects';
import { site } from '@/lib/site';
import { useReducedMotion } from '@/lib/useReducedMotion';

export default function ProjectDetails({ project }: { project: Project }) {
  const rootRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const { prev, next } = getAdjacentProjects(project.slug);
  const reduced = useReducedMotion();

  const backHref = project.category === 'house-of-emarketing' ? '/#wordpress' : '/#projects';
  const backLabel =
    project.category === 'house-of-emarketing' ? 'Back to WordPress Projects' : 'Back to Selected Projects';

  useGSAP(
    () => {
      if (reduced) return;

      let split: SplitText | undefined;
      const titleText = titleRef.current?.querySelector('.pd-title-text');
      if (titleText) {
        split = SplitText.create(titleText, {
          type: 'lines',
          mask: 'lines',
        });
        gsap.fromTo(
          split.lines,
          { yPercent: 115 },
          {
            yPercent: 0,
            duration: 0.95,
            ease: EASE.outQuart,
            stagger: 0.08,
            delay: 0.12,
          }
        );
      }

      if (imageWrapRef.current) {
        gsap.fromTo(
          imageWrapRef.current,
          { clipPath: 'inset(100% 0% 0% 0% round 20px)', opacity: 0.5 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 20px)',
            opacity: 1,
            duration: 1,
            ease: 'power4.inOut',
            scrollTrigger: {
              trigger: imageWrapRef.current,
              start: 'top 90%',
              once: true,
            },
          }
        );
      }

      return () => split?.revert();
    },
    { scope: rootRef, dependencies: [project.slug, reduced] }
  );

  const scrollToTop = () => {
    const lenis = window.__lenis;
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={rootRef}
      className="min-h-screen bg-ink text-cream px-4 sm:px-8 md:px-12 lg:px-16 py-8 sm:py-12 md:py-20 relative overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 sm:mb-12 flex flex-wrap items-center justify-between gap-4">
          <Link
            href={backHref}
            className="inline-flex items-center gap-2 py-2 text-gray-soft hover:text-accent transition-colors duration-200 group no-underline"
          >
            <span className="text-base sm:text-lg transform group-hover:-translate-x-1 transition-transform duration-200">
              ←
            </span>
            <span className="font-mono text-xs uppercase tracking-widest">{backLabel}</span>
          </Link>

          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-surface-card px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
            {project.company} · {project.categoryLabel}
          </span>
        </div>

        <header className="mb-10 sm:mb-14">
          <h1
            ref={titleRef}
            aria-label={project.title}
            className="font-display font-semibold tracking-[-0.045em] leading-[0.98] sm:leading-[1.02] text-[clamp(2.35rem,6.5vw,5.5rem)] mb-5 text-cream"
          >
            <span aria-hidden="true" className="pd-title-text block">
              {project.title}
            </span>
          </h1>

          <p className="max-w-3xl font-sans text-base sm:text-lg md:text-xl leading-relaxed text-gray-soft mb-8">
            {project.description}
          </p>

          <div className="flex items-center gap-3 flex-wrap">
            {project.liveUrl ? (
              <AnimatedButton
                as="a"
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                topText={
                  <span className="flex items-center gap-2">
                    <span>LIVE PROJECT</span>
                    <FaExternalLinkAlt className="text-[11px]" />
                  </span>
                }
                bottomText={
                  <span className="flex items-center gap-2">
                    <span>OPEN SITE</span>
                    <FaExternalLinkAlt className="text-[11px]" />
                  </span>
                }
                variant="primary"
              />
            ) : (
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-surface-card px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-gray-soft">
                <span className="w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
                {project.environmentLabel}
              </span>
            )}
          </div>
        </header>

        {/* Key Metadata Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-5 sm:p-6 rounded-2xl bg-surface-card border border-white/[0.08] mb-12 sm:mb-16">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gray-soft mb-1">Company</p>
            <p className="font-sans text-sm sm:text-base font-medium text-cream">
              {project.company}
              {project.location ? ` (${project.location})` : ''}
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gray-soft mb-1">My Role</p>
            <p className="font-sans text-sm sm:text-base font-medium text-cream">{project.role}</p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gray-soft mb-1">Domain</p>
            <p className="font-sans text-sm sm:text-base font-medium text-cream">{project.domain}</p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gray-soft mb-1">Timeline</p>
            <p className="font-sans text-sm sm:text-base font-medium text-cream">{project.period}</p>
          </div>
        </div>

        {/* Visual Showcase */}
        {project.images.length > 0 && (
          <div ref={imageWrapRef} className="mb-14 sm:mb-20 space-y-6">
            {project.images.map((img, idx) => (
              <figure
                key={img}
                className="relative overflow-hidden rounded-2xl border border-white/10 bg-surface-card shadow-2xl"
              >
                <div className="relative aspect-[16/9] w-full bg-surface">
                  <Image
                    src={img}
                    alt={`${project.title} preview ${idx + 1}`}
                    fill
                    priority={idx === 0}
                    sizes="(max-width: 1200px) 100vw, 1152px"
                    className="object-cover object-top"
                  />
                </div>
                <figcaption className="flex items-center justify-between px-5 py-3 border-t border-white/[0.08] font-mono text-[11px] uppercase tracking-widest text-gray-soft">
                  <span>
                    {project.title} · {project.categoryLabel}
                  </span>
                  <span>
                    {String(idx + 1).padStart(2, '0')} / {String(project.images.length).padStart(2, '0')}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        )}

        {/* Structured Case Study Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 mb-16 sm:mb-20">
          <div className="lg:col-span-7 space-y-12">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-3">
                01 · Product Overview
              </p>
              <p className="font-sans text-base sm:text-lg leading-relaxed text-cream/90">
                {project.overview}
              </p>
            </div>

            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-3">
                02 · Problem &amp; Purpose
              </p>
              <p className="font-sans text-base sm:text-lg leading-relaxed text-gray-soft">
                {project.problemAndPurpose}
              </p>
            </div>

            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-3">
                03 · My Role
              </p>
              <p className="font-sans text-base sm:text-lg leading-relaxed text-cream/90 mb-5">
                {project.roleSummary}
              </p>
              <ul className="space-y-3">
                {project.myRole.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-gray-soft leading-relaxed">
                    <span aria-hidden="true" className="text-accent text-[10px] mt-1.5 shrink-0">
                      ◆
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-8">
            <div className="rounded-2xl bg-surface-card border border-white/[0.08] p-6 sm:p-7">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-4">
                04 · Technical Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-xs px-3 py-1.5 rounded-full bg-surface border border-white/10 text-cream"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-surface-card border border-white/[0.08] p-6 sm:p-7">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-4">
                05 · Implemented Features
              </p>
              <ul className="space-y-3">
                {project.implementedFeatures.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-cream/90 leading-relaxed">
                    <span aria-hidden="true" className="text-accent font-mono text-xs mt-0.5 shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Adjacent Case Studies */}
        <nav
          aria-label="Project navigation"
          className="grid grid-cols-1 md:grid-cols-2 border-t border-white/10 mb-12 sm:mb-16"
        >
          {prev && (
            <Link
              href={`/projects/${prev.slug}`}
              className="group py-6 sm:py-10 md:py-12 md:pr-10 border-b md:border-b-0 md:border-r border-white/10 no-underline"
            >
              <p className="font-mono text-[11px] uppercase tracking-widest text-gray-soft mb-2 flex items-center gap-2">
                <span className="inline-block transition-transform duration-300 group-hover:-translate-x-1.5">←</span>
                Previous · {prev.company}
              </p>
              <p className="font-display font-semibold tracking-[-0.035em] leading-[1.05] text-[clamp(1.4rem,3.5vw,2.6rem)] text-cream/75 group-hover:text-accent transition-colors duration-300">
                {prev.title}
              </p>
            </Link>
          )}
          {next && (
            <Link
              href={`/projects/${next.slug}`}
              className={`group py-6 sm:py-10 md:py-12 md:pl-10 no-underline text-right ${
                prev ? '' : 'md:col-span-2'
              }`}
            >
              <p className="font-mono text-[11px] uppercase tracking-widest text-gray-soft mb-2 flex items-center justify-end gap-2">
                Next · {next.company}
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">→</span>
              </p>
              <p className="font-display font-semibold tracking-[-0.035em] leading-[1.05] text-[clamp(1.4rem,3.5vw,2.6rem)] text-cream/75 group-hover:text-accent transition-colors duration-300">
                {next.title}
              </p>
            </Link>
          )}
        </nav>

        <div className="relative flex flex-col items-center gap-4 py-6 sm:py-8">
          <div className="text-center flex flex-col items-center">
            <ScrollWordReveal
              text="Interested in working together?"
              offset={['start 0.98', 'end 0.88']}
              className="text-gray-soft text-base sm:text-lg justify-center mb-1"
            />
            <a
              href={`mailto:${site.email}`}
              className="inline-block py-2 text-lg sm:text-xl font-semibold text-cream hover:text-accent transition-colors"
            >
              {site.email}
            </a>
          </div>
          <button
            onClick={scrollToTop}
            className="sm:absolute sm:right-0 sm:top-1/2 sm:-translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-surface-card border border-white/15 flex items-center justify-center text-gray-soft hover:text-accent hover:border-accent transition-all duration-300 group cursor-pointer"
            aria-label="Scroll to top"
          >
            <FaArrowUp className="w-4 h-4 sm:w-5 sm:h-5 transform group-hover:-translate-y-1 transition-transform duration-300" />
          </button>
        </div>
      </div>
    </section>
  );
}
