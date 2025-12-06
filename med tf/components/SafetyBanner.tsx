import React from 'react';
import { SAFETY_DISCLAIMER } from '../constants';

const SafetyBanner: React.FC = () => {
  return (
    <div className="bg-amber-50 dark:bg-amber-950/50 border-b border-amber-200 dark:border-amber-900 px-4 py-3 text-amber-900 dark:text-amber-100 text-sm font-medium flex items-start gap-2 sticky top-0 z-50 shadow-sm">
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-600 dark:text-amber-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
      <span>{SAFETY_DISCLAIMER}</span>
    </div>
  );
};

export default SafetyBanner;