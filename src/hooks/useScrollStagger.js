import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let listenersAttached = false;
function ensureScrollTriggerRefresh() {
  if (listenersAttached || typeof window === 'undefined') return;
  listenersAttached = true;

  const refresh = () => ScrollTrigger.refresh();
  window.addEventListener('load', refresh, { once: true });
  if (document.fonts?.ready) {
    document.fonts.ready.then(refresh);
  }
}

/**
 * Animates section headings and staggered child elements when they actually enter the viewport.
 * Triggers headings on `[data-gsap="heading"]` and items on `[data-gsap="stagger-grid"]`
 * (or the first item) so padding above a section never fires animations off-screen.
 */
export function useScrollStagger(containerRef, options = {}) {
  const {
    stagger = 0.12,
    yOffset = 32,
    duration = 0.6,
    headingStart = 'top 88%',
    gridStart = 'top 82%',
  } = options;

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    ensureScrollTriggerRefresh();
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const headings = container.querySelectorAll('[data-gsap="heading"]');
        const items = container.querySelectorAll('[data-gsap="stagger-item"]');
        const gridTrigger =
          container.querySelector('[data-gsap="stagger-grid"]') || items[0];

        if (headings.length > 0) {
          gsap.fromTo(
            headings,
            { autoAlpha: 0, y: 20 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.55,
              stagger: 0.08,
              ease: 'power3.out',
              force3D: true,
              clearProps: 'transform',
              scrollTrigger: {
                trigger: headings[0],
                start: headingStart,
                once: true,
                invalidateOnRefresh: true,
              },
            }
          );
        }

        if (items.length > 0 && gridTrigger) {
          gsap.fromTo(
            items,
            { autoAlpha: 0, y: yOffset },
            {
              autoAlpha: 1,
              y: 0,
              duration,
              stagger,
              ease: 'power3.out',
              force3D: true,
              clearProps: 'transform',
              scrollTrigger: {
                trigger: gridTrigger,
                start: gridStart,
                once: true,
                invalidateOnRefresh: true,
              },
            }
          );
        }
      }, container);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [containerRef, stagger, yOffset, duration, headingStart, gridStart]);
}
