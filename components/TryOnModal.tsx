
import React, { useState, useRef } from 'react';
import { Product } from '../types';
import { tryOnProductAI } from '../services/geminiService';

interface TryOnModalProps {
  product: Product;
  onClose: () => void;
}

export const TryOnModal: React.FC<TryOnModalProps> = ({ product, onClose }) => {
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>('');
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setMimeType(file.type);
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedFile(reader.result as string);
        setResultImage(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleTryOn = async () => {
    if (!selectedFile) return;
    setLoading(true);
    setError(null);
    try {
      const result = await tryOnProductAI(selectedFile, mimeType, product.name, product.description);
      if (result) {
        setResultImage(result);
      } else {
        setError("AI rasm yaratishda xatolikka yo'l qo'ydi. Iltimos, boshqa rasm bilan urinib ko'ring.");
      }
    } catch (err) {
      setError("Kechirasiz, tizimda xatolik yuz berdi. Rasm o'lchami juda katta bo'lishi mumkin.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 py-6 bg-stone-900/60 backdrop-blur-sm">
      <div className="bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden relative animate-in fade-in zoom-in duration-300">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 bg-stone-100 rounded-full text-stone-500 hover:text-stone-900 transition-colors z-10"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="flex flex-col md:flex-row h-full">
          {/* Left Side: Product Info */}
          <div className="w-full md:w-1/3 bg-fuchsia-50 p-8 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-fuchsia-100">
            <div className="w-24 h-24 rounded-2xl overflow-hidden shadow-md mb-4">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            </div>
            <h3 className="font-serif font-bold text-fuchsia-900 text-center text-lg leading-tight">{product.name}</h3>
            <p className="text-[10px] text-amber-700 font-bold uppercase tracking-widest mt-2">AI Try-On</p>
          </div>

          {/* Right Side: Interaction */}
          <div className="w-full md:w-2/3 p-8 md:p-12">
            {!resultImage ? (
              <div className="flex flex-col items-center">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-serif font-bold text-stone-800 mb-2">Rasmingizni yuklang</h2>
                  <p className="text-stone-500 text-sm italic">Sochlaringiz aniq ko'ringan rasmni tanlang</p>
                </div>

                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className={`w-full aspect-video rounded-3xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all ${selectedFile ? 'border-fuchsia-300 bg-fuchsia-50/30' : 'border-stone-200 hover:border-fuchsia-300 hover:bg-fuchsia-50/20'}`}
                >
                  {selectedFile ? (
                    <img src={selectedFile} alt="Preview" className="w-full h-full object-contain p-2 rounded-3xl" />
                  ) : (
                    <div className="text-center p-6">
                      <div className="w-12 h-12 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-4 text-stone-400">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <p className="text-stone-500 text-sm font-medium">Rasm tanlash uchun bosing</p>
                    </div>
                  )}
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={handleFileChange} 
                    accept="image/*" 
                    className="hidden" 
                  />
                </div>

                {error && <p className="mt-4 text-red-500 text-xs text-center font-medium">{error}</p>}

                <button 
                  onClick={handleTryOn}
                  disabled={!selectedFile || loading}
                  className={`mt-8 w-full py-4 rounded-full font-bold text-sm uppercase tracking-widest text-white transition-all flex items-center justify-center gap-3 ${loading || !selectedFile ? 'bg-stone-200 cursor-not-allowed' : 'bg-fuchsia-800 hover:bg-fuchsia-700 shadow-xl'}`}
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      AI kiyib ko'rsatmoqda...
                    </>
                  ) : 'Kiyib ko\'rish'}
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-serif font-bold text-stone-800 mb-2">Mana natija!</h2>
                  <p className="text-stone-500 text-sm italic">Sizga juda yarashdi!</p>
                </div>
                
                <div className="w-full aspect-square md:aspect-video rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                  <img src={resultImage} alt="Result" className="w-full h-full object-cover" />
                </div>

                <div className="flex gap-4 w-full mt-8">
                  <button 
                    onClick={() => setResultImage(null)}
                    className="flex-1 py-4 rounded-full border border-fuchsia-100 text-fuchsia-800 font-bold text-xs uppercase tracking-widest hover:bg-fuchsia-50 transition-all"
                  >
                    Boshqa rasm
                  </button>
                  <button 
                    onClick={onClose}
                    className="flex-1 py-4 bg-fuchsia-800 text-white rounded-full font-bold text-xs uppercase tracking-widest hover:bg-fuchsia-700 shadow-lg transition-all"
                  >
                    Yopish
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
