'use client';

import { useState } from 'react';
import Image from 'next/image';

interface Driver {
  name: string;
  number: number;
}

interface TeamAccordionProps {
  teamName: string;
  teamImage: string;
  teamColorClass: string;
  teamTextColorClass?: string;
  drivers: Driver[];
}

export default function TeamAccordion({ teamName, teamImage, teamColorClass, teamTextColorClass = 'text-zinc-900', drivers }: TeamAccordionProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div 
      onClick={() => setIsOpen(!isOpen)}
      // Usamos 'aspect-square' para que sea cuadrado perfecto. 'relative' es clave para la superposición.
      className="group relative aspect-square bg-white border border-gray-200 rounded-[2rem] overflow-hidden shadow-sm cursor-pointer transition-all duration-300 hover:shadow-md hover:border-red-200 hover:scale-[1.02]"
    >
      
      {/* ESTADO CERRADO: LOGO Y NOMBRE CENTRADOS */}
      <div className={`absolute inset-0 flex flex-col items-center justify-center p-6 transition-opacity duration-500 ${isOpen ? 'opacity-0' : 'opacity-100'}`}>
        {/* Contenedor del Logo */}
        <div className="relative w-3/5 h-3/5 mb-4 flex items-center justify-center">
           <Image 
            src={teamImage} 
            alt={teamName}
            fill
            // 'object-contain' asegura que el logo entero se vea sin cortarse
            className="object-contain drop-shadow-sm transition-transform duration-500 group-hover:scale-110"
          />
        </div>
        
        <h3 className={`text-center text-lg font-black italic leading-tight ${teamTextColorClass}`}>
            {teamName}
        </h3>
        {/* Indicador de color pequeño abajo */}
        <div className={`w-8 h-1.5 ${teamColorClass} rounded-full mt-3 opacity-50 group-hover:opacity-100 transition-opacity`}></div>
      </div>


      {/* ESTADO ABIERTO: PILOTOS (SUPERPUESTO) */}
      {/* Este div está 'absolute' y cubre todo el cuadrado cuando isOpen es true */}
      <div className={`absolute inset-0 bg-white/95 backdrop-blur-sm p-6 flex flex-col justify-center transition-all duration-500 ${isOpen ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}>
        <h4 className="text-center text-zinc-400 text-xs font-black uppercase tracking-widest mb-4">Pilotos 2026</h4>
        <div className="space-y-3">
          {drivers.map((driver) => (
            <div key={driver.number} className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl border border-gray-100">
                 <div className={`w-10 h-10 ${teamColorClass} rounded-full flex items-center justify-center shrink-0 shadow-sm`}>
                    <span className="text-white font-black text-lg">{driver.number}</span>
                 </div>
                 <p className="text-zinc-900 font-bold text-base leading-tight">{driver.name}</p>
            </div>
          ))}
        </div>
        <button className="mt-4 mx-auto text-xs text-zinc-400 font-bold uppercase hover:text-red-600 transition-colors">
            Cerrar ↑
        </button>
      </div>

    </div>
  );
}