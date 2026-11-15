import type { TitleRace } from '../lib/season';
import type { DriverStanding, Winner } from '../lib/types';
import { teamColor } from '../lib/teams';
import { SectionHeader } from './ui';

interface TitleFightProps {
  drivers: TitleRace | null;
  constructors: TitleRace | null;
  winners: Winner[];
  driverList: DriverStanding[];
  completed: number;
}

function surname(name: string) {
  const parts = name.split(' ');
  return parts.length > 1 ? parts.slice(1).join(' ') : name;
}

function TitleScale({ title, label, isDriver }: { title: TitleRace; label: string; isDriver: boolean }) {
  const max = Math.max(title.leader.points, title.chaser.points + title.maxRemaining) * 1.04;
  const pct = (value: number) => `${(value / max) * 100}%`;
  const headline = title.decided
    ? `${isDriver ? surname(title.leader.name) : title.leader.name}, ${isDriver ? 'campeón del mundo' : 'campeón de constructores'}`
    : `${title.maxRemaining} puntos en juego`;
  const races = `${title.racesLeft} ${title.racesLeft === 1 ? 'carrera' : 'carreras'}${
    title.sprintsLeft ? ` y ${title.sprintsLeft} ${title.sprintsLeft === 1 ? 'sprint' : 'sprints'}` : ''
  }`;

  return (
    <article data-reveal className="border-t border-line-strong pt-6">
      <h3 aria-label={`${label}: ${headline}`} className="display text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[0.95]">{headline}</h3>
      <p className="mt-4 max-w-[52ch] text-[15px] leading-relaxed text-mute">
        {title.decided
          ? `Con ${title.gap} puntos de ventaja y sólo ${title.maxRemaining} en juego en ${races}, ${title.chaser.name} ya no puede alcanzarle.`
          : `Ventaja de ${title.gap} puntos con ${races} por delante. ${title.chaser.name} necesita recortar en cada salida.`}
      </p>

      <div className="relative mt-8" role="img" aria-label={`${title.leader.name} ${title.leader.points} puntos; ${title.chaser.name} ${title.chaser.points} puntos, como máximo ${title.chaser.points + title.maxRemaining}.`}>

        <div className="space-y-5">
          <div>
            <div className="mb-2 flex items-baseline justify-between gap-4 text-[14px]">
              <span className="font-semibold">{title.leader.name}</span>
              <span className="num type-wide font-[800]">{title.leader.points}</span>
            </div>
            <div className="relative h-3 bg-plate-2">
              <span className="qty-bar absolute inset-y-0 left-0 w-full" style={{ ['--v' as string]: title.leader.points / max, background: teamColor(title.leader.teamId) }} />
              <span aria-hidden="true" className="absolute -inset-y-1.5 z-10 w-[2px] -translate-x-1/2 bg-signal" style={{ left: pct(title.leader.points) }} />
            </div>
          </div>
          <div>
            <div className="mb-2 flex items-baseline justify-between gap-4 text-[14px]">
              <span className="font-semibold">{title.chaser.name}</span>
              <span className="num text-mute">
                <span className="type-wide font-[800] text-bone">{title.chaser.points}</span> · máx. {title.chaser.points + title.maxRemaining}
              </span>
            </div>
            <div className="relative h-3 bg-plate-2">
              <span className="qty-bar absolute inset-y-0 left-0 w-full" style={{ ['--v' as string]: title.chaser.points / max, background: teamColor(title.chaser.teamId), ['--i' as string]: 2 }} />
              {/* Lo que aún podría sumar, en discontinua */}
              <span
                aria-hidden="true"
                className="absolute inset-y-0"
                style={{
                  left: pct(title.chaser.points),
                  width: pct(title.maxRemaining),
                  backgroundImage: 'linear-gradient(90deg, var(--color-mute) 0 6px, transparent 6px 10px)',
                  backgroundSize: '10px 100%',
                  opacity: 0.55,
                }}
              />
              <span aria-hidden="true" className="absolute -inset-y-1.5 z-10 w-[2px] -translate-x-1/2 bg-signal" style={{ left: pct(title.leader.points) }} />
            </div>
          </div>
        </div>
      </div>
      <p className="label mt-5 flex items-center gap-4 text-[11px] text-dim">
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="h-3 w-[2px] bg-signal" /> Puntos del líder
        </span>
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="h-[3px] w-4" style={{ backgroundImage: 'linear-gradient(90deg, var(--color-mute) 0 3px, transparent 3px 5px)', backgroundSize: '5px 100%' }} />
          Máximo alcanzable
        </span>
      </p>
    </article>
  );
}

