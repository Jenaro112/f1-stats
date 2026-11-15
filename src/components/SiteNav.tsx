'use client';

import { useEffect, useState } from 'react';

const LINKS = [
  { id: 'calendario', label: 'Calendario' },
  { id: 'resultados', label: 'Resultados' },
  { id: 'mundial', label: 'Mundial' },
  { id: 'parrilla', label: 'Parrilla' },
];

interface SiteNavProps {
  season: string;
  completed: number;
  total: number;
}

export default function SiteNav({ season, completed, total }: SiteNavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  // Fondo sólido al salir del hero
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Sección activa
  useEffect(() => {
    const sections = LINKS.map((link) => document.getElementById(link.id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((section) => observer.observe(section));
    const hero = document.getElementById('proximo');
    const heroObserver = new IntersectionObserver(([entry]) => entry.isIntersecting && setActive(null), {
      rootMargin: '-45% 0px -50% 0px',
    });
    if (hero) heroObserver.observe(hero);
    return () => {
      observer.disconnect();
      heroObserver.disconnect();
    };
  }, []);

  // Menú móvil: Escape cierra y el fondo no se desplaza
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = previous;
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
          solid ? 'border-b border-line bg-carbon/90 backdrop-blur-md' : 'border-b border-transparent'
        }`}
      >
        <nav aria-label="Principal" className="shell flex h-[var(--nav-h)] items-center justify-between gap-6">
          <a href="#proximo" className="group flex items-center gap-2.5" onClick={() => setOpen(false)}>
            <span aria-hidden="true" className="relative block h-[18px] w-[30px] overflow-hidden">
              <span className="absolute inset-y-0 left-0 w-[22px] -skew-x-[24deg] bg-signal transition-transform duration-300 ease-[var(--ease-out)] group-hover:translate-x-[3px]" />
              <span className="absolute inset-y-0 left-[18px] w-[4px] -skew-x-[24deg] bg-bone" />
            </span>
            <span className="type-wide text-[15px] font-[900] uppercase tracking-[0.02em]">
              F1 Stats
            </span>
          </a>

          <ul className="hidden items-center gap-8 md:flex">
            {LINKS.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    className={`label relative block py-2 text-[13px] transition-colors duration-200 ${
                      isActive ? 'text-bone' : 'text-mute hover:text-bone'
                    }`}
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[1px] h-[2px] origin-left bg-signal transition-transform duration-300 ease-[var(--ease-out)]"
                      style={{ transform: `scaleX(${isActive ? 1 : 0})` }}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="hidden items-center gap-3 lg:flex" aria-label={`Temporada ${season}: ${completed} de ${total} carreras disputadas`}>
            <span className="label text-mute">Temporada {season}</span>
            <span aria-hidden="true" className="flex gap-[2px]">
              {Array.from({ length: total }, (_, index) => (
                <span
                  key={index}
                  className={`block h-[10px] w-[3px] ${
                    index < completed ? 'bg-bone' : index === completed ? 'bg-signal' : 'bg-line-strong'
                  }`}
                />
              ))}
            </span>
            <span className="label num text-bone">
              {completed}/{total}
            </span>
          </div>

          <button
            type="button"
            className="relative -mr-2 flex h-11 w-11 items-center justify-center md:hidden"
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setOpen((value) => !value)}
          >
            <span aria-hidden="true" className="relative block h-3 w-6">
              <span
                className="absolute left-0 top-0 h-[1.5px] w-full bg-bone transition-transform duration-300 ease-[var(--ease-out)]"
                style={{ transform: open ? 'translateY(5px) rotate(45deg)' : undefined }}
              />
              <span
                className="absolute bottom-0 left-0 h-[1.5px] w-full bg-bone transition-transform duration-300 ease-[var(--ease-out)]"
                style={{ transform: open ? 'translateY(-5.5px) rotate(-45deg)' : undefined }}
              />
            </span>
          </button>
        </nav>

      </header>
        {/* Menú móvil */}
        <div
          id="menu-movil"
          className="fixed inset-x-0 bottom-0 top-[var(--nav-h)] z-40 bg-carbon transition-[clip-path,visibility] duration-[420ms] ease-[var(--ease-drawer)] md:hidden"
          style={{
            clipPath: open ? 'inset(0 0 0 0)' : 'inset(0 0 100% 0)',
            visibility: open ? 'visible' : 'hidden',
          }}
          inert={!open}
        >
          <ul className="shell flex flex-col pt-6">
            {LINKS.map((link, index) => (
              <li
                key={link.id}
                className="border-b border-line transition-[opacity,transform] duration-500 ease-[var(--ease-out)]"
                style={{
                  opacity: open ? 1 : 0,
                  transform: open ? 'none' : 'translateY(-12px)',
                  transitionDelay: open ? `${80 + index * 45}ms` : '0ms',
                }}
              >
                <a
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  className="display flex items-center justify-between py-6 text-[clamp(2rem,9vw,3rem)]"
                >
                  {link.label}
                  <span aria-hidden="true" className={`h-2 w-2 ${active === link.id ? 'bg-signal' : 'bg-line-strong'}`} />
                </a>
              </li>
            ))}
          </ul>
          <p className="shell label mt-8 text-mute">
            Temporada {season} · {completed} de {total} carreras disputadas
          </p>
        </div>
    </>
  );
}
