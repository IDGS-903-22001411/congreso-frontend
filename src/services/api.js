// URL base del API - Ajusta según tu configuración del backend
const API_URL = 'https://localhost:7059/api';

export const api = {
  /**
   * GET /api/listado
   * Obtiene todos los participantes o filtra por búsqueda
   * @param {string} search - Término de búsqueda (opcional)
   * @returns {Promise<Array>} Lista de participantes
   */
  getParticipantes: async (search = '') => {
    try {
      const url = search 
        ? `${API_URL}/listado?q=${encodeURIComponent(search)}`
        : `${API_URL}/listado`;
      
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error('Error al obtener participantes');
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error en getParticipantes:', error);
      throw error;
    }
  },

  /**
   * GET /api/participante/:id
   * Obtiene un participante específico por su ID
   * @param {number} id - ID del participante
   * @returns {Promise<Object>} Datos del participante
   */
  getParticipante: async (id) => {
    try {
      const response = await fetch(`${API_URL}/participante/${id}`);
      
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('Participante no encontrado');
        }
        throw new Error('Error al obtener participante');
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error en getParticipante:', error);
      throw error;
    }
  },

  /**
   * POST /api/registro
   * Registra un nuevo participante
   * @param {Object} datos - Datos del participante
   * @returns {Promise<Object>} Participante creado
   */
  registrarParticipante: async (datos) => {
    try {
      const response = await fetch(`${API_URL}/registro`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(datos),
      });
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Error al registrar participante');
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error en registrarParticipante:', error);
      throw error;
    }
  },
};
