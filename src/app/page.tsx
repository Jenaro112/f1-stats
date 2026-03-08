// src/app/page.tsx
import Link from 'next/link';
import Image from 'next/image';
// 1. Importamos los datos de prueba y el nuevo componente interactivo
import { MOCK_TEAMS } from '../lib/mock-teams';
import TeamAccordion from '../components/TeamAccordion';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 text-zinc-900 font-sans p-4 md:p-8">
      
      {/* CONTENEDOR GRID PRINCIPAL */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 mb-6">
        
        {/* CAJA 1: CABECERA */}
        <header className="md:col-span-12 bg-white border border-gray-200 rounded-[2rem] p-6 md:p-8 shadow-sm flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="min-w-0 text-center md:text-left">
            <h1 className="text-5xl font-black italic tracking-tighter text-zinc-900 break-words">
              F1 <span className="text-red-600">2026</span>
            </h1>
            <p className="text-zinc-500 font-light truncate mt-1">Tu dashboard de telemetría y datos</p>
          </div>
          <div className="flex gap-3 shrink-0">
            <Link href="/calendario" className="px-6 py-2.5 bg-gray-50 border border-gray-200 hover:bg-gray-100 rounded-full text-sm font-bold transition-colors truncate">
              Calendario
            </Link>
            <Link href="/pilotos" className="px-6 py-2.5 bg-zinc-900 hover:bg-zinc-800 text-white rounded-full text-sm font-bold transition-colors truncate">
              Ver Pilotos
            </Link>
          </div>
        </header>

        {/* CAJA 2: PRÓXIMA CARRERA */}
        <div className="md:col-span-8 bg-white border border-gray-200 rounded-[2rem] p-6 md:p-8 shadow-sm relative overflow-hidden flex flex-col justify-center min-h-[300px]">
          <div className="flex flex-col md:flex-row items-center gap-8 z-10 h-full">
            
            <div className="flex-1 min-w-0 w-full text-center md:text-left">
              <div className="inline-block px-4 py-1 bg-red-50 text-red-600 rounded-full font-black text-[10px] mb-4 tracking-widest uppercase truncate max-w-full border border-red-100">
                Próxima Carrera
              </div>
              <h2 className="text-4xl md:text-5xl font-black italic mb-2 break-words leading-none">GP de Australia</h2>
              <p className="text-zinc-500 mb-8 truncate">Circuito de Albert Park</p>
              
              <div className="flex gap-3 justify-center md:justify-start">
                <div className="bg-gray-50 px-4 py-3 rounded-2xl border border-gray-100 text-center shadow-inner shrink-0 min-w-[80px]">
                  <span className="block text-2xl font-black">20</span>
                  <span className="text-[10px] text-zinc-400 uppercase font-black tracking-wider">Días</span>
                </div>
                <div className="bg-gray-50 px-4 py-3 rounded-2xl border border-gray-100 text-center shadow-inner shrink-0 min-w-[80px]">
                  <span className="block text-2xl font-black">08</span>
                  <span className="text-[10px] text-zinc-400 uppercase font-black tracking-wider">Hrs</span>
                </div>
              </div>
            </div>

            <div className="flex-1 w-full relative h-48 md:h-full flex items-center justify-center shrink-0">
              <style>{`
                @keyframes drawTrack {
                  0% { stroke-dasharray: 0 4500; }
                  100% { stroke-dasharray: 4500 0; }
                }
                .animacion-circuito {
                  animation: drawTrack 5s ease-in-out infinite alternate;
                }
              `}</style>
              <svg viewBox="0 0 563.77 663.08" className="w-full h-full drop-shadow-lg max-h-[250px]">
                <g data-name="layer2">
                  <path 
                    d="M500,215.42,427.6,370.57l-39.29,79.7-28.43.6a17.26,17.26,0,0,0-15.58,12S324.52,515,301.15,552.75c0,0-25.17,33-50.94,58.73,0,0-7.36,16.2-16.43-2.84l-12-21.47s-4.57-10-24.22,1.83l-40.64,15.8s-7.71,4.44-22.21-7.64L96,568.15S83.6,556.36,76.65,546.09c0,0-7-15.11-20.85-20.25,0,0-14.94-3.1-9.5-16.39,0,0,13.92-18,6.78-32.86,0,0-8.46-36-6.65-45.33,0,0-1.51-10,15.11-23,0,0,25.39-19.95,64.67-42l21.48-11.36s1.79-3.14,8.74,5.92c0,0,9.36,14.51,19.64,12.69,0,0,55-2.72,78.26-15.1,0,0,36.87-12.39,50.77-39l24.78-63.15s3.93-12.39-3-27.5c0,0-12.09-17.83-3.93-36.26l30.52-76.75s10.27-11.19,19.34-16.93l68-50.16s10-8.85,19.38,3.54l41.66,47.53s12.09,12.39-2.42,27.8l-34.15,41.7c-2,5.95-7.55,9.67,6.65,14.81C471.9,184.08,514.34,192.14,500,215.42Z" 
                    fill="none" 
                    className="animacion-circuito stroke-red-600" 
                    strokeWidth="14" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  />
                </g>
              </svg>
            </div>
            
          </div>
        </div>

        {/* CAJA 3: TABLA DE POSICIONES */}
        <div className="md:col-span-4 bg-white border border-gray-200 rounded-[2rem] p-6 md:p-8 shadow-sm flex flex-col">
          <div className="flex justify-between items-end mb-6">
            <h3 className="text-xl font-black italic truncate pr-2">Mundial Pilotos</h3>
            <Link href="/posiciones" className="text-xs text-red-600 font-bold hover:underline shrink-0 mb-1">Top 20</Link>
          </div>
          
          <div className="space-y-3 flex-1 overflow-hidden">
            {/* Pilotos estáticos (luego los conectaremos a la API) */}
            <div className="flex items-center justify-between p-3.5 bg-gray-50 rounded-2xl border border-gray-100 hover:border-gray-300 transition-colors">
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-base font-black text-zinc-300 w-5 text-center shrink-0">1</span>
                <div className="w-1.5 h-8 bg-blue-800 rounded-full shrink-0"></div> 
                <div className="min-w-0">
                  <p className="font-bold text-sm text-zinc-900 leading-tight truncate">M. Verstappen</p>
                  <p className="text-[10px] text-zinc-500 uppercase font-black tracking-wider truncate mt-0.5">Red Bull</p>
                </div>
              </div>
              <span className="font-black text-lg shrink-0 ml-3">51</span>
            </div>
            <div className="flex items-center justify-between p-3.5 bg-gray-50 rounded-2xl border border-gray-100 hover:border-gray-300 transition-colors">
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-base font-black text-zinc-300 w-5 text-center shrink-0">2</span>
                <div className="w-1.5 h-8 bg-red-600 rounded-full shrink-0"></div>
                <div className="min-w-0">
                  <p className="font-bold text-sm text-zinc-900 leading-tight truncate">C. Leclerc</p>
                  <p className="text-[10px] text-zinc-500 uppercase font-black tracking-wider truncate mt-0.5">Ferrari</p>
                </div>
              </div>
              <span className="font-black text-lg shrink-0 ml-3">47</span>
            </div>
             <div className="flex items-center justify-between p-3.5 bg-gray-50 rounded-2xl border border-gray-100 hover:border-gray-300 transition-colors">
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-base font-black text-zinc-300 w-5 text-center shrink-0">3</span>
                <div className="w-1.5 h-8 bg-orange-500 rounded-full shrink-0"></div>
                <div className="min-w-0">
                  <p className="font-bold text-sm text-zinc-900 leading-tight truncate">L. Norris</p>
                  <p className="text-[10px] text-zinc-500 uppercase font-black tracking-wider truncate mt-0.5">McLaren</p>
                </div>
              </div>
              <span className="font-black text-lg shrink-0 ml-3">40</span>
            </div>
          </div>
        </div>
      </div>

{/* NUEVA SECCIÓN: EQUIPOS (GRILLA CUADRADA) */}
      <section className="max-w-7xl mx-auto">
        <h3 className="text-3xl font-black italic tracking-tight mb-8 px-4">Escuderías <span className="text-red-600">2026</span></h3>
        
        {/* Cambiamos la grilla a: 2 columnas en móvil, 4 columnas en escritorio */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {MOCK_TEAMS.map((team) => (
            <TeamAccordion 
              key={team.id}
              teamName={team.name}
              teamImage={team.image}
              teamColorClass={team.color}
              // Pasamos el nuevo color de texto
              teamTextColorClass={team.textColor}
              drivers={team.drivers}
            />
          ))}
        </div>
      </section>

    </main>
  );

}