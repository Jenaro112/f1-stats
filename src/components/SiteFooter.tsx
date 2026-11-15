interface SiteFooterProps {
  season: string;
  live: boolean;
  round: number;
}

const LINKS = [
  { href: '#proximo', label: 'Próximo GP' },
  { href: '#calendario', label: 'Calendario' },
  { href: '#resultados', label: 'Resultados' },
  { href: '#mundial', label: 'Mundial' },
  { href: '#titulo', label: 'El título' },
  { href: '#parrilla', label: 'Parrilla' },
];

export default function SiteFooter({ season, live, round }: SiteFooterProps) {
  return (
    <footer className="border-t border-line bg-carbon">
      <div className="shell pt-20">
        <p aria-hidden="true" className="display select-none text-[clamp(3.5rem,13vw,6rem)] text-plate-2">
          F1 Stats {season}
        </p>

        <div className="mt-14 grid gap-12 border-t border-line pt-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="max-w-[44ch] text-[15px] leading-relaxed text-mute">
              Seguimiento independiente de la temporada {season} de Fórmula 1. No es un sitio oficial ni está afiliado a
              Formula One Group, la FIA ni a ninguna escudería.
            </p>
          </div>

          <nav aria-label="Secciones" className="md:col-span-3">
            <p className="label text-dim">Secciones</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 md:grid-cols-1">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="link-draw text-[15px] text-bone">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="label text-dim">Fuentes</p>
            <ul className="mt-4 space-y-3 text-[14px] leading-relaxed text-mute">
              <li className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className={`mt-[7px] block h-[7px] w-[7px] shrink-0 ${live ? 'bg-[#4fd18b]' : 'bg-[#e5a50a]'}`}
                />
                <span>
                  Datos de{' '}
                  <a href="https://github.com/jolpica/jolpica-f1" className="link-draw text-bone">
                    Jolpica F1 API
                  </a>
                  {live ? `, actualizados tras la ronda ${round}.` : `. Mostrando la copia local guardada (ronda ${round}) porque la API no respondió.`}
                </span>
              </li>
              <li>
                Fotografía: Kimi Antonelli en el GP de Singapur 2025, por{' '}
                <a
                  href="https://commons.wikimedia.org/wiki/File:2025_Singapore_GP_-_Mercedes_-_Kimi_Antonelli_-_FP2.jpg"
                  className="link-draw text-bone"
                >
                  Liauzh
                </a>{' '}
                (CC BY-SA 4.0).
              </li>
              <li>
                Trazado de Las Vegas derivado de{' '}
                <a href="https://commons.wikimedia.org/wiki/File:2023_Las_Vegas_street_circuit.svg" className="link-draw text-bone">
                  Wikimedia Commons
                </a>{' '}
                (CC BY-SA 4.0).
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-line py-6 text-[13px] text-dim sm:flex-row sm:items-center sm:justify-between">
          <p>F1 Stats · Temporada {season}</p>
          <a href="#proximo" className="link-draw self-start text-mute sm:self-auto">
            Volver arriba
          </a>
        </div>
      </div>
    </footer>
  );
}
