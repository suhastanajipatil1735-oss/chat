import React from 'react';
import { GraduationCap, Languages } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="w-full bg-white border-b border-slate-200 sticky top-0 z-10">
      <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-primary-100 p-2 rounded-lg text-primary-600">
            <GraduationCap size={28} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800 leading-tight">EduBuddy</h1>
            <p className="text-xs text-slate-500 font-medium">English & Marathi Assistant</p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-slate-400 bg-slate-50 px-3 py-1.5 rounded-full text-sm border border-slate-100">
          <Languages size={16} />
          <span>Bilingual Support</span>
        </div>
      </div>
    </header>
  );
};