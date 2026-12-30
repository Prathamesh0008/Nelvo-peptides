export type Product = {
  id: string;
  name: string;
  category: string;
  sizes: string[];
  demoPrices: Record<string, number>;
  note: string;
  accent: string;
  image: string;
};

// Prices are illustrative INR amounts in paise. Demo catalogue only.
// Confirm legal classification and all product details before publication.
export const products: Product[] = [
  {
    id: 'bpc-157',
    name: 'BPC-157',
    category: 'Research collection',
    sizes: ['5 mg', '10 mg'],
    demoPrices: { '5 mg': 10000, '10 mg': 18000 },
    note: 'Research listing · batch documentation',
    accent: 'blue',
    image: '/1.jpg',
  },
  {
    id: 'tb-500',
    name: 'TB-500',
    category: 'Research collection',
    sizes: ['5 mg', '10 mg'],
    demoPrices: { '5 mg': 20000, '10 mg': 36000 },
    note: 'Research listing · batch documentation',
    accent: 'violet',
    image: '/1.jpg',
  },
  {
    id: 'retatrutide',
    name: 'Retatrutide',
    category: 'Research collection',
    sizes: ['5 mg', '10 mg'],
    demoPrices: { '5 mg': 30000, '10 mg': 54000 },
    note: 'Research listing · batch documentation',
    accent: 'cyan',
    image: '/1.jpg',
  },
  {
    id: 'ghk-cu',
    name: 'GHK-Cu',
    category: 'Research collection',
    sizes: ['50 mg', '100 mg'],
    demoPrices: { '50 mg': 40000, '100 mg': 72000 },
    note: 'Research listing · batch documentation',
    accent: 'blue',
    image: '/1.jpg',
  },
  {
    id: 'ipamorelin',
    name: 'Ipamorelin',
    category: 'Research collection',
    sizes: ['5 mg', '10 mg'],
    demoPrices: { '5 mg': 50000, '10 mg': 90000 },
    note: 'Research listing · batch documentation',
    accent: 'violet',
    image: '/1.jpg',
  },
  {
    id: 'tesamorelin',
    name: 'Tesamorelin',
    category: 'Research collection',
    sizes: ['5 mg', '10 mg'],
    demoPrices: { '5 mg': 60000, '10 mg': 108000 },
    note: 'Research listing · batch documentation',
    accent: 'cyan',
    image: '/1.jpg',
  },
];