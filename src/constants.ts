import { 
  BaggageClaim, 
  Leaf, 
  MapPin, 
  Star, 
  Truck, 
  ShieldCheck, 
  ShoppingCart, 
  ChevronRight,
  Menu,
  X,
  Plus,
  Minus,
  MessageSquare
} from 'lucide-react';

export interface Mango {
  id: string;
  name: string;
  description: string;
  pricePerKg: number;
  availability: 'Available' | 'Out of Stock' | 'Coming Soon';
  isAPVariety: boolean;
  image: string;
  category: string;
}

export interface Review {
  id: string;
  mangoId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: number;
}

export const MANGOS: Mango[] = [
  {
    id: 'anganapalli',
    name: 'Banganapalli',
    description: 'The "King of Mangoes" in South India. Known for its pleasant aroma, paper-thin skin, and fiber-less pulp. It is the most popular variety from Andhra Pradesh.',
    pricePerKg: 180,
    availability: 'Available',
    isAPVariety: true,
    image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?q=80&w=1000&auto=format&fit=crop',
    category: 'Premium'
  },
  {
    id: 'suvarnarekha',
    name: 'Suvarnarekha (Sindhura)',
    description: 'Recognized by its golden skin with red blushes. It has a sweet and tangy flavor profile that is highly refreshing.',
    pricePerKg: 150,
    availability: 'Available',
    isAPVariety: true,
    image: 'https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?q=80&w=1000&auto=format&fit=crop',
    category: 'Sweet & Tangy'
  },
  {
    id: 'totapuri',
    name: 'Totapuri',
    description: 'Oblong with a prominent beak-like tip. Great for salads and pickling due to its slightly acidic and firm texture.',
    pricePerKg: 100,
    availability: 'Available',
    isAPVariety: true,
    image: 'https://images.unsplash.com/photo-1591073113125-e46713c829ed?q=80&w=1000&auto=format&fit=crop',
    category: 'Culinary'
  },
  {
    id: 'chinna-rasalu',
    name: 'Chinna Rasalu',
    description: 'Small, extremely juicy mangoes perfect for direct suction. Intense sweetness and strong aroma characteristic of Nuzvid regions.',
    pricePerKg: 200,
    availability: 'Coming Soon',
    isAPVariety: true,
    image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?q=80&w=1000&auto=format&fit=crop',
    category: 'Juice King'
  },
  {
    id: 'alphonso',
    name: 'Alphonso',
    description: 'World-renowned for its rich, creamy texture and vibrant orange flesh. A premium variety loved for its sophisticated flavor.',
    pricePerKg: 250,
    availability: 'Available',
    isAPVariety: false,
    image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?q=80&w=1000&auto=format&fit=crop',
    category: 'Exotic'
  },
  {
    id: 'kesar',
    name: 'Kesar',
    description: 'Known as the "Queen of Mangoes", highly prized for its bright orange pulp and intense sweetness.',
    pricePerKg: 220,
    availability: 'Available',
    isAPVariety: false,
    image: 'https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?q=80&w=1000&auto=format&fit=crop',
    category: 'Sweet'
  }
];
