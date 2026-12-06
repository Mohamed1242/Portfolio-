'use client';

import React, { useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { Link } from 'next-transition-router';
import { FaExternalLinkAlt } from 'react-icons/fa';
import { gsap, useGSAP } from '@/lib/gsap';
import { useRouter } from 'next/navigation';
import AnimatedHeading from '@/components/ui/AnimateHeading';
import ScrollWordReveal from '@/components/ui/ScrollWordReveal';
import { getProjectsByCategory, Project } from '@/lib/projects';
import { safeSessionStorage } from '@/utils/storage';
import { useReducedMotion } from '@/lib/useReducedMotion';

const useHoverPreview = () => {
  const floatingRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const imageContainerRef = useRef<HTMLDivElement | null>(null);
  const imgXTo = useRef<gsap.QuickToFunc | null>(null);
  const imgYTo = useRef<gsap.QuickToFunc | null>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const delayedMouse = useRef({ x: 0, y: 0 });
  const isHovering = useRef<boolean>(false);
  const rafId = useRef<number | null>(null);
  const dynamics = useRef({ rotation: 0, scale: 0, opacity: 0 });
  const isVisibleRef = useRef<boolean>(false);

  const setFloatingRef = useCallback((el: HTMLDivElement | null) => {
    floatingRef.current = el;
    if (!el) return;
    gsap.set(el, {
      xPercent: -50,
      yPercent: -50,
      x: -1000,
      y: -1000,
      scale: 0,
      opacity: 0,
      rotation: 0,
      transformOrigin: 'center center',
    });
    el.style.visibility = 'hidden';
  }, []);

  const setInnerRef = useCallback((el: HTMLDivElement | null) => {
    innerRef.current = el;
  }, []);

  const setImageContainerRef = useCallback((el: HTMLDivElement | null) => {
    imageContainerRef.current = el;
    if (!el) return;
    imgXTo.current = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power2.out' });
    imgYTo.current = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power2.out' });
  }, []);

  const tick = useCallback(() => {
    if (!isVisibleRef.current) {
      rafId.current = null;
      return;
    }

    const m = mouse.current;
    const d = dynamics.current;
    const dx = m.x - delayedMouse.current.x;
    const dy = m.y - delayedMouse.current.y;

    delayedMouse.current.x += dx * 0.055;
    delayedMouse.current.y += dy * 0.055;

    const targetRot = isHovering.current ? gsap.utils.clamp(-9, 9, dx * 0.15) : 0;
    d.rotation += (targetRot - d.rotation) * 0.08;

    if (imageContainerRef.current && imgXTo.current && imgYTo.current) {
      if (isHovering.current) {
        imgXTo.current(gsap.utils.clamp(-14, 14, -dx * 0.25));
        imgYTo.current(gsap.utils.clamp(-12, 12, -dy * 0.25));
      } else {
        imgXTo.current(0);
        imgYTo.current(0);
      }
    }

    const el = floatingRef.current;
    if (el) {
      if (d.opacity < 0.005) {
        el.style.visibility = 'hidden';
      } else {
        if (el.style.visibility !== 'visible') el.style.visibility = 'visible';
        gsap.set(el, {
          x: delayedMouse.current.x,
          y: delayedMouse.current.y,
          scale: Math.max(d.scale, 0.0001),
          opacity: d.opacity,
          rotation: d.rotation,
        });
      }
    }

    if (!isHovering.current && d.opacity < 0.005 && Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1) {
      rafId.current = null;
      return;
    }

    rafId.current = requestAnimationFrame(tick);
  }, []);

  const startLoop = useCallback(() => {
    if (!rafId.current) {
      rafId.current = requestAnimationFrame(tick);
    }
  }, [tick]);

  const show = useCallback(
    (clientX?: number, clientY?: number) => {
      if (
        typeof window !== 'undefined' &&
        (window.matchMedia('(pointer: coarse)').matches || !window.matchMedia('(hover: hover)').matches)
      )
        return;

      if (clientX !== undefined && clientY !== undefined) {
        mouse.current.x = clientX;
        mouse.current.y = clientY;
        if (!isVisibleRef.current) {
          delayedMouse.current.x = clientX;
          delayedMouse.current.y = clientY;
        }
      }

      isHovering.current = true;
      isVisibleRef.current = true;

      if (floatingRef.current) {
        floatingRef.current.style.visibility = 'visible';
      }

      gsap.killTweensOf(dynamics.current);
      gsap.to(dynamics.current, {
        scale: 1,
        opacity: 1,
        duration: 0.45,
        ease: 'power3.out',
      });

      if (imageContainerRef.current) {
        gsap.to(imageContainerRef.current, {
          scale: 1,
          duration: 0.65,
          ease: 'power3.out',
          overwrite: 'auto',
        });
      }

      startLoop();
    },
    [startLoop]
  );

  const hide = useCallback(() => {
    isHovering.current = false;
    gsap.killTweensOf(dynamics.current);
    gsap.to(dynamics.current, {
      scale: 0,
      opacity: 0,
      duration: 0.35,
      ease: 'power2.in',
      onComplete: () => {
        if (!isHovering.current) {
          isVisibleRef.current = false;
          if (floatingRef.current) {
            floatingRef.current.style.visibility = 'hidden';
          }
        }
      },
    });
  }, []);

  const forceHide = useCallback(() => {
    isHovering.current = false;
    isVisibleRef.current = false;
    gsap.killTweensOf(dynamics.current);
    dynamics.current.scale = 0;
    dynamics.current.opacity = 0;
    dynamics.current.rotation = 0;
    if (floatingRef.current) {
      floatingRef.current.style.visibility = 'hidden';
      gsap.set(floatingRef.current, { scale: 0, opacity: 0, rotation: 0 });
    }
  }, []);

  useEffect(() => {
    const currentDynamics = dynamics.current;
    return () => {
      if (rafId.current) cancelAnimationFrame(rafId.current);
      gsap.killTweensOf(currentDynamics);
    };
  }, []);

  return {
    setFloatingRef,
    setInnerRef,
    setImageContainerRef,
    show,
    hide,
    forceHide,
    mouse,
  };
};

interface MobileSnapProjectsProps {
  projects: Project[];
  router: ReturnType<typeof useRouter>;
}

function MobileSnapProjects({ projects, router }: MobileSnapProjectsProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  useGSAP(
    () => {
      if (!sectionRef.current || !projects.length) return;
      const mm = gsap.matchMedia();

      mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
        const cards = cardRefs.current.filter((card): card is HTMLAnchorElement => card !== null);
        cards.forEach((card) => {
          const imgWrap = card.querySelector('.mc-img-wrap');
          const img = card.querySelector('.mc-img');
          const num = card.querySelector('.mc-num');
          const tags = card.querySelectorAll('.mc-tag');
          const title = card.querySelector('.mc-title');
          const cta = card.querySelector('.mc-cta');
          const desc = card.querySelector('.mc-desc');

          gsap.set(card, { opacity: 0, y: 48 });
          if (imgWrap) gsap.set(imgWrap, { clipPath: 'inset(100% 0 0 0 round 14px)' });
          if (img) gsap.set(img, { scale: 1.1 });
          if (num) gsap.set(num, { opacity: 0, y: 14 });
          if (tags.length) gsap.set(tags, { opacity: 0, y: 10 });
          if (title) gsap.set(title, { opacity: 0, y: 18 });
          if (cta) gsap.set(cta, { opacity: 0, y: 12 });
          if (desc) gsap.set(desc, { opacity: 0, y: 12 });

          const tl = gsap.timeline({
            scrollTrigger: { trigger: card, start: 'top 90%', once: true },
          });

          tl.to(card, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, 0);
          if (imgWrap) {
            tl.to(imgWrap, { clipPath: 'inset(0% 0 0 0 round 14px)', duration: 0.85, ease: 'power4.inOut' }, 0.08);
          }
          if (img) {
            tl.to(img, { scale: 1, duration: 1, ease: 'power3.out' }, 0.08);
          }
          if (num) tl.to(num, { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' }, 0.38);
          if (tags.length) tl.to(tags, { opacity: 1, y: 0, duration: 0.35, ease: 'power3.out', stagger: 0.06 }, 0.48);
          if (title) tl.to(title, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, 0.54);
          if (desc) tl.to(desc, { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' }, 0.62);
          if (cta) tl.to(cta, { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' }, 0.68);
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [projects] }
  );

  return (
    <div ref={sectionRef} className="md:hidden bg-ink pb-14">
      <div className="px-6 pt-16 pb-8">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent mb-3">
          03 / GoStack · React &amp; TypeScript
        </p>
        <AnimatedHeading
          words={[{ t: 'Selected' }, { t: 'projects', serif: true }]}
          className="text-[clamp(2.8rem,13vw,4.5rem)] leading-none text-cream"
        />
        <p className="text-sm text-gray-soft leading-relaxed">
          Multi-tenant SaaS applications engineered with React.js, TypeScript, and Next.js at GoStack.
        </p>
      </div>

      <div className="flex flex-col gap-6 px-4 pb-6">
        {projects.map((project, index) => {
          const num = String(index + 1).padStart(2, '0');
          return (
            <Link
              key={project.id}
              href={`/projects/${project.slug}`}
              onTouchStart={() => router.prefetch(`/projects/${project.slug}`)}
              onClick={() => {
                const scrollY = window.__lenis ? Math.round(window.__lenis.scroll) : Math.round(window.scrollY);
                safeSessionStorage.setItem('projects-scroll', scrollY.toString());
                safeSessionStorage.setItem('previous-project-url', window.location.pathname);
              }}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              className="sticky overflow-hidden rounded-3xl block no-underline text-inherit border border-white/[0.08] bg-surface-card"
              style={{ top: 82 + index * 10, boxShadow: '0 -10px 30px rgba(0,0,0,0.45)' }}
            >
              <div className="p-3 pb-0">
                <div className="mc-img-wrap reveal-clip relative overflow-hidden rounded-2xl" style={{ aspectRatio: '16 / 10' }}>
                  <Image
                    src={project.hoverImage || project.images[0]}
                    alt={`${project.title} — ${project.domain}`}
                    fill
                    sizes="(max-width: 767px) calc(100vw - 32px)"
                    className="mc-img object-cover object-top"
                  />
                  <span className="mc-num absolute left-3 top-3 font-mono text-[11px] tracking-widest px-2.5 py-1 rounded-full bg-ink/85 text-accent border border-white/10">
                    {num} · {project.company}
                  </span>
                </div>
              </div>
              <div className="px-5 pt-4 pb-5 text-left">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div>
                    <h3
                      className="mc-title font-semibold leading-[1.05] text-cream"
                      style={{ fontSize: 'clamp(1.3rem, 5.5vw, 1.85rem)', letterSpacing: '-0.025em' }}
                    >
                      {project.title}
                    </h3>
                    <p className="font-mono text-[11px] text-gray-soft mt-1">{project.domain}</p>
                  </div>
                  <span
                    className="mc-cta reveal-hide flex shrink-0 items-center justify-center w-9 h-9 rounded-full bg-accent text-on-accent text-sm"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </div>
                <p className="mc-desc text-[13.5px] leading-relaxed text-gray-soft line-clamp-3 mb-3">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5 overflow-hidden" style={{ height: 28 }}>
                  {project.tech.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="mc-tag shrink-0 font-mono uppercase tracking-widest px-2.5 py-1 rounded-full text-[11px] bg-white/[0.06] text-cream/85 border border-white/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default function ProjectsPage() {
  const router = useRouter();
  const projects = getProjectsByCategory('gostack');
  const containerRef = useRef<HTMLDivElement>(null);
  const sliderReelRef = useRef<HTMLDivElement>(null);
  const activeIndexRef = useRef<number>(-1);
  const reduced = useReducedMotion();

  const { setFloatingRef, setInnerRef, setImageContainerRef, show, hide, forceHide, mouse } = useHoverPreview();

  useGSAP(
    () => {
      if (projects.length === 0 || reduced) return;
      const rows = containerRef.current?.querySelectorAll('.project-row-desktop');
      if (!rows?.length) return;
      rows.forEach((row, index) => {
        const rect = row.getBoundingClientRect();
        const alreadyVisible = rect.top < window.innerHeight * 0.95;
        if (alreadyVisible) {
          gsap.fromTo(row, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, delay: index * 0.08, ease: 'power3.out' });
        } else {
          gsap.fromTo(
            row,
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: row, start: 'top 92%', once: true } }
          );
        }
      });
    },
    { scope: containerRef, dependencies: [projects, reduced] }
  );

  const activateRow = useCallback(
    (index: number, clientX?: number, clientY?: number) => {
      if (
        typeof window !== 'undefined' &&
        (window.matchMedia('(pointer: coarse)').matches || !window.matchMedia('(hover: hover)').matches)
      )
        return;
      if (!containerRef.current) return;

      if (activeIndexRef.current === index) {
        show(clientX, clientY);
        return;
      }
      activeIndexRef.current = index;

      router.prefetch(`/projects/${projects[index]?.slug || ''}`);

      const rows = containerRef.current.querySelectorAll<HTMLDivElement>('.project-row-desktop');
      rows.forEach((row, idx) => {
        const line = row.querySelector('.hover-line-ref');
        const titleOverlay = row.querySelector('.title-reveal-overlay') as HTMLElement | null;
        if (idx === index) {
          if (line) gsap.to(line, { width: '100%', duration: 0.35, ease: 'power2.out', overwrite: 'auto' });
          if (titleOverlay) titleOverlay.style.clipPath = 'inset(0 0% 0 0)';
        } else {
          if (line) gsap.to(line, { width: '0%', duration: 0.3, ease: 'power2.out', overwrite: 'auto' });
          if (titleOverlay) titleOverlay.style.clipPath = 'inset(0 100% 0 0)';
        }
      });

      if (sliderReelRef.current) {
        gsap.to(sliderReelRef.current, {
          yPercent: -index * 100,
          duration: 0.55,
          ease: 'power3.out',
          overwrite: 'auto',
        });
      }

      show(clientX, clientY);
    },
    [projects, router, show]
  );

  const deactivateAll = useCallback(
    (immediate = false) => {
      activeIndexRef.current = -1;
      if (containerRef.current) {
        const lines = containerRef.current.querySelectorAll('.hover-line-ref');
        lines.forEach((line) => gsap.to(line, { width: '0%', duration: 0.25, ease: 'power2.out', overwrite: 'auto' }));
        const overlays = containerRef.current.querySelectorAll('.title-reveal-overlay');
        overlays.forEach((ov) => {
          (ov as HTMLElement).style.clipPath = 'inset(0 100% 0 0)';
        });
      }
      if (immediate) forceHide();
      else hide();
    },
    [hide, forceHide]
  );

  useEffect(() => {
    const handleCheckScroll = () => {
      if (
        typeof window !== 'undefined' &&
        (window.matchMedia('(pointer: coarse)').matches || !window.matchMedia('(hover: hover)').matches)
      )
        return;
      if (!containerRef.current) return;
      const mx = mouse.current.x;
      const my = mouse.current.y;
      if (mx === 0 && my === 0) return;

      const containerRect = containerRef.current.getBoundingClientRect();
      const isContainerOutOfView = containerRect.bottom <= 0 || containerRect.top >= window.innerHeight;
      if (
        isContainerOutOfView ||
        my < containerRect.top ||
        my > containerRect.bottom ||
        mx < containerRect.left ||
        mx > containerRect.right
      ) {
        if (activeIndexRef.current !== -1 || isContainerOutOfView) {
          deactivateAll(isContainerOutOfView);
        }
        return;
      }

      const rows = containerRef.current.querySelectorAll<HTMLDivElement>('.project-row-desktop');
      let foundIndex = -1;
      rows.forEach((row, idx) => {
        const rect = row.getBoundingClientRect();
        if (my >= rect.top && my <= rect.bottom && mx >= rect.left && mx <= rect.right) {
          foundIndex = idx;
        }
      });

      if (foundIndex !== -1) {
        activateRow(foundIndex, mx, my);
      } else if (activeIndexRef.current !== -1) {
        deactivateAll();
      }
    };

    const handleWindowLeave = () => deactivateAll(true);

    window.addEventListener('scroll', handleCheckScroll, { passive: true });
    window.addEventListener('mouseleave', handleWindowLeave);
    window.addEventListener('blur', handleWindowLeave);
    const lenis = window.__lenis;
    if (lenis) lenis.on('scroll', handleCheckScroll);

    return () => {
      window.removeEventListener('scroll', handleCheckScroll);
      window.removeEventListener('mouseleave', handleWindowLeave);
      window.removeEventListener('blur', handleWindowLeave);
      if (lenis) lenis.off('scroll', handleCheckScroll);
    };
  }, [activateRow, deactivateAll, mouse]);

  const handleRowClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const row = e.currentTarget;
    const line = row.querySelector('.hover-line-ref');
    if (line) gsap.to(line, { width: '100%', duration: 0.15, ease: 'power2.out' });
    gsap.to(row, { backgroundColor: 'rgba(215, 255, 100, 0.06)', duration: 0.15, ease: 'power2.out' });
    const scrollY = window.__lenis ? Math.round(window.__lenis.scroll) : Math.round(window.scrollY);
    safeSessionStorage.setItem('projects-scroll', scrollY.toString());
    safeSessionStorage.setItem('previous-project-url', window.location.pathname);
  };

  return (
    <section
      id="projects"
      ref={containerRef}
      onMouseLeave={() => deactivateAll()}
      className="relative w-full bg-ink text-cream overflow-clip"
    >
      <div className="hidden md:block pt-20 pb-24 px-6 sm:px-8 md:px-12 lg:px-16 max-w-7xl mx-auto">
        <div className="mb-12 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent mb-4">
              03 / GoStack · React, TypeScript &amp; Next.js
            </p>
            <AnimatedHeading
              words={[{ t: 'Selected' }, { t: 'projects', serif: true }]}
              className="text-[clamp(2.5rem,6.5vw,6rem)] leading-none text-cream"
            />
          </div>
          <ScrollWordReveal
            text="Production SaaS products built with modular frontend architecture, TanStack Query, Zustand, and role-based access control."
            offset={['start 0.95', 'end 0.72']}
            className="max-w-md text-sm sm:text-base font-sans leading-relaxed"
          />
        </div>

        <hr className="border-t border-white/10 w-full mb-2" />

        <div className="flex flex-col w-full" onMouseLeave={() => deactivateAll()}>
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="project-row-desktop relative flex items-stretch border-b border-white/10 py-8 min-h-[124px] group"
              onMouseEnter={(e) => {
                mouse.current.x = e.clientX;
                mouse.current.y = e.clientY;
                activateRow(index, e.clientX, e.clientY);
              }}
              data-cursor="view"
            >
              <Link
                href={`/projects/${project.slug}`}
                onClick={handleRowClick}
                className="flex flex-1 items-stretch pr-8 cursor-pointer no-underline"
              >
                <div className="flex-[0_0_80px] font-mono text-[13px] text-gray-soft pt-2 relative h-6 overflow-hidden">
                  <span className="block absolute transition-all duration-300 ease-out group-hover:-translate-y-full group-hover:opacity-0">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="block absolute translate-y-full opacity-0 text-accent transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100">
                    →
                  </span>
                </div>

                <div className="flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <h3 className="relative text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-none tracking-[-0.04em] overflow-hidden">
                      <span className="block text-cream select-none">{project.title}</span>
                      <span
                        aria-hidden="true"
                        className="title-reveal-overlay block text-accent absolute inset-0 select-none"
                        style={{
                          clipPath: 'inset(0 100% 0 0)',
                          transition: 'clip-path 0.5s cubic-bezier(0.76,0,0.24,1)',
                        }}
                      >
                        {project.title}
                      </span>
                    </h3>
                    <span className="font-mono text-xs text-gray-soft uppercase tracking-wider">
                      {project.domain}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2 opacity-60 [@media(hover:none)]:opacity-100 group-hover:opacity-100 transition-all duration-300 ease-out">
                    {project.tech.slice(0, 5).map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 rounded-full bg-surface-card border border-white/10 text-gray-soft group-hover:text-cream text-xs font-mono transition-colors"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>

              <div className="flex-[0_0_220px] text-right flex flex-col justify-start items-end pt-[clamp(0.4rem,1.2vw,1rem)] gap-2">
                <Link
                  href={`/projects/${project.slug}`}
                  onClick={handleRowClick}
                  className="font-mono text-xs uppercase tracking-widest text-cream hover:text-accent group-hover:text-accent transition-colors duration-250 flex items-center gap-1.5 no-underline"
                >
                  <span>Case Study</span>
                  <span className="inline-block transition-transform duration-200 group-hover:translate-x-1.5">
                    →
                  </span>
                </Link>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${project.title} live website`}
                    className="font-mono text-[11px] text-gray-soft hover:text-accent transition-colors inline-flex items-center gap-1.5 no-underline"
                  >
                    <span>{project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span>
                    <FaExternalLinkAlt className="text-[10px]" aria-hidden="true" />
                  </a>
                )}
              </div>

              <div className="absolute bottom-0 left-0 h-[2px] bg-accent w-0 hover-line-ref pointer-events-none" />
            </div>
          ))}
        </div>

        <div
          ref={setFloatingRef}
          className="floating-preview-ref fixed pointer-events-none z-[100]"
          style={{
            top: 0,
            left: 0,
            willChange: 'transform, opacity',
          }}
        >
          <div
            ref={setInnerRef}
            className="w-[420px] xl:w-[460px] rounded-2xl overflow-hidden shadow-2xl bg-surface-card border border-white/15"
            style={{
              aspectRatio: '16 / 10',
              willChange: 'transform',
              boxShadow: '0 25px 60px -12px rgba(0, 0, 0, 0.75)',
            }}
          >
            <div
              ref={setImageContainerRef}
              className="w-full h-full relative overflow-hidden"
              style={{ willChange: 'transform', transform: 'scale(1.12)' }}
            >
              <div
                ref={sliderReelRef}
                className="w-full h-full relative"
                style={{ willChange: 'transform', transform: 'translateY(0%)' }}
              >
                {projects.map((project, idx) => {
                  const imgUrl = project.hoverImage || project.images[0];
                  return (
                    <div
                      key={project.id}
                      className="w-full h-full absolute inset-0 overflow-hidden"
                      style={{ top: `${idx * 100}%` }}
                    >
                      <Image
                        src={imgUrl}
                        alt={project.title}
                        fill
                        sizes="480px"
                        className="object-cover object-top"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      <MobileSnapProjects projects={projects} router={router} />
    </section>
  );
}
