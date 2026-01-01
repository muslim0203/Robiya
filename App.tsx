
import React, { useState, useMemo } from 'react';
import { View, Product, CartItem, Order } from './types';
import { PRODUCTS, CATEGORIES } from './constants';
import { Header } from './components/Header';
import { ProductCard } from './components/ProductCard';
import { Cart } from './components/Cart';
import { AIAssistant } from './components/AIAssistant';
import { TryOnModal } from './components/TryOnModal';
import { AdminDashboard } from './components/AdminDashboard';
import { ProductDetailsModal } from './components/ProductDetailsModal';
import { InfoPages } from './components/InfoPages';

const App: React.FC = () => {
  const [view, setView] = useState<View>('home');
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([
    {
      id: 'RD-9021',
      customerName: 'Guli Karimova',
      items: [],
      total: 350000,
      status: 'new',
      date: '24 May, 2024'
    },
    {
      id: 'RD-9022',
      customerName: 'Zaynab Aliyeva',
      items: [],
      total: 125000,
      status: 'processing',
      date: '23 May, 2024'
    },
    {
      id: 'RD-9023',
      customerName: 'Shahnoza Mirzaeva',
      items: [],
      total: 65000,
      status: 'delivered',
      date: '20 May, 2024'
    }
  ]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTryOnProduct, setSelectedTryOnProduct] = useState<Product | null>(null);
  const [selectedDetailsProduct, setSelectedDetailsProduct] = useState<Product | null>(null);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const deleteProduct = (id: string) => {
    if (confirm('Rostdan ham ushbu mahsulotni o\'chirmoqchimisiz?')) {
      setProducts(prev => prev.filter(p => p.id !== id));
    }
  };

  const handleCheckout = () => {
    const newOrder: Order = {
      id: `RD-${Math.floor(Math.random() * 9000) + 1000}`,
      customerName: 'Mijoz',
      items: [...cart],
      total: cart.reduce((sum, i) => sum + i.price * i.quantity, 0),
      status: 'new',
      date: new Date().toLocaleDateString('uz-UZ', { day: 'numeric', month: 'short', year: 'numeric' })
    };
    setOrders([newOrder, ...orders]);
    setCart([]);
    alert('Buyurtmangiz muvaffaqiyatli qabul qilindi!');
    setView('home');
  };

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const categoryMatch = activeCategory === 'all' || p.category === activeCategory;
      const searchMatch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
      return categoryMatch && searchMatch;
    });
  }, [products, activeCategory, searchQuery]);

  const cartTotalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navigateTo = (newView: View) => {
    setView(newView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-fuchsia-100 selection:text-fuchsia-900">
      <Header 
        currentView={view} 
        setView={navigateTo} 
        cartCount={cartTotalItems} 
      />

      <main className="flex-grow">
        {view === 'home' && (
          <div>
            {/* Hero Section */}
            <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 z-0">
                <img 
                  src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=1920&h=1080&auto=format&fit=crop" 
                  alt="Elegant Hair Accessory" 
                  className="w-full h-full object-cover scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-fuchsia-950/60 via-fuchsia-900/20 to-transparent"></div>
              </div>
              
              <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
                <div className="max-w-3xl bg-white/40 backdrop-blur-md p-10 md:p-14 rounded-[4rem] border border-white/40 shadow-2xl animate-in fade-in slide-in-from-bottom-10 duration-1000">
                  <span className="inline-block text-amber-700 font-bold tracking-[0.4em] uppercase text-xs mb-6">
                    Qirollik ko'rki har bir ayolga
                  </span>
                  <h1 className="text-5xl sm:text-7xl font-serif font-bold text-fuchsia-950 mb-8 leading-tight">
                    Go'zalligingizni <br /> <span className="italic text-amber-700">Robiya</span> bilan <br />mukammallang
                  </h1>
                  <p className="text-lg text-stone-800 mb-10 max-w-md font-medium leading-relaxed opacity-90">
                    Eksklyuziv diademalar va nafis soch aksessuarlari - hayotingizdagi eng unutilmas lahzalar uchun.
                  </p>
                  <div className="flex flex-wrap gap-5">
                    <button 
                      onClick={() => navigateTo('shop')}
                      className="px-10 py-4 bg-fuchsia-800 text-white font-bold rounded-full hover:bg-fuchsia-700 transition-all shadow-xl hover:shadow-fuchsia-500/30 active:scale-95 uppercase tracking-widest text-xs"
                    >
                      To'plamlarni ko'rish
                    </button>
                    <button 
                      onClick={() => navigateTo('ai-assistant')}
                      className="px-10 py-4 bg-white text-fuchsia-800 border border-fuchsia-100 font-bold rounded-full hover:bg-fuchsia-50 transition-all shadow-lg active:scale-95 uppercase tracking-widest text-xs"
                    >
                      AI Stilist
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Quote Section */}
            <section className="py-32 bg-white flex flex-col items-center justify-center text-center px-4 relative overflow-hidden">
               <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent to-amber-200"></div>
               <div className="max-w-3xl relative z-10">
                  <span className="text-7xl text-fuchsia-50 font-serif leading-none mb-[-30px] block opacity-50">"</span>
                  <h2 className="text-2xl md:text-3xl font-serif italic text-stone-800 mb-8 leading-relaxed">
                    Aksessuar - bu ayolning xarakteri, nozikligi va uning o'ziga bo'lgan e'tiborini ifodalovchi eng kichik, ammo eng kuchli detaldir.
                  </h2>
                  <div className="w-16 h-px bg-amber-500 mx-auto mb-6"></div>
                  <p className="text-amber-700 font-bold tracking-[0.3em] uppercase text-[10px]">ROBIYA DIADEMA • SINCE 2024</p>
               </div>
            </section>

            {/* Featured Grid */}
            <section className="py-24 max-w-7xl mx-auto px-4 bg-stone-50/50 rounded-[5rem]">
              <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-4">
                <div className="text-center md:text-left">
                  <span className="text-amber-600 font-bold tracking-widest text-[10px] uppercase mb-2 block">Premium</span>
                  <h2 className="text-4xl font-serif font-bold text-stone-900 mb-2">Eksklyuziv Tanlovlar</h2>
                  <p className="text-stone-500 italic">Bizning eng sevimli va mashhur mahsulotlarimiz</p>
                </div>
                <button 
                  onClick={() => navigateTo('shop')}
                  className="px-8 py-3 rounded-full border border-fuchsia-100 text-fuchsia-700 font-bold hover:bg-fuchsia-50 transition-all flex items-center gap-2 group text-[10px] uppercase tracking-widest"
                >
                  Hammasini ko'rish
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
                {products.slice(0, 3).map(product => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    onAddToCart={addToCart} 
                    onTryOn={setSelectedTryOnProduct}
                    onShowDetails={setSelectedDetailsProduct}
                  />
                ))}
              </div>
            </section>
          </div>
        )}

        {view === 'shop' && (
          <div className="max-w-7xl mx-auto px-4 py-20 animate-in fade-in duration-700">
            <div className="mb-20 text-center">
              <span className="text-amber-600 font-bold tracking-[0.4em] uppercase text-[10px] mb-4 block">Bizning Dunyomiz</span>
              <h2 className="text-5xl font-serif font-bold text-stone-900 mb-6">Mahsulotlar Katalogi</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-transparent via-fuchsia-200 to-transparent mx-auto"></div>
            </div>

            {/* Filters and Search */}
            <div className="flex flex-col lg:flex-row justify-between items-center gap-10 mb-20 bg-white/50 backdrop-blur-sm p-6 rounded-[3rem] border border-fuchsia-50 shadow-sm">
              <div className="flex flex-wrap justify-center gap-3">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.slug)}
                    className={`px-7 py-3 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] transition-all ${
                      activeCategory === cat.slug 
                        ? 'bg-fuchsia-800 text-white shadow-xl shadow-fuchsia-800/20' 
                        : 'bg-white text-stone-500 hover:bg-fuchsia-50 border border-fuchsia-50'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
              <div className="relative w-full max-w-md">
                <input 
                  type="text" 
                  placeholder="Sevimli mahsulotingizni qidiring..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-14 pr-8 py-4.5 bg-white rounded-full border border-fuchsia-50 shadow-sm focus:ring-4 focus:ring-fuchsia-50 outline-none transition-all placeholder:italic text-sm"
                />
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute left-5 top-1/2 -translate-y-1/2 text-fuchsia-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>

            {/* Product Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12">
                {filteredProducts.map(product => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    onAddToCart={addToCart} 
                    onTryOn={setSelectedTryOnProduct}
                    onShowDetails={setSelectedDetailsProduct}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-40 bg-white rounded-[4rem] border border-dashed border-fuchsia-100">
                <div className="w-20 h-20 bg-fuchsia-50 rounded-full flex items-center justify-center mx-auto mb-6 text-fuchsia-200">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <p className="text-stone-400 text-lg italic">Afsuski, qidiruvingiz bo'yicha hech narsa topilmadi...</p>
                <button onClick={() => {setActiveCategory('all'); setSearchQuery('');}} className="mt-6 text-fuchsia-800 font-bold text-xs uppercase tracking-widest underline decoration-fuchsia-200 underline-offset-4">Barchasini ko'rish</button>
              </div>
            )}
          </div>
        )}

        {view === 'cart' && (
          <div className="animate-in fade-in duration-700">
            <Cart 
              items={cart} 
              onUpdateQuantity={updateQuantity} 
              onRemove={removeFromCart} 
              onCheckout={handleCheckout} 
            />
          </div>
        )}

        {view === 'ai-assistant' && <div className="animate-in fade-in duration-700"><AIAssistant /></div>}
        
        {view === 'admin' && (
          <AdminDashboard 
            products={products} 
            orders={orders} 
            onAddProduct={(p) => setProducts([...products, p])}
            onDeleteProduct={deleteProduct}
          />
        )}

        {['delivery', 'payment', 'refund', 'about'].includes(view) && (
          <InfoPages type={view} />
        )}
      </main>

      {/* Modals */}
      {selectedTryOnProduct && (
        <TryOnModal 
          product={selectedTryOnProduct} 
          onClose={() => setSelectedTryOnProduct(null)} 
        />
      )}

      {selectedDetailsProduct && (
        <ProductDetailsModal
          product={selectedDetailsProduct}
          onClose={() => setSelectedDetailsProduct(null)}
          onAddToCart={(p) => { addToCart(p); setSelectedDetailsProduct(null); }}
          onTryOn={(p) => { setSelectedTryOnProduct(p); setSelectedDetailsProduct(null); }}
        />
      )}

      {/* Footer */}
      <footer className="bg-fuchsia-950 text-fuchsia-200/60 py-24 mt-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-20 mb-20">
            <div className="col-span-1 md:col-span-1">
              <div className="flex flex-col mb-8">
                <h2 className="text-3xl font-bold tracking-tight text-white leading-none">ROBIYA</h2>
                <span className="text-[10px] font-light text-amber-500 tracking-[0.4em] uppercase">DIADEMA</span>
              </div>
              <p className="text-sm leading-relaxed mb-8 italic opacity-80">
                Sifat, nafosat va o'zbek ayollarining go'zalligini tarannum etuvchi eksklyuziv brend.
              </p>
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-fuchsia-600 transition-all cursor-pointer text-white">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-white font-bold mb-10 uppercase tracking-[0.3em] text-[10px]">Navigatsiya</h3>
              <ul className="space-y-5 text-sm font-medium">
                <li><button onClick={() => navigateTo('shop')} className="hover:text-amber-500 transition-colors">Katalog</button></li>
                <li><button onClick={() => navigateTo('ai-assistant')} className="hover:text-amber-500 transition-colors">AI Stilist</button></li>
                <li><button onClick={() => navigateTo('cart')} className="hover:text-amber-500 transition-colors">Savat</button></li>
                <li><button onClick={() => navigateTo('admin')} className="text-amber-500/30 hover:text-amber-500 transition-colors">Boshqaruv</button></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold mb-10 uppercase tracking-[0.3em] text-[10px]">Ma'lumotlar</h3>
              <ul className="space-y-5 text-sm font-medium">
                <li><button onClick={() => navigateTo('delivery')} className="hover:text-amber-500 transition-colors">Yetkazib berish</button></li>
                <li><button onClick={() => navigateTo('payment')} className="hover:text-amber-500 transition-colors">To'lov usullari</button></li>
                <li><button onClick={() => navigateTo('refund')} className="hover:text-amber-500 transition-colors">Qaytarish siyosati</button></li>
                <li><button onClick={() => navigateTo('about')} className="hover:text-amber-500 transition-colors">Biz haqimizda</button></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold mb-10 uppercase tracking-[0.3em] text-[10px]">Xabardor Bo'ling</h3>
              <p className="text-sm mb-8 leading-relaxed opacity-70">Yangi to'plamlar va aksiyalar haqida birinchilardan bo'lib biling.</p>
              <div className="flex gap-2 p-2 bg-white/5 rounded-full border border-white/10">
                <input 
                  type="email" 
                  placeholder="Emailingiz" 
                  className="bg-transparent border-none rounded-full px-5 py-2 text-xs w-full focus:ring-0 outline-none text-white placeholder:text-fuchsia-200/20"
                />
                <button 
                  onClick={() => alert('Emailingiz ro\'yxatga olindi! Rahmat.')}
                  className="bg-amber-600 text-white px-7 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-amber-500 transition-all shadow-lg"
                >
                  OK
                </button>
              </div>
            </div>
          </div>
          
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-widest text-fuchsia-200/20">
            <p>&copy; 2024 Robiya Diadema. Tashrifingizdan mamnunmiz.</p>
            <div className="flex gap-10">
              <button onClick={() => navigateTo('refund')} className="hover:text-amber-500 transition-colors">Maxfiylik</button>
              <button onClick={() => navigateTo('about')} className="hover:text-amber-500 transition-colors">Shartlar</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
