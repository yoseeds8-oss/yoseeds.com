
import React, { useState } from 'react';
import { CartItem } from '../types';

interface CheckoutProps {
  cart: CartItem[];
  onBack: () => void;
  onSuccess: (details: { name: string, email: string }) => void;
}

const Checkout: React.FC<CheckoutProps> = ({ cart, onBack, onSuccess }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: ''
  });
  
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = 5.00;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    // Simulate payment gateway delay
    setTimeout(() => {
      setIsProcessing(false);
      onSuccess({
        name: `${formData.firstName} ${formData.lastName}`,
        email: formData.email
      });
    }, 2500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="min-h-screen bg-stone-50 py-12 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Left Side: Order Form */}
        <div className="space-y-8 order-2 lg:order-1">
          <button 
            onClick={onBack}
            className="flex items-center text-emerald-700 font-bold hover:underline mb-4"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Shop
          </button>

          <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100 space-y-6">
            <h2 className="text-3xl font-serif text-emerald-950 mb-6">Payment Information</h2>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-stone-500 uppercase">First Name</label>
                  <input required name="firstName" onChange={handleChange} type="text" className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" placeholder="Jane" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-stone-500 uppercase">Last Name</label>
                  <input required name="lastName" onChange={handleChange} type="text" className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" placeholder="Doe" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-stone-500 uppercase">Shipping Address</label>
                <input required name="address" onChange={handleChange} type="text" className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" placeholder="123 Garden Lane" />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-stone-500 uppercase">Email Address</label>
                <input required name="email" onChange={handleChange} type="email" className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" placeholder="jane@example.com" />
              </div>

              <div className="pt-4 border-t border-stone-100">
                <label className="text-xs font-bold text-stone-500 uppercase mb-4 block">Card Details</label>
                <div className="relative">
                  <input required type="text" className="w-full px-12 py-3 rounded-lg border border-stone-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" placeholder="0000 0000 0000 0000" />
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isProcessing}
              className={`w-full py-4 rounded-xl font-bold text-lg text-white transition-all flex items-center justify-center gap-2 ${
                isProcessing ? 'bg-emerald-700/50 cursor-not-allowed' : 'bg-emerald-800 hover:bg-emerald-900 shadow-xl active:scale-[0.98]'
              }`}
            >
              {isProcessing ? 'Securing Payment...' : `Pay $${total.toFixed(2)}`}
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="order-1 lg:order-2">
          <div className="bg-emerald-950 text-emerald-50 p-8 rounded-2xl shadow-xl sticky top-32">
            <h3 className="text-xl font-serif mb-6 text-emerald-200">Order Summary</h3>
            <div className="space-y-4 max-h-[40vh] overflow-y-auto mb-6 pr-2">
              {cart.map(item => (
                <div key={item.id} className="flex justify-between items-center gap-4 text-sm">
                   <span>{item.name} x {item.quantity}</span>
                   <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="pt-4 border-t border-emerald-900 font-bold text-xl flex justify-between">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
