
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="group animate-app">
      <div className="relative aspect-[4/5] overflow-hidden bg-[#F2EDE7] mb-6 group-hover:shadow-lg transition-all duration-700">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-[#1B2B21]/0 group-hover:bg-[#1B2B21]/10 transition-all duration-700" />
        
        <button 
          onClick={() => onAddToCart(product)}
          className="absolute bottom-0 inset-x-0 bg-[#1B2B21] text-white py-4 text-[10px] font-bold uppercase tracking-[0.3em] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"
        >
          Add to Collection
        </button>
      </div>
      
      <div className="space-y-2 text-center">
        <div className="flex justify-center items-center gap-2">
          <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#C4A484]">{product.category}</span>
          <span className="w-1 h-1 rounded-full bg-[#1B2B21]/20"></span>
          <span className="text-[9px] font-bold tracking-widest text-[#1B2B21]/60">Bundle #{product.id.replace('b','')}</span>
        </div>
        <h3 className="text-xl font-serif font-bold italic text-[#1B2B21]">{product.name.replace('Yo Seeds: ', '')}</h3>
        <p className="text-lg font-serif italic text-[#C4A484]">${product.price.toFixed(0)}</p>
        
        <div className="pt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <p className="text-[10px] text-[#1B2B21]/50 uppercase tracking-widest">
            {product.includedSeeds?.join(' • ')}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
