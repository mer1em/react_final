import axios from 'axios';
import type { Product } from '@/types/product';

const API_BASE_URL = 'https://psp.ge';

const mockProducts: Product[] = [
  {
    id: '1',
    name: 'SOLGAR Vitamin E 268 MG',
    nameKa: 'სოლგარ ვიტამინი E 268 მგ',
    description: 'Premium vitamin E supplement for antioxidant support',
    descriptionKa: 'პრემიუმ ვიტამინ E დანამატი ანტიოქსიდანტური მხარდაჭერისთვის',
    price: 44.99,
    originalPrice: 54.99,
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=200&h=200&fit=crop',
    category: 'vitamins',
    categoryKa: 'ვიტამინები',
    brand: 'SOLGAR',
    dosage: '268 MG',
    quantity: '100 capsules',
    inStock: true,
    rating: 4.8,
    reviews: 124,
  },
  {
    id: '2',
    name: 'Adora Vitamin C 15mg',
    nameKa: 'ადორა ვიტამინი C 15მგ',
    description: 'Daily vitamin C for immune system support',
    descriptionKa: 'ყოველდღიური ვიტამინი C იმუნური სისტემის მხარდაჭერისთვის',
    price: 12.80,
    image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=200&h=200&fit=crop',
    category: 'vitamins',
    categoryKa: 'ვიტამინები',
    brand: 'Adora',
    dosage: '15 MG',
    quantity: '60 tablets',
    inStock: true,
    rating: 4.5,
    reviews: 89,
  },
  {
    id: '3',
    name: 'Allerset Syrup 200MG',
    nameKa: 'ალერსეტ სიროფი 200მგ',
    description: 'Antihistamine syrup for allergy relief',
    descriptionKa: 'ანტიჰისტამინური სიროფი ალერგიის შესამსუბუქებლად',
    price: 33.08,
    image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=200&h=200&fit=crop',
    category: 'analgesics',
    categoryKa: 'ანალგეტიკები',
    brand: 'Allerset',
    dosage: '200 MG',
    quantity: '100 ml',
    inStock: true,
    rating: 4.3,
    reviews: 67,
  },
  {
    id: '4',
    name: 'Ibuprofen 400MG',
    nameKa: 'იბუპროფენი 400მგ',
    description: 'Pain relief and anti-inflammatory tablets',
    descriptionKa: 'ტკივილგამაყუჩებელი და ანთების საწინააღმდეგო ტაბლეტები',
    price: 8.50,
    image: 'https://images.unsplash.com/photo-1550572017-edd951b55104?w=200&h=200&fit=crop',
    category: 'analgesics',
    categoryKa: 'ანალგეტიკები',
    brand: 'Generic',
    dosage: '400 MG',
    quantity: '100 pills',
    inStock: true,
    rating: 4.6,
    reviews: 203,
  },
  {
    id: '5',
    name: 'Vitamin E Complex',
    nameKa: 'ვიტამინ E კომპლექსი',
    description: 'Complete vitamin E formula for skin and health',
    descriptionKa: 'სრული ვიტამინ E ფორმულა კანისა და ჯანმრთელობისთვის',
    price: 59.80,
    originalPrice: 69.99,
    image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=200&h=200&fit=crop',
    category: 'vitamins',
    categoryKa: 'ვიტამინები',
    brand: 'NaturePlus',
    dosage: '400 IU',
    quantity: '90 softgels',
    inStock: true,
    rating: 4.7,
    reviews: 156,
  },
  {
    id: '6',
    name: 'Zinc Supplement 50MG',
    nameKa: 'თუთია 50მგ',
    description: 'Essential zinc for immune and metabolic support',
    descriptionKa: 'აუცილებელი თუთია იმუნური და მეტაბოლური მხარდაჭერისთვის',
    price: 15.99,
    image: 'https://images.unsplash.com/photo-1626716493137-b67fe9501e76?w=200&h=200&fit=crop',
    category: 'supplements',
    categoryKa: 'დანამატები',
    brand: 'SOLGAR',
    dosage: '50 MG',
    quantity: '100 tablets',
    inStock: true,
    rating: 4.4,
    reviews: 98,
  },
  {
    id: '7',
    name: 'Amoxicillin 500MG',
    nameKa: 'ამოქსიცილინი 500მგ',
    description: 'Broad-spectrum antibiotic for bacterial infections',
    descriptionKa: 'ფართო სპექტრის ანტიბიოტიკი ბაქტერიული ინფექციებისთვის',
    price: 22.50,
    image: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?w=200&h=200&fit=crop',
    category: 'antibiotics',
    categoryKa: 'ანტიბიოტიკები',
    brand: 'Pharma',
    dosage: '500 MG',
    quantity: '20 capsules',
    inStock: true,
    rating: 4.5,
    reviews: 75,
  },
  {
    id: '8',
    name: 'Moisturizing Cream',
    nameKa: 'დამატენიანებელი კრემი',
    description: 'Intensive hydration for dry and sensitive skin',
    descriptionKa: 'ინტენსიური დატენიანება მშრალი და მგრძნობიარე კანისთვის',
    price: 28.90,
    originalPrice: 35.00,
    image: 'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=200&h=200&fit=crop',
    category: 'skincare',
    categoryKa: 'კანის მოვლა',
    brand: 'DermaCare',
    quantity: '50 ml',
    inStock: true,
    rating: 4.6,
    reviews: 142,
  },
  {
    id: '9',
    name: 'Omega-3 Fish Oil',
    nameKa: 'ომეგა-3 თევზის ზეთი',
    description: 'Pure fish oil for heart and brain health',
    descriptionKa: 'სუფთა თევზის ზეთი გულისა და ტვინის ჯანმრთელობისთვის',
    price: 38.50,
    image: 'https://images.unsplash.com/photo-1577401239170-897942555fb3?w=200&h=200&fit=crop',
    category: 'supplements',
    categoryKa: 'დანამატები',
    brand: 'OmegaHealth',
    dosage: '1000 MG',
    quantity: '120 softgels',
    inStock: true,
    rating: 4.8,
    reviews: 189,
  },
  {
    id: '10',
    name: 'Paracetamol 500MG',
    nameKa: 'პარაცეტამოლი 500მგ',
    description: 'Pain and fever relief tablets',
    descriptionKa: 'ტკივილისა და ცხელების შემამსუბუქებელი ტაბლეტები',
    price: 5.20,
    image: 'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=200&h=200&fit=crop',
    category: 'analgesics',
    categoryKa: 'ანალგეტიკები',
    brand: 'Generic',
    dosage: '500 MG',
    quantity: '20 tablets',
    inStock: true,
    rating: 4.4,
    reviews: 312,
  },
  {
    id: '11',
    name: 'Vitamin D3 2000IU',
    nameKa: 'ვიტამინი D3 2000IU',
    description: 'Essential vitamin D for bone and immune health',
    descriptionKa: 'აუცილებელი ვიტამინი D ძვლისა და იმუნიტეტისთვის',
    price: 18.90,
    image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=200&h=200&fit=crop',
    category: 'vitamins',
    categoryKa: 'ვიტამინები',
    brand: 'SunVit',
    dosage: '2000 IU',
    quantity: '90 capsules',
    inStock: true,
    rating: 4.7,
    reviews: 245,
  },
  {
    id: '12',
    name: 'Azithromycin 250MG',
    nameKa: 'აზითრომიცინი 250მგ',
    description: 'Antibiotic for respiratory infections',
    descriptionKa: 'ანტიბიოტიკი რესპირატორული ინფექციებისთვის',
    price: 19.80,
    image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=200&h=200&fit=crop',
    category: 'antibiotics',
    categoryKa: 'ანტიბიოტიკები',
    brand: 'ZithroMax',
    dosage: '250 MG',
    quantity: '6 tablets',
    inStock: true,
    rating: 4.5,
    reviews: 88,
  },
];

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const fetchProducts = async (category?: string): Promise<Product[]> => {
  await delay(800);
  
  if (category && category !== 'all') {
    return mockProducts.filter((p) => p.category === category);
  }
  return mockProducts;
};

export const fetchProductById = async (id: string | number): Promise<Product | null> => {
  await delay(500);
  return mockProducts.find((p) => p.id === id) || null;
};

export const searchProducts = async (query: string): Promise<Product[]> => {
  await delay(600);
  const lowerQuery = query.toLowerCase();
  return mockProducts.filter(
    (p) =>
      p.name.toLowerCase().includes(lowerQuery) ||
      p.nameKa?.includes(query) ||
      p.brand?.toLowerCase().includes(lowerQuery) ||
      p.category.toLowerCase().includes(lowerQuery)
  );
};

export const fetchFeaturedProducts = async (): Promise<Product[]> => {
  await delay(500);
  return mockProducts.filter((p) => p.originalPrice && p.originalPrice > p.price);
};

export const fetchBestSellers = async (): Promise<Product[]> => {
  await delay(500);
  return mockProducts
    .filter((p) => p.rating && p.rating >= 4.5)
    .sort((a, b) => (b.reviews || 0) - (a.reviews || 0))
    .slice(0, 6);
};

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default {
  fetchProducts,
  fetchProductById,
  searchProducts,
  fetchFeaturedProducts,
  fetchBestSellers,
};
