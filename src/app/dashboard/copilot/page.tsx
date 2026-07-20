"use client";

import { motion } from "framer-motion";
import { Brain, Send, Bot, User, Sparkles } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { getEnterprises } from "@/lib/data";

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function CopilotPage() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Hello! I am GramPulse AI. I can analyze portfolio risks, explain cash flow forecasts, or summarize specific enterprises. What would you like to know?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const SUGGESTIONS = [
    "Why is the default probability increasing?",
    "Summarize risk for enterprises in Coimbatore.",
    "Which sectors are most affected by the IMD weather alert?",
    "Generate a loan recommendation for ENT-0001."
  ];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    
    setMessages(prev => [...prev, { role: 'user', content: text }]);
    setInput('');
    setIsTyping(true);

    // Mock AI response
    setTimeout(() => {
      setIsTyping(false);
      let response = "I analyzed the data. Based on current trends, there is a significant correlation between recent commodity price drops and the liquidity risk in the agricultural sector.";
      
      if (text.toLowerCase().includes("default")) {
        response = "The default probability is increasing primarily due to the combination of delayed payments in the cotton weaving sector and rising interest rates. I recommend restructuring short-term debt for the top 5 at-risk enterprises.";
      } else if (text.toLowerCase().includes("coimbatore")) {
        response = "In Coimbatore, we are monitoring 14 enterprises. The average risk score is 62 (Medium). The primary risk factor is currently 'Operational Risk' due to labor shortages reported in the textile units.";
      }

      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    }, 1500);
  };

  return (
    <div className="h-[calc(100vh-120px)] flex flex-col space-y-4">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="shrink-0 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text flex items-center gap-2">
            <Brain className="w-6 h-6 text-primary" /> AI Copilot
          </h1>
          <p className="text-sm text-text-secondary mt-1">Natural language financial intelligence</p>
        </div>
      </motion.div>

      <div className="flex-1 flex flex-col chart-container p-0 overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
        
        {/* Chat History */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 z-10">
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-4 max-w-[85%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${msg.role === 'assistant' ? 'bg-primary/20 text-primary' : 'bg-surface border border-border text-text-secondary'}`}>
                {msg.role === 'assistant' ? <Bot className="w-5 h-5" /> : <User className="w-5 h-5" />}
              </div>
              <div className={`p-4 rounded-2xl text-sm leading-relaxed ${msg.role === 'user' ? 'bg-primary text-white rounded-tr-none' : 'bg-surface border border-border text-text-secondary rounded-tl-none'}`}>
                {msg.content}
              </div>
            </motion.div>
          ))}
          {isTyping && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-4 max-w-[85%]">
               <div className="w-8 h-8 rounded-lg bg-primary/20 text-primary flex items-center justify-center shrink-0">
                <Bot className="w-5 h-5" />
              </div>
              <div className="p-4 rounded-2xl bg-surface border border-border rounded-tl-none flex items-center gap-2">
                <div className="w-2 h-2 bg-text-muted rounded-full animate-bounce" />
                <div className="w-2 h-2 bg-text-muted rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                <div className="w-2 h-2 bg-text-muted rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
              </div>
            </motion.div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-4 bg-card border-t border-border z-10">
          <div className="flex flex-wrap gap-2 mb-4">
            {SUGGESTIONS.map((sug, i) => (
              <button
                key={i}
                onClick={() => handleSend(sug)}
                className="px-3 py-1.5 rounded-full bg-surface border border-border text-xs text-text-secondary hover:text-text hover:border-primary/50 transition-colors flex items-center gap-1.5"
              >
                <Sparkles className="w-3 h-3 text-primary" /> {sug}
              </button>
            ))}
          </div>
          <div className="relative flex items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
              placeholder="Ask anything about the portfolio..."
              className="w-full bg-surface border border-border rounded-xl pl-4 pr-12 py-4 text-sm text-text placeholder:text-text-muted outline-none focus:border-primary/50 transition-colors"
            />
            <button
              onClick={() => handleSend(input)}
              disabled={!input.trim() || isTyping}
              className="absolute right-2 p-2 rounded-lg bg-primary text-white disabled:opacity-50 hover:bg-primary-hover transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
