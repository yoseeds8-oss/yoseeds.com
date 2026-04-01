
import React from 'react';
import { AppState } from '../types';

interface BottomNavProps {
  currentTab: AppState;
  onNavigate: (tab: AppState) => void;
  cartCount: number;
  isAdmin?: boolean;
}

const BottomNav: React.FC<BottomNavProps> = ({ currentTab, onNavigate, cartCount, isAdmin }) => {
  const tabs = [
    { id: 'browsing', label: 'Shop' },
    { id: 'journal', label: 'Journal' },
    { id: 'assistant', label: 'Concierge' },
  ];

  if (isAdmin) {
    tabs.push({ id: 'admin', label: 'Terminal' });
  }

  return (
    <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 h-16 px-10 bg-[#1B2B21] text-white rounded-full flex items-center gap-12 shadow-[0_10px_40px_-10px_rgba(27,43,33,0.5)] z-50">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onNavigate(tab.id as AppState)}
          className={`text-[9px] font-bold uppercase tracking-[0.3em] transition-all relative py-2 ${
            currentTab === tab.id ? 'text-white' : 'text-white/40 hover:text-white/70'
          }`}
        >
          {tab.label}
          {currentTab === tab.id && (
            <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#C4A484] animate-in fade-in duration-700"></span>
          )}
        </button>
      ))}
      
      <div className="w-[1px] h-4 bg-white/10 mx-2"></div>

      <button 
        onClick={() => onNavigate('browsing')}
        className="text-[9px] font-bold uppercase tracking-[0.3em] flex items-center gap-2 group"
      >
        <span className="text-[#C4A484]">{cartCount}</span>
        <span className="group-hover:translate-x-1 transition-transform">Bag →</span>
      </button>
    </nav>
  );
};

export default BottomNav;
