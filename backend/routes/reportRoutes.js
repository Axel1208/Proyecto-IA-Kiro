/**
 * Rutas para el manejo de reportes
 */

const express = require('express');
const router = express.Router();
const reportController = require('../controllers/reportController');

// Ruta base: /api/reports

// POST /api/reports - Crear un nuevo reporte (con archivo opcional)
router.post('/', (req, res, next) => {
  const upload = req.app.locals.upload;
  upload.single('archivo')(req, res, (err) => {
    if (err) {
      return res.status(400).json({
        success: false,
        message: err.message
      });
    }
    reportController.createReport(req, res);
  });
});

// GET /api/reports - Obtener todos los reportes
router.get('/', reportController.getAllReports);

// GET /api/reports/:id - Obtener reporte por ID
router.get('/:id', reportController.getReportById);

// PUT /api/reports/:id - Actualizar reporte
router.put('/:id', reportController.updateReport);

// DELETE /api/reports/:id - Eliminar reporte específico
router.delete('/:id', reportController.deleteReport);

// DELETE /api/reports - Eliminar todos los reportes
router.delete('/', reportController.deleteAllReports);

module.exports = router;