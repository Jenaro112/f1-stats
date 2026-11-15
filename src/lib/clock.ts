'use client';

import { useSyncExternalStore } from 'react';

// Un único reloj compartido que late una vez por segundo para todos los
// componentes que lo usan (cuenta atrás, estados de sesión...).

const listeners = new Set<() => void>();
let timer: ReturnType<typeof setTimeout> | null = null;
let current = Math.floor(Date.now() / 1000) * 1000;

function tick() {
  current = Math.floor(Date.now() / 1000) * 1000;
  listeners.forEach((listener) => listener());
  // Alineado al inicio de cada segundo para que todos los dígitos cambien a la vez
  timer = setTimeout(tick, 1000 - (Date.now() % 1000) + 5);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!timer) {
    current = Math.floor(Date.now() / 1000) * 1000;
    timer = setTimeout(tick, 1000 - (Date.now() % 1000) + 5);
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && timer) {
      clearTimeout(timer);
      timer = null;
    }
  };
}

/**
 * Hora actual (ms, redondeada al segundo). Durante el render del servidor y la
 * hidratación devuelve `serverNow`, así el HTML coincide y después se actualiza.
 */
export function useNow(serverNow: number): number {
  return useSyncExternalStore(
    subscribe,
    () => current,
    () => serverNow,
  );
}

const noopSubscribe = () => () => {};

/** false en el servidor y durante la hidratación; true después. */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}
