'use client';

import { useEffect } from 'react';

/**
 * Revela al hacer scroll los elementos marcados con [data-reveal].
 * El contenido es visible por defecto (sin JS todo se ve); tras hidratar sólo
 * se ocultan los que aún están por debajo del viewport, y aparecen una vez.
 */
export default function RevealObserver() {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    const fold = window.innerHeight * 0.92;

    const pending = nodes.filter((node) => node.getBoundingClientRect().top > fold);
    pending.forEach((node) => node.classList.add('is-pending'));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.remove('is-pending');
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.01 },
    );

    pending.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return null;
}
