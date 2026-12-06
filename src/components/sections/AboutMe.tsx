'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { gsap, useGSAP } from '@/lib/gsap';
import ScrollWordReveal from '@/components/ui/ScrollWordReveal';
import AnimatedHeading from '@/components/ui/AnimateHeading';
import { site } from '@/lib/site';
import { EDUCATION } from '@/lib/experience';
import { useReducedMotion } from '@/lib/useReducedMotion';

const AboutMe = () => {
  const headingWords = [
    { t: 'Engineering' },
    { t: 'interfaces', serif: true },
    { t: 'that' },
    { t: 'scale' },
  ];

  const descriptionText =
    'Frontend Engineer based in Cairo, Egypt — focused on modular React architecture, TypeScript reliability, and multi-tenant SaaS products.';

  const paragraphs = [
    'I am Mohamed Alaa , a Frontend Engineer with over two years of professional experience building web applications and multi-tenant SaaS platforms using React.js, TypeScript, and Next.js.',
    'My core work centers on modular frontend architecture, reusable component systems, design systems, REST API integration, authentication, and role-based access control across real estate, legal technology, business messaging, freelancing, and enterprise management products.',
    'Alongside SaaS engineering at GoStack, I develop and customize WordPress and WooCommerce solutions for international clients at House of eMarketing, contribute to React Native mobile experiences, and previously taught React.js while leading engineering tracks at SBS Student Activity.',
  ];

  const sectionRef = useRef<HTMLDivElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const imageInnerRef = useRef<HTMLImageElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced || !sectionRef.current) return;

      const wrap = imageWrapRef.current;
      const img = imageInnerRef.current;

      if (wrap) {
        gsap.fromTo(
          wrap,
          { clipPath: 'inset(100% 0% 0% 0% round 20px)', opacity: 0.4 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 20px)',
            opacity: 1,
            duration: 1.15,
            ease: 'power4.inOut',
            scrollTrigger: {
              trigger: wrap,
              start: 'top 86%',
              once: true,
            },
          }
        );
      }

      if (img && wrap) {
        gsap.fromTo(
          img,
          { scale: 1.12, yPercent: -4 },
          {
            scale: 1.04,
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: wrap,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    },
    { scope: sectionRef, dependencies: [reduced] }
  );

  return (
    <section
      ref={sectionRef}
      id="about"
      className="bg-surface text-cream pt-24 pb-20 md:pt-32 md:pb-28 rounded-t-4xl border-t border-white/[0.08] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16">
        <div className="mb-12 md:mb-20">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent mb-4">
            01 / About
          </p>
          <AnimatedHeading
            words={headingWords}
            className="text-[clamp(2.5rem,6.5vw,6rem)] mb-5 text-cream"
          />
          <ScrollWordReveal
            text={descriptionText}
            offset={['start 0.95', 'end 0.7']}
            className="max-w-3xl text-base sm:text-lg md:text-xl font-sans leading-relaxed"
          />
        </div>

        <div className="grid grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Portrait column */}
          <div className="col-span-12 md:col-span-5 flex flex-col items-center md:items-start">
            <div
              ref={imageWrapRef}
              className="relative w-full max-w-[380px] aspect-[4/5] rounded-2xl overflow-hidden bg-surface-card border border-white/10 shadow-2xl"
            >
              <Image
                ref={imageInnerRef}
                src={site.portraitPath}
                alt={`${site.name} speaking at a technical session`}
                fill
                priority
                sizes="(max-width: 768px) 90vw, 380px"
                className="object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent pointer-events-none"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 rounded-xl bg-ink/80 backdrop-blur-md border border-white/10 px-4 py-3">
                <div>
                  <p className="font-display text-sm font-semibold text-cream leading-tight">
                    {site.shortName}
                  </p>
                  <p className="font-mono text-[11px] text-gray-soft mt-0.5">
                    {site.location}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/15 border border-accent/40 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-accent">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
                  Relocation Open
                </span>
              </div>
            </div>
          </div>

          {/* Bio & Credentials column */}
          <div className="col-span-12 md:col-span-7 flex flex-col justify-center space-y-8">
            <div className="space-y-6">
              {paragraphs.map((p, i) => (
                <ScrollWordReveal
                  key={i}
                  text={p}
                  offset={['start 0.92', 'end 0.65']}
                  className="text-base sm:text-lg leading-relaxed font-sans"
                />
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-white/10">
              <div className="rounded-2xl bg-surface-card border border-white/[0.07] p-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent mb-3">
                  Education
                </p>
                <div className="space-y-3">
                  {EDUCATION.map((edu) => (
                    <div key={edu.degree}>
                      <p className="font-sans text-sm font-semibold text-cream">
                        {edu.degree}
                      </p>
                      <p className="font-sans text-xs text-gray-soft leading-relaxed mt-0.5">
                        {edu.institution} · <span className="text-cream/80">{edu.period}</span>
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-surface-card border border-white/[0.07] p-5 flex flex-col justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent mb-3">
                    Languages & Mobility
                  </p>
                  <ul className="space-y-1.5">
                    {site.languages.map((lang) => (
                      <li key={lang.name} className="font-sans text-sm text-cream">
                        <span className="font-medium">{lang.name}</span>{' '}
                        <span className="text-gray-soft">({lang.level})</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="font-mono text-xs text-gray-soft border-t border-white/10 pt-3">
                  {site.relocationNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
