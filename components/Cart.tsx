
import React from 'react';
import { CartItem } from '../types';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove: (id: string) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onCheckout: () => void;
}

const Cart: React.FC<CartProps> = ({ isOpen, onClose, items, onRemove, onUpdateQuantity, onCheckout }) => {
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <>
      <div 
        className={`fixed inset-0 bg-[#1B2B21]/40 backdrop-blur-sm z-[60] transition-opacity duration-700 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      <aside 
        className={`fixed right-0 top-0 h-full w-full max-w-md bg-white z-[70] shadow-2xl transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex flex-col h-full">
          <div className="p-8 flex items-center justify-between border-b border-[#1B2B21]/5">
            <div>
              <h2 className="text-2xl font-serif italic font-bold text-[#1B2B21]">Your Selection</h2>
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#C4A484]">{items.length} curated bundles</p>
            </div>
            <button onClick={onClose} className="p-2 hover:rotate-90 transition-transform duration-500">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-8 space-y-10 no-scrollbar">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#1B2B21]/30">The collection is empty</p>
                <button onClick={onClose} className="mt-4 text-[#C4A484] font-bold text-[10px] uppercase tracking-widest border-b border-[#C4A484]">Browse Seeds</button>
              </div>
            ) : (
              items.map(item => (
                <div key={item.id} className="flex gap-6 items-start animate-app">
                  <div className="w-20 h-24 bg-[#F2EDE7] overflow-hidden flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 pt-1">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-serif italic font-bold text-[#1B2B21] text-lg">{item.name.replace('Yo Seeds: ', '')}</h4>
                      <span className="font-serif italic text-[#C4A484]">${item.price.toFixed(0)}</span>
                    </div>
                    
                    <div className="flex items-center justify-between mt-6">
                      <div className="flex items-center gap-6">
                        <button onClick={() => onUpdateQuantity(item.id, -1)} className="text-[#1B2B21]/40 hover:text-[#1B2B21] transition-colors font-bold text-lg">-</button>
                        <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                        <button onClick={() => onUpdateQuantity(item.id, 1)} className="text-[#1B2B21]/40 hover:text-[#1B2B21] transition-colors font-bold text-lg">+</button>
                      </div>
                      <button onClick={() => onRemove(item.id)} className="text-[9px] text-[#1B2B21]/30 hover:text-red-500 font-bold uppercase tracking-widest transition-colors">Remove</button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {items.length > 0 && (
            <div className="p-8 border-t border-[#1B2B21]/5 bg-[#F9F6F2]">
              <div className="flex justify-between items-end mb-8">
                <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#1B2B21]/40 pb-1">Subtotal</span>
                <span className="text-4xl font-serif font-bold italic text-[#1B2B21]">${subtotal.toFixed(2)}</span>
              </div>
              <button 
                onClick={onCheckout}
                className="w-full py-5 bg-[#1B2B21] text-white font-bold text-[10px] uppercase tracking-[0.4em] hover:bg-[#C4A484] transition-all duration-500"
              >
                Proceed to Checkout
              </button>
            </div>
          )}
        </div>
      </aside>
    </>
  );
};

export default Cart;
