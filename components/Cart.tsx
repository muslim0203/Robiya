
import React from 'react';
import { CartItem } from '../types';

interface CartProps {
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onCheckout: () => void;
}

export const Cart: React.FC<CartProps> = ({ items, onUpdateQuantity, onRemove, onCheckout }) => {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-32 px-4 text-center">
        <div className="w-32 h-32 bg-fuchsia-50 rounded-full flex items-center justify-center mb-8 text-fuchsia-200">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        </div>
        <h2 className="text-3xl font-serif font-bold text-stone-800 mb-4">Savatingiz hozircha bo'sh</h2>
        <p className="text-stone-500 max-w-xs mb-10 italic">
          O'zingizga yoqqan nafis mahsulotlarni tanlang va biz ularni sizga yetkazamiz.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h2 className="text-4xl font-serif font-bold text-stone-900 mb-10">Sizning Tanlovingiz</h2>
      <div className="bg-white rounded-[2.5rem] shadow-sm border border-fuchsia-50 overflow-hidden">
        <div className="divide-y divide-fuchsia-50/50">
          {items.map((item) => (
            <div key={item.id} className="p-8 flex flex-col sm:flex-row items-center gap-6 sm:gap-10">
              <div className="w-28 h-28 sm:w-32 sm:h-32 bg-fuchsia-50 rounded-3xl overflow-hidden flex-shrink-0 shadow-inner">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-grow text-center sm:text-left">
                <span className="text-[10px] font-bold text-amber-600 uppercase tracking-widest block mb-1">{item.category}</span>
                <h3 className="font-serif font-bold text-stone-900 text-xl mb-1">{item.name}</h3>
                <span className="text-fuchsia-900 font-bold text-lg">{item.price.toLocaleString()} so'm</span>
              </div>
              <div className="flex flex-col items-center sm:items-end gap-4">
                <div className="flex items-center bg-stone-50 rounded-full p-1 border border-stone-100">
                  <button 
                    onClick={() => onUpdateQuantity(item.id, -1)}
                    className="w-10 h-10 flex items-center justify-center text-stone-400 hover:text-fuchsia-800 transition-colors text-xl"
                  >
                    -
                  </button>
                  <span className="w-12 text-center font-bold text-stone-800">{item.quantity}</span>
                  <button 
                    onClick={() => onUpdateQuantity(item.id, 1)}
                    className="w-10 h-10 flex items-center justify-center text-stone-400 hover:text-fuchsia-800 transition-colors text-xl"
                  >
                    +
                  </button>
                </div>
                <button 
                  onClick={() => onRemove(item.id)}
                  className="text-stone-400 hover:text-red-400 text-[10px] uppercase font-bold tracking-widest flex items-center gap-1 transition-colors"
                >
                  O'chirish
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="bg-fuchsia-50/30 p-10">
          <div className="flex justify-between items-center mb-8">
            <span className="text-stone-500 font-bold uppercase tracking-widest text-xs">Umumiy miqdor:</span>
            <span className="text-4xl font-serif font-bold text-fuchsia-950">{total.toLocaleString()} so'm</span>
          </div>
          <button 
            onClick={onCheckout}
            className="w-full bg-fuchsia-900 text-white py-5 rounded-full font-bold text-sm uppercase tracking-[0.3em] hover:bg-fuchsia-800 transition-all shadow-xl active:scale-95"
          >
            Rasmiylashtirishga o'tish
          </button>
        </div>
      </div>
    </div>
  );
};
