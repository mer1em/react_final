import React from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Product } from '@/types/product';
import { useTranslation } from 'react-i18next';

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart?: (product: Product) => void;
  isSaved?: boolean;
  onToggleSave?: (product: Product) => void;
}

const ProductModal: React.FC<ProductModalProps> = ({
  product,
  isOpen,
  onClose,
  onAddToCart,
  isSaved,
  onToggleSave,
}) => {
  const { t, i18n } = useTranslation();
  const isGeorgian = i18n.language === 'ka';
  const currency = t('currency');

  if (!product) return null;

  const displayName = isGeorgian && product.nameKa ? product.nameKa : product.name;
  const displayDescription = isGeorgian && product.descriptionKa ? product.descriptionKa : product.description;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="modal-overlay"
          />

          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 bg-card rounded-t-3xl z-50 max-h-[85vh] overflow-hidden"
          >
            <div className="p-4">
              <div className="w-12 h-1 bg-border rounded-full mx-auto mb-4" />

              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-secondary flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex justify-center mb-4">
                <img
                  src={product.image}
                  alt={displayName}
                  className="w-48 h-48 object-cover rounded-2xl"
                />
              </div>

              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-foreground">{displayName}</h2>
                    {product.brand && (
                      <p className="text-sm text-muted-foreground">{product.brand}</p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-primary">
                      {product.price.toFixed(2)} {currency}
                    </p>
                    {product.originalPrice && product.originalPrice > product.price && (
                      <p className="text-sm text-muted-foreground line-through">
                        {product.originalPrice.toFixed(2)} {currency}
                      </p>
                    )}
                  </div>
                </div>

                {displayDescription && (
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{t('product.description')}</h3>
                    <p className="text-sm text-muted-foreground">{displayDescription}</p>
                  </div>
                )}

                {product.dosage && (
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-foreground">{t('product.dosage')}:</span>
                    <span className="text-sm text-muted-foreground">{product.dosage}</span>
                  </div>
                )}

                {product.quantity && (
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-foreground">{t('product.quantity')}:</span>
                    <span className="text-sm text-muted-foreground">{product.quantity}</span>
                  </div>
                )}

                {product.rating && (
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <span
                          key={star}
                          className={`text-sm ${
                            star <= Math.round(product.rating!)
                              ? 'text-warning'
                              : 'text-muted-foreground'
                          }`}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                    <span className="text-sm text-muted-foreground">
                      ({product.reviews} reviews)
                    </span>
                  </div>
                )}
              </div>

              <div className="flex gap-3 mt-6 pb-safe">
                <button
                  onClick={() => onToggleSave?.(product)}
                  className={`flex-1 py-3 rounded-xl font-semibold transition-colors ${
                    isSaved
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary text-secondary-foreground hover:bg-accent'
                  }`}
                >
                  {isSaved ? t('common.saved') : t('common.save')}
                </button>
                <button
                  onClick={() => onAddToCart?.(product)}
                  className="flex-1 py-3 rounded-xl font-semibold bg-primary text-primary-foreground hover:bg-primary-dark transition-colors"
                  style={{ boxShadow: 'var(--shadow-primary)' }}
                >
                  {t('product.addToCart')}
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ProductModal;
