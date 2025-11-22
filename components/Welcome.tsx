import React from 'react';
import { BookOpenCheck, Calculator, Earth, Microscope } from 'lucide-react';

export const Welcome: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center px-4 py-10 space-y-8 max-w-2xl mx-auto">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold text-slate-800">What do you want to learn today?</h2>
        <p className="text-slate-500">Ask me anything in English, and I'll explain it simply in both English and Marathi.</p>
      </div>

      <div className="grid grid-cols-2 gap-4 w-full max-w-md">
        <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-sm flex flex-col items-center gap-2 hover:border-primary-300 transition-colors">
          <div className="bg-blue-50 p-3 rounded-full text-blue-500">
            <Microscope size={24} />
          </div>
          <span className="font-medium text-slate-700">Science</span>
        </div>
        <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-sm flex flex-col items-center gap-2 hover:border-amber-300 transition-colors">
          <div className="bg-amber-50 p-3 rounded-full text-amber-500">
            <Calculator size={24} />
          </div>
          <span className="font-medium text-slate-700">Maths</span>
        </div>
        <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-sm flex flex-col items-center gap-2 hover:border-green-300 transition-colors">
          <div className="bg-green-50 p-3 rounded-full text-green-500">
            <Earth size={24} />
          </div>
          <span className="font-medium text-slate-700">Geography</span>
        </div>
        <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-sm flex flex-col items-center gap-2 hover:border-purple-300 transition-colors">
          <div className="bg-purple-50 p-3 rounded-full text-purple-500">
            <BookOpenCheck size={24} />
          </div>
          <span className="font-medium text-slate-700">General</span>
        </div>
      </div>

      <div className="text-sm text-slate-400 italic">
        Try asking: "What is photosynthesis?" or "Explain Gravity"
      </div>
    </div>
  );
};