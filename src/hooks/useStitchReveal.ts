import { useEffect, RefObject } from 'react';

/**
 * Applies the Stitch scroll-reveal, card-lift, hero parallax, and tabular-nums counter animations.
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

    const heroImg = root.querySelector('section:first-child img') as HTMLImageElement | null;
    const onScroll = () => {
      const y = window.scrollY;
      if (heroImg && !prefersReduced && !isAutomated && y < 700) {
        heroImg.style.transform = `scale(1.04) translate3d(0, ${(y * 0.08).toFixed(1)}px, 0)`;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    let revealObserver: IntersectionObserver | undefined;
    let countObserver: IntersectionObserver | undefined;

    if (!prefersReduced && !isAutomated && 'IntersectionObserver' in window) {
      const targets = root.querySelectorAll(
        'section:not(:first-child) h2, section:not(:first-child) .grid > *, section:last-child > div > div'
      );
      targets.forEach((el, idx) => {
        el.classList.add('fifi-reveal', 'is-hidden');
        (el as HTMLElement).style.transitionDelay = `${(idx % 4) * 75}ms`;
      });

      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.remove('is-hidden');
              entry.target.classList.add('is-visible');
              revealObserver?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
      targets.forEach((el) => revealObserver?.observe(el));

      if (animateCounters) {
        const counters = root.querySelectorAll('.tabular-nums');
        countObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              const el = entry.target;
              const raw = el.textContent?.trim() ?? '';
              const match = raw.match(/^([\d,]+)(\+?)$/);
              if (!match) return;
              const target = parseInt(match[1].replace(/,/g, ''), 10);
              const suffix = match[2];
              const start = performance.now();
              const duration = 1000;
              const step = (now: number) => {
                const p = Math.min((now - start) / duration, 1);
                const eased = 1 - Math.pow(1 - p, 3);
                el.textContent = Math.round(target * eased).toLocaleString('en-US') + suffix;
                if (p < 1) requestAnimationFrame(step);
              };
              requestAnimationFrame(step);
              countObserver?.unobserve(el);
            });
          },
          { threshold: 0.4 }
        );
        counters.forEach((c) => countObserver?.observe(c));
      }
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      revealObserver?.disconnect();
      countObserver?.disconnect();
    };
  }, [containerRef, animateCounters]);
}
