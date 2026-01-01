
import React, { useState } from 'react';
import { View } from '../types';

interface HeaderProps {
  currentView: View;
  setView: (view: View) => void;
  cartCount: number;
}

export const Header: React.FC<HeaderProps> = ({ currentView, setView, cartCount }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-fuchsia-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div 
            className="flex-shrink-0 flex items-center cursor-pointer group" 
            onClick={() => setView('home')}
          >
            <div className="flex flex-col">
              <h1 className="text-2xl font-bold tracking-tight text-fuchsia-800 leading-none group-hover:text-fuchsia-600 transition-colors">
                ROBIYA
              </h1>
              <span className="text-[10px] font-light text-amber-600 tracking-[0.3em] uppercase">DIADEMA</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-10 items-center">
            <button 
              onClick={() => setView('home')}
              className={`${currentView === 'home' ? 'text-fuchsia-700 font-semibold' : 'text-stone-500'} hover:text-fuchsia-600 transition-colors text-sm uppercase tracking-wide`}
            >
              Asosiy
            </button>
            <button 
              onClick={() => setView('shop')}
              className={`${currentView === 'shop' ? 'text-fuchsia-700 font-semibold' : 'text-stone-500'} hover:text-fuchsia-600 transition-colors text-sm uppercase tracking-wide`}
            >
              Katalog
            </button>
            <button 
              onClick={() => setView('ai-assistant')}
              className={`${currentView === 'ai-assistant' ? 'text-fuchsia-700 font-semibold' : 'text-stone-500'} hover:text-fuchsia-600 flex items-center gap-1 transition-colors text-sm uppercase tracking-wide`}
            >
              <span className="bg-amber-100 text-amber-700 px-2 py-0.5 rounded-md text-[10px] font-bold mr-1">AI</span>
              Stilist
            </button>
          </nav>

          {/* Cart & Mobile Toggle */}
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setView('cart')}
              className="relative p-2 text-stone-600 hover:text-fuchsia-600 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-fuchsia-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center shadow-sm">
                  {cartCount}
                </span>
              )}
            </button>
            <button 
              className="md:hidden p-2 text-stone-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-fuchsia-50 py-6 px-6 space-y-4 shadow-xl animate-in slide-in-from-top duration-300">
          <button onClick={() => { setView('home'); setIsMenuOpen(false); }} className="block w-full text-left text-stone-600 font-medium py-2">Asosiy</button>
          <button onClick={() => { setView('shop'); setIsMenuOpen(false); }} className="block w-full text-left text-stone-600 font-medium py-2">Katalog</button>
          <button onClick={() => { setView('ai-assistant'); setIsMenuOpen(false); }} className="block w-full text-left text-fuchsia-700 font-bold py-2">AI Stilist</button>
          <button onClick={() => { setView('cart'); setIsMenuOpen(false); }} className="block w-full text-left text-stone-600 font-medium py-2">Savat ({cartCount})</button>
        </div>
      )}
    </header>
  );
};
