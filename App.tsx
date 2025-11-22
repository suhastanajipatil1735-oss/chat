import React, { useState, useRef, useEffect } from 'react';
import { Header } from './components/Header';
import { QuestionInput } from './components/QuestionInput';
import { ResponseCard } from './components/ResponseCard';
import { Welcome } from './components/Welcome';
import { ChatMessage, AppState } from './types';
import { askEducationalQuestion } from './services/geminiService';
import { User, Bot } from 'lucide-react';

const App: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const bottomRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom when messages change
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, appState]);

  const handleQuestionSubmit = async (question: string) => {
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: question,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, newMessage]);
    setAppState(AppState.LOADING);

    try {
      const response = await askEducationalQuestion(question);
      
      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        response: response,
        timestamp: Date.now(),
      };

      setMessages((prev) => [...prev, botMessage]);
      setAppState(AppState.SUCCESS);
    } catch (error) {
      console.error(error);
      setAppState(AppState.ERROR);
      // Add an error message from bot
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        response: {
          english: "I'm sorry, I encountered an error while trying to answer your question. Please try again.",
          marathi: "मला माफ करा, तुमच्या प्रश्नाचे उत्तर देताना काही तांत्रिक अडचण आली. कृपया पुन्हा प्रयत्न करा."
        },
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-slate-50 font-sans">
      <Header />
      
      <main className="flex-grow overflow-y-auto">
        <div className="max-w-4xl mx-auto w-full pb-8">
          {messages.length === 0 ? (
            <div className="h-full flex items-center justify-center min-h-[60vh]">
              <Welcome />
            </div>
          ) : (
            <div className="flex flex-col gap-6 p-4">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex gap-4 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.role === 'assistant' && (
                    <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0 mt-1">
                      <Bot size={20} className="text-primary-600" />
                    </div>
                  )}
                  
                  <div className={`max-w-[85%] md:max-w-[80%] ${msg.role === 'user' ? 'w-auto' : 'w-full'}`}>
                    {msg.role === 'user' ? (
                      <div className="bg-primary-600 text-white px-6 py-3 rounded-2xl rounded-tr-sm shadow-sm text-lg">
                        {msg.content}
                      </div>
                    ) : (
                      msg.response && <ResponseCard response={msg.response} />
                    )}
                  </div>

                  {msg.role === 'user' && (
                    <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center flex-shrink-0 mt-1">
                      <User size={20} className="text-slate-500" />
                    </div>
                  )}
                </div>
              ))}

              {appState === AppState.LOADING && (
                <div className="flex gap-4 justify-start">
                   <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0 mt-1">
                      <Bot size={20} className="text-primary-600" />
                    </div>
                    <div className="bg-white p-4 rounded-2xl rounded-tl-sm shadow-sm border border-slate-100 w-48">
                      <div className="flex space-x-2 items-center h-6">
                        <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                        <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                        <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce"></div>
                      </div>
                      <span className="text-xs text-slate-400 mt-1 block">Thinking / विचार करत आहे...</span>
                    </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>
          )}
        </div>
      </main>

      <QuestionInput onSubmit={handleQuestionSubmit} isLoading={appState === AppState.LOADING} />
    </div>
  );
};

export default App;