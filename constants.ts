
import { Product, Category } from './types';

export const CATEGORIES: Category[] = [
  { id: '1', name: 'Barchasi', slug: 'all' },
  { id: '2', name: 'Diademalar', slug: 'diadema' },
  { id: '3', name: 'Zakolkalar', slug: 'zakolka' },
  { id: '4', name: 'To\'g\'nog\'ichlar', slug: 'tognogich' },
  { id: '5', name: 'Ro\'mol uchun aksessuarlar', slug: 'romol' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Qirollik Kristal Diademasi',
    description: 'Kelinlar va maxsus kechalar uchun haqiqiy malikalardek ko\'rinish beruvchi zirkon toshli kristall diadem.',
    price: 350000,
    category: 'diadema',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=800&h=800&auto=format&fit=crop',
    rating: 5.0,
    material: 'Zirkon kristallari, tibbiy po\'lat qotishmasi',
    dimensions: '15cm x 6cm',
    colors: ['Kumushrang', 'Oltinrang'],
    quality: 'A+++ Premium Eksport',
    usageGuide: 'Soch turmagining yuqori qismiga maxsus ilgaklar yordamida mahkamlanadi. Namlikdan saqlang.'
  },
  {
    id: 'p2',
    name: 'Marvaridli "Elegant" Zakolka',
    description: 'Sochni yon tomondan nafis yig\'ib turuvchi, haqiqiy dengiz marvaridlaridan ishlangan zakolka.',
    price: 65000,
    category: 'zakolka',
    image: 'https://images.unsplash.com/photo-1601053153549-354a7c037803?q=80&w=800&h=800&auto=format&fit=crop',
    rating: 4.8,
    material: 'Tabiiy marvarid, po\'lat qisqich',
    dimensions: '8cm uzunlik',
    colors: ['Oq marvarid'],
    quality: 'Qo\'l mehnati',
    usageGuide: 'Kundalik va bayramona soch turmaklari uchun mos keladi.'
  },
  {
    id: 'p3',
    name: 'Magnitli Ro\'mol Halqasi',
    description: 'Ro\'molni shikastlamasdan chiroyli bog\'lash uchun mo\'ljallangan, kristallar bilan bezatilgan magnitli halqa.',
    price: 45000,
    category: 'romol',
    image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=800&h=800&auto=format&fit=crop',
    rating: 4.9,
    material: 'Magnit, sirkoniy toshlari',
    dimensions: '3cm diametr',
    colors: ['Kumush', 'Oltin'],
    quality: 'Yuqori sifatli magnit',
    usageGuide: 'Ro\'molning ikki uchini halqa ichidan o\'tkazib mahkamlang.'
  },
  {
    id: 'p4',
    name: 'Zebuniso Tilla To\'g\'nog\'ichi',
    description: 'Kiyim va ro\'mollarga nafosat bag\'ishlovchi, milliy uslubdagi bargli to\'g\'nog\'ich (brosh).',
    price: 85000,
    category: 'tognogich',
    image: 'https://images.unsplash.com/photo-1590439471364-192aa70c0b53?q=80&w=800&h=800&auto=format&fit=crop',
    rating: 4.7,
    material: 'Brijuter qotishmasi, emal qoplamasi',
    dimensions: '5cm x 4cm',
    colors: ['Oltinrang'],
    quality: 'Eksklyuziv',
    usageGuide: 'Ro\'mol yoki kiyimning yoqa qismiga ehtiyotkorlik bilan taqing.'
  },
  {
    id: 'p5',
    name: 'Swarovski "Yulduz" Toji',
    description: 'Eng baxtli kuningiz uchun Swarovski elementlari bilan bezatilgan premium toj.',
    price: 550000,
    category: 'diadema',
    image: 'https://images.unsplash.com/photo-1544344449-6bb304f3232c?q=80&w=800&h=800&auto=format&fit=crop',
    rating: 5.0,
    material: 'Platina qoplamali metall, Swarovski elementlari',
    dimensions: '14cm x 8cm',
    colors: ['Platina'],
    quality: 'Oliy toifa',
    usageGuide: 'Professional soch ustasi yordamida mahkamlash tavsiya etiladi.'
  },
  {
    id: 'p6',
    name: 'Geometrik Mat Zakolka',
    description: 'Zamonaviy qizlar uchun minimalist uslubdagi, sochni mustahkam ushlovchi mat rangli zakolka.',
    price: 35000,
    category: 'zakolka',
    image: 'https://images.unsplash.com/photo-1620188467120-5042ed1eb5da?q=80&w=800&h=800&auto=format&fit=crop',
    rating: 4.6,
    material: 'Yuqori sifatli plastik, po\'lat prujina',
    dimensions: '10cm',
    colors: ['Bej', 'Qora', 'Zaytun'],
    quality: 'Kundalik chidamlilik',
    usageGuide: 'Qalin sochlarni ham bir marta yig\'ishda mustahkam ushlaydi.'
  }
];
