import React from 'react';
import { AppView, Language } from '../types';

interface NavbarProps {
  currentView: AppView;
  setView: (view: AppView) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, setView, language, setLanguage, darkMode, toggleDarkMode }) => {
  const navItems = [
    { id: AppView.CHAT, label: 'AI Chat' },
    { id: AppView.SUMMARIZER, label: 'Summarizer' },
    { id: AppView.SYMPTOMS, label: 'Check Symptoms' },
    { id: AppView.IMAGE, label: 'Image Scan' },
  ];

  return (
    <nav className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 py-3 px-4 md:px-8 flex flex-col md:flex-row items-center justify-between sticky top-[45px] z-40 shadow-sm transition-colors duration-300">
      <div 
        className="flex items-center gap-2 cursor-pointer mb-3 md:mb-0"
        onClick={() => setView(AppView.HOME)}
      >
        <div className="bg-blue-600 text-white p-1.5 rounded-lg">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </div>
        <span className="text-xl font-bold text-slate-800 dark:text-white tracking-tight">MediBot</span>
      </div>

      <div className="flex flex-wrap justify-center gap-1 md:gap-4 text-sm font-medium text-slate-600 dark:text-slate-300">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`px-3 py-1.5 rounded-full transition-colors ${
              currentView === item.id 
                ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200' 
                : 'hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-3 md:mt-0 flex items-center gap-3">
        {/* Dark Mode Toggle */}
        <button
          onClick={toggleDarkMode}
          className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-yellow-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          aria-label="Toggle Dark Mode"
        >
          {darkMode ? (
            // Sun Icon
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          ) : (
            // Moon Icon
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          )}
        </button>

         <select 
          value={language}
          onChange={(e) => setLanguage(e.target.value as Language)}
          className="bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-xs rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-1.5"
        >
          <option value={Language.ENGLISH}>English</option>
          <option value={Language.HINDI}>Hindi</option>
        </select>
      </div>
    </nav>
  );
};

export default Navbar;