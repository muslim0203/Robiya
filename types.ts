
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'diadema' | 'zakolka' | 'tognogich' | 'romol';
  image: string;
  rating: number;
  // Yangi harakteristikalar
  material?: string;
  dimensions?: string;
  colors?: string[];
  quality?: string;
  usageGuide?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface Order {
  id: string;
  customerName: string;
  items: CartItem[];
  total: number;
  status: 'new' | 'processing' | 'shipped' | 'delivered';
  date: string;
}

export type View = 'home' | 'shop' | 'cart' | 'ai-assistant' | 'admin' | 'delivery' | 'payment' | 'refund' | 'about';
