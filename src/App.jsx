import React, { useState } from 'react';
import { AppProvider } from './contexts/AppContext';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import VoiceRecorder from './components/VoiceRecorder';
import CodePreview from './components/CodePreview';
import DeployStatus from './components/DeployStatus';

function AppContent() {
  const [currentView, setCurrentView] = useState('dashboard'); // dashboard, builder

  const handleNavigate = (view) => {
    setCurrentView(view);
  };

  const handleNewProject = () => {
    setCurrentView('builder');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header currentView={currentView} onNavigate={handleNavigate} />
      
      <main className="pb-8">
        {currentView === 'dashboard' ? (
          <Dashboard onNewProject={handleNewProject} />
        ) : (
          <div className="max-w-7xl mx-auto">
            <VoiceRecorder />
            <CodePreview />
            <DeployStatus />
          </div>
        )}
      </main>

      {/* Mobile Navigation */}
      <nav className="sm:hidden fixed bottom-0 left-0 right-0 bg-surface border-t border-border">
        <div className="flex items-center justify-around py-2">
          <button
            onClick={() => handleNavigate('dashboard')}
            className={`flex flex-col items-center gap-1 px-4 py-2 text-xs ${
              currentView === 'dashboard' ? 'text-accent' : 'text-muted'
            }`}
          >
            <div className="w-6 h-6 rounded-full bg-current opacity-20"></div>
            Dashboard
          </button>
          <button
            onClick={() => handleNavigate('builder')}
            className={`flex flex-col items-center gap-1 px-4 py-2 text-xs ${
              currentView === 'builder' ? 'text-accent' : 'text-muted'
            }`}
          >
            <div className="w-6 h-6 rounded-full bg-current opacity-20"></div>
            Voice Builder
          </button>
        </div>
      </nav>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}