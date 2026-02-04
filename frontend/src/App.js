import React, { useState } from 'react';
import ReportForm from './components/ReportForm';
import ReportList from './components/ReportList';
import './styles/index.css';

function App() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleReportSubmitted = () => {
    // Incrementar el trigger para refrescar la lista de reportes
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="App">
      <div className="container">
        <header className="text-center mb-4">
          <h1 style={{ 
            fontSize: '32px', 
            fontWeight: '700', 
            color: '#333',
            marginBottom: '10px'
          }}>
            Sistema de Registro de Equipos Web
          </h1>
          <p style={{ 
            fontSize: '16px', 
            color: '#666',
            marginBottom: '0'
          }}>
            Gestiona y visualiza reportes de equipos de manera eficiente
          </p>
        </header>
        
        <main>
          <ReportForm onReportSubmitted={handleReportSubmitted} />
          <ReportList refreshTrigger={refreshTrigger} />
        </main>
        
        <footer className="text-center mt-4" style={{ 
          padding: '20px 0',
          borderTop: '1px solid #e5e7eb',
          color: '#666',
          fontSize: '14px'
        }}>
          <p>Sistema de Registro de Equipos Web - MVP v1.0.0</p>
        </footer>
      </div>
    </div>
  );
}

export default App;