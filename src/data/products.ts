export interface Review {
  id: string;
  userId: string;
  username: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: 'Electronics' | 'Accessories' | 'Smart Home' | 'Lifestyle';
  image: string;
  rating: number;
  stock: number;
  reviews: Review[];
  discount?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Quantum Pro Headphones',
    price: 24999,
    description: 'Next-generation noise cancellation with spatial audio.',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
    rating: 4.8,
    stock: 15,
    reviews: [
      { id: 'r1', userId: 'u1', username: 'Alex', rating: 5, comment: 'Amazing sound quality!', date: '2026-03-15' },
      { id: 'r2', userId: 'u2', username: 'Sam', rating: 4, comment: 'Good, but a bit pricey.', date: '2026-03-20' }
    ]
  },
  {
    id: '2',
    name: 'Nebula Smart Watch',
    price: 15999,
    description: 'Track your health and stay connected with a stunning OLED display.',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',
    rating: 4.5,
    stock: 0, // Out of stock for testing
    reviews: []
  },
  {
    id: '3',
    name: 'Titanium Mechanical Keyboard',
    price: 12499,
    description: 'Ultra-responsive switches with customizable RGB lighting.',
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=800&q=80',
    rating: 4.9,
    stock: 8,
    reviews: []
  },
  {
    id: '4',
    name: 'Lumina Smart Bulb Pack',
    price: 3999,
    description: 'Control your home lighting with voice and mobile app.',
    category: 'Smart Home',
    image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=800&q=80',
    rating: 4.2,
    stock: 50,
    reviews: []
  },
  {
    id: '5',
    name: 'Zenith Minimalist Backpack',
    price: 6999,
    description: 'Water-resistant and ergonomic design for modern commuters.',
    category: 'Lifestyle',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb94c6a62?w=800&q=80',
    rating: 4.6,
    stock: 20,
    reviews: []
  },
  {
    id: '6',
    name: 'Aura Wireless Charger',
    price: 2999,
    description: 'Fast charging for all your Qi-enabled devices.',
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1586816832793-e17af66215b3?w=800&q=80',
    rating: 4.4,
    stock: 100,
    reviews: []
  },
  {
    id: '7',
    name: 'Echo Smart Speaker',
    price: 9999,
    description: 'Immersive sound with built-in AI assistant.',
    category: 'Smart Home',
    image: 'https://images.unsplash.com/photo-1589492477829-5e65395b66cc?w=800&q=80',
    rating: 4.7,
    stock: 12,
    reviews: []
  },
  {
    id: '8',
    name: 'Vanguard Leather Wallet',
    price: 4499,
    description: 'RFID blocking premium leather wallet.',
    category: 'Lifestyle',
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=800&q=80',
    rating: 4.3,
    stock: 30,
    reviews: []
  },
  {
    id: '9',
    name: 'iPhone 15 Pro Max Clone',
    price: 129999,
    description: 'Premium smartphone with advanced camera system.',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=800&q=80',
    rating: 4.9,
    stock: 5,
    reviews: []
  },
  {
    id: '10',
    name: 'MacBook Air M2',
    price: 99999,
    description: 'Supercharged by M2 chip for incredible performance.',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80',
    rating: 4.8,
    stock: 3,
    reviews: []
  },
  // Adding more products for performance testing angle
  ...Array.from({ length: 20 }).map((_, i) => {
    const categories = ['Electronics', 'Accessories', 'Smart Home', 'Lifestyle'];
    const cat = categories[Math.floor(Math.random() * categories.length)];
    const images: Record<string, string> = {
      'Electronics': 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800&q=80',
      'Accessories': 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',
      'Smart Home': 'https://images.unsplash.com/photo-1558002038-1055907df827?w=800&q=80',
      'Lifestyle': 'https://images.unsplash.com/photo-1553062407-98eeb94c6a62?w=800&q=80'
    };
    return {
      id: (i + 11).toString(),
      name: `${cat} Item ${i + 11}`,
      price: Math.floor(Math.random() * 40000) + 1000,
      description: 'A high-quality product for your modern lifestyle.',
      category: cat as any,
      image: images[cat],
      rating: parseFloat((Math.random() * 2 + 3).toFixed(1)),
      stock: Math.floor(Math.random() * 20),
      reviews: []
    };
  })
];
