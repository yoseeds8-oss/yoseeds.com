
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { CartItem } from '../types';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface GardenAssistantProps {
  cart: CartItem[];
  user: any;
}

const GardenAssistant: React.FC<GardenAssistantProps> = ({ cart, user }) => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: `Welcome to the Yo Seeds Advisor. I'm ready to help you grow. What's on your mind?` }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo(0, scrollRef.current.scrollHeight);
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const context = `Current Yo Seeds Bundles in Cart: ${cart.map(i => i.name).join(', ')}. 
      User Question: ${userMsg}`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: context,
        config: {
          systemInstruction: "You are the Lead Botanical Strategist for Yo Seeds. Be authoritative, sophisticated, and concise. Focus on organic heirloom growth and how to get the most from our curated bundles.",
        }
      });

      setMessages(prev => [...prev, { role: 'assistant', content: response.text || "I'm having a momentary lapse in botanical wisdom. Please try again." }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'assistant', content: "My connection to the garden is weak. Please retry." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-full animate-app bg-white rounded-t-[40px] shadow-2xl overflow-hidden border border-[#E8E2DA]">
      <div className="p-6 bg-[#1A1C19] text-white flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#D97757] flex items-center justify-center font-bold text-lg italic shadow-lg">Y</div>
          <div>
            <h3 className="font-serif font-bold italic tracking-tight text-lg">Yo Seeds Advisor</h3>
            <p className="text-[10px] text-[#D97757] uppercase tracking-[0.2em] font-bold">Heirloom Support</p>
          </div>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-6 no-scrollbar bg-stone-50/30">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-5 rounded-[24px] shadow-sm ${
              m.role === 'user' 
                ? 'bg-[#1A1C19] text-white rounded-tr-none' 
                : 'bg-white text-[#1A1C19] border border-stone-200 rounded-tl-none'
            }`}>
              <p className="text-sm leading-relaxed">{m.content}</p>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white border border-stone-100 p-5 rounded-[24px] rounded-tl-none animate-pulse text-stone-400 text-[10px] font-bold uppercase tracking-widest">
              Consulting the almanac...
            </div>
          </div>
        )}
      </div>

      <div className="p-6 border-t border-stone-100 flex gap-3 bg-white">
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask anything about your seeds..."
          className="flex-1 bg-stone-50 rounded-2xl px-6 py-4 outline-none border border-transparent focus:border-[#D97757] transition-all text-sm font-medium"
        />
        <button 
          onClick={handleSend}
          className="bg-[#1A1C19] text-white w-14 h-14 rounded-2xl flex items-center justify-center hover:bg-[#D97757] transition-all shadow-xl active:scale-90"
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default GardenAssistant;
