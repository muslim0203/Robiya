
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
  onTryOn: (p: Product) => void;
  onShowDetails: (p: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, onTryOn, onShowDetails }) => {
  return (
    <div 
      onClick={() => onShowDetails(product)}
      className="group relative bg-white rounded-[2rem] overflow-hidden shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_-10px_rgba(217,70,239,0.1)] transition-all duration-500 transform hover:-translate-y-2 border border-fuchsia-50/50 cursor-pointer"
    >
      <div className="aspect-[4/5] overflow-hidden bg-fuchsia-50 relative">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
        />
        
        {/* Magic Wand / AI Try on overlay button */}
        <div className="absolute inset-0 bg-fuchsia-900/0 group-hover:bg-fuchsia-900/5 transition-colors duration-500"></div>
        
        <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
          <button 
            onClick={(e) => { e.stopPropagation(); /* Favorite logic */ }}
            className="p-3 bg-white/90 backdrop-blur rounded-full shadow-lg text-fuchsia-600 hover:bg-fuchsia-600 hover:text-white transition-all transform hover:scale-110"
            title="Sevimlilarga"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
        </div>

        {/* Floating AI Action Button */}
        <button 
          onClick={(e) => { e.stopPropagation(); onTryOn(product); }}
          className="absolute bottom-4 right-4 bg-white/80 backdrop-blur text-fuchsia-800 p-3 rounded-full shadow-xl opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0 hover:bg-fuchsia-800 hover:text-white z-10"
          title="AI bilan kiyib ko'rish"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </button>
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <div className="flex-1">
            <span className="text-[10px] uppercase tracking-[0.2em] text-amber-600 font-bold mb-1 block">
              {product.category}
            </span>
            <h3 className="text-xl font-serif font-bold text-stone-800 leading-tight group-hover:text-fuchsia-800 transition-colors">
              {product.name}
            </h3>
          </div>
          <div className="flex items-center text-amber-500 bg-amber-50 px-2 py-1 rounded-full ml-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="ml-1 text-[10px] font-bold text-amber-700">{product.rating}</span>
          </div>
        </div>
        
        <p className="text-stone-500 text-xs mb-6 line-clamp-2 italic opacity-80">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between pt-2">
          <span className="text-lg font-bold text-fuchsia-900">
            {product.price.toLocaleString()} so'm
          </span>
          <div className="flex gap-2">
             <button 
                onClick={(e) => { e.stopPropagation(); onAddToCart(product); }}
                className="flex items-center gap-2 bg-fuchsia-800 text-white px-5 py-2.5 rounded-full hover:bg-fuchsia-700 transition-all shadow-md active:scale-95 text-xs font-bold uppercase tracking-wider"
              >
                Savatga
              </button>
          </div>
        </div>
      </div>
    </div>
  );
};
