import { useState, useEffect, useCallback } from 'react';
import type { Product } from '@/types/product';

const STORAGE_KEY = 'psp_saved_products';

export const useSavedProducts = () => {
  const [savedProducts, setSavedProducts] = useState<Product[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setSavedProducts(JSON.parse(saved));
      } catch (e) {
        console.error('Error parsing saved products:', e);
        setSavedProducts([]);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedProducts));
  }, [savedProducts]);

  const addProduct = useCallback((product: Product) => {
    setSavedProducts((prev) => {
      if (prev.some((p) => p.id === product.id)) {
        return prev;
      }
      return [...prev, product];
    });
  }, []);

  const removeProduct = useCallback((productId: string | number) => {
    setSavedProducts((prev) => prev.filter((p) => p.id !== productId));
  }, []);

  const toggleProduct = useCallback((product: Product) => {
    setSavedProducts((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        return prev.filter((p) => p.id !== product.id);
      }
      return [...prev, product];
    });
  }, []);

  const isProductSaved = useCallback(
    (productId: string | number) => {
      return savedProducts.some((p) => p.id === productId);
    },
    [savedProducts]
  );

  const clearAll = useCallback(() => {
    setSavedProducts([]);
  }, []);

  return {
    savedProducts,
    addProduct,
    removeProduct,
    toggleProduct,
    isProductSaved,
    clearAll,
  };
};
