
import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'b10',
    name: 'Yo Seeds: The Micro Bundle',
    price: 10.00,
    category: 'Herb',
    isBundle: true,
    includedSeeds: ['Genovese Basil', 'Peppermint', 'Common Chives'],
    description: 'Optimized for small spaces. A compact selection of essential kitchen herbs designed for windowsills and urban ledges.',
    image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&q=80&w=600&h=800'
  },
  {
    id: 'b20',
    name: 'Yo Seeds: The Suburban Bundle',
    price: 20.00,
    category: 'Vegetable',
    isBundle: true,
    includedSeeds: ['Black Krim Tomato', 'Lacinato Kale', 'French Breakfast Radish', 'California Giant Zinnia'],
    description: 'The standard for backyard growers. A balanced heirloom ecosystem for raised beds and standard garden plots.',
    image: 'https://images.unsplash.com/photo-1591273533255-fce330567285?auto=format&fit=crop&q=80&w=600&h=800'
  },
  {
    id: 'b50',
    name: 'Yo Seeds: The Sovereign Bundle',
    price: 50.00,
    category: 'Flower',
    isBundle: true,
    includedSeeds: ['Munstead Lavender', 'Mammoth Sunflower', 'Cafe au Lait Dahlia', 'Sweet Pea', 'Shirley Poppy', 'Roman Chamomile'],
    description: 'The ultimate botanical collection. Expansive heritage seeds for re-wilding estates, meadows, and large-scale sanctuaries.',
    image: 'https://images.unsplash.com/photo-1453904300235-0f2f60b15b5d?auto=format&fit=crop&q=80&w=600&h=800'
  }
];
