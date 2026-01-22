import React from 'react';
import { Bookmark, Trash2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';

import ProductCard from '@/components/product/ProductCard';
import ProductModal from '@/components/product/ProductModal';
import { useSavedProducts } from '@/hooks/useSavedProducts';
import type { Product } from '@/types/product';

const SavedPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isGeorgian = i18n.language === 'ka';
  const { savedProducts, toggleProduct, clearAll, isProductSaved } = useSavedProducts();

  const [selectedProduct, setSelectedProduct] = React.useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleToggleSave = (product: Product) => {
    toggleProduct(product);
    toast.success(t('product.removedFromSaved'));
  };

  const handleAddToCart = (product: Product) => {
    toast.success(
      `${isGeorgian && product.nameKa ? product.nameKa : product.name} - ${t('product.addToCart')}`
    );
  };

  const handleClearAll = () => {
    if (savedProducts.length > 0) {
      clearAll();
      toast.success('All items cleared');
    }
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
    exit: { opacity: 0, scale: 0.8 },
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 bg-background z-40 px-4 pt-6 pb-4 border-b border-border">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-foreground">{t('saved.title')}</h1>
          {savedProducts.length > 0 && (
            <button
              onClick={handleClearAll}
              className="p-2 rounded-full bg-destructive/10 text-destructive hover:bg-destructive/20 transition-colors"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          )}
        </div>
      </header>

      <main className="px-4 py-6">
        {savedProducts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-16 text-center"
          >
            <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mb-4">
              <Bookmark className="w-10 h-10 text-muted-foreground" />
            </div>
            <h2 className="text-lg font-semibold text-foreground mb-2">
              {t('saved.empty')}
            </h2>
            <p className="text-sm text-muted-foreground max-w-xs">
              {t('saved.emptyDescription')}
            </p>
          </motion.div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 gap-3"
          >
            <AnimatePresence mode="popLayout">
              {savedProducts.map((product) => (
                <motion.div
                  key={product.id}
                  variants={itemVariants}
                  layout
                  exit="exit"
                >
                  <ProductCard
                    product={product}
                    isSaved={true}
                    onToggleSave={handleToggleSave}
                    onAddToCart={handleAddToCart}
                    onClick={handleProductClick}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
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

export default SavedPage;
