import React, { useState } from 'react';
import { reportService, fileUtils } from '../services/apiService';
import '../styles/ReportForm.css';

const ReportForm = ({ onReportSubmitted }) => {
  const [formData, setFormData] = useState({
    para: '',
    titulo: '',
    de: '',
    mensaje: ''
  });
  const [selectedFile, setSelectedFile] = useState(null);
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

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      try {
        // Validar archivo usando el servicio
        fileUtils.validateFile(file);
        setSelectedFile(file);
        setMessage({ type: '', text: '' });
      } catch (error) {
        setMessage({
          type: 'error',
          text: error.message
        });
        // Limpiar el input
        e.target.value = '';
      }
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    // Limpiar el input file
    const fileInput = document.getElementById('file-input');
    if (fileInput) {
      fileInput.value = '';
    }
  };

  const clearForm = () => {
    setFormData({
      para: '',
      titulo: '',
      de: '',
      mensaje: ''
    });
    setSelectedFile(null);
    setMessage({ type: '', text: '' });
    
    // Limpiar el input file
    const fileInput = document.getElementById('file-input');
    if (fileInput) {
      fileInput.value = '';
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
      // Usar el servicio API para crear el reporte
      const result = await reportService.create(formData, selectedFile);

      if (result.success) {
        setMessage({
          type: 'success',
          text: 'Reporte enviado exitosamente'
        });
        
        // Limpiar formulario
        clearForm();
        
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
        text: error.message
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
      <h2 className="report-form-title">Crear Reporte</h2>
      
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
            maxLength={100}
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
            maxLength={200}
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
            maxLength={100}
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
            maxLength={1000}
          />
          <div className={getCharacterCountClass()}>
            {formData.mensaje.length}/1000 caracteres
          </div>
        </div>

        {/* Archivo adjunto */}
        {selectedFile && (
          <div className="file-preview">
            <div className="file-info">
              <div className="file-icon">📎</div>
              <div className="file-details">
                <div className="file-name">{selectedFile.name}</div>
                <div className="file-size">{fileUtils.formatSize(selectedFile.size)}</div>
              </div>
              <button 
                type="button" 
                className="remove-file-btn"
                onClick={removeFile}
                title="Quitar archivo"
                disabled={isSubmitting}
              >
                ✕
              </button>
            </div>
          </div>
        )}
        
        <div className="form-actions">
          <div className="form-icons">
            <label className="icon-button file-upload-btn" title="Adjuntar archivo">
              <input
                id="file-input"
                type="file"
                onChange={handleFileChange}
                accept="image/*,.pdf,.doc,.docx,.txt"
                style={{ display: 'none' }}
                disabled={isSubmitting}
              />
              {/* Icono moderno de clip */}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.49"/>
              </svg>
            </label>
            
            <button 
              type="button" 
              className="icon-button"
              onClick={clearForm}
              title="Limpiar formulario"
              disabled={isSubmitting}
            >
              {/* Icono moderno de papelera */}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 6h18"/>
                <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/>
                <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>
                <line x1="10" x2="10" y1="11" y2="17"/>
                <line x1="14" x2="14" y1="11" y2="17"/>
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