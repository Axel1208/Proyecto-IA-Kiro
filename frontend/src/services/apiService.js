/**
 * Servicio API para comunicación con el backend
 * Manejo robusto de errores y configuración segura
 */

// Configuración base de la API
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000';
const API_TIMEOUT = 30000; // 30 segundos

/**
 * Configuración de headers por defecto
 */
const getDefaultHeaders = () => ({
  'Accept': 'application/json',
  // No incluir Content-Type aquí para FormData
});

/**
 * Manejo centralizado de errores HTTP
 */
const handleApiError = (error, context = '') => {
  console.error(`API Error ${context}:`, error);
  
  if (!error.response) {
    // Error de red o servidor no disponible
    throw new Error('Error de conexión. Verifica que el servidor esté ejecutándose.');
  }
  
  const { status, data } = error.response;
  
  switch (status) {
    case 400:
      throw new Error(data.message || 'Datos inválidos enviados al servidor');
    case 401:
      throw new Error('No autorizado. Verifica tus credenciales.');
    case 403:
      throw new Error('Acceso prohibido.');
    case 404:
      throw new Error('Recurso no encontrado.');
    case 413:
      throw new Error('Archivo demasiado grande. Máximo 10MB permitido.');
    case 429:
      throw new Error('Demasiadas peticiones. Intenta de nuevo en unos minutos.');
    case 431:
      throw new Error('Headers de petición demasiado grandes.');
    case 500:
      throw new Error('Error interno del servidor. Intenta de nuevo más tarde.');
    case 503:
      throw new Error('Servicio no disponible temporalmente.');
    default:
      throw new Error(data.message || `Error del servidor (${status})`);
  }
};

/**
 * Función para realizar peticiones HTTP con manejo de errores
 */
const makeRequest = async (url, options = {}) => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), API_TIMEOUT);
  
  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: {
        ...getDefaultHeaders(),
        ...options.headers,
      },
    });
    
    clearTimeout(timeoutId);
    
    // Verificar si la respuesta es exitosa
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const error = new Error(errorData.message || `HTTP ${response.status}`);
      error.response = { status: response.status, data: errorData };
      throw error;
    }
    
    // Intentar parsear JSON, si falla devolver texto
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      return await response.json();
    } else {
      return await response.text();
    }
    
  } catch (error) {
    clearTimeout(timeoutId);
    
    if (error.name === 'AbortError') {
      throw new Error('La petición tardó demasiado tiempo. Intenta de nuevo.');
    }
    
    throw error;
  }
};

/**
 * Servicio API para reportes
 */
export const reportService = {
  /**
   * Obtener todos los reportes
   */
  getAll: async () => {
    try {
      const response = await makeRequest(`${API_BASE_URL}/api/reports`, {
        method: 'GET',
      });
      
      return response;
    } catch (error) {
      handleApiError(error, 'al obtener reportes');
    }
  },

  /**
   * Crear un nuevo reporte
   * @param {Object} reportData - Datos del reporte
   * @param {File|null} file - Archivo adjunto opcional
   */
  create: async (reportData, file = null) => {
    try {
      const formData = new FormData();
      
      // Agregar datos del reporte
      Object.keys(reportData).forEach(key => {
        if (reportData[key] !== null && reportData[key] !== undefined) {
          formData.append(key, reportData[key]);
        }
      });
      
      // Agregar archivo si existe
      if (file) {
        formData.append('archivo', file);
      }
      
      const response = await makeRequest(`${API_BASE_URL}/api/reports`, {
        method: 'POST',
        body: formData,
        // No establecer Content-Type, el navegador lo hará automáticamente para FormData
      });
      
      return response;
    } catch (error) {
      handleApiError(error, 'al crear reporte');
    }
  },

  /**
   * Obtener un reporte por ID
   * @param {string} id - ID del reporte
   */
  getById: async (id) => {
    try {
      const response = await makeRequest(`${API_BASE_URL}/api/reports/${id}`, {
        method: 'GET',
      });
      
      return response;
    } catch (error) {
      handleApiError(error, `al obtener reporte ${id}`);
    }
  },

  /**
   * Actualizar un reporte
   * @param {string} id - ID del reporte
   * @param {Object} updateData - Datos a actualizar
   */
  update: async (id, updateData) => {
    try {
      const response = await makeRequest(`${API_BASE_URL}/api/reports/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updateData),
      });
      
      return response;
    } catch (error) {
      handleApiError(error, `al actualizar reporte ${id}`);
    }
  },

  /**
   * Eliminar un reporte
   * @param {string} id - ID del reporte
   */
  delete: async (id) => {
    try {
      const response = await makeRequest(`${API_BASE_URL}/api/reports/${id}`, {
        method: 'DELETE',
      });
      
      return response;
    } catch (error) {
      handleApiError(error, `al eliminar reporte ${id}`);
    }
  },

  /**
   * Eliminar todos los reportes
   */
  deleteAll: async () => {
    try {
      const response = await makeRequest(`${API_BASE_URL}/api/reports`, {
        method: 'DELETE',
      });
      
      return response;
    } catch (error) {
      handleApiError(error, 'al eliminar todos los reportes');
    }
  }
};

/**
 * Servicio para verificar el estado del servidor
 */
export const healthService = {
  /**
   * Verificar si el servidor está disponible
   */
  check: async () => {
    try {
      const response = await makeRequest(`${API_BASE_URL}/health`, {
        method: 'GET',
      });
      
      return response;
    } catch (error) {
      handleApiError(error, 'al verificar estado del servidor');
    }
  }
};

/**
 * Utilidades para archivos
 */
export const fileUtils = {
  /**
   * Validar archivo antes de subirlo
   * @param {File} file - Archivo a validar
   */
  validateFile: (file) => {
    const maxSize = 10 * 1024 * 1024; // 10MB
    const allowedTypes = [
      'image/jpeg', 'image/jpg', 'image/png', 'image/gif',
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'text/plain'
    ];
    
    if (!file) {
      throw new Error('No se ha seleccionado ningún archivo');
    }
    
    if (file.size > maxSize) {
      throw new Error('El archivo es demasiado grande (máximo 10MB)');
    }
    
    if (!allowedTypes.includes(file.type)) {
      throw new Error('Tipo de archivo no permitido. Solo se permiten: JPG, PNG, GIF, PDF, DOC, DOCX, TXT');
    }
    
    return true;
  },

  /**
   * Formatear tamaño de archivo
   * @param {number} bytes - Tamaño en bytes
   */
  formatSize: (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  },

  /**
   * Obtener URL de descarga de archivo
   * @param {string} filename - Nombre del archivo
   */
  getDownloadUrl: (filename) => {
    return `${API_BASE_URL}/uploads/${filename}`;
  }
};

export default {
  reportService,
  healthService,
  fileUtils
};