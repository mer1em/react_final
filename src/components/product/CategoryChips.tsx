import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import type { Category } from '@/types/product';

interface CategoryChipsProps {
  categories: Category[];
  activeCategory: string;
  onCategoryChange: (categoryId: string) => void;
}

const CategoryChips: React.FC<CategoryChipsProps> = ({
  categories,
  activeCategory,
  onCategoryChange,
}) => {
  const { i18n } = useTranslation();
  const isGeorgian = i18n.language === 'ka';

  return (
    <div className="flex gap-2 overflow-x-auto scrollbar-hide py-1 px-1">
      {categories.map((category) => {
        const isActive = activeCategory === category.id;
        const displayName = isGeorgian ? category.nameKa : category.name;

        return (
          <motion.button
            key={category.id}
            whileTap={{ scale: 0.95 }}
            onClick={() => onCategoryChange(category.id)}
            className={`category-chip flex items-center gap-1.5 whitespace-nowrap ${
              isActive ? 'category-chip-active' : 'category-chip-inactive'
            }`}
          >
            <span>{category.icon}</span>
            <span>{displayName}</span>
          </motion.button>
        );
      })}
    </div>
  );
};

export default CategoryChips;
