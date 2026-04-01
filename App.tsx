
import React, { useState, useEffect } from 'react';
import { PRODUCTS } from './data';
import { Product, CartItem, AppState, User, Order } from './types';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import SuccessView from './components/SuccessView';
import SignIn from './components/SignIn';
import Journal from './components/Journal';
import BottomNav from './components/BottomNav';
import GardenAssistant from './components/GardenAssistant';
import AdminDashboard from './components/AdminDashboard';

const ADMIN_EMAIL = 'yousefobeidat12@icloud.com';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('signin');
  const [user, setUser] = useState<User | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  const [orders, setOrders] = useState<Order[]>([
    {
      id: 'ORD-7721',
      customerName: 'Sample Gardener',
      customerEmail: 'grow@example.com',
      items: [{ ...PRODUCTS[0], quantity: 1 }],
      total: 10.00,
      date: new Date().toLocaleDateString(),
      status: 'Paid'
    }
  ]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => setCart(prev => prev.filter(item => item.id !== id));
  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => id === item.id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item));
  };

  const handleCheckoutSuccess = (customerDetails: { name: string, email: string }) => {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const total = subtotal + 5 + (subtotal * 0.08);
    
    const newOrder: Order = {
      id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: customerDetails.name,
      customerEmail: customerDetails.email,
      items: [...cart],
      total: total,
      date: new Date().toLocaleDateString(),
      status: 'Paid'
    };
    
    setOrders(prev => [newOrder, ...prev]);
    setAppState('success');
  };

  const handleRefund = (orderId: string) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, status: 'Refunded' } : order
    ));
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const isAdmin = user?.email === ADMIN_EMAIL;

  if (appState === 'signin') return <SignIn onSignIn={(name, email) => { 
    setUser({ name, email, isAdmin: email === ADMIN_EMAIL }); 
    setAppState('browsing'); 
  }} onGuest={() => setAppState('browsing')} />;
  
  if (appState === 'success') return <SuccessView cartItems={cart} onHome={() => { setCart([]); setAppState('browsing'); }} />;
  
  if (appState === 'checkout') return <Checkout cart={cart} onBack={() => setAppState('browsing')} onSuccess={handleCheckoutSuccess} />;

  const renderContent = () => {
    switch (appState) {
      case 'journal': return <Journal onBack={() => setAppState('browsing')} />;
      case 'assistant': return <GardenAssistant cart={cart} user={user} />;
      case 'admin': return isAdmin ? <AdminDashboard orders={orders} onRefund={handleRefund} /> : <div className="p-20 text-center">Unauthorized</div>;
      default: return (
        <main className="max-w-6xl mx-auto px-6 py-24 animate-app">
          <header className="mb-24 text-center max-w-2xl mx-auto">
            <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-[#C4A484] mb-4 block">Limited Collection</span>
            <h1 className="text-7xl font-serif font-bold italic leading-[1.1] text-[#1B2B21] mb-8">Curated Seeds for the <span className="text-[#C4A484]">Modern Alchemist.</span></h1>
            <p className="text-[#1B2B21]/60 text-sm font-medium leading-relaxed max-w-lg mx-auto">
              We provide highly specialized heirloom bundles, precisely paired to thrive in synergistic ecosystems. No guesswork, only growth.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 pb-24 border-b border-[#1B2B21]/5">
            {PRODUCTS.map(product => (
              <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
            ))}
          </div>

          <section className="mt-24 py-24 bg-[#1B2B21] text-white px-12 relative overflow-hidden flex flex-col items-center text-center">
            <div className="relative z-10 max-w-3xl">
              <span className="text-[9px] font-bold uppercase tracking-[0.6em] text-[#C4A484] mb-6 block">Our Ethos</span>
              <h3 className="text-5xl font-serif italic mb-8 leading-tight">Preserving Heritage, <br/>Promoting Biodiversity.</h3>
              <p className="text-white/50 text-sm leading-relaxed mb-12 max-w-xl mx-auto">
                Each Yo Seeds bundle is a commitment to the earth. We strictly source non-GMO, organic heirloom seeds that tell a story of centuries-old botanical resilience.
              </p>
              <div className="grid grid-cols-3 gap-12 pt-8 border-t border-white/10">
                <div><p className="text-2xl font-serif italic text-[#C4A484]">Non-GMO</p></div>
                <div><p className="text-2xl font-serif italic text-[#C4A484]">Organic</p></div>
                <div><p className="text-2xl font-serif italic text-[#C4A484]">Heirloom</p></div>
              </div>
            </div>
            {/* Subtle light leak effect */}
            <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-[#C4A484]/5 rounded-full blur-[150px]" />
          </section>
        </main>
      );
    }
  };

  return (
    <div className="app-container selection:bg-[#C4A484]/20">
      <Header cartCount={totalItems} onCartOpen={() => setIsCartOpen(true)} user={user} onLogout={() => { setUser(null); setAppState('signin'); }} onNavigate={setAppState} />
      <div className="scroll-area">{renderContent()}</div>
      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} items={cart} onRemove={removeFromCart} onUpdateQuantity={updateQuantity} onCheckout={() => { setIsCartOpen(false); setAppState('checkout'); }} />
      <BottomNav currentTab={appState} onNavigate={setAppState} cartCount={totalItems} isAdmin={isAdmin} />
    </div>
  );
};

export default App;
