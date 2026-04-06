import React from 'react';
import { motion } from 'motion/react';
import { Star, ShoppingCart, Heart } from 'lucide-react';
import { Product } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useNotify } from '../context/NotificationContext';
import { formatPrice } from '../lib/utils';

import { Link } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { notify } = useNotify();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (product.stock === 0) {
      notify('Item is out of stock', 'error');
      return;
    }
    addToCart(product);
    notify('Item added to cart', 'success');
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <Link to={`/product/${product.id}`} className="block group">
      <motion.div
        whileHover={{ y: -10 }}
        className="relative bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden transition-all hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]"
      >
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
          
          {/* Wishlist Button */}
          <button
            onClick={handleWishlist}
            className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md border transition-all z-10 ${
              isInWishlist(product.id)
                ? 'bg-red-500 border-red-500 text-white'
                : 'bg-black/20 border-white/20 text-white hover:bg-white/20'
            }`}
          >
            <Heart className={`w-5 h-5 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
          </button>

          {/* Category Badge */}
          <div className="absolute bottom-3 left-3 px-2 py-1 bg-blue-600/80 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider rounded">
            {product.category}
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1 text-yellow-400">
              <Star className="w-4 h-4 fill-current" />
              <span className="text-sm font-medium">{product.rating}</span>
            </div>
            <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
              product.stock > 0 ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'
            }`}>
              {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>
          
          <h3 className="text-lg font-bold text-white mb-1 line-clamp-1">{product.name}</h3>
          <p className="text-gray-400 text-sm mb-4 line-clamp-2 h-10">{product.description}</p>
          
          <div className="flex items-center justify-between">
            <span className="text-xl font-bold text-blue-400">{formatPrice(product.price)}</span>
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-blue-600 disabled:bg-gray-800 disabled:text-gray-600 text-white rounded-xl transition-all active:scale-95"
            >
              <ShoppingCart className="w-4 h-4" />
              <span className="text-sm font-bold">Add</span>
            </button>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};
