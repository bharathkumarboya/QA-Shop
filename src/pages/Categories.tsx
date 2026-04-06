import React from 'react';
import { motion } from 'motion/react';
import { Laptop, Watch, Home, Heart, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

const CATEGORIES = [
  { name: 'Electronics', icon: Laptop, color: 'from-blue-500 to-cyan-500', count: 12 },
  { name: 'Accessories', icon: Watch, color: 'from-purple-500 to-pink-500', count: 8 },
  { name: 'Smart Home', icon: Home, color: 'from-orange-500 to-yellow-500', count: 6 },
  { name: 'Lifestyle', icon: Heart, color: 'from-green-500 to-emerald-500', count: 10 },
];

export const Categories: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-white mb-4">Browse <span className="text-blue-500">Categories</span></h1>
      <p className="text-gray-400 mb-12">Find exactly what you're looking for.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {CATEGORIES.map((cat, i) => (
          <motion.div
            key={cat.name}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.05 }}
            className="group relative h-64 rounded-3xl overflow-hidden cursor-pointer"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-20 group-hover:opacity-30 transition-opacity`} />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
            
            <div className="absolute inset-0 p-8 flex flex-col items-center justify-center text-center">
              <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl mb-4 group-hover:scale-110 transition-transform">
                <cat.icon className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-1">{cat.name}</h3>
              <p className="text-gray-300 text-sm">{cat.count} Products</p>
            </div>

            <Link to={`/products?category=${cat.name}`} className="absolute inset-0" />
          </motion.div>
        ))}
      </div>

      {/* Promo Section */}
      <div className="mt-20 p-12 bg-gradient-to-r from-blue-600 to-purple-700 rounded-[3rem] relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-4xl font-bold text-white mb-4">Summer Tech Sale</h2>
          <p className="text-blue-100 text-lg mb-8">Get up to 40% off on all electronics and smart home devices. Limited time offer!</p>
          <Link to="/products" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 rounded-2xl font-bold hover:bg-blue-50 transition-all">
            Shop Sale <ShoppingBag className="w-5 h-5" />
          </Link>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-20">
           <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
        </div>
      </div>
    </div>
  );
};
