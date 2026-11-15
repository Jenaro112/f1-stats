'use client';

import { useId, useState, type ReactNode } from 'react';

interface ExpandableProps {
  children: ReactNode;
  moreLabel: string;
  lessLabel: string;
  tone?: 'dark' | 'paper';
}

/** Muestra el resto de una lista con una transición de altura (grid-rows). */
export default function Expandable({ children, moreLabel, lessLabel, tone = 'dark' }: ExpandableProps) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const paper = tone === 'paper';

  return (
    <>
      <div id={id} className="expand" data-open={open} inert={!open}>
        <div>{children}</div>
      </div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((value) => !value)}
        className={`btn mt-6 w-full justify-center sm:w-auto ${paper ? 'btn-paper' : 'btn-ghost'}`}
      >
        {open ? lessLabel : moreLabel}
        <svg
          aria-hidden="true"
          viewBox="0 0 12 12"
          width="12"
          height="12"
          className="transition-transform duration-300 ease-[var(--ease-out)]"
          style={{ transform: open ? 'rotate(180deg)' : undefined }}
        >
          <path d="M2 4.5 6 8.5l4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
        </svg>
      </button>
    </>
  );
}
