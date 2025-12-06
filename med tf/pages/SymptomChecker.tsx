import React, { useState } from 'react';
import { checkSymptoms } from '../services/geminiService';
import { Language, SymptomResult } from '../types';

interface SymptomCheckerProps {
  language: Language;
}

const SymptomChecker: React.FC<SymptomCheckerProps> = ({ language }) => {
  const [symptoms, setSymptoms] = useState('');
  const [result, setResult] = useState<SymptomResult | null>(null);
  const [loading, setLoading] = useState(false);

  const commonSymptoms = ["Fever", "Headache", "Cough", "Nausea", "Fatigue", "Skin Rash"];

  const handleCheck = async () => {
    if (!symptoms.trim()) return;
    setLoading(true);
    setResult(null);

    try {
      const data = await checkSymptoms(symptoms, language);
      setResult(data);
    } catch (e) {
      alert("Error checking symptoms. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const addSymptom = (sym: string) => {
    setSymptoms(prev => prev ? `${prev}, ${sym}` : sym);
  };

  return (
    <div className="max-w-2xl mx-auto p-4 md:p-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Symptom Checker</h2>
        <p className="text-slate-600 dark:text-slate-400">Describe your symptoms to understand possible causes and care tips.</p>
      </div>

      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 mb-8">
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">What are you feeling?</label>
        <textarea
          value={symptoms}
          onChange={(e) => setSymptoms(e.target.value)}
          placeholder="e.g., I have a throbbing headache and sensitivity to light..."
          className="w-full p-4 border border-slate-300 dark:border-slate-600 dark:bg-slate-900 dark:text-white rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-transparent h-32 resize-none mb-4"
        />
        
        <div className="flex flex-wrap gap-2 mb-6">
          {commonSymptoms.map(sym => (
            <button 
              key={sym}
              onClick={() => addSymptom(sym)}
              className="text-xs bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 px-3 py-1.5 rounded-full transition-colors"
            >
              + {sym}
            </button>
          ))}
        </div>

        <button
          onClick={handleCheck}
          disabled={loading || !symptoms}
          className="w-full bg-rose-600 text-white py-3 rounded-xl font-bold hover:bg-rose-700 disabled:opacity-50 transition-colors"
        >
          {loading ? 'Analyzing Symptoms...' : 'Check Symptoms'}
        </button>
      </div>

      {result && (
        <div className="space-y-4 animate-fade-in">
          {/* Urgency Card */}
          <div className={`p-4 rounded-xl border-l-4 ${
            result.urgencyLevel === 'High' ? 'bg-red-50 border-red-500 text-red-900 dark:bg-red-900/30 dark:text-red-200' :
            result.urgencyLevel === 'Medium' ? 'bg-amber-50 border-amber-500 text-amber-900 dark:bg-amber-900/30 dark:text-amber-200' :
            'bg-green-50 border-green-500 text-green-900 dark:bg-green-900/30 dark:text-green-200'
          }`}>
            <h3 className="font-bold text-lg mb-1">Urgency: {result.urgencyLevel}</h3>
            <p className="text-sm opacity-90">{result.consultDoctorMessage}</p>
          </div>

          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
            <h3 className="font-bold text-slate-900 dark:text-white mb-4">Possible Causes (Educational)</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              {result.possibleConditions.map((cond, i) => (
                <div key={i} className="bg-slate-50 dark:bg-slate-900 p-3 rounded-lg text-center text-sm font-medium text-slate-700 dark:text-slate-300 border border-slate-100 dark:border-slate-800">
                  {cond}
                </div>
              ))}
            </div>

            <h3 className="font-bold text-slate-900 dark:text-white mb-3">General Care Tips</h3>
            <ul className="space-y-2">
              {result.careTips.map((tip, i) => (
                <li key={i} className="flex gap-3 text-slate-600 dark:text-slate-400 text-sm">
                  <span className="text-rose-500">•</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default SymptomChecker;