/**
 * Modelo para los reportes
 * Almacena los reportes en memoria (para MVP)
 */

class Report {
  constructor(para, titulo, de, mensaje, archivo = null) {
    this.id = Date.now().toString();
    this.para = para;
    this.titulo = titulo;
    this.de = de;
    this.mensaje = mensaje;
    this.archivo = archivo; // { filename, originalName, mimetype, size }
    this.fechaCreacion = new Date().toISOString();
  }
}

// Almacenamiento en memoria para el MVP
let reports = [];

const ReportModel = {
  // Crear un nuevo reporte
  create: (reportData) => {
    const { para, titulo, de, mensaje, archivo } = reportData;
    
    // Validaciones básicas
    if (!para || !titulo || !de || !mensaje) {
      throw new Error('Todos los campos son obligatorios');
    }
    
    if (mensaje.length > 1000) {
      throw new Error('El mensaje no puede exceder 1000 caracteres');
    }
    
    const newReport = new Report(para, titulo, de, mensaje, archivo);
    reports.push(newReport);
    return newReport;
  },

  // Obtener todos los reportes
  getAll: () => {
    return reports;
  },

  // Obtener reporte por ID
  getById: (id) => {
    return reports.find(report => report.id === id);
  },

  // Actualizar reporte
  update: (id, updateData) => {
    const reportIndex = reports.findIndex(report => report.id === id);
    if (reportIndex === -1) {
      throw new Error('Reporte no encontrado');
    }
    
    reports[reportIndex] = { ...reports[reportIndex], ...updateData };
    return reports[reportIndex];
  },

  // Eliminar reporte
  delete: (id) => {
    const reportIndex = reports.findIndex(report => report.id === id);
    if (reportIndex === -1) {
      throw new Error('Reporte no encontrado');
    }
    
    const deletedReport = reports.splice(reportIndex, 1)[0];
    return deletedReport;
  },

  // Limpiar todos los reportes (útil para testing)
  deleteAll: () => {
    reports = [];
    return { message: 'Todos los reportes eliminados' };
  }
};

module.exports = ReportModel;