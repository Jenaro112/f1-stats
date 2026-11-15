import type { ConstructorStanding, DriverStanding } from '../lib/types';
import { teamColor, teamName } from '../lib/teams';
import { SectionHeader } from './ui';

interface TeamGridProps {
  constructors: ConstructorStanding[];
  drivers: DriverStanding[];
}

export default function TeamGrid({ constructors, drivers }: TeamGridProps) {
  const totalDrivers = drivers.length;

  return (
    <section id="parrilla" aria-labelledby="parrilla-title" className="border-t border-line py-[var(--section-y)]">
      <div className="shell">
        <SectionHeader
          id="parrilla"
          title="Parrilla"
          intro={`${constructors.length} escuderías y ${totalDrivers} pilotos han puntuado o competido esta temporada, ordenados por el mundial de constructores.`}
        />

        <ol className="grid grid-cols-1 border-l border-t border-line sm:grid-cols-2 xl:grid-cols-3">
          {constructors.map((team, index) => {
            const roster = drivers.filter((driver) => driver.teamId === team.teamId);
            const color = teamColor(team.teamId);
            return (
              <li
                key={team.teamId}
                data-reveal
                style={{ ['--i' as string]: index % 3 }}
                className="group relative flex flex-col border-b border-r border-line bg-carbon p-6 transition-colors duration-300 sm:p-7 [@media(hover:hover)]:hover:bg-plate"
              >
                {/* Zona de la credencial: el color del equipo se extiende al pasar */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 h-[3px] w-full origin-left scale-x-[0.18] transition-transform duration-500 ease-[var(--ease-out)] [@media(hover:hover)]:group-hover:scale-x-100"
                  style={{ background: color }}
                />
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="type-wide text-balance text-[clamp(1.35rem,2.2vw,1.75rem)] font-[900] uppercase leading-[0.95] tracking-[-0.01em]">
                      {teamName(team.teamId, team.name)}
                    </h3>
                  </div>
                  <p className="text-right">
                    <span className="num type-wide block text-[28px] font-[900] leading-none tracking-[-0.02em]">{team.points}</span>
                    <span className="label num mt-1 block text-mute">pts · P{team.position}</span>
                  </p>
                </div>

                <div className="perforation mt-6" aria-hidden="true" />

                <ul className="mt-2">
                  {roster.map((driver) => (
                    <li key={driver.driverId} className="grid grid-cols-[3.25rem_1fr_auto] items-center gap-x-3 py-3">
                      <span
                        className="num type-wide text-[30px] font-[900] leading-none tracking-[-0.03em] text-transparent transition-colors duration-300"
                        style={{ WebkitTextStroke: `1px ${color}` }}
                        aria-label={`Dorsal ${driver.number}`}
                      >
                        {driver.number}
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate font-semibold">
                          {driver.givenName} {driver.familyName}
                        </span>
                        <span className="label mt-0.5 block text-[11px] text-dim">{driver.code}</span>
                      </span>
                      <span className="num text-right text-[15px] text-mute">
                        <span className="font-semibold text-bone">{driver.points}</span> pts
                      </span>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
