import React, { useState } from 'react';
import { summarizeReport } from '../services/geminiService';
import { Language, SummaryResult } from '../types';

interface SummarizerProps {
  language: Language;
}

const Summarizer: React.FC<SummarizerProps> = ({ language }) => {
  const [reportText, setReportText] = useState('');
  const [result, setResult] = useState<SummaryResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSummarize = async () => {
    if (!reportText.trim()) return;
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const summary = await summarizeReport(reportText, language);
      setResult(summary);
    } catch (err) {
      setError('Failed to summarize report. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const sampleReport = "Patient presents with persistent dry cough for 2 weeks, accompanied by low-grade fever (99.5F). Blood work shows elevated WBC count (12,000/uL) and CRP levels (15mg/L). Chest X-ray indicates mild opacity in lower right lobe consistent with early-stage pneumonia.";

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Medical Report Simplifier</h2>
        <p className="text-slate-600 dark:text-slate-400">Paste a complex medical report below to get a simple, easy-to-understand summary.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="flex flex-col gap-4">
          <div className="relative">
            <textarea
              className="w-full h-80 p-4 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none text-sm"
              placeholder="Paste medical report text here..."
              value={reportText}
              onChange={(e) => setReportText(e.target.value)}
            />
             <button
              onClick={() => setReportText(sampleReport)}
              className="absolute top-2 right-2 text-xs bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-2 py-1 rounded hover:bg-slate-200 dark:hover:bg-slate-600"
            >
              Load Sample
            </button>
          </div>
          <button
            onClick={handleSummarize}
            disabled={loading || !reportText.trim()}
            className="bg-emerald-600 text-white py-3 rounded-xl font-bold hover:bg-emerald-700 disabled:opacity-50 transition-colors flex justify-center items-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing...
              </>
            ) : (
              'Summarize Report'
            )}
          </button>
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
        </div>

        {/* Output Section */}
        <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 h-full min-h-[320px] overflow-y-auto">
          {!result && !loading && (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 dark:text-slate-500">
              <span className="text-4xl mb-2">📄</span>
              <p>Summary will appear here</p>
            </div>
          )}

          {result && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h3 className="text-sm uppercase tracking-wide text-slate-500 dark:text-slate-400 font-semibold mb-1">Main Condition</h3>
                <p className="text-xl font-bold text-slate-900 dark:text-white">{result.mainCondition}</p>
              </div>

              <div className="bg-white dark:bg-slate-800 p-4 rounded-lg border border-slate-100 dark:border-slate-700 shadow-sm">
                <h3 className="text-emerald-700 dark:text-emerald-400 font-bold mb-2">Simple Summary</h3>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{result.simpleSummary}</p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Key Values found</h3>
                <div className="flex flex-wrap gap-2">
                  {result.importantValues.map((val, idx) => (
                    <span key={idx} className="bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full text-sm font-medium">
                      {val}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Areas of Concern</h3>
                <ul className="list-disc list-inside text-rose-600 dark:text-rose-400 text-sm">
                  {result.concernAreas.map((area, idx) => (
                    <li key={idx}>{area}</li>
                  ))}
                </ul>
              </div>

              <div>
                 <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Suggested Next Steps</h3>
                 <ul className="space-y-2">
                    {result.suggestedCheckups.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                        <span className="text-emerald-500 font-bold">✓</span>
                        {step}
                      </li>
                    ))}
                 </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Summarizer;