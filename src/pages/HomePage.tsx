import React, { useState, useEffect, useCallback } from 'react';
import { MapPin, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

import SearchBar from '@/components/common/SearchBar';
import LanguageToggle from '@/components/common/LanguageToggle';
import ThemeToggle from '@/components/common/ThemeToggle';
import CategoryChips from '@/components/product/CategoryChips';
import ProductCard from '@/components/product/ProductCard';
import ProductCardSkeleton from '@/components/product/ProductCardSkeleton';
import ProductModal from '@/components/product/ProductModal';

import { useSavedProducts } from '@/hooks/useSavedProducts';
import { fetchProducts, fetchBestSellers, searchProducts } from '@/services/api';
import { CATEGORIES } from '@/types/product';
import type { Product } from '@/types/product';
import heroBanner from '@/assets/hero-banner.jpg';

const HomePage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isGeorgian = i18n.language === 'ka';

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [products, setProducts] = useState<Product[]>([]);
  const [bestSellers, setBestSellers] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { isProductSaved, toggleProduct } = useSavedProducts();

  const loadProducts = useCallback(async () => {
    setIsLoading(true);
    try {
      if (searchQuery) {
        const results = await searchProducts(searchQuery);
        setProducts(results);
      } else {
        const [allProducts, topSellers] = await Promise.all([
          fetchProducts(activeCategory),
          fetchBestSellers(),
        ]);
        setProducts(allProducts);
        setBestSellers(topSellers);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
      toast.error(t('common.tryAgain'));
    } finally {
      setIsLoading(false);
    }
  }, [activeCategory, searchQuery, t]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const handleSearch = () => {
    loadProducts();
  };

  const handleCategoryChange = (categoryId: string) => {
    setActiveCategory(categoryId);
    setSearchQuery('');
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleToggleSave = (product: Product) => {
    toggleProduct(product);
    const isSaved = isProductSaved(product.id);
    toast.success(
      isSaved ? t('product.removedFromSaved') : t('product.addedToSaved')
    );
  };

  const handleAddToCart = (product: Product) => {
    toast.success(`${isGeorgian && product.nameKa ? product.nameKa : product.name} - ${t('product.addToCart')}`);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 bg-background z-40 px-4 pt-4 pb-2">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
              <MapPin className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">{t('home.location')}</p>
              <p className="text-sm font-medium text-foreground flex items-center gap-1">
                {t('home.tbilisi')}
                <ChevronRight className="w-4 h-4" />
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </div>

        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          onSearch={handleSearch}
        />
      </header>

      <main className="px-4 pb-4">
        {/* Hero Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl mb-6 mt-4 relative overflow-hidden"
        >
          <img
            src={heroBanner}
            alt="Pharmacy Sale"
            className="w-full h-40 sm:h-48 md:h-56 object-cover rounded-2xl"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-transparent rounded-2xl" />
          <div className="absolute inset-0 flex flex-col justify-center p-4 sm:p-6">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-1">
              {t('home.heroBannerTitle', 'Pharmacy Sale')}
            </h2>
            <p className="text-xs sm:text-sm text-white/90 max-w-[200px] sm:max-w-[280px]">
              {t('home.heroBannerSubtitle', 'Quality medicines at the best prices')}
            </p>
            <button className="mt-3 text-xs sm:text-sm text-white underline font-medium w-fit">
              {t('common.viewAll')} →
            </button>
          </div>
        </motion.div>

        <section className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-foreground">{t('home.categories')}</h2>
          </div>
          <CategoryChips
            categories={CATEGORIES}
            activeCategory={activeCategory}
            onCategoryChange={handleCategoryChange}
          />
        </section>

        {!searchQuery && bestSellers.length > 0 && (
          <section className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold text-foreground">{t('home.bestSellers')}</h2>
              <button className="text-sm text-primary font-medium">
                {t('common.viewAll')}
              </button>
            </div>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-2 gap-3"
            >
              {isLoading
                ? Array(4)
                    .fill(0)
                    .map((_, i) => (
                      <motion.div key={i} variants={itemVariants}>
                        <ProductCardSkeleton />
                      </motion.div>
                    ))
                : bestSellers.slice(0, 4).map((product) => (
                    <motion.div key={product.id} variants={itemVariants}>
                      <ProductCard
                        product={product}
                        isSaved={isProductSaved(product.id)}
                        onToggleSave={handleToggleSave}
                        onAddToCart={handleAddToCart}
                        onClick={handleProductClick}
                      />
                    </motion.div>
                  ))}
            </motion.div>
          </section>
        )}

        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-foreground">
              {searchQuery ? t('common.noResults') : t('home.allProducts')}
            </h2>
          </div>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 gap-3"
          >
            {isLoading
              ? Array(6)
                  .fill(0)
                  .map((_, i) => (
                    <motion.div key={i} variants={itemVariants}>
                      <ProductCardSkeleton />
                    </motion.div>
                  ))
              : products.length > 0
              ? products.map((product) => (
                  <motion.div key={product.id} variants={itemVariants}>
                    <ProductCard
                      product={product}
                      isSaved={isProductSaved(product.id)}
                      onToggleSave={handleToggleSave}
                      onAddToCart={handleAddToCart}
                      onClick={handleProductClick}
                    />
                  </motion.div>
                ))
              : (
                <div className="col-span-2 text-center py-8 text-muted-foreground">
                  {t('common.noResults')}
                </div>
              )}
          </motion.div>
        </section>
      </main>

      <ProductModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddToCart={handleAddToCart}
        isSaved={selectedProduct ? isProductSaved(selectedProduct.id) : false}
        onToggleSave={handleToggleSave}
      />
    </div>
  );
};

export default HomePage;
