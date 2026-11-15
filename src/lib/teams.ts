// Colores de identificación de cada escudería. Se usan sólo como "zona"
// (chip o filete), nunca como fondo de grandes superficies.

interface TeamMeta {
  name: string;
  color: string;
}

const TEAMS: Record<string, TeamMeta> = {
  mercedes: { name: 'Mercedes', color: '#00D7B6' },
  ferrari: { name: 'Ferrari', color: '#ED1131' },
  red_bull: { name: 'Red Bull Racing', color: '#4781D7' },
  mclaren: { name: 'McLaren', color: '#F47600' },
  rb: { name: 'Racing Bulls', color: '#6C98FF' },
  alpine: { name: 'Alpine', color: '#00A1E8' },
  haas: { name: 'Haas', color: '#B6BABD' },
  audi: { name: 'Audi', color: '#C9CBC6' },
  williams: { name: 'Williams', color: '#1868DB' },
  aston_martin: { name: 'Aston Martin', color: '#229971' },
  cadillac: { name: 'Cadillac', color: '#8E8F93' },
  sauber: { name: 'Sauber', color: '#01C00E' },
};

export function teamColor(teamId: string): string {
  return TEAMS[teamId]?.color ?? '#8A8780';
}

export function teamName(teamId: string, fallback?: string): string {
  return TEAMS[teamId]?.name ?? fallback ?? teamId;
}
