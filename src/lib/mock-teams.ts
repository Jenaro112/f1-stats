// src/lib/mock-teams.ts

export const MOCK_TEAMS = [
    {
        id: 'red_bull',
        name: 'Oracle Red Bull Racing',
        // Usamos logos SVG de Wikimedia para mejor calidad
        image: "https://upload.wikimedia.org/wikipedia/de/c/c4/Red_Bull_Racing_logo.svg",
        color: 'bg-blue-900',
        textColor: 'text-blue-900',
        drivers: [
            { name: 'Max Verstappen', number: 1 },
            { name: 'Liam Lawson', number: 30 }
        ]
    },
    {
        id: 'ferrari',
        name: 'Scuderia Ferrari',
        image: "https://upload.wikimedia.org/wikipedia/de/c/c0/Scuderia_Ferrari_Logo.svg",
        color: 'bg-red-600',
        textColor: 'text-red-600',
        drivers: [
            { name: 'Charles Leclerc', number: 16 },
            { name: 'Lewis Hamilton', number: 44 }
        ]
    },
    {
        id: 'mclaren',
        name: 'McLaren F1 Team',
        image: "https://upload.wikimedia.org/wikipedia/en/6/66/McLaren_Racing_logo.svg",
        color: 'bg-orange-500',
        textColor: 'text-orange-500',
        drivers: [
            { name: 'Lando Norris', number: 4 },
            { name: 'Oscar Piastri', number: 81 }
        ]
    },
    {
        id: 'mercedes',
        name: 'Mercedes-AMG PETRONAS',
        image: "https://upload.wikimedia.org/wikipedia/commons/f/fb/Mercedes_AMG_Petronas_F1_Logo.svg",
        color: 'bg-zinc-400',
        textColor: 'text-zinc-800',
        drivers: [
            { name: 'George Russell', number: 63 },
            { name: 'Kimi Antonelli', number: 12 }
        ]
    },
      {
        id: 'aston_martin',
        name: 'Aston Martin Aramco',
        image: "https://upload.wikimedia.org/wikipedia/fr/7/72/Aston_Martin_Aramco_Cognizant_F1.svg",
        color: 'bg-green-800',
        textColor: 'text-green-800',
        drivers: [
            { name: 'Fernando Alonso', number: 14 },
            { name: 'Lance Stroll', number: 18 }
        ]
    },
];