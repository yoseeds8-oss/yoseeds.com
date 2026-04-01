
import React from 'react';
import { Order } from '../types';

interface AdminDashboardProps {
  orders: Order[];
  onRefund: (id: string) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ orders, onRefund }) => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 animate-app">
      <header className="mb-12">
        <div className="flex items-center gap-3 mb-2">
          <span className="bg-[#D97757] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">Administrator</span>
        </div>
        <h1 className="text-5xl font-serif font-bold italic text-[#1A1C19]">Terminal <span className="text-[#D97757]">Sales</span></h1>
        <p className="text-stone-500 mt-2">Manage orders, customers, and financial reversals.</p>
      </header>

      <div className="bg-white rounded-[32px] border border-stone-100 shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#1A1C19] text-white">
                <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest">Order ID</th>
                <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest">Customer</th>
                <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest">Items</th>
                <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest">Amount</th>
                <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest">Status</th>
                <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-50">
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-8 py-20 text-center text-stone-400 italic">No transactions recorded yet.</td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr key={order.id} className="hover:bg-stone-50/50 transition-colors">
                    <td className="px-8 py-6 font-mono text-xs font-bold text-stone-400">{order.id}</td>
                    <td className="px-8 py-6">
                      <p className="font-bold text-[#1A1C19] text-sm">{order.customerName}</p>
                      <p className="text-[10px] text-stone-400 font-medium">{order.customerEmail}</p>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex -space-x-2">
                        {order.items.map((item, i) => (
                          <div key={i} className="w-8 h-8 rounded-full border-2 border-white overflow-hidden bg-stone-100" title={item.name}>
                            <img src={item.image} alt="" className="w-full h-full object-cover" />
                          </div>
                        ))}
                      </div>
                    </td>
                    <td className="px-8 py-6 font-bold text-sm text-[#1A1C19]">${order.total.toFixed(2)}</td>
                    <td className="px-8 py-6">
                      <span className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest ${
                        order.status === 'Paid' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-8 py-6">
                      {order.status === 'Paid' && (
                        <button 
                          onClick={() => onRefund(order.id)}
                          className="text-[10px] font-bold uppercase tracking-widest text-[#D97757] hover:underline"
                        >
                          Issue Refund
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="bg-stone-50 p-8 rounded-[24px] border border-stone-100">
           <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-1">Total Volume</p>
           <p className="text-3xl font-serif font-bold italic text-[#1A1C19]">
             ${orders.filter(o => o.status === 'Paid').reduce((s, o) => s + o.total, 0).toFixed(2)}
           </p>
         </div>
         <div className="bg-stone-50 p-8 rounded-[24px] border border-stone-100">
           <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-1">Active Customers</p>
           <p className="text-3xl font-serif font-bold italic text-[#1A1C19]">
             {new Set(orders.map(o => o.customerEmail)).size}
           </p>
         </div>
         <div className="bg-stone-50 p-8 rounded-[24px] border border-stone-100">
           <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-1">Refund Rate</p>
           <p className="text-3xl font-serif font-bold italic text-[#D97757]">
             {orders.length ? ((orders.filter(o => o.status === 'Refunded').length / orders.length) * 100).toFixed(0) : 0}%
           </p>
         </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
