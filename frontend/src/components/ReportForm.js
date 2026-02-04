import React, { useState } from 'react';
import '../styles/ReportForm.css';

const ReportForm = ({ onReportSubmitted }) => {
  const [formData, setFormData] = useState({
    para: '',
    titulo: '',
    de: '',
    mensaje: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    // Limitar mensaje a 1000 caracteres
    if (name === 'mensaje' && value.length > 1000) {
      return;
    }
    
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Limpiar mensajes cuando el usuario empiece a escribir
    if (message.text) {
      setMessage({ type: '', text: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validaciones
    if (!formData.para.trim() || !formData.titulo.trim() || 
        !formData.de.trim() || !formData.mensaje.trim()) {
      setMessage({
        type: 'error',
        text: 'Todos los campos son obligatorios'
      });
      return;
    }

    setIsSubmitting(true);
    setMessage({ type: '', text: '' });

    try {
      const response = await fetch('/api/reports', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (result.success) {
        setMessage({
          type: 'success',
          text: 'Reporte enviado exitosamente'
        });
        
        // Limpiar formulario
        setFormData({
          para: '',
          titulo: '',
          de: '',
          mensaje: ''
        });
        
        // Notificar al componente padre
        if (onReportSubmitted) {
          onReportSubmitted();
        }
      } else {
        setMessage({
          type: 'error',
          text: result.message || 'Error al enviar el reporte'
        });
      }
    } catch (error) {
      setMessage({
        type: 'error',
        text: 'Error de conexión. Verifica que el servidor esté ejecutándose.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const getCharacterCountClass = () => {
    const length = formData.mensaje.length;
    if (length > 900) return 'character-count error';
    if (length > 800) return 'character-count warning';
    return 'character-count';
  };

  return (
    <div className="report-form-container">
      <h2 className="report-form-title">Crear Reporte:</h2>
      
      {message.text && (
        <div className={`${message.type}-message`}>
          {message.text}
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <input
            type="text"
            name="para"
            value={formData.para}
            onChange={handleInputChange}
            placeholder="Para:"
            className="form-input"
            disabled={isSubmitting}
          />
        </div>
        
        <div className="form-group">
          <input
            type="text"
            name="titulo"
            value={formData.titulo}
            onChange={handleInputChange}
            placeholder="Título:"
            className="form-input"
            disabled={isSubmitting}
          />
        </div>
        
        <div className="form-group">
          <input
            type="text"
            name="de"
            value={formData.de}
            onChange={handleInputChange}
            placeholder="De:"
            className="form-input"
            disabled={isSubmitting}
          />
        </div>
        
        <div className="form-group">
          <textarea
            name="mensaje"
            value={formData.mensaje}
            onChange={handleInputChange}
            placeholder="Escribe tu mensaje aquí..."
            className="form-input form-textarea"
            disabled={isSubmitting}
          />
          <div className={getCharacterCountClass()}>
            {formData.mensaje.length}/1000 caracteres
          </div>
        </div>
        
        <div className="form-actions">
          <div className="form-icons">
            <button type="button" className="icon-button" title="Adjuntar archivo">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66L9.64 16.2a2 2 0 01-2.83-2.83l8.49-8.49"/>
              </svg>
            </button>
            <button type="button" className="icon-button" title="Eliminar">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6"/>
              </svg>
            </button>
            <button type="button" className="icon-button" title="Insertar imagen">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                <circle cx="8.5" cy="8.5" r="1.5"/>
                <path d="M21 15l-5-5L5 21"/>
              </svg>
            </button>
          </div>
          
          <button 
            type="submit" 
            className="submit-button"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Enviando...' : 'Enviar'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ReportForm;