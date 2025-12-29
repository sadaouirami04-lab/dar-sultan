
import React from 'react';
import { Product } from '../types';
import ProductCard from './ProductCard';

interface ProductGridProps {
  products: Product[];
  isAdmin: boolean;
  onProductClick: (id: string) => void;
  onUpdate: (p: Product) => void;
  onDelete: (id: string) => void;
}

const ProductGrid: React.FC<ProductGridProps> = ({ products, isAdmin, onProductClick, onUpdate, onDelete }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 animate-[fadeIn_0.5s_ease-out]">
      {products.map((product) => (
        <ProductCard 
          key={product.id} 
          product={product} 
          isAdmin={isAdmin}
          onClick={() => onProductClick(product.id)}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default ProductGrid;
