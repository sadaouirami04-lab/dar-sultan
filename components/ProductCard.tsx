
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  isAdmin: boolean;
  onClick: () => void;
  onUpdate: (p: Product) => void;
  onDelete: (id: string) => void;
}

const COLORS = [
  { name: 'رمادي', code: '#808080' },
  { name: 'بني', code: '#8B4513' },
  { name: 'أبيض', code: '#FFFFFF' },
  { name: 'بيج', code: '#F5F5DC' }
];

const ProductCard: React.FC<ProductCardProps> = ({ product, isAdmin, onClick, onUpdate, onDelete }) => {
  const handleFilesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const readers = Array.from(files).map(file => {
        return new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.readAsDataURL(file);
        });
      });

      Promise.all(readers).then(newImages => {
        onUpdate({ ...product, images: [...product.images, ...newImages] });
      });
    }
  };

  return (
    <div className="group relative bg-white border border-zinc-100 rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2">
      {/* Product Image - Displays first image */}
      <div 
        className="aspect-[4/5] overflow-hidden bg-zinc-50 cursor-pointer relative"
        onClick={onClick}
      >
        <img 
          src={product.images[0]} 
          alt={product.title} 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500"></div>
        {product.images.length > 1 && (
          <div className="absolute top-2 left-2 bg-black/50 backdrop-blur-sm text-white text-[10px] px-2 py-1 rounded-full">
            +{product.images.length - 1} صور
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-5 text-center cursor-pointer" onClick={onClick}>
        <h3 className="text-lg font-bold text-zinc-800 mb-2 font-serif truncate px-2">{product.title}</h3>
        
        {/* Color Circles */}
        <div className="flex justify-center gap-2 mb-3">
          {COLORS.map((c) => (
            <div 
              key={c.name} 
              className="w-3.5 h-3.5 rounded-full border border-zinc-200 shadow-sm"
              style={{ backgroundColor: c.code }}
              title={c.name}
            ></div>
          ))}
        </div>

        <div className="flex flex-row-reverse items-center justify-center gap-1.5">
          <span className="text-2xl font-bold font-sans text-zinc-900">{product.price}</span>
          <span className="text-[#d4bc9e] font-serif font-bold">دج</span>
        </div>
      </div>

      {/* Admin Controls */}
      {isAdmin && (
        <div className="absolute top-3 right-3 flex flex-col gap-2 z-20">
          <label className="p-2.5 bg-white/90 backdrop-blur text-blue-600 rounded-full cursor-pointer shadow-lg hover:bg-blue-600 hover:text-white transition-all" title="إضافة صور">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <input type="file" className="hidden" accept="image/*" multiple onChange={handleFilesChange} />
          </label>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              const newPrice = prompt("السعر الجديد:", product.price);
              if (newPrice !== null) onUpdate({ ...product, price: newPrice });
            }}
            className="p-2.5 bg-white/90 backdrop-blur text-green-600 rounded-full shadow-lg hover:bg-green-600 hover:text-white transition-all"
            title="تعديل السعر"
          >
            $
          </button>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              if(confirm("حذف هذا المنتج؟")) onDelete(product.id);
            }}
            className="p-2.5 bg-white/90 backdrop-blur text-red-600 rounded-full shadow-lg hover:bg-red-600 hover:text-white transition-all"
            title="حذف المنتج"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductCard;