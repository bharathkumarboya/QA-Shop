import React from 'react';
import { motion } from 'motion/react';
import { Heart, ShoppingCart, Trash2, ArrowRight } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useNotify } from '../context/NotificationContext';
import { Link } from 'react-router-dom';
import { formatPrice } from '../lib/utils';

export const Wishlist: React.FC = () => {
  const { wishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { notify } = useNotify();

  const handleMoveToCart = (product: any) => {
    addToCart(product);
    notify('Item moved to cart', 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-white mb-12">Your <span className="text-red-500">Wishlist</span></h1>

      {wishlist.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {wishlist.map((item) => (
            <motion.div
              key={item.id}
              layout
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden"
            >
              <div className="relative aspect-square">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <button
                  onClick={() => toggleWishlist(item)}
                  className="absolute top-3 right-3 p-2 bg-red-500 text-white rounded-full shadow-lg"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-white mb-1">{item.name}</h3>
                <p className="text-blue-400 font-bold mb-4">{formatPrice(item.price)}</p>
                <button
                  onClick={() => handleMoveToCart(item)}
                  className="w-full py-3 bg-white/10 hover:bg-blue-600 text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2"
                >
                  <ShoppingCart className="w-4 h-4" /> Add to Cart
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-24 bg-white/5 rounded-3xl border border-dashed border-white/10">
          <Heart className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">Wishlist is empty</h2>
          <p className="text-gray-400 mb-8">Save items you love for later.</p>
          <Link to="/products" className="inline-block px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold transition-all">
            Browse Products
          </Link>
        </div>
      )}
      
      <p className="text-center text-xs text-gray-500 mt-12">
        Intentional Bug: Wishlist items are lost after page refresh.
      </p>
    </div>
  );
};
