import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-8 mt-auto">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <p className="font-bold text-white mb-2">MediBot</p>
        <p className="text-sm mb-4">
          An experimental AI project for accessible healthcare education.
        </p>
        <div className="flex justify-center gap-4 text-xs">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Use</a>
          <a href="#" className="hover:text-white">About AI Ethics</a>
        </div>
        <div className="mt-6 text-xs text-slate-600">
          Powered by Google Gemini • React • TypeScript
        </div>
      </div>
    </footer>
  );
};

export default Footer;