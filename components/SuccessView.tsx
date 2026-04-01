
import React, { useEffect, useState } from 'react';
import { CartItem } from '../types';
import { generateGardenAdvice } from '../geminiService';

interface SuccessViewProps {
  cartItems: CartItem[];
  onHome: () => void;
}

const SuccessView: React.FC<SuccessViewProps> = ({ cartItems, onHome }) => {
  const [advice, setAdvice] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadAdvice() {
      const result = await generateGardenAdvice(cartItems);
      setAdvice(result);
      setLoading(false);
    }
    loadAdvice();
  }, [cartItems]);

  return (
    <div className="min-h-screen bg-white flex flex-col items-center py-20 px-4">
      <div className="max-w-3xl w-full text-center space-y-8">
        
        {/* Success Header */}
        <div className="space-y-4">
          <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-5xl font-serif text-emerald-950">Thank you for growing with us!</h1>
          <p className="text-stone-500 text-lg">Your heritage seeds will be shipped within 24 hours.</p>
        </div>

        {/* AI Advice Section */}
        <div className="bg-stone-50 rounded-3xl p-8 text-left border border-stone-100 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-32 w-32" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>

          <h3 className="text-xl font-bold text-emerald-900 mb-6 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-7.714 2.143L11 21l-2.286-6.857L1 12l7.714-2.143L11 3z" />
            </svg>
            Personalized Garden Planner (Gemini AI)
          </h3>

          {loading ? (
            <div className="space-y-4">
              <div className="h-4 bg-stone-200 rounded-full w-3/4 animate-pulse"></div>
              <div className="h-4 bg-stone-200 rounded-full w-full animate-pulse"></div>
              <div className="h-4 bg-stone-200 rounded-full w-5/6 animate-pulse"></div>
              <div className="h-4 bg-stone-200 rounded-full w-2/3 animate-pulse"></div>
              <p className="text-center text-xs text-stone-400 italic pt-4">Gathering professional gardening insights...</p>
            </div>
          ) : (
            <div className="prose prose-emerald prose-sm max-w-none text-stone-700 leading-relaxed whitespace-pre-line">
              {advice}
            </div>
          )}
        </div>

        <button 
          onClick={onHome}
          className="px-12 py-4 bg-emerald-800 text-white rounded-xl font-bold text-lg hover:bg-emerald-900 shadow-xl transition-all active:scale-[0.98]"
        >
          Return to Shop
        </button>

        <p className="text-stone-400 text-sm">A confirmation email has been sent to your inbox.</p>
      </div>
    </div>
  );
};

export default SuccessView;
