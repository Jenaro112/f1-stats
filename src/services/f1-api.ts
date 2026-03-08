// src/services/f1-api.ts

// Actualizamos la URL base según lo que dice tu imagen
const BASE_URL = 'https://api.jolpi.ca/ergast/f1';

export async function getPilotosActuales() {
  try {
    // Le pegamos directo a la ruta de los pilotos de 2026
    const respuesta = await fetch(`${BASE_URL}/2026/drivers`, {
      next: { revalidate: 86400 } 
    });

    if (!respuesta.ok) {
      throw new Error('Error al obtener los datos de la API');
    }

    const datos = await respuesta.json();
    
    // Devolvemos la lista de pilotos
    return datos.MRData.DriverTable.Drivers;
    
  } catch (error) {
    console.error('Hubo un problema con la petición:', error);
    return [];
  }
}