---
name: F1 Stats
description: Seguimiento de la temporada de F1 como un pase de paddock — suelo carbón, filetes de 1px, rojo sólo para lo siguiente.
colors:
  carbon: "#0a0a0b"
  plate: "#121214"
  plate-2: "#19191c"
  line: "#2a2a2f"
  line-strong: "#3c3c42"
  bone: "#edeae4"
  mute: "#a29f98"
  dim: "#75726c"
  paper: "#eeebe5"
  paper-2: "#e4e0d8"
  paper-line: "#cdc8bd"
  paper-ink: "#0e0e10"
  paper-mute: "#5c5953"
  signal: "#e10600"
  signal-ink: "#ff5146"
  signal-deep: "#c00500"
  gain: "#4fd18b"
typography:
  display:
    fontFamily: "Archivo (wdth 125), ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 7vw, 5.5rem)"
    fontWeight: 900
    lineHeight: 0.88
    letterSpacing: "-0.02em"
  hero:
    fontFamily: "Archivo (wdth 125), ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3.5rem, 10.5vw, 6rem)"
    fontWeight: 900
    lineHeight: 0.88
    letterSpacing: "-0.02em"
  figure:
    fontFamily: "Archivo (wdth 125), ui-sans-serif, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Archivo (wdth 100), ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  label:
    fontFamily: "Archivo (wdth 75), ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.1em"
rounded:
  none: "0px"
spacing:
  gutter: "clamp(16px, 4vw, 40px)"
  section: "clamp(80px, 11vw, 152px)"
  row: "14px"
  nav: "60px"
components:
  button-primary:
    backgroundColor: "{colors.signal}"
    textColor: "#ffffff"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 20px"
    height: "48px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 20px"
    height: "48px"
  button-paper:
    backgroundColor: "transparent"
    textColor: "{colors.paper-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 20px"
    height: "48px"
  weekend-pass:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.bone}"
    rounded: "{rounded.none}"
    padding: "24px"
---

# Design System: F1 Stats

## Overview

**North star: el pase de paddock.** La temporada se lee como una credencial que el fan lleva encima: cada Gran Premio es un pase con sus sesiones como líneas de acceso, y todo lo demás (calendario, resultados, mundial, parrilla) está impreso con la misma disciplina de credencial: radio cero, filetes de 1px, troquel de perforación, una sola tinta de alerta.

La escena física decide el modo oscuro: un fan mirando el móvil de noche, a menudo justo antes de una carrera nocturna. Las tablas densas (el mundial) pasan a una banda de papel claro para leerse sin esfuerzo y para dar ritmo al scroll: carbón → papel → carbón.

La velocidad se transmite con precisión, no con ruido: longitudes exactas, cifras tabulares y un único momento de movimiento orquestado en el primer viewport.

## Colors

### Primary
- **Señal** `signal` #e10600: lo siguiente, lo que está en directo, el líder y la acción primaria. Nunca como fondo de grandes superficies.
- **Señal tinta** `signal-ink` #ff5146: el mismo rojo cuando es texto pequeño sobre carbón (contraste AA).
- **Señal honda** `signal-deep` #c00500: rojo como texto sobre papel.

### Neutral
- **Carbón** `carbon` #0a0a0b: suelo de la página.
- **Placa / Placa 2** `plate` #121214, `plate-2` #19191c: credenciales y pistas de barras.
- **Filete / Filete fuerte** `line` #2a2a2f, `line-strong` #3c3c42: todas las divisiones.
- **Hueso** `bone` #edeae4: tinta principal. **Mute** `mute` #a29f98: texto secundario. **Dim** `dim` #75726c: sólo etiquetas grandes, estados finalizados y créditos.
- **Papel** `paper` #eeebe5 con `paper-ink` #0e0e10, `paper-mute` #5c5953, `paper-2` y `paper-line` para la banda del mundial.

### Data
- Colores de escudería (`src/lib/teams.ts`) sólo como zona: chip de 10px, filete superior de 3px, bloques de victoria, dorsal en contorno. Nunca como fondo.
- `gain` #4fd18b: posiciones ganadas. Las perdidas usan `signal-ink`.

### Named Rules
- **La regla de una tinta.** El rojo marca una sola cosa por zona: lo siguiente, el líder o la acción. Si dos rojos compiten en la misma vista, uno sobra.
- **El estado es forma, no sólo color.** Sólida = hecha, roja gruesa = siguiente/en vivo, discontinua = pendiente. Se lee también en escala de grises.

