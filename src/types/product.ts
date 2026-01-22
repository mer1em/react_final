export interface Product {
  id: string | number;
  name: string;
  nameKa?: string;
  description?: string;
  descriptionKa?: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  categoryKa?: string;
  brand?: string;
  dosage?: string;
  quantity?: string;
  inStock?: boolean;
  rating?: number;
  reviews?: number;
}

export interface Category {
  id: string;
  name: string;
  nameKa: string;
  icon: string;
}

export const CATEGORIES: Category[] = [
  { id: 'all', name: 'All', nameKa: 'ყველა', icon: '🏥' },
  { id: 'antibiotics', name: 'Antibiotics', nameKa: 'ანტიბიოტიკები', icon: '💊' },
  { id: 'analgesics', name: 'Analgesics', nameKa: 'ანალგეტიკები', icon: '💉' },
  { id: 'vitamins', name: 'Vitamins', nameKa: 'ვიტამინები', icon: '🍊' },
  { id: 'supplements', name: 'Supplements', nameKa: 'დანამატები', icon: '🧪' },
  { id: 'skincare', name: 'Skincare', nameKa: 'კანის მოვლა', icon: '🧴' },
];