export default function TitleFight({ drivers, constructors, winners, driverList, completed }: TitleFightProps) {
  const wins = new Map<string, { code: string; name: string; teamId: string; count: number }>();
  for (const winner of winners) {
    const entry = wins.get(winner.code) ?? { code: winner.code, name: winner.familyName, teamId: winner.teamId, count: 0 };
    entry.count += 1;
    wins.set(winner.code, entry);
  }
  const winList = [...wins.values()].sort((a, b) => b.count - a.count);
  const fromPole = winners.filter((winner) => winner.grid === 1).length;
  const maxWins = winList[0]?.count ?? 1;

  // Piloto con más puntos sin ganar
  const bestWithoutWin = driverList.find((driver) => driver.wins === 0);

  return (
    <section id="titulo" aria-labelledby="titulo-title" className="py-[var(--section-y)]">
      <div className="shell">
        <SectionHeader
          id="titulo"
          title="El título"
          intro="Lo que queda en juego, dibujado a escala exacta: si la línea discontinua no llega a la roja, la cuenta está cerrada."
        />

        <div className="grid gap-14 lg:grid-cols-2 lg:gap-12">
          {drivers ? <TitleScale title={drivers} label="Pilotos" isDriver /> : null}
          {constructors ? <TitleScale title={constructors} label="Constructores" isDriver={false} /> : null}
        </div>

        <div className="mt-24 grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div data-reveal className="lg:col-span-5">
            <h3 className="display text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[0.95]">Quién gana</h3>
            <p className="mt-4 max-w-[46ch] text-[15px] leading-relaxed text-mute">
              Cada bloque es una victoria. {winList.length} pilotos distintos han ganado en {completed}{' '}
              {completed === 1 ? 'carrera' : 'carreras'}.
            </p>
            <dl className="mt-10 grid grid-cols-2 gap-x-6 border-t border-line">
              <div className="border-b border-line py-5">
                <dt className="label text-mute">Desde la pole</dt>
                <dd className="mt-2 flex items-baseline gap-2">
                  <span className="num type-wide text-[40px] font-[900] leading-none tracking-[-0.02em]">{fromPole}</span>
                  <span className="text-[14px] text-mute">de {winners.length} victorias</span>
                </dd>
              </div>
              {bestWithoutWin ? (
                <div className="border-b border-line py-5">
                  <dt className="label text-mute">Mejor sin ganar</dt>
                  <dd className="mt-2">
                    <span className="block text-[18px] font-bold leading-tight">{bestWithoutWin.familyName}</span>
                    <span className="num text-[14px] text-mute">
                      {bestWithoutWin.position}.º · {bestWithoutWin.points} pts
                    </span>
                  </dd>
                </div>
              ) : null}
            </dl>
          </div>

          <ol data-reveal className="lg:col-span-7" aria-label="Victorias por piloto">
            {winList.map((driver, index) => (
              <li key={driver.code} className="grid grid-cols-[7.5rem_1fr_2rem] items-center gap-x-4 border-b border-line py-3.5 first:border-t sm:grid-cols-[10rem_1fr_2.5rem]">
                <span className="truncate font-semibold">{driver.name}</span>
                <span aria-hidden="true" className="flex gap-[3px]">
                  {Array.from({ length: driver.count }, (_, block) => (
                    <span
                      key={block}
                      className="qty-bar block h-[14px] flex-1"
                      style={{
                        maxWidth: `calc((100% - ${(maxWins - 1) * 3}px) / ${maxWins})`,
                        background: teamColor(driver.teamId),
                        ['--i' as string]: index * 2 + block,
                      }}
                    />
                  ))}
                </span>
                <span className="num type-wide text-right text-[19px] font-[800]">{driver.count}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
