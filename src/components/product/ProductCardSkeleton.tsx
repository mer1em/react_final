import React from 'react';

const ProductCardSkeleton: React.FC = () => {
  return (
    <div className="product-card animate-pulse">
      <div className="w-full aspect-square bg-secondary rounded-lg mb-2" />
      <div className="space-y-2">
        <div className="h-4 bg-secondary rounded w-3/4" />
        <div className="h-3 bg-secondary rounded w-1/2" />
        <div className="flex items-center justify-between pt-1">
          <div className="h-5 bg-secondary rounded w-16" />
          <div className="w-7 h-7 bg-secondary rounded-full" />
        </div>
      </div>
    </div>
  );
};

export default ProductCardSkeleton;
