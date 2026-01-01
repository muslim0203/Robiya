
import React, { useState } from 'react';
import { getFashionAdvice } from '../services/geminiService';

export const AIAssistant: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [hairType, setHairType] = useState('long');
  const [occasion, setOccasion] = useState('daily');
  const [loading, setLoading] = useState(false);
  const [advice, setAdvice] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    
    setLoading(true);
    const response = await getFashionAdvice(prompt, hairType, occasion);
    setAdvice(response || null);
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="bg-white rounded-[3rem] p-10 md:p-16 shadow-[0_30px_60px_-12px_rgba(217,70,239,0.1)] border border-fuchsia-50 relative overflow-hidden">
        {/* Aesthetic background details */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-fuchsia-50/50 rounded-full blur-3xl -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-amber-50/50 rounded-full blur-3xl -ml-24 -mb-24"></div>

        <div className="relative z-10">
          <div className="text-center mb-12">
             <div className="inline-flex items-center justify-center w-20 h-20 bg-fuchsia-100 rounded-full text-fuchsia-800 mb-6 shadow-inner">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
             </div>
             <h2 className="text-4xl font-serif font-bold text-stone-900 mb-4">Shaxsiy AI Stilist</h2>
             <p className="text-stone-500 italic max-w-md mx-auto">Sizning obrazingiz uchun eng mukammal aksessuarlarni birga tanlaymiz.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-amber-700 uppercase tracking-widest ml-1">Sochingiz turi</label>
                <select 
                  value={hairType}
                  onChange={(e) => setHairType(e.target.value)}
                  className="w-full p-4 bg-fuchsia-50/30 rounded-2xl border border-fuchsia-100 focus:ring-2 focus:ring-fuchsia-200 outline-none transition-all appearance-none cursor-pointer font-medium"
                >
                  <option value="long">Uzun va silliq</option>
                  <option value="short">Kalta va zamonaviy</option>
                  <option value="curly">Jingalak va hajmli</option>
                  <option value="straight">Tekis va jilvakor</option>
                  <option value="thick">Qalin va qiyin yig'iladigan</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-amber-700 uppercase tracking-widest ml-1">Tadbir</label>
                <select 
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  className="w-full p-4 bg-fuchsia-50/30 rounded-2xl border border-fuchsia-100 focus:ring-2 focus:ring-fuchsia-200 outline-none transition-all appearance-none cursor-pointer font-medium"
                >
                  <option value="wedding">To'y marosimi</option>
                  <option value="daily">Kundalik nafosat</option>
                  <option value="office">Ishchi uchrashuv</option>
                  <option value="party">Tungi bazm</option>
                  <option value="romantic">Romantik uchrashuv</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-amber-700 uppercase tracking-widest ml-1">Istaklaringiz</label>
              <textarea 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Masalan: Bugun ochiq binafsha rangli ko'ylak kiyyapman, sochimni yig'ishni rejalashtirganman..."
                className="w-full p-6 bg-fuchsia-50/30 rounded-3xl border border-fuchsia-100 h-40 focus:ring-2 focus:ring-fuchsia-200 outline-none transition-all resize-none placeholder:italic"
              />
            </div>

            <button 
              type="submit"
              disabled={loading}
              className={`w-full py-5 rounded-full font-bold text-sm uppercase tracking-[0.2em] text-white shadow-xl transition-all flex items-center justify-center gap-3 ${loading ? 'bg-stone-300 cursor-not-allowed' : 'bg-fuchsia-800 hover:bg-fuchsia-700 active:scale-[0.98]'}`}
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Maslahat tayyorlanmoqda...
                </>
              ) : 'Maslahat olish'}
            </button>
          </form>
        </div>
      </div>

      {advice && (
        <div className="mt-16 bg-white rounded-[3rem] p-10 md:p-16 border border-fuchsia-100 shadow-sm animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-10 h-10 bg-amber-50 rounded-full flex items-center justify-center text-amber-600">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
               </svg>
            </div>
            <h3 className="text-2xl font-serif font-bold text-stone-900">Robiya Diadema Stilist Tavsiyasi</h3>
          </div>
          <div className="prose prose-fuchsia max-w-none text-stone-600 leading-[1.8] text-lg italic whitespace-pre-wrap">
            {advice}
          </div>
          <div className="mt-12 pt-8 border-t border-fuchsia-50 flex justify-center">
            <button 
              onClick={() => { setAdvice(null); setPrompt(''); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="text-xs font-bold text-fuchsia-800 uppercase tracking-widest hover:text-amber-700 transition-colors underline"
            >
              Yangi obraz yaratish
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
