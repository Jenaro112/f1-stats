import Image from 'next/image';
import type { Race, RaceWithResults } from '../../lib/types';
import { circuitShape } from '../../lib/circuits';
import { formatRange, raceName, racePlace } from '../../lib/season';
import { ArrowRight } from '../ui';
import Countdown from './Countdown';
import WeekendPass from './WeekendPass';
import heroPhoto from '../../../public/images/hero-antonelli-singapore.jpg';

interface HeroProps {
  race: Race | null;
  lastRace: RaceWithResults | null;
  totalRounds: number;
  serverNow: number;
}

export default function Hero({ race, lastRace, totalRounds, serverNow }: HeroProps) {
  const place = race ? racePlace(race.circuitId, race.locality) : 'Temporada cerrada';
  const name = race ? raceName(race.circuitId, race.name) : lastRace ? `Última carrera: ${raceName(lastRace.circuitId, lastRace.name)}` : '';
  const firstSession = race?.sessions[0];

  return (
    <section id="proximo" aria-labelledby="proximo-title" className="relative isolate overflow-hidden bg-carbon">
      {/* Fotografía a sangre */}
      <div className="absolute inset-x-0 top-0 -z-10 h-[78svh] min-h-[520px] lg:h-full">
        <Image
          src={heroPhoto}
          alt="El Mercedes número 12 de Kimi Antonelli rueda de noche en Singapur, con chispas saliendo del fondo plano"
          priority
          fill
          sizes="100vw"
          quality={80}
          placeholder="blur"
          className="hero-photo object-cover object-[62%_42%] lg:object-[58%_45%]"
        />
        {/* Viñetas para legibilidad: izquierda e inferior */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgb(10 10 11 / 0.92) 0%, rgb(10 10 11 / 0.7) 32%, rgb(10 10 11 / 0.1) 62%, rgb(10 10 11 / 0.35) 100%), linear-gradient(0deg, #0a0a0b 0%, rgb(10 10 11 / 0.6) 22%, rgb(10 10 11 / 0) 48%), linear-gradient(180deg, rgb(10 10 11 / 0.65) 0%, rgb(10 10 11 / 0) 18%)',
          }}
        />
      </div>

      <div className="shell grid min-h-[100svh] grid-cols-1 content-end gap-12 pb-12 pt-[calc(var(--nav-h)+28svh)] lg:grid-cols-12 lg:items-end lg:gap-10 lg:pb-16 lg:pt-[calc(var(--nav-h)+64px)]">
        <div className="min-w-0 lg:col-span-7">
          <h1 id="proximo-title" className="display hero-title text-[clamp(3.5rem,10.5vw,6rem)]">
            <span className="sr-only">Próxima carrera: </span>
            {place}
          </h1>
          <span aria-hidden="true" className="hero-line mt-5 block h-[3px] w-full max-w-[560px] bg-signal" />

          <div className="hero-rise mt-6 flex flex-wrap items-baseline gap-x-5 gap-y-1" style={{ ['--d' as string]: '380ms' }}>
            <p className="text-[19px] font-semibold">{name}</p>
            {race ? (
              <p className="label text-mute">
                Ronda {race.round} de {totalRounds}
                {firstSession ? ` · ${formatRange(firstSession.start, race.start)}` : ''}
              </p>
            ) : null}
          </div>

          {race ? (
            <div className="hero-rise mt-10" style={{ ['--d' as string]: '480ms' }}>
              <p className="label mb-3 text-mute">Salida de la carrera en</p>
              <Countdown target={race.start} serverNow={serverNow} />
            </div>
          ) : null}

          <div className="hero-rise mt-10 flex flex-wrap gap-3" style={{ ['--d' as string]: '600ms' }}>
            <a href="#calendario" className="btn btn-primary">
              Ver calendario
              <ArrowRight className="btn-arrow" />
            </a>
            <a href="#mundial" className="btn btn-ghost">
              Clasificación
            </a>
          </div>
        </div>

        {race ? (
          <div className="min-w-0 lg:col-span-5 lg:col-start-8 xl:col-span-4 xl:col-start-9">
            <WeekendPass
              round={race.round}
              total={totalRounds}
              raceName={raceName(race.circuitId, race.name)}
              circuitName={race.circuitName}
              sessions={race.sessions}
              track={circuitShape(race.circuitId)}
              serverNow={serverNow}
            />
          </div>
        ) : null}
      </div>

      <p className="shell label pb-6 text-right text-[10px] text-dim lg:absolute lg:right-0 lg:top-[calc(var(--nav-h)+16px)] lg:pb-0">
        Kimi Antonelli · GP de Singapur 2025 · Foto:{' '}
        <a href="https://commons.wikimedia.org/wiki/File:2025_Singapore_GP_-_Mercedes_-_Kimi_Antonelli_-_FP2.jpg" className="link-draw hover:text-mute">
          Liauzh, CC BY-SA 4.0
        </a>
      </p>
    </section>
  );
}
