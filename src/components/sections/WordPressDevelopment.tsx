'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { Link } from 'next-transition-router';
import { FaExternalLinkAlt } from 'react-icons/fa';
import { gsap, useGSAP } from '@/lib/gsap';
import AnimatedHeading from '@/components/ui/AnimateHeading';
import ScrollWordReveal from '@/components/ui/ScrollWordReveal';
import { getProjectsByCategory } from '@/lib/projects';
import { safeSessionStorage } from '@/utils/storage';
import { useReducedMotion } from '@/lib/useReducedMotion';

export default function WordPressDevelopment() {
  const wpProjects = getProjectsByCategory('house-of-emarketing');
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced || !sectionRef.current) return;
      const cards = sectionRef.current.querySelectorAll('.wp-card');
      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            delay: (i % 3) * 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });
    },
    { scope: sectionRef, dependencies: [reduced] }
  );

  const rememberScroll = () => {
    const scrollY = window.__lenis ? Math.round(window.__lenis.scroll) : Math.round(window.scrollY);
    safeSessionStorage.setItem('projects-scroll', scrollY.toString());
    safeSessionStorage.setItem('previous-project-url', window.location.pathname);
  };

  return (
    <section
      ref={sectionRef}
      id="wordpress"
      className="bg-ink text-cream pt-20 pb-24 md:pt-28 md:pb-32 border-t border-white/[0.08] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16">
        <div className="mb-12 md:mb-16 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent mb-4">
              05 / House of eMarketing · Bahrain
            </p>
            <AnimatedHeading
              words={[{ t: 'WordPress' }, { t: 'development', serif: true }]}
              className="text-[clamp(2.5rem,6.5vw,6rem)] leading-none text-cream"
            />
          </div>
          <ScrollWordReveal
            text="Custom WordPress themes, plugins, responsive layouts, and WooCommerce storefronts delivered for clients across industries — distinct from my React/TypeScript SaaS work at GoStack."
            offset={['start 0.95', 'end 0.7']}
            className="max-w-xl text-sm sm:text-base font-sans leading-relaxed"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {wpProjects.map((project, idx) => (
            <article
              key={project.id}
              className="wp-card group rounded-3xl border border-white/[0.08] bg-surface-card overflow-hidden flex flex-col justify-between transition-colors duration-300 hover:border-accent/40"
            >
              <div>
                <Link
                  href={`/projects/${project.slug}`}
                  onClick={rememberScroll}
                  data-cursor="view"
                  className="block relative aspect-[16/10] overflow-hidden bg-surface"
                >
                  <Image
                    src={project.hoverImage || project.images[0]}
                    alt={`${project.title} — ${project.domain}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-3 left-3 font-mono text-[10px] uppercase tracking-[0.18em] px-2.5 py-1 rounded-full bg-ink/85 text-cream border border-white/10">
                    {String(idx + 1).padStart(2, '0')} · {project.environmentLabel}
                  </span>
                </Link>

                <div className="p-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent mb-2">
                    {project.categoryLabel}
                  </p>
                  <Link
                    href={`/projects/${project.slug}`}
                    onClick={rememberScroll}
                    className="no-underline"
                  >
                    <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-cream group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>
                  </Link>
                  <p className="mt-2 font-sans text-sm text-gray-soft leading-relaxed">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-surface border border-white/10 text-gray-soft"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-white/[0.08] flex items-center justify-between gap-3">
                <Link
                  href={`/projects/${project.slug}`}
                  onClick={rememberScroll}
                  className="font-mono text-xs uppercase tracking-widest text-cream hover:text-accent transition-colors inline-flex items-center gap-1.5 no-underline"
                >
                  <span>Case Study</span>
                  <span aria-hidden="true">→</span>
                </Link>

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${project.title} live website`}
                    className="font-mono text-[11px] uppercase tracking-wider text-gray-soft hover:text-accent transition-colors inline-flex items-center gap-1.5 no-underline"
                  >
                    <span>Live Site</span>
                    <FaExternalLinkAlt className="text-[10px]" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="font-mono text-[11px] uppercase tracking-wider text-gray-soft">
                    Staging
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
