
import React, { useState } from 'react';
import { Product, Order } from '../types';

interface AdminDashboardProps {
  products: Product[];
  orders: Order[];
  onAddProduct: (p: Product) => void;
  onDeleteProduct: (id: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ products, orders, onAddProduct, onDeleteProduct }) => {
  const [activeTab, setActiveTab] = useState<'stats' | 'products' | 'orders'>('stats');
  const [showAddModal, setShowAddModal] = useState(false);
  
  // Stats Calculation
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h2 className="text-4xl font-serif font-bold text-stone-900">Boshqaruv Paneli</h2>
            <span className="bg-amber-100 text-amber-700 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-widest">Admin</span>
          </div>
          <p className="text-stone-500 italic">Robiya Diadema biznesingizning umumiy holati va nazorati</p>
        </div>
        <div className="flex bg-white rounded-2xl p-1 shadow-sm border border-stone-100">
          <button 
            onClick={() => setActiveTab('stats')}
            className={`px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${activeTab === 'stats' ? 'bg-fuchsia-800 text-white shadow-lg' : 'text-stone-500 hover:bg-stone-50'}`}
          >
            Statistika
          </button>
          <button 
            onClick={() => setActiveTab('products')}
            className={`px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${activeTab === 'products' ? 'bg-fuchsia-800 text-white shadow-lg' : 'text-stone-500 hover:bg-stone-50'}`}
          >
            Mahsulotlar
          </button>
          <button 
            onClick={() => setActiveTab('orders')}
            className={`px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${activeTab === 'orders' ? 'bg-fuchsia-800 text-white shadow-lg' : 'text-stone-500 hover:bg-stone-50'}`}
          >
            Buyurtmalar
          </button>
        </div>
      </div>

      {activeTab === 'stats' && (
        <div className="animate-in fade-in duration-500 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-[2.5rem] border border-fuchsia-50 shadow-sm relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-50 rounded-full blur-3xl -mr-16 -mt-16 opacity-50 transition-opacity group-hover:opacity-100"></div>
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-600">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <span className="text-[10px] font-bold text-green-500 bg-green-50 px-2 py-1 rounded-full">+12.5%</span>
                </div>
                <p className="text-stone-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-1">Umumiy Tushum</p>
                <h3 className="text-3xl font-serif font-bold text-stone-900">{totalRevenue.toLocaleString()} so'm</h3>
              </div>
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] border border-fuchsia-50 shadow-sm relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-fuchsia-50 rounded-full blur-3xl -mr-16 -mt-16 opacity-50 transition-opacity group-hover:opacity-100"></div>
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 bg-fuchsia-50 rounded-2xl flex items-center justify-center text-fuchsia-600">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                  </div>
                  <span className="text-[10px] font-bold text-fuchsia-500 bg-fuchsia-50 px-2 py-1 rounded-full">Bugun: 3 ta</span>
                </div>
                <p className="text-stone-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-1">Buyurtmalar</p>
                <h3 className="text-3xl font-serif font-bold text-stone-900">{orders.length} ta</h3>
              </div>
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] border border-fuchsia-50 shadow-sm relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full blur-3xl -mr-16 -mt-16 opacity-50 transition-opacity group-hover:opacity-100"></div>
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 005.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <span className="text-[10px] font-bold text-blue-500 bg-blue-50 px-2 py-1 rounded-full">+48 ta</span>
                </div>
                <p className="text-stone-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-1">Faol Mijozlar</p>
                <h3 className="text-3xl font-serif font-bold text-stone-900">1,240 ta</h3>
              </div>
            </div>
          </div>

          <div className="bg-white p-10 rounded-[3rem] border border-stone-100 shadow-sm">
            <h4 className="text-xl font-serif font-bold text-stone-800 mb-8">Haftalik Sotuv Grafigi</h4>
            <div className="h-48 flex items-end justify-between gap-4 px-4">
              {[40, 70, 55, 90, 65, 80, 100].map((h, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-3">
                  <div 
                    className="w-full bg-fuchsia-100 rounded-t-xl hover:bg-fuchsia-800 transition-all duration-500 cursor-pointer"
                    style={{ height: `${h}%` }}
                  ></div>
                  <span className="text-[10px] text-stone-400 font-bold uppercase tracking-widest">{['Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sha', 'Ya'][i]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'products' && (
        <div className="animate-in fade-in duration-500">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-2xl font-serif font-bold text-stone-800">Do'kon Mahsulotlari <span className="text-stone-400 ml-2 font-sans text-sm">({products.length} ta)</span></h3>
            <button 
              onClick={() => setShowAddModal(true)}
              className="bg-stone-900 text-white px-8 py-3.5 rounded-full font-bold text-[10px] uppercase tracking-[0.2em] hover:bg-fuchsia-800 transition-all shadow-xl hover:shadow-fuchsia-500/20 flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Yangi qo'shish
            </button>
          </div>

          <div className="bg-white rounded-[2.5rem] overflow-hidden border border-stone-100 shadow-sm">
            <table className="w-full text-left">
              <thead className="bg-stone-50 border-b border-stone-100">
                <tr>
                  <th className="px-10 py-5 text-[10px] font-bold uppercase tracking-[0.2em] text-stone-400">Mahsulot</th>
                  <th className="px-10 py-5 text-[10px] font-bold uppercase tracking-[0.2em] text-stone-400">Kategoriya</th>
                  <th className="px-10 py-5 text-[10px] font-bold uppercase tracking-[0.2em] text-stone-400">Narx</th>
                  <th className="px-10 py-5 text-[10px] font-bold uppercase tracking-[0.2em] text-stone-400">Reyting</th>
                  <th className="px-10 py-5 text-[10px] font-bold uppercase tracking-[0.2em] text-stone-400 text-right">Amallar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {products.map((p) => (
                  <tr key={p.id} className="hover:bg-fuchsia-50/10 transition-colors group">
                    <td className="px-10 py-5">
                      <div className="flex items-center gap-4">
                        <img src={p.image} className="w-14 h-14 rounded-2xl object-cover shadow-sm group-hover:scale-105 transition-transform" />
                        <span className="font-bold text-stone-800 text-sm">{p.name}</span>
                      </div>
                    </td>
                    <td className="px-10 py-5 text-xs font-bold text-amber-700 uppercase tracking-widest">{p.category}</td>
                    <td className="px-10 py-5 text-sm font-bold text-fuchsia-900">{p.price.toLocaleString()} so'm</td>
                    <td className="px-10 py-5">
                      <div className="flex items-center gap-1 text-amber-500">
                        <span className="text-xs font-bold">{p.rating}</span>
                        <svg className="h-3 w-3 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      </div>
                    </td>
                    <td className="px-10 py-5 text-right">
                      <div className="flex justify-end gap-3">
                        <button className="p-2.5 bg-stone-50 rounded-xl text-stone-400 hover:text-blue-500 hover:bg-blue-50 transition-all shadow-sm">
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                        </button>
                        <button onClick={() => onDeleteProduct(p.id)} className="p-2.5 bg-stone-50 rounded-xl text-stone-400 hover:text-red-500 hover:bg-red-50 transition-all shadow-sm">
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'orders' && (
        <div className="animate-in fade-in duration-500">
          <h3 className="text-2xl font-serif font-bold text-stone-800 mb-8">Buyurtmalar Tarixi</h3>
          <div className="space-y-6">
            {orders.length > 0 ? orders.map(order => (
              <div key={order.id} className="bg-white p-8 rounded-[2.5rem] border border-stone-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6 hover:border-fuchsia-200 transition-colors">
                <div className="flex items-center gap-6 w-full md:w-auto">
                  <div className="w-16 h-16 bg-fuchsia-50 rounded-2xl flex items-center justify-center text-fuchsia-800 font-bold">
                    #{order.id.split('-')[1]}
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <span className="font-bold text-stone-900 text-lg">{order.customerName}</span>
                      <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full ${order.status === 'new' ? 'bg-blue-50 text-blue-600' : 'bg-green-50 text-green-600'}`}>
                        {order.status === 'new' ? 'Yangi' : 'Yetkazilgan'}
                      </span>
                    </div>
                    <p className="text-sm text-stone-400 font-medium">Sana: {order.date} • ID: {order.id}</p>
                  </div>
                </div>
                <div className="text-center md:text-right w-full md:w-auto">
                  <p className="text-2xl font-bold text-fuchsia-950">{order.total.toLocaleString()} so'm</p>
                  <p className="text-xs text-stone-400 font-bold uppercase tracking-widest mt-1">{order.items.length || 0} ta mahsulot</p>
                </div>
                <div className="w-full md:w-auto">
                  <button className="w-full md:w-auto px-6 py-2.5 bg-stone-900 text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-fuchsia-800 transition-all">
                    Batafsil
                  </button>
                </div>
              </div>
            )) : (
              <div className="py-24 text-center bg-white rounded-[3rem] border border-dashed border-stone-200">
                <div className="w-20 h-20 bg-stone-50 rounded-full flex items-center justify-center mx-auto mb-6 text-stone-200">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <p className="text-stone-400 italic">Buyurtmalar hali mavjud emas.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Basic Mock Add Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-[110] bg-stone-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-[3rem] p-12 max-w-lg w-full shadow-2xl animate-in zoom-in duration-300">
            <h3 className="text-3xl font-serif font-bold text-stone-900 mb-8">Yangi mahsulot</h3>
            <div className="space-y-5">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-stone-400 uppercase tracking-widest ml-1">Nomi</label>
                <input type="text" placeholder="Masalan: Kumush toj" className="w-full p-4 bg-stone-50 rounded-2xl border border-stone-200 focus:ring-2 focus:ring-fuchsia-300 outline-none text-sm" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-stone-400 uppercase tracking-widest ml-1">Narxi (so'm)</label>
                <input type="number" placeholder="250000" className="w-full p-4 bg-stone-50 rounded-2xl border border-stone-200 focus:ring-2 focus:ring-fuchsia-300 outline-none text-sm" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-stone-400 uppercase tracking-widest ml-1">Kategoriya</label>
                <select className="w-full p-4 bg-stone-50 rounded-2xl border border-stone-200 focus:ring-2 focus:ring-fuchsia-300 outline-none text-sm appearance-none cursor-pointer">
                  <option value="diadema">Diademalar</option>
                  <option value="zakolka">Zakolkalar</option>
                  <option value="tognogich">To'g'nog'ichlar</option>
                  <option value="romol">Ro'mol aksessuarlari</option>
                </select>
              </div>
            </div>
            <div className="flex gap-4 mt-10">
              <button onClick={() => setShowAddModal(false)} className="flex-1 py-4 rounded-full border border-stone-100 text-stone-500 font-bold text-[10px] uppercase tracking-[0.2em] hover:bg-stone-50 transition-all">Bekor qilish</button>
              <button onClick={() => setShowAddModal(false)} className="flex-1 py-4 bg-fuchsia-800 text-white rounded-full font-bold text-[10px] uppercase tracking-[0.2em] hover:bg-fuchsia-700 shadow-xl transition-all">Qo'shish</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
