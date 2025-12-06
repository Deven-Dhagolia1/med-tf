import React, { useState, useEffect } from 'react';
import { AppView, Language } from './types';
import Navbar from './components/Navbar';
import SafetyBanner from './components/SafetyBanner';
import Footer from './components/Footer';
import Home from './pages/Home';
import Chatbot from './pages/Chatbot';
import Summarizer from './pages/Summarizer';
import SymptomChecker from './pages/SymptomChecker';
import ImageAnalyzer from './pages/ImageAnalyzer';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.HOME);
  const [language, setLanguage] = useState<Language>(Language.ENGLISH);
  const [darkMode, setDarkMode] = useState(false);

  // Apply dark mode class to html element or wrapper
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const renderView = () => {
    switch (currentView) {
      case AppView.HOME:
        return <Home setView={setCurrentView} />;
      case AppView.CHAT:
        return <Chatbot language={language} />;
      case AppView.SUMMARIZER:
        return <Summarizer language={language} />;
      case AppView.SYMPTOMS:
        return <SymptomChecker language={language} />;
      case AppView.IMAGE:
        return <ImageAnalyzer language={language} />;
      default:
        return <Home setView={setCurrentView} />;
    }
  };

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${darkMode ? 'dark bg-slate-950' : 'bg-slate-50'}`}>
      <SafetyBanner />
      <Navbar 
        currentView={currentView} 
        setView={setCurrentView}
        language={language}
        setLanguage={setLanguage}
        darkMode={darkMode}
        toggleDarkMode={() => setDarkMode(!darkMode)}
      />
      
      <main className="flex-grow">
        {renderView()}
      </main>

      <Footer />
    </div>
  );
};

export default App;