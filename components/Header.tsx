
import React from 'react';
import { User } from '../types';

interface HeaderProps {
  cartCount: number;
  onCartOpen: () => void;
  user: User | null;
  onLogout: () => void;
  onNavigate: (page: any) => void;
}

const Header: React.FC<HeaderProps> = ({ cartCount, onCartOpen, user, onNavigate }) => {
  return (
    <header className="sticky top-0 z-40 bg-[#F9F6F2]/80 backdrop-blur-md px-8 h-24 flex items-center justify-between border-b border-[#1B2B21]/5">
      <div className="flex-1 flex items-center">
        {user && user.isAdmin && (
           <button 
             onClick={() => onNavigate('admin')}
             className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#1B2B21]/40 hover:text-[#1B2B21] transition-colors"
           >
             Terminal
           </button>
        )}
      </div>

      <button onClick={() => onNavigate('browsing')} className="flex flex-col items-center">
        <span className="text-2xl font-serif font-bold italic tracking-tight text-[#1B2B21]">Yo Seeds</span>
        <span className="text-[8px] font-bold uppercase tracking-[0.5em] text-[#C4A484] -mt-1 ml-1">Haute Botany</span>
      </button>

      <div className="flex-1 flex justify-end items-center gap-8">
        <button 
          onClick={onCartOpen}
          className="relative group p-2"
        >
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#1B2B21] group-hover:text-[#C4A484] transition-colors">Bag</span>
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-[#1B2B21] text-white text-[8px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};

export default Header;
