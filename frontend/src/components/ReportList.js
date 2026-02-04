import React, { useState, useEffect } from 'react';
import '../styles/ReportList.css';

const ReportList = ({ refreshTrigger }) => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchReports = async () => {
    try {
      setLoading(true);
      setError('');
      
      const response = await fetch('/api/reports');
      const result = await response.json();
      
      if (result.success) {
        setReports(result.data || []);
      } else {
        setError(result.message || 'Error al cargar los reportes');
      }
    } catch (error) {
      setError('Error de conexión. Verifica que el servidor esté ejecutándose.');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteReport = async (reportId) => {
    if (!window.confirm('¿Estás seguro de que quieres eliminar este reporte?')) {
      return;
    }

    try {
      const response = await fetch(`/api/reports/${reportId}`, {
        method: 'DELETE'
      });
      
      const result = await response.json();
      
      if (result.success) {
        setReports(prev => prev.filter(report => report.id !== reportId));
      } else {
        alert('Error al eliminar el reporte: ' + result.message);
      }
    } catch (error) {
      alert('Error de conexión al eliminar el reporte');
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

  useEffect(() => {
    fetchReports();
  }, [refreshTrigger]);

  if (loading) {
    return (
      <div className="reports-section">
        <div className="loading">Cargando reportes...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="reports-section">
        <div className="error">{error}</div>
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