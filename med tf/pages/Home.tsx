import React from 'react';
import { AppView } from '../types';

interface HomeProps {
  setView: (view: AppView) => void;
}

const Home: React.FC<HomeProps> = ({ setView }) => {
  const features = [
    {
      id: AppView.CHAT,
      title: 'Health Chatbot',
      desc: 'Ask about diseases, causes, and prevention tips.',
      icon: '💬',
      color: 'bg-blue-50 text-blue-600 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800',
    },
    {
      id: AppView.SUMMARIZER,
      title: 'Report Simplifier',
      desc: 'Understand complex medical reports instantly.',
      icon: '📄',
      color: 'bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400 dark:border-emerald-800',
    },
    {
      id: AppView.SYMPTOMS,
      title: 'Symptom Checker',
      desc: 'Analyze symptoms and get educational insights.',
      icon: '🩺',
      color: 'bg-rose-50 text-rose-600 border-rose-200 dark:bg-rose-900/20 dark:text-rose-400 dark:border-rose-800',
    },
    {
      id: AppView.IMAGE,
      title: 'Image Analyzer',
      desc: 'Scan X-rays or skin issues for educational info.',
      icon: '👁️',
      color: 'bg-violet-50 text-violet-600 border-violet-200 dark:bg-violet-900/20 dark:text-violet-400 dark:border-violet-800',
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight">
          Accessible Healthcare <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-500">
            Powered by AI
          </span>
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-8">
          MediBot helps you understand health issues, medical reports, and symptoms safely and easily. 
          Bridging the gap between medical jargon and patient understanding.
        </p>
        <button 
          onClick={() => setView(AppView.CHAT)}
          className="bg-blue-600 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:bg-blue-700 transition-transform transform hover:-translate-y-1"
        >
          Start talking to MediBot
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((f) => (
          <div 
            key={f.id}
            onClick={() => setView(f.id)}
            className={`p-6 rounded-2xl border ${f.color} cursor-pointer hover:shadow-md transition-all flex flex-col items-center text-center h-full`}
          >
            <div className="text-4xl mb-4">{f.icon}</div>
            <h3 className="text-xl font-bold mb-2">{f.title}</h3>
            <p className="text-sm opacity-90">{f.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 border-t border-slate-200 dark:border-slate-800 pt-8 flex justify-center gap-8 text-slate-400 dark:text-slate-600">
        <div className="flex flex-col items-center">
          <span className="text-2xl mb-1">🔒</span>
          <span className="text-xs uppercase font-bold tracking-wider">Private</span>
        </div>
        <div className="flex flex-col items-center">
           <span className="text-2xl mb-1">🌍</span>
           <span className="text-xs uppercase font-bold tracking-wider">Accessible</span>
        </div>
        <div className="flex flex-col items-center">
           <span className="text-2xl mb-1">⚡</span>
           <span className="text-xs uppercase font-bold tracking-wider">Fast</span>
        </div>
      </div>
    </div>
  );
};

export default Home;