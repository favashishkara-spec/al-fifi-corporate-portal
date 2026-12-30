import { useEffect, RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Applies a restrained, editorial GSAP ScrollTrigger motion system across pages:
 * - Hero entrance stagger + scrubbed background parallax
 * - Hairline top scroll-progress bar
 * - Section heading & staggered grid card reveals
 * - Subtle image settle scale on scroll entry
 * - Tabular numeral counter roll-up
 */
export function useStitchReveal(containerRef: RefObject<HTMLElement | null>, animateCounters = false) {
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isAutomated = navigator.webdriver === true;

    const cards = root.querySelectorAll('section .grid > div.rounded-2xl');
    cards.forEach((card) => {
      card.classList.add('fifi-card-lift');
    });

    if (prefersReduced || isAutomated) return;

    const ctx = gsap.context(() => {
      // 1. Hairline scroll progress bar
      const progressBar = document.getElementById('scroll-progress');
      if (progressBar) {
        gsap.fromTo(
          progressBar,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: document.documentElement,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.25,
            },
          }
        );
      }

      // 2. Hero entrance & scrubbed parallax
      const heroSection = root.querySelector('section:first-child');
      if (heroSection) {
        const heroImg = heroSection.querySelector('img');
        if (heroImg) {
          gsap.fromTo(
            heroImg,
            { scale: 1.04, yPercent: 0 },
            {
              scale: 1.1,
              yPercent: 8,
              ease: 'none',
              scrollTrigger: {
                trigger: heroSection,
                start: 'top top',
                end: 'bottom top',
                scrub: 0.6,
              },
            }
          );
        }

        const heroTexts = heroSection.querySelectorAll('.relative.z-10 > *');
        if (heroTexts.length > 0) {
          gsap.fromTo(
            heroTexts,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.85,
              stagger: 0.08,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            }
          );
        }
      }

      // 3. Section headings reveal
      const headings = gsap.utils.toArray<HTMLElement>('section:not(:first-child) h2', root);
      headings.forEach((h2) => {
        const headerWrap = h2.parentElement;
        const targets = headerWrap ? Array.from(headerWrap.children) : [h2];
        gsap.fromTo(
          targets,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.06,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: h2,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      // 4. Staggered grid children reveal
      const grids = gsap.utils.toArray<HTMLElement>('section:not(:first-child) .grid', root);
      grids.forEach((grid) => {
        const items = Array.from(grid.children) as HTMLElement[];
        if (items.length === 0) return;

        gsap.fromTo(
          items,
          { y: 28, opacity: 0, scale: 0.985 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.85,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: grid,
              start: 'top 85%',
              once: true,
            },
          }
        );
      });

      // 5. Editorial image settle on scroll entry
      const featureImages = gsap.utils.toArray<HTMLElement>(
        'section:not(:first-child) .aspect-\\[16\\/10\\] img, section:not(:first-child) .aspect-\\[4\\/3\\] img',
        root
      );
      featureImages.forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.07 },
          {
            scale: 1,
            duration: 1.15,
            ease: 'power2.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: img,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });

      // 6. Tabular numerals counter roll-up
      if (animateCounters) {
        const counters = gsap.utils.toArray<HTMLElement>('.tabular-nums', root);
        counters.forEach((el) => {
          const raw = el.textContent?.trim() ?? '';
          const match = raw.match(/^([\d,]+)(\+?)$/);
          if (!match) return;

          const target = parseInt(match[1].replace(/,/g, ''), 10);
          const suffix = match[2];
          const obj = { val: 0 };

          gsap.to(obj, {
            val: target,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
            onUpdate: () => {
              el.textContent = Math.round(obj.val).toLocaleString('en-US') + suffix;
            },
          });
        });
      }
    }, root);

    return () => ctx.revert();
  }, [containerRef, animateCounters]);
}
