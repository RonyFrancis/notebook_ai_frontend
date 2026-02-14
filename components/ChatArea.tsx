
import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2, Sparkles, Menu, Layout, Maximize2 } from 'lucide-react';
import { Message } from '../types';

interface ChatAreaProps {
  messages: Message[];
  onSendMessage: (text: string) => void;
  isAsking: boolean;
  setSidebarOpen: (open: boolean) => void;
  showPreview: boolean;
  onTogglePreview: () => void;
}

export const ChatArea: React.FC<ChatAreaProps> = ({ 
  messages, 
  onSendMessage, 
  isAsking, 
  setSidebarOpen,
  showPreview,
  onTogglePreview
}) => {
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isAsking]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isAsking) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  return (
    <main className="flex-1 flex flex-col h-full bg-white dark:bg-slate-950 relative transition-colors">
      {/* Header */}
      <header className="h-12 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between px-6 sticky top-0 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md z-10">
        <div className="flex items-center space-x-3">
          <button 
            onClick={() => setSidebarOpen(true)}
            className="md:hidden text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-100"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex flex-col">
            <h2 className="text-sm font-bold text-slate-800 dark:text-slate-100">Discussion</h2>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button 
            onClick={onTogglePreview}
            className={`
              p-1.5 rounded-md transition-colors flex items-center space-x-1.5
              ${showPreview ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'}
            `}
            title={showPreview ? "Hide Preview" : "Show Preview"}
          >
            {showPreview ? <Maximize2 className="w-4 h-4" /> : <Layout className="w-4 h-4" />}
            <span className="text-[11px] font-bold hidden sm:inline">{showPreview ? 'Single View' : 'Split View'}</span>
          </button>
        </div>
      </header>

      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6"
      >
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center max-w-sm mx-auto">
            <div className="w-14 h-14 bg-indigo-50 dark:bg-indigo-950/30 rounded-2xl flex items-center justify-center mb-6 border border-indigo-100 dark:border-indigo-900/50">
              <Sparkles className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />
            </div>
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-2">Workspace Chat</h3>
            <p className="text-slate-500 dark:text-slate-500 text-xs leading-relaxed">
              I'm your AI research assistant. Ask questions about your documents or start a creative brainstorm.
            </p>
          </div>
        ) : (
          messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex max-w-[90%] md:max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`
                  w-7 h-7 rounded-lg flex-shrink-0 flex items-center justify-center mt-1
                  ${msg.role === 'user' ? 'bg-indigo-100 dark:bg-indigo-900/40 ml-2.5' : 'bg-slate-100 dark:bg-slate-800 mr-2.5'}
                `}>
                  {msg.role === 'user' ? (
                    <User className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  ) : (
                    <Bot className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                  )}
                </div>
                <div className="group">
                  <div className={`
                    px-4 py-3 rounded-2xl shadow-sm border
                    ${msg.role === 'user' 
                      ? 'bg-indigo-600 text-white border-indigo-700 dark:border-indigo-800 rounded-tr-none' 
                      : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border-slate-100 dark:border-slate-800 rounded-tl-none'}
                  `}>
                    <p className="text-[13px] md:text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                  </div>
                  <p className={`text-[9px] mt-1 text-slate-400 dark:text-slate-600 font-medium ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            </div>
          ))
        )}
        
        {isAsking && (
          <div className="flex justify-start">
            <div className="flex max-w-[85%] flex-row">
              <div className="w-7 h-7 rounded-lg flex-shrink-0 flex items-center justify-center bg-slate-100 dark:bg-slate-800 mr-2.5">
                <Bot className="w-4 h-4 text-slate-600 dark:text-slate-400" />
              </div>
              <div className="px-4 py-3 rounded-2xl bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-100 dark:border-slate-800 rounded-tl-none shadow-sm flex items-center">
                <Loader2 className="w-3.5 h-3.5 animate-spin mr-2 text-indigo-600 dark:text-indigo-400" />
                <span className="text-[13px] font-medium text-slate-500 dark:text-slate-400">Assistant is typing...</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-950">
        <form 
          onSubmit={handleSubmit}
          className="max-w-3xl mx-auto flex items-center space-x-2"
        >
          <div className="relative flex-1 group">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Query documents..."
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 pr-12 text-[13px] focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 dark:focus:border-indigo-700 transition-all group-hover:border-slate-300 dark:group-hover:border-slate-700 dark:text-slate-200"
              disabled={isAsking}
            />
            <button
              type="submit"
              disabled={!input.trim() || isAsking}
              className={`
                absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-lg transition-all
                ${!input.trim() || isAsking 
                  ? 'text-slate-300 dark:text-slate-700' 
                  : 'text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/40'}
              `}
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </main>
  );
};
