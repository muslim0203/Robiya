
import React from 'react';
import { Product } from '../types';

interface ProductDetailsModalProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (p: Product) => void;
  onTryOn: (p: Product) => void;
}

export const ProductDetailsModal: React.FC<ProductDetailsModalProps> = ({ product, onClose, onAddToCart, onTryOn }) => {
  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center px-4 py-6 bg-stone-900/70 backdrop-blur-md">
      <div className="bg-white w-full max-w-4xl rounded-[3rem] shadow-2xl overflow-hidden relative animate-in fade-in zoom-in duration-300 max-h-[90vh] flex flex-col md:flex-row">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-3 bg-white/80 backdrop-blur-sm rounded-full text-stone-500 hover:text-stone-900 transition-all z-20 shadow-lg border border-stone-100"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Product Image Section */}
        <div className="w-full md:w-1/2 h-64 md:h-auto relative bg-fuchsia-50">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-fuchsia-900/20 to-transparent"></div>
          <div className="absolute bottom-6 left-6 flex gap-2">
             <span className="bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest text-fuchsia-800 shadow-sm border border-fuchsia-100">
               {product.category}
             </span>
             <span className="bg-amber-500 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest text-white shadow-sm">
               {product.rating} ★
             </span>
          </div>
        </div>

        {/* Details Section */}
        <div className="w-full md:w-1/2 p-8 md:p-12 overflow-y-auto bg-white custom-scrollbar">
          <div className="mb-8">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-3 leading-tight">{product.name}</h2>
            <p className="text-2xl font-bold text-fuchsia-900 mb-4">{product.price.toLocaleString()} so'm</p>
            <p className="text-stone-500 italic text-sm leading-relaxed">{product.description}</p>
          </div>

          {/* Characteristics Grid */}
          <div className="grid grid-cols-2 gap-6 mb-10">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-amber-700 uppercase tracking-widest block">Material</span>
              <p className="text-sm text-stone-700 font-medium">{product.material || 'Noma\'lum'}</p>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-amber-700 uppercase tracking-widest block">O'lchami</span>
              <p className="text-sm text-stone-700 font-medium">{product.dimensions || 'Universal'}</p>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-amber-700 uppercase tracking-widest block">Sifati</span>
              <p className="text-sm text-stone-700 font-medium">{product.quality || 'Premium'}</p>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-amber-700 uppercase tracking-widest block">Ranglar</span>
              <div className="flex gap-1.5 mt-1">
                {product.colors?.map(color => (
                  <span key={color} className="text-[10px] bg-stone-100 px-2 py-0.5 rounded-md text-stone-600 font-bold">{color}</span>
                )) || <span className="text-sm text-stone-700 font-medium">Asosiy rang</span>}
              </div>
            </div>
          </div>

          {/* Usage Guide */}
          <div className="bg-fuchsia-50/50 rounded-2xl p-6 mb-10 border border-fuchsia-100">
            <h4 className="text-[10px] font-bold text-fuchsia-900 uppercase tracking-widest mb-3 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Foydalanish qo'llanmasi
            </h4>
            <p className="text-xs text-stone-600 leading-relaxed italic">
              {product.usageGuide || 'Maxsus parvarish talab etilmaydi.'}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={() => onAddToCart(product)}
              className="flex-1 bg-fuchsia-900 text-white py-4 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-fuchsia-800 transition-all shadow-xl shadow-fuchsia-900/10"
            >
              Savatga qo'shish
            </button>
            <button 
              onClick={() => onTryOn(product)}
              className="flex-1 border-2 border-fuchsia-100 text-fuchsia-900 py-4 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-fuchsia-50 transition-all flex items-center justify-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              AI Kiyib ko'rish
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
