import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, Loader2 } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { motion, AnimatePresence } from 'motion/react';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

interface Message {
  role: 'user' | 'bot';
  text: string;
}

export const AIDemo = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'bot', text: "Hi! I'm your ChatsHero AI Agent. How can I help your business grow today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: userMsg,
        config: {
          systemInstruction: "You are ChatsHero AI, Malaysia's No. 1 AI Agent platform for SMEs. You are helpful, professional, and focused on explaining how ChatsHero can help businesses with lead generation, customer support, and automation. You should mention specific solutions like WhatsApp AI, FB/IG AI, and Website AI. You are based in Malaysia and understand the local business landscape. Keep responses concise, engaging, and use a friendly tone.",
        },
      });

      const botText = response.text || "I'm sorry, I couldn't process that. How else can I help?";
      setMessages(prev => [...prev, { role: 'bot', text: botText }]);
    } catch (error) {
      console.error("Gemini Error:", error);
      setMessages(prev => [...prev, { role: 'bot', text: "Oops! My circuits are a bit tangled. Please try again in a moment." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full glass-card overflow-hidden shadow-xl flex flex-col h-[600px] bg-white border-slate-200">
      {/* Header */}
      <div className="p-6 border-b border-slate-100 bg-slate-50 flex items-center justify-between relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 opacity-30" />
        <div className="flex items-center gap-3 relative z-10">
          <div className="w-10 h-10 bg-[#0052FF] rounded-xl flex items-center justify-center shadow-md">
            <Bot className="text-white w-6 h-6" />
          </div>
          <div>
            <h3 className="text-slate-900 font-bold text-sm font-display tracking-tight">ChatsHero AI Agent</h3>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_4px_#22c55e]" />
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Always Active</span>
            </div>
          </div>
        </div>
        <Sparkles className="w-5 h-5 text-blue-500 opacity-50 relative z-10" />
      </div>

      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent"
      >
        <AnimatePresence initial={false}>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-slate-100 border border-slate-200' : 'bg-[#0052FF]'}`}>
                  {msg.role === 'user' ? <User className="w-4 h-4 text-slate-600" /> : <Bot className="w-4 h-4 text-white" />}
                </div>
                <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-slate-100 text-slate-800 rounded-tr-none border border-slate-200' 
                    : 'bg-blue-50 text-slate-800 border border-blue-100 rounded-tl-none shadow-sm'
                }`}>
                  {msg.text}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {isLoading && (
          <div className="flex justify-start">
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-[#0052FF] rounded-lg flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100 rounded-tl-none shadow-sm">
                <Loader2 className="w-4 h-4 text-[#0052FF] animate-spin" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-6 border-t border-slate-100 bg-slate-50">
        <div className="relative">
          <input 
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask me anything about ChatsHero..."
            className="w-full bg-white border border-slate-200 rounded-xl py-4 pl-6 pr-16 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm placeholder:text-slate-400"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#0052FF] text-white rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        <p className="text-[10px] text-slate-400 mt-4 text-center font-bold uppercase tracking-widest">
          Powered by Gemini 3.0 Flash
        </p>
      </div>
    </div>
  );
};
