import type { Metadata, Viewport } from 'next';
import { Archivo } from 'next/font/google';
import './globals.css';

// Archivo con eje de anchura: expandida para titulares, condensada para etiquetas.
const archivo = Archivo({
  variable: '--font-archivo',
  subsets: ['latin', 'latin-ext'],
  axes: ['wdth'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'F1 Stats — Temporada 2026 de Fórmula 1',
  description:
    'Próximo Gran Premio, calendario, resultados y clasificaciones de la temporada 2026 de Fórmula 1, con datos actualizados.',
};

export const viewport: Viewport = {
  themeColor: '#0A0A0B',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={archivo.variable}>
      <body>{children}</body>
    </html>
  );
}
