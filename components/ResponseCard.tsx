import React from 'react';
import { EducationalResponse } from '../types';
import { BookOpen, Globe } from 'lucide-react';

interface ResponseCardProps {
  response: EducationalResponse;
}

export const ResponseCard: React.FC<ResponseCardProps> = ({ response }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* English Section */}
      <div className="p-6 border-b border-slate-100">
        <div className="flex items-center gap-2 mb-3 text-primary-600">
          <BookOpen size={18} />
          <h3 className="text-sm font-bold uppercase tracking-wider">English Explanation</h3>
        </div>
        <div className="prose prose-slate max-w-none text-slate-800 leading-relaxed whitespace-pre-line">
          {response.english}
        </div>
      </div>

      {/* Marathi Section */}
      <div className="p-6 bg-amber-50/30">
        <div className="flex items-center gap-2 mb-3 text-amber-700">
          <Globe size={18} />
          <h3 className="text-sm font-bold uppercase tracking-wider">मराठी अनुवाद (Marathi)</h3>
        </div>
        <div className="prose prose-amber max-w-none text-slate-900 leading-relaxed font-marathi text-lg whitespace-pre-line">
          {response.marathi}
        </div>
      </div>
    </div>
  );
};