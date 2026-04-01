
import React, { useState } from 'react';

interface SignInProps {
  onSignIn: (name: string, email: string) => void;
  onGuest: () => void;
}

const SignIn: React.FC<SignInProps> = ({ onSignIn, onGuest }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate auth delay
    setTimeout(() => {
      onSignIn(email.split('@')[0] || 'Gardener', email);
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-[#fdfdfb]">
      {/* Decorative background elements */}
      <div className="absolute top-[-10%] left-[-5%] w-64 h-64 bg-emerald-50 rounded-full blur-3xl opacity-60 animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-5%] w-96 h-96 bg-stone-100 rounded-full blur-3xl opacity-60"></div>

      <div className="max-w-md w-full mx-4 relative z-10">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-emerald-800 rounded-2xl flex items-center justify-center transform rotate-12 mx-auto mb-6 shadow-xl">
            <span className="text-white font-bold text-3xl">Y</span>
          </div>
          <h1 className="text-4xl font-serif text-emerald-950 mb-2">Welcome Back</h1>
          <p className="text-stone-500">Log in to manage your garden sanctuary</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl shadow-xl border border-stone-100 space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-stone-400 uppercase tracking-widest ml-1">Email Address</label>
            <input 
              required 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-5 py-4 rounded-2xl border border-stone-100 bg-stone-50 focus:bg-white focus:ring-2 focus:ring-emerald-500 outline-none transition-all placeholder:text-stone-300" 
              placeholder="hello@yoseeds.com" 
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center px-1">
              <label className="text-xs font-bold text-stone-400 uppercase tracking-widest">Password</label>
              <a href="#" className="text-xs text-emerald-700 font-bold hover:underline">Forgot?</a>
            </div>
            <input 
              required 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-5 py-4 rounded-2xl border border-stone-100 bg-stone-50 focus:bg-white focus:ring-2 focus:ring-emerald-500 outline-none transition-all" 
              placeholder="••••••••" 
            />
          </div>

          <button 
            type="submit" 
            disabled={isSubmitting}
            className={`w-full py-4 rounded-2xl font-bold text-lg text-white transition-all shadow-lg active:scale-[0.98] ${
              isSubmitting ? 'bg-emerald-700/50 cursor-not-allowed' : 'bg-emerald-800 hover:bg-emerald-900 shadow-emerald-900/10'
            }`}
          >
            {isSubmitting ? (
              <div className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Verifying...
              </div>
            ) : 'Sign In'}
          </button>

          <div className="relative py-4">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-stone-100"></div></div>
            <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-2 text-stone-300 tracking-widest">or</span></div>
          </div>

          <button 
            type="button"
            onClick={onGuest}
            className="w-full py-4 rounded-2xl font-bold text-emerald-900 border border-stone-100 hover:bg-stone-50 transition-all flex items-center justify-center gap-2"
          >
            Continue as Guest
          </button>
        </form>
      </div>
    </div>
  );
};

export default SignIn;
