import React, { useState } from 'react';
import Navigation from './components/Navigation';
import ReportForm from './components/ReportForm';
import ReportList from './components/ReportList';
import './styles/index.css';

function App() {
  const [currentView, setCurrentView] = useState('create');
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleReportSubmitted = () => {
    // Incrementar el trigger para refrescar la lista de reportes
    setRefreshTrigger(prev => prev + 1);
    // Cambiar automáticamente a la vista de reportes después de enviar
    setCurrentView('list');
  };

  const handleViewChange = (view) => {
    setCurrentView(view);
  };

  return (
    <div className="App">
      <div className="container">
        <header className="text-center mb-2xl animate-fade-in">
          <h1 className="text-4xl font-bold text-white mb-md">
            Sistema de Registro de Equipos Web
          </h1>
          <div className="inline-block px-6 py-2 bg-gradient-to-r from-purple-600 to-purple-800 rounded-full">
            <p className="text-base text-white font-medium">
              Gestiona y visualiza reportes de equipos de manera eficiente
            </p>
          </div>
        </header>
        
        <Navigation 
          currentView={currentView} 
          onViewChange={handleViewChange} 
        />
        
        <main>
          {currentView === 'create' && (
            <div className="animate-fade-in">
              <ReportForm onReportSubmitted={handleReportSubmitted} />
            </div>
          )}
          
          {currentView === 'list' && (
            <div className="animate-fade-in">
              <ReportList refreshTrigger={refreshTrigger} />
            </div>
          )}
        </main>
        
        <footer className="text-center mt-2xl animate-fade-in" style={{ 
          padding: 'var(--spacing-xl) 0',
          borderTop: '1px solid rgba(139, 92, 246, 0.2)',
          color: 'var(--text-light)',
          fontSize: 'var(--font-size-sm)'
        }}>
          <div className="flex items-center justify-center gap-2 mb-sm">
            <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
            <p className="font-medium">Sistema de Registro de Equipos Web</p>
            <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
          </div>
          <p className="text-xs opacity-75">MVP v1.0.0 - Diseño Negro & Morado</p>
        </footer>
      </div>
    </div>
  );
}

export default App;