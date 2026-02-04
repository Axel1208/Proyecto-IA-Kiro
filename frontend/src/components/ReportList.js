import React, { useState, useEffect } from 'react';
import { reportService, fileUtils } from '../services/apiService';
import '../styles/ReportList.css';

const ReportList = ({ refreshTrigger }) => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchReports = async () => {
    try {
      setLoading(true);
      setError('');
      
      const result = await reportService.getAll();
      
      if (result.success) {
        setReports(result.data || []);
      } else {
        setError(result.message || 'Error al cargar los reportes');
      }
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteReport = async (reportId) => {
    if (!window.confirm('¿Estás seguro de que quieres eliminar este reporte?')) {
      return;
    }

    try {
      const result = await reportService.delete(reportId);
      
      if (result.success) {
        setReports(prev => prev.filter(report => report.id !== reportId));
      } else {
        alert('Error al eliminar el reporte: ' + result.message);
      }
    } catch (error) {
      alert('Error al eliminar el reporte: ' + error.message);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getFileIcon = (mimetype) => {
    if (mimetype.startsWith('image/')) return '🖼️';
    if (mimetype === 'application/pdf') return '📄';
    if (mimetype.includes('word')) return '📝';
    if (mimetype === 'text/plain') return '📄';
    return '📎';
  };

  useEffect(() => {
    fetchReports();
  }, [refreshTrigger]);

  if (loading) {
    return (
      <div className="reports-section">
        <div className="loading">
          <div className="loading-spinner"></div>
          <p>Cargando reportes...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="reports-section">
        <div className="error">
          <h3>❌ Error al cargar reportes</h3>
          <p>{error}</p>
          <button 
            className="retry-button"
            onClick={fetchReports}
          >
            🔄 Reintentar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="reports-section">
      <div className="reports-header">
        <h2 className="reports-title">Reportes Enviados</h2>
        <div className="reports-count">
          {reports.length} {reports.length === 1 ? 'reporte' : 'reportes'}
        </div>
      </div>
      
      {reports.length === 0 ? (
        <div className="no-reports">
          <div className="no-reports-icon">📋</div>
          <h3 className="no-reports-title">No hay reportes</h3>
          <p className="no-reports-message">
            Aún no se han enviado reportes. Crea tu primer reporte usando el formulario de arriba.
          </p>
        </div>
      ) : (
        <div className="reports-container">
          {reports.map((report) => (
            <div key={report.id} className="report-card">
              <div className="report-header">
                <div className="report-info">
                  <h3 className="report-title">{report.titulo}</h3>
                  <div className="report-meta">
                    <div className="report-meta-item">
                      <strong>Para:</strong> {report.para}
                    </div>
                    <div className="report-meta-item">
                      <strong>De:</strong> {report.de}
                    </div>
                    <div className="report-meta-item">
                      <strong>Fecha:</strong> {formatDate(report.fechaCreacion)}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="report-message">
                {report.mensaje}
              </div>

              {/* Mostrar archivo adjunto si existe */}
              {report.archivo && (
                <div className="report-attachment">
                  <div className="attachment-header">
                    <span className="attachment-label">📎 Archivo adjunto:</span>
                  </div>
                  <div className="attachment-info">
                    <div className="attachment-icon">
                      {getFileIcon(report.archivo.mimetype)}
                    </div>
                    <div className="attachment-details">
                      <div className="attachment-name">{report.archivo.originalName}</div>
                      <div className="attachment-size">{fileUtils.formatSize(report.archivo.size)}</div>
                    </div>
                    <a 
                      href={fileUtils.getDownloadUrl(report.archivo.filename)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="download-btn"
                      title="Descargar archivo"
                    >
                      ⬇️
                    </a>
                  </div>
                </div>
              )}
              
              <div className="report-actions">
                <button 
                  className="action-button delete-button"
                  onClick={() => handleDeleteReport(report.id)}
                  title="Eliminar reporte"
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ReportList;