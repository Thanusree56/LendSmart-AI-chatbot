
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Message, Action } from './types';
import { getChatResponse } from './services/geminiService';
import ChatMessage from './components/ChatMessage';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'bot',
      text: "Hello! I'm LendSmart AI. I can help you check your loan eligibility or calculate your monthly EMI. How can I assist you today?",
      timestamp: new Date(),
      actions: [
        { label: 'Check Eligibility', payload: 'Check my loan eligibility' },
        { label: 'Calculate EMI', payload: 'Calculate EMI for a loan' },
        { label: 'Eligibility Criteria', payload: 'What are the eligibility criteria?' },
      ]
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  const addMessage = (msg: Omit<Message, 'id' | 'timestamp'>) => {
    const newMessage: Message = {
      ...msg,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, newMessage]);
    return newMessage;
  };

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    // Add user message
    addMessage({ sender: 'user', text: text });
    setInput('');
    setIsLoading(true);

    try {
      // Map messages for Gemini history format
      const history = messages.map(m => ({
        role: m.sender === 'bot' ? 'model' as const : 'user' as const,
        parts: [{ text: m.text }]
      }));

      const botText = await getChatResponse(text, history);
      
      // Heuristic to add relevant buttons
      let actions: Action[] = [];
      if (botText.toLowerCase().includes('eligible')) {
        actions.push({ label: 'Calculate EMI', payload: 'Great, now calculate EMI for me' });
      } else if (botText.toLowerCase().includes('emi')) {
        actions.push({ label: 'Check Eligibility', payload: 'Check eligibility' });
      }
      actions.push({ label: 'Talk to human', payload: 'I want to speak with an agent' });

      addMessage({
        sender: 'bot',
        text: botText,
        actions: actions.length > 0 ? actions : undefined
      });
    } catch (error) {
      addMessage({
        sender: 'bot',
        text: "I'm having trouble connecting to my brain right now. Please try again in a moment.",
        isError: true,
        actions: [{ label: 'Try Again', payload: text }]
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleActionClick = (payload: string) => {
    handleSendMessage(payload);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(input);
  };

  return (
    <div className="flex flex-col h-screen max-w-4xl mx-auto bg-white shadow-2xl overflow-hidden relative">
      {/* Header */}
      <header className="bg-indigo-600 text-white p-4 flex items-center justify-between shadow-md z-10">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight">LendSmart AI</h1>
            <div className="flex items-center">
              <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
              <span className="text-xs text-indigo-100 font-medium">Always Online</span>
            </div>
          </div>
        </div>
        <button className="text-indigo-100 hover:text-white transition-colors">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
        </button>
      </header>

      {/* Chat Area */}
      <main 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 md:p-6 bg-slate-50 scrollbar-hide space-y-2"
      >
        <div className="flex flex-col min-h-full">
          {messages.map((message) => (
            <ChatMessage 
              key={message.id} 
              message={message} 
              onActionClick={handleActionClick} 
            />
          ))}
          {isLoading && (
            <div className="flex justify-start mb-6">
              <div className="flex flex-row items-center">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-600 mr-3 flex items-center justify-center">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                </div>
                <div className="bg-white px-4 py-2 rounded-2xl shadow-sm border border-slate-100 italic text-slate-400 text-xs">
                  LendSmart is thinking...
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Input Area */}
      <footer className="p-4 bg-white border-t border-slate-100 shadow-[0_-4px_10px_rgba(0,0,0,0.03)]">
        <form onSubmit={handleSubmit} className="flex items-center gap-3">
          <div className="flex-1 relative flex items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question here..."
              className="w-full pl-4 pr-12 py-3 bg-slate-100 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500 text-sm transition-all outline-none text-slate-700 placeholder:text-slate-400"
              disabled={isLoading}
            />
            <button 
              type="submit"
              disabled={!input.trim() || isLoading}
              className={`absolute right-2 p-2 rounded-xl transition-all ${
                input.trim() && !isLoading 
                  ? 'bg-indigo-600 text-white shadow-md hover:bg-indigo-700 active:scale-95' 
                  : 'text-slate-300'
              }`}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        </form>
        <div className="mt-2 text-[10px] text-center text-slate-400 font-medium">
          Powered by Gemini 3 Flash • Secure Data Processing
        </div>
      </footer>
    </div>
  );
};

export default App;
