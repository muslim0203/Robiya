
import React from 'react';
import { View } from '../types';

interface InfoPagesProps {
  type: View;
}

export const InfoPages: React.FC<InfoPagesProps> = ({ type }) => {
  const content = {
    delivery: {
      title: "Yetkazib berish xizmati",
      subtitle: "Sizning nafis tanlovingizni xavfsiz va tezkor yetkazamiz",
      sections: [
        {
          title: "Toshkent shahri bo'ylab",
          text: "Express yetkazib berish xizmati 2 tadan 4 soatgacha amalga oshiriladi. Narxi: 25,000 so'm. 500,000 so'mdan yuqori xaridlar uchun bepul."
        },
        {
          title: "Viloyatlar bo'ylab",
          text: "O'zbekistonning barcha viloyatlariga BTS yoki Fargo xizmatlari orqali 24-48 soat ichida yetkaziladi. Narxi: 35,000 so'm."
        },
        {
          title: "Qadoqlash",
          text: "Har bir aksessuar maxsus brendlashtirilgan, mustahkam va chiroyli qutilarga qadoqlanadi, bu esa mahsulotning shikastlanmasligini kafolatlaydi."
        }
      ]
    },
    payment: {
      title: "To'lov usullari",
      subtitle: "Xaridlar uchun qulay va xavfsiz to'lov tizimlari",
      sections: [
        {
          title: "Onlayn to'lovlar",
          text: "Click, Payme va Uzum Bank ilovalari orqali masofadan turib to'lovni amalga oshirishingiz mumkin."
        },
        {
          title: "Naqd pul orqali",
          text: "Kuryer mahsulotni yetkazib bergan vaqtda naqd pul ko'rinishida to'lov qilish imkoniyati mavjud (faqat Toshkent shahrida)."
        },
        {
          title: "Bank kartalari",
          text: "Terminal orqali barcha turdagi UzCard va Humo kartalaridan to'lov qabul qilinadi."
        }
      ]
    },
    refund: {
      title: "Qaytarish siyosati",
      subtitle: "Mijozlarimizning mamnuniyati biz uchun birinchi o'rinda",
      sections: [
        {
          title: "Qaytarish shartlari",
          text: "Soch aksessuarlari gigiyenik mahsulotlar turiga kirganligi sababli, faqat zavod nuqsoni (brak) aniqlangan holatda 24 soat ichida almashtirib beriladi."
        },
        {
          title: "Sifat nazorati",
          text: "Har bir buyurtma yuborilishidan oldin 3 bosqichli sifat nazoratidan o'tkaziladi."
        },
        {
          title: "Murojaat uchun",
          text: "Agar mahsulotda muammo aniqlansa, darhol adminimizga suratlarini yuboring. Biz masalani 1 soat ichida hal qilamiz."
        }
      ]
    },
    about: {
      title: "Robiya Diadema haqida",
      subtitle: "Nafosat va qirollik ko'rki maskani",
      sections: [
        {
          title: "Bizning tariximiz",
          text: "Robiya Diadema 2024-yilda har bir ayol o'zini malikalardek his qilishi kerak degan ezgu niyat bilan tashkil etilgan."
        },
        {
          title: "Bizning mahsulotlar",
          text: "Biz faqat yuqori sifatli materiallardan foydalanamiz: Swarovski kristallari, tabiiy ipak va zanglamas metallar."
        },
        {
          title: "Maqsadimiz",
          text: "O'zbekiston bozorida ayollar soch aksessuarlari bo'yicha eng ishonchli va nafis brendga aylanish."
        }
      ]
    }
  };

  const activeContent = content[type as keyof typeof content] || content.about;

  return (
    <div className="max-w-4xl mx-auto px-4 py-20 animate-in fade-in duration-700">
      <div className="text-center mb-16">
        <h2 className="text-5xl font-serif font-bold text-stone-900 mb-4">{activeContent.title}</h2>
        <p className="text-amber-700 italic text-lg font-medium">{activeContent.subtitle}</p>
        <div className="w-24 h-px bg-fuchsia-200 mx-auto mt-8"></div>
      </div>

      <div className="space-y-12">
        {activeContent.sections.map((section, idx) => (
          <div key={idx} className="bg-white p-10 rounded-[3rem] border border-fuchsia-50 shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-xl font-serif font-bold text-fuchsia-900 mb-4 flex items-center gap-3">
              <span className="w-8 h-8 bg-fuchsia-50 rounded-full flex items-center justify-center text-xs font-bold text-fuchsia-400">{idx + 1}</span>
              {section.title}
            </h3>
            <p className="text-stone-600 leading-relaxed text-lg italic pl-11">
              {section.text}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-20 text-center">
        <p className="text-stone-400 text-sm mb-6">Savollaringiz bormi? Biz bilan bog'laning:</p>
        <div className="flex justify-center gap-6">
          <a href="tel:+998901234567" className="px-8 py-3 bg-stone-900 text-white rounded-full font-bold text-xs uppercase tracking-widest hover:bg-fuchsia-800 transition-all">Qo'ng'iroq qilish</a>
          <a href="https://t.me/robiyadiadema" className="px-8 py-3 border border-fuchsia-100 text-fuchsia-800 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-fuchsia-50 transition-all">Telegram orqali</a>
        </div>
      </div>
    </div>
  );
};