## Typography

Una sola familia, **Archivo**, usada por su eje de anchura (`font-variation-settings: "wdth"`):

### Hierarchy
- **Hero / Display** (wdth 125, 900, mayúsculas, -0.02em, interlínea 0.88): nombres de lugar y titulares de sección. Máximo 6rem.
- **Cifra** (wdth 125, 800–900, tabular): posiciones, puntos, cuenta atrás, dorsales.
- **Cuerpo** (wdth 100, 400, 16–17px, 1.5): texto corrido, máximo ~58ch.
- **Etiqueta** (wdth 75, 600, 12px, mayúsculas, +0.1em): metadatos, cabeceras de columna, unidades.

### Named Rules
- **Cifras tabulares siempre.** `font-feature-settings: "tnum"` en el body; los números se alinean a la derecha y no bailan.
- **Sin eyebrows.** Ninguna etiqueta encima de un titular; el titular habla solo.

## Layout

- Contenedor `shell` de 1360px con gutter `clamp(16px, 4vw, 40px)`; secciones con `clamp(80px, 11vw, 152px)` de aire vertical.
- Grid de 12 columnas en escritorio; hero en 7 + 5 (credencial a la derecha).
- Las listas de datos son `ol` con CSS grid; cada fila mide 14px de padding vertical con filete inferior.
- **Longitud = cantidad.** Barras de puntos proporcionales al líder; el calendario coloca cada carrera en su fecha real; cada bloque de «Quién gana» es una victoria.

## Elevation & Depth

Plano por defecto. La profundidad viene de la superposición de placas sobre carbón y de los filetes, no de sombras. Única sombra: la credencial del hero sobre la foto (`0 30px 80px -20px rgb(0 0 0 / .7)`).

## Shapes

Radio cero en todo. Excepciones funcionales: puntos de estado en vivo y la ranura de la credencial (pastilla).

## Components

### Buttons
`btn-primary` rojo, `btn-ghost` filete hueso al 35 %, `btn-paper` filete tinta sobre papel. 48px de alto, etiqueta condensada. `:active` escala 0.97; flecha que avanza 4px al pasar (sólo con puntero fino).

### Navigation
Barra fija de 60px, transparente sobre el hero y sólida con filete al hacer scroll. La sección activa se subraya con 2px rojos que se dibujan (scaleX). Móvil: panel a pantalla completa revelado por clip-path desde arriba, enlaces en display.

### Weekend Pass (componente firma)
Placa con ranura de credencial, `R21` en cifra grande, trazado del circuito a 1px con un punto rojo que da la vuelta (SMIL `animateMotion`), troquel de perforación y lista de sesiones con línea de estado y hora local del visitante.

### Section Header
Titular display + intro en mute + filete de sector que se dibuja al entrar, rematado por un cuadrado rojo de 7px.

### Tabs
Copia invertida de la lista recortada con `clip-path: inset()` y transición de 320ms: el cambio de color es continuo.

## Motion

- Curvas: `--ease-out` cubic-bezier(0.23, 1, 0.32, 1), `--ease-in-out` (0.77, 0, 0.175, 1), `--ease-drawer` (0.32, 0.72, 0, 1).
- Un único momento orquestado: entrada del hero (foto, titular por clip-path, línea roja, credencial, sesiones escalonadas a 55ms, trazado que se dibuja).
- Revelado al scroll sólo para lo que aún no se ha visto; el contenido es visible sin JS.
- Dígitos de la cuenta atrás que ruedan (280ms, blur 3px → 0).
- `prefers-reduced-motion`: sin desplazamientos; sólo fundidos de opacidad; el punto del trazado queda quieto.

## Do's and Don'ts

### Do:
- Usa el rojo para una sola cosa por vista.
- Dibuja cantidades a escala exacta y alinea cifras a la derecha.
- Etiqueta como derivado todo lo que se calcula (claves de carrera, matemáticas del título).
- Acredita cada fotografía y trazado con autor y licencia.

### Don't:
- No uses radios, tarjetas redondeadas ni sombras suaves como contenedor.
- No pongas etiquetas tipo eyebrow encima de los titulares.
- No inventes noticias ni resultados: sólo datos de la API o derivados de ella.
- No uses logotipos oficiales de F1 ni de escuderías como identidad propia.
