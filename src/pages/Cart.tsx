import React from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, Trash2, ArrowRight, Minus, Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import { formatPrice } from '../lib/utils';
import { useNotify } from '../context/NotificationContext';

export const Cart: React.FC = () => {
  const { cart, removeFromCart, totalPrice } = useCart();
  const { notify } = useNotify();
  const navigate = useNavigate();

  const handleCheckout = () => {
    // Intentional Bug: Checkout allowed with empty cart
    if (cart.length === 0) {
      notify('Proceeding with empty cart (QA Bug)', 'info');
    }
    navigate('/checkout');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-white mb-12">Your <span className="text-blue-500">Cart</span></h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          {cart.length > 0 ? (
            cart.map((item, index) => (
              <motion.div
                key={`${item.id}-${index}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-6 p-4 bg-white/5 rounded-2xl border border-white/10"
              >
                <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-white">{item.name}</h3>
                  <p className="text-gray-400 text-sm">{item.category}</p>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="text-blue-400 font-bold">{formatPrice(item.price)}</span>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-4">
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-2 text-gray-500 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-20 bg-white/5 rounded-3xl border border-dashed border-white/10">
              <ShoppingBag className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-white mb-2">Your cart is empty</h2>
              <p className="text-gray-400 mb-8">Looks like you haven't added anything yet.</p>
              <Link to="/products" className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold transition-all">
                Start Shopping
              </Link>
            </div>
          )}
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="p-8 bg-white/5 rounded-3xl border border-white/10 sticky top-24">
            <h2 className="text-2xl font-bold text-white mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-gray-400">
                <span>Subtotal</span>
                <span>{formatPrice(cart.reduce((sum, i) => sum + i.price, 0))}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Shipping</span>
                <span className="text-green-400">Free</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Tax (QA Mystery Fee)</span>
                <span>8%</span>
              </div>
              <div className="pt-4 border-t border-white/10 flex justify-between">
                <span className="text-xl font-bold text-white">Total</span>
                <span className="text-xl font-bold text-blue-500">{formatPrice(totalPrice)}</span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold text-lg transition-all shadow-[0_0_20px_rgba(59,130,246,0.3)] flex items-center justify-center gap-2"
            >
              Checkout <ArrowRight className="w-5 h-5" />
            </button>
            
            <p className="text-center text-xs text-gray-500 mt-6">
              Intentional Bug: Checkout works even if cart is empty.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
