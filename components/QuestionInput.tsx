import React, { useState, useCallback } from 'react';
import { Send, Sparkles } from 'lucide-react';

interface QuestionInputProps {
  onSubmit: (question: string) => void;
  isLoading: boolean;
}

export const QuestionInput: React.FC<QuestionInputProps> = ({ onSubmit, isLoading }) => {
  const [input, setInput] = useState('');

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSubmit(input.trim());
      setInput('');
    }
  }, [input, isLoading, onSubmit]);

  return (
    <div className="w-full bg-white border-t border-slate-200 p-4 shadow-[0_-4px_20px_rgba(0,0,0,0.03)]">
      <div className="max-w-4xl mx-auto">
        <form onSubmit={handleSubmit} className="relative flex items-end gap-2">
          <div className="relative flex-grow">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(e);
                }
              }}
              placeholder="Ask a question... (e.g., Why is the sky blue?)"
              className="w-full p-4 pr-12 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 focus:outline-none resize-none min-h-[60px] max-h-[120px] text-slate-800 placeholder:text-slate-400 shadow-inner transition-all"
              rows={2}
              disabled={isLoading}
            />
            <div className="absolute right-3 bottom-3 text-slate-400 pointer-events-none">
              {input.length === 0 && <Sparkles size={18} className="opacity-50" />}
            </div>
          </div>
          
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className={`p-4 rounded-xl flex-shrink-0 transition-all duration-200 shadow-md ${
              !input.trim() || isLoading
                ? 'bg-slate-100 text-slate-400 cursor-not-allowed shadow-none'
                : 'bg-primary-600 text-white hover:bg-primary-700 hover:scale-105 active:scale-95'
            }`}
            aria-label="Send question"
          >
            {isLoading ? (
              <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <Send size={24} />
            )}
          </button>
        </form>
        <p className="text-center text-xs text-slate-400 mt-2">
          AI can make mistakes. Review generated information.
        </p>
      </div>
    </div>
  );
};