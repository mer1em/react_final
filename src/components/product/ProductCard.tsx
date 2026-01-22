import React from 'react';
import { Bookmark, Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import type { Product } from '@/types/product';

interface ProductCardProps {
  product: Product;
  isSaved?: boolean;
  onToggleSave?: (product: Product) => void;
  onAddToCart?: (product: Product) => void;
  onClick?: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isSaved = false,
  onToggleSave,
  onAddToCart,
  onClick,
}) => {
  const { t, i18n } = useTranslation();
  const isGeorgian = i18n.language === 'ka';
  const currency = t('currency');

  const displayName = isGeorgian && product.nameKa ? product.nameKa : product.name;

  const handleSaveClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleSave?.(product);
  };

  const handleAddClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart?.(product);
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      className="product-card cursor-pointer"
      onClick={() => onClick?.(product)}
    >
      <div className="relative">
        <img
          src={product.image}
          alt={displayName}
          className="w-full aspect-square object-cover rounded-lg mb-2"
          loading="lazy"
        />
        
        <button
          onClick={handleSaveClick}
          className={`save-btn absolute top-2 right-2 ${isSaved ? 'save-btn-active' : ''}`}
        >
          <Bookmark
            className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`}
          />
        </button>

        {product.originalPrice && product.originalPrice > product.price && (
          <div className="absolute top-2 left-2 bg-destructive text-destructive-foreground text-xs font-semibold px-2 py-0.5 rounded-full">
            -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
          </div>
        )}
      </div>

      <div className="space-y-1">
        <h3 className="font-medium text-sm text-foreground line-clamp-2 min-h-[2.5rem]">
          {displayName}
        </h3>
        
        {product.dosage && (
          <p className="text-xs text-muted-foreground">{product.dosage}</p>
        )}

        <div className="flex items-center justify-between pt-1">
          <div className="flex flex-col">
            <span className="font-bold text-foreground">
              {product.price.toFixed(2)} {currency}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-xs text-muted-foreground line-through">
                {product.originalPrice.toFixed(2)} {currency}
              </span>
            )}
          </div>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleAddClick}
            className="add-btn"
          >
            <Plus className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
