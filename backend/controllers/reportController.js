/**
 * Controlador para manejar las operaciones CRUD de reportes
 */

const ReportModel = require('../models/Report');

const reportController = {
  // Crear un nuevo reporte
  createReport: (req, res) => {
    try {
      const { para, titulo, de, mensaje } = req.body;
      let archivo = null;
      
      // Si hay archivo adjunto
      if (req.file) {
        archivo = {
          filename: req.file.filename,
          originalName: req.file.originalname,
          mimetype: req.file.mimetype,
          size: req.file.size,
          url: `/uploads/${req.file.filename}`
        };
      }
      
      const newReport = ReportModel.create({ para, titulo, de, mensaje, archivo });
      
      res.status(201).json({
        success: true,
        message: 'Reporte creado exitosamente',
        data: newReport
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  },

  // Obtener todos los reportes
  getAllReports: (req, res) => {
    try {
      const reports = ReportModel.getAll();
      
      res.status(200).json({
        success: true,
        message: 'Reportes obtenidos exitosamente',
        data: reports,
        count: reports.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  // Obtener reporte por ID
  getReportById: (req, res) => {
    try {
      const { id } = req.params;
      const report = ReportModel.getById(id);
      
      if (!report) {
        return res.status(404).json({
          success: false,
          message: 'Reporte no encontrado'
        });
      }
      
      res.status(200).json({
        success: true,
        message: 'Reporte encontrado',
        data: report
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  // Actualizar reporte
  updateReport: (req, res) => {
    try {
      const { id } = req.params;
      const updateData = req.body;
      
      const updatedReport = ReportModel.update(id, updateData);
      
      res.status(200).json({
        success: true,
        message: 'Reporte actualizado exitosamente',
        data: updatedReport
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  },

  // Eliminar reporte
  deleteReport: (req, res) => {
    try {
      const { id } = req.params;
      const deletedReport = ReportModel.delete(id);
      
      res.status(200).json({
        success: true,
        message: 'Reporte eliminado exitosamente',
        data: deletedReport
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  },

  // Eliminar todos los reportes
  deleteAllReports: (req, res) => {
    try {
      const result = ReportModel.deleteAll();
      
      res.status(200).json({
        success: true,
        message: result.message
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
};

module.exports = reportController;