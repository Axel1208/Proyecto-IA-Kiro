import React from 'react';
import '../styles/Navigation.css';

const Navigation = ({ currentView, onViewChange }) => {
  return (
    <nav className="navigation">
      <div className="nav-container">
        <button 
          className={`nav-button ${currentView === 'create' ? 'active' : ''}`}
          onClick={() => onViewChange('create')}
        >
          <span className="nav-icon">✏️</span>
          Crear Reporte
        </button>
        
        <button 
          className={`nav-button ${currentView === 'list' ? 'active' : ''}`}
          onClick={() => onViewChange('list')}
        >
          <span className="nav-icon">📋</span>
          Reportes Enviados
        </button>
      </div>
    </nav>
  );
};

export default Navigation;