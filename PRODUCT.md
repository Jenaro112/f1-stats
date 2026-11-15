# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Fans de la Fórmula 1 que siguen la temporada en curso. Entran (a menudo desde el móvil, entre semana o justo antes de un Gran Premio) para saber cuándo es la próxima carrera, cómo va el mundial de pilotos y constructores, qué pasó en la última carrera y quién corre para quién.

## Product Purpose

F1 Stats es una web de seguimiento de la temporada de F1: próxima carrera con cuenta atrás, calendario, resultados de la última carrera, clasificaciones de pilotos y constructores, y parrilla de escuderías y pilotos. Éxito: un fan entiende el estado de la temporada en segundos y sabe cuándo es la siguiente sesión.

## Positioning

Independiente y no oficial. Se apoya en datos reales de la API pública Jolpica (Ergast) en lugar de contenido editorial propio.

## Capabilities and Constraints

- Next.js 16 (App Router, React 19, React Compiler) + Tailwind CSS 4. Sin dependencias extra.
- Datos de la API Jolpica (`https://api.jolpi.ca/ergast/f1`), con revalidación y fallback a datos locales cuando la red o la temporada no devuelvan datos.
- Una sola página (home) con secciones ancladas desde la navegación.
- Idioma de la interfaz: español.

## Brand Commitments

- Nombre del proyecto: F1 Stats. No es un producto oficial de Formula 1; no usar marcas registradas como logotipo propio.
- El brief del usuario fija: rojo F1 como acento estratégico (no saturar), negros/carbón/grises para profundidad, blancos para contraste, tipografía contundente y deportiva, números grandes.

## Evidence on Hand

- Trazado SVG de Albert Park (`src/public/Circuit_Albert_Park.svg`).
- Datos de pilotos/escuderías mock en `src/lib/mock-teams.ts` (a sustituir por la API).
- No hay noticias editoriales reales ni fotografías propias: cualquier noticia o imagen es ilustrativa y debe tratarse como tal.

## Product Principles

1. Lo próximo primero: la siguiente carrera y su cuenta atrás mandan.
2. Datos reales o etiquetados como demostrativos; nunca inventar resultados presentados como reales.
3. Legible a golpe de vista en móvil.
4. La velocidad se transmite con precisión, no con ruido.

## Accessibility & Inclusion

Contraste AA, foco visible, navegación por teclado y respeto de `prefers-reduced-motion`.
